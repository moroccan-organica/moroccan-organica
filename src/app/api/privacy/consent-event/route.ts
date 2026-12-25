import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";
import {
    CONSENT_POLICY_VERSION,
    type ConsentEventAction,
    isActionConsistentWithCategories,
    isValidUuidV4,
} from "@/lib/privacy/consent";

const MAX_BODY_BYTES = 1024;
const ALLOWED_KEYS = new Set([
    "consentId",
    "idempotencyKey",
    "action",
    "functional",
    "analytics",
    "marketing",
    "policyVersion",
]);
const ALLOWED_ACTIONS = new Set<ConsentEventAction>([
    "accepted",
    "rejected",
    "customized",
    "withdrawn",
]);
const ALLOWED_POLICY_VERSIONS = new Set<string>([CONSENT_POLICY_VERSION]);

/**
 * Defense-in-depth ephemeral per-instance rate limiter.
 * NOTE: On Vercel Serverless, in-memory Maps are scoped per warm instance.
 * Global distributed protection is enforced atomically in PostgreSQL via
 * `public.record_cookie_consent_event` (`global_max_per_min` on the 1-row
 * `cookie_consent_budget_state` table) plus recommended Vercel Firewall rule.
 * Zero raw IP addresses are persisted or logged.
 */
const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_PER_WINDOW = 12;
const MAX_BUCKETS = 2_000;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function getEphemeralSourceKey(req: NextRequest): string {
    const raw =
        req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
        req.headers.get("x-real-ip")?.trim() ||
        "unknown";
    const salt = process.env.CONSENT_RATE_SALT || "mo-consent-volatile-v1";
    return crypto
        .createHash("sha256")
        .update(`${salt}:${raw}`)
        .digest("hex")
        .slice(0, 16);
}

function isRateLimited(key: string): boolean {
    const now = Date.now();
    if (rateBuckets.size > MAX_BUCKETS) {
        for (const [k, v] of rateBuckets) {
            if (now >= v.resetAt) rateBuckets.delete(k);
        }
        if (rateBuckets.size > MAX_BUCKETS) {
            rateBuckets.clear();
        }
    }

    const entry = rateBuckets.get(key);
    if (!entry || now >= entry.resetAt) {
        rateBuckets.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS });
        return false;
    }

    entry.count += 1;
    return entry.count > RATE_LIMIT_MAX_PER_WINDOW;
}

function isSameOriginRequest(req: NextRequest): boolean {
    const host = (req.headers.get("x-forwarded-host") || req.headers.get("host") || "").toLowerCase();
    const originHeader = req.headers.get("origin");
    const refererHeader = req.headers.get("referer");
    const candidate = originHeader || refererHeader;

    // Require Origin or Referer on browser POSTs; reject cross-origin callers.
    if (!candidate) return false;

    let candidateHost = "";
    try {
        candidateHost = new URL(candidate).host.toLowerCase();
    } catch {
        return false;
    }

    if (host && candidateHost === host) return true;

    const allowedHosts = new Set<string>([
        "www.moroccanorganica.com",
        "moroccanorganica.com",
    ]);
    if (process.env.VERCEL_URL) {
        allowedHosts.add(process.env.VERCEL_URL.toLowerCase());
    }
    if (process.env.NEXT_PUBLIC_SITE_URL) {
        try {
            allowedHosts.add(new URL(process.env.NEXT_PUBLIC_SITE_URL).host.toLowerCase());
        } catch {
            // Ignore malformed env value
        }
    }
    return allowedHosts.has(candidateHost);
}

function validatePayload(data: unknown): {
    p_consent_id: string;
    p_idempotency_key: string;
    p_action: ConsentEventAction;
    p_functional: boolean;
    p_analytics: boolean;
    p_marketing: boolean;
    p_policy_version: string;
} | null {
    if (!data || typeof data !== "object" || Array.isArray(data)) return null;
    const obj = data as Record<string, unknown>;
    const keys = Object.keys(obj);
    if (keys.length !== ALLOWED_KEYS.size) return null;
    for (const k of keys) {
        if (!ALLOWED_KEYS.has(k)) return null;
    }

    if (!isValidUuidV4(obj.consentId)) return null;
    if (!isValidUuidV4(obj.idempotencyKey)) return null;
    if (typeof obj.action !== "string" || !ALLOWED_ACTIONS.has(obj.action as ConsentEventAction)) {
        return null;
    }
    if (typeof obj.functional !== "boolean") return null;
    if (typeof obj.analytics !== "boolean") return null;
    if (typeof obj.marketing !== "boolean") return null;
    if (
        typeof obj.policyVersion !== "string" ||
        !ALLOWED_POLICY_VERSIONS.has(obj.policyVersion)
    ) {
        return null;
    }

    const action = obj.action as ConsentEventAction;
    if (!isActionConsistentWithCategories(action, obj.functional, obj.analytics, obj.marketing)) {
        return null;
    }

    return {
        p_consent_id: obj.consentId,
        p_idempotency_key: obj.idempotencyKey,
        p_action: action,
        p_functional: obj.functional,
        p_analytics: obj.analytics,
        p_marketing: obj.marketing,
        p_policy_version: obj.policyVersion,
    };
}

export async function POST(req: NextRequest) {
    // 1. Enforce same-origin browser requests
    if (!isSameOriginRequest(req)) {
        return NextResponse.json(
            {
                status: "degraded_invalid",
                persisted: false,
                allowOptionalTracking: false,
                error: "Cross-origin request rejected",
            },
            { status: 403, headers: { "Cache-Control": "no-store" } }
        );
    }

    // 2. Enforce JSON Content-Type
    const contentType = (req.headers.get("content-type") || "").toLowerCase();
    if (!contentType.includes("application/json")) {
        return NextResponse.json(
            {
                status: "degraded_invalid",
                persisted: false,
                allowOptionalTracking: false,
                error: "Content-Type must be application/json",
            },
            { status: 415, headers: { "Cache-Control": "no-store" } }
        );
    }

    // 3. Check declared Content-Length before reading body
    const contentLengthHeader = req.headers.get("content-length");
    if (contentLengthHeader) {
        const declaredLength = Number(contentLengthHeader);
        if (!Number.isFinite(declaredLength) || declaredLength > MAX_BODY_BYTES) {
            return NextResponse.json(
                {
                    status: "degraded_invalid",
                    persisted: false,
                    allowOptionalTracking: false,
                    error: "Payload too large",
                },
                { status: 413, headers: { "Cache-Control": "no-store" } }
            );
        }
    }

    // 4. Enforce volatile per-instance rate limit without storing/logging IPs
    const sourceKey = getEphemeralSourceKey(req);
    if (isRateLimited(sourceKey)) {
        return NextResponse.json(
            {
                status: "degraded_rate_limited",
                persisted: false,
                allowOptionalTracking: false,
                error: "Too many consent updates",
            },
            { status: 429, headers: { "Retry-After": "60", "Cache-Control": "no-store" } }
        );
    }

    // 5. Read and strictly bound payload size
    let rawText = "";
    try {
        rawText = await req.text();
    } catch {
        return NextResponse.json(
            {
                status: "degraded_invalid",
                persisted: false,
                allowOptionalTracking: false,
                error: "Invalid request body",
            },
            { status: 400, headers: { "Cache-Control": "no-store" } }
        );
    }

    if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
        return NextResponse.json(
            {
                status: "degraded_invalid",
                persisted: false,
                allowOptionalTracking: false,
                error: "Payload too large",
            },
            { status: 413, headers: { "Cache-Control": "no-store" } }
        );
    }

    let parsed: unknown;
    try {
        parsed = JSON.parse(rawText);
    } catch {
        return NextResponse.json(
            {
                status: "degraded_invalid",
                persisted: false,
                allowOptionalTracking: false,
                error: "Malformed JSON",
            },
            { status: 400, headers: { "Cache-Control": "no-store" } }
        );
    }

    // 6. Strict schema + action-boolean consistency validation (exact keys only, zero PII)
    const rpcParams = validatePayload(parsed);
    if (!rpcParams) {
        return NextResponse.json(
            {
                status: "degraded_invalid",
                persisted: false,
                allowOptionalTracking: false,
                error: "Invalid consent payload",
            },
            { status: 400, headers: { "Cache-Control": "no-store" } }
        );
    }

    // 7. Atomic, concurrency-safe, budget-guarded DB insert via service_role RPC
    try {
        const { data, error } = await supabaseAdmin.rpc(
            "record_cookie_consent_event",
            rpcParams
        );

        if (error) {
            if (error.code === "22023") {
                return NextResponse.json(
                    {
                        status: "degraded_invalid",
                        persisted: false,
                        allowOptionalTracking: false,
                    },
                    { status: 400, headers: { "Cache-Control": "no-store" } }
                );
            }

            if (
                error.code === "42883" ||
                error.code === "42P01" ||
                error.code === "PGRST202" ||
                error.code === "PGRST205"
            ) {
                return NextResponse.json(
                    {
                        status: "degraded_pending_migration",
                        persisted: false,
                        allowOptionalTracking: false,
                    },
                    { status: 503, headers: { "Cache-Control": "no-store" } }
                );
            }

            console.error("[consent-event] rpc failed with code:", error.code || "unknown");
            return NextResponse.json(
                {
                    status: "degraded_unavailable",
                    persisted: false,
                    allowOptionalTracking: false,
                },
                { status: 503, headers: { "Cache-Control": "no-store" } }
            );
        }

        const result = (data || {}) as {
            status?: string;
            persisted?: boolean;
            allow_optional_tracking?: boolean;
        };

        if (result.status === "recorded" && result.persisted === true) {
            return NextResponse.json(
                {
                    status: "recorded",
                    persisted: true,
                    allowOptionalTracking: Boolean(result.allow_optional_tracking),
                },
                { status: 201, headers: { "Cache-Control": "no-store" } }
            );
        }

        if (result.status === "duplicate_ignored" && result.persisted === true) {
            return NextResponse.json(
                {
                    status: "duplicate_ignored",
                    persisted: true,
                    allowOptionalTracking: Boolean(result.allow_optional_tracking),
                },
                { status: 200, headers: { "Cache-Control": "no-store" } }
            );
        }

        if (result.status === "degraded_rate_limited") {
            return NextResponse.json(
                {
                    status: "degraded_rate_limited",
                    persisted: false,
                    allowOptionalTracking: false,
                },
                { status: 429, headers: { "Retry-After": "60", "Cache-Control": "no-store" } }
            );
        }

        return NextResponse.json(
            {
                status: result.status === "degraded_budget_reached"
                    ? "degraded_budget_reached"
                    : "degraded_unavailable",
                persisted: false,
                allowOptionalTracking: false,
            },
            { status: 503, headers: { "Cache-Control": "no-store" } }
        );
    } catch {
        return NextResponse.json(
            {
                status: "degraded_unavailable",
                persisted: false,
                allowOptionalTracking: false,
            },
            { status: 503, headers: { "Cache-Control": "no-store" } }
        );
    }
}

export async function GET() {
    return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
}
