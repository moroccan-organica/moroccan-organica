export type ConsentCategory = "necessary" | "functional" | "analytics" | "marketing";
export type ConsentStatus = "accepted" | "rejected" | "customized";
export type ConsentEventAction = "accepted" | "rejected" | "customized" | "withdrawn";

export interface ConsentPreferences {
    necessary: true;
    functional: boolean;
    analytics: boolean;
    marketing: boolean;
}

export interface ConsentRecord {
    version: string;
    status: ConsentStatus;
    categories: ConsentPreferences;
    updatedAt: string;
    expiresAt: string;
    /** Random pseudonymous UUID generated once per consent lifecycle (no PII). */
    consentId?: string;
}

export interface ConsentEventPayload {
    consentId: string;
    idempotencyKey: string;
    action: ConsentEventAction;
    functional: boolean;
    analytics: boolean;
    marketing: boolean;
    policyVersion: string;
}

export interface ConsentEvidenceResult {
    status:
        | "recorded"
        | "duplicate_ignored"
        | "degraded_pending_migration"
        | "degraded_budget_reached"
        | "degraded_rate_limited"
        | "degraded_unavailable"
        | "degraded_invalid";
    persisted: boolean;
    allowOptionalTracking: boolean;
}

export function isActionConsistentWithCategories(
    action: ConsentEventAction,
    functional: boolean,
    analytics: boolean,
    marketing: boolean
): boolean {
    if (action === "accepted") {
        return functional && analytics && marketing;
    }
    if (action === "rejected" || action === "withdrawn") {
        return !functional && !analytics && !marketing;
    }
    if (action === "customized") {
        return (functional || analytics || marketing) && !(functional && analytics && marketing);
    }
    return false;
}

export const CONSENT_COOKIE_NAME = "mo_consent_v1";
export const CONSENT_POLICY_VERSION = "2026-12-25.v1";
/**
 * 180-day retention aligns with CNIL / EDPB guidance for cookie consent choices
 * and CNDP Law 09-08 proportionality principles. Configurable in one place.
 */
export const CONSENT_RETENTION_DAYS = 180;

export const DEFAULT_CONSENT_PREFERENCES: ConsentPreferences = {
    necessary: true,
    functional: false,
    analytics: false,
    marketing: false,
};

declare global {
    interface Window {
        dataLayer?: unknown[];
        gtag?: (...args: unknown[]) => void;
        __moConsentDefaultInitialized?: boolean;
        __moGaScriptLoaded?: boolean;
        __moGaConfiguredId?: string;
        [key: `ga-disable-${string}`]: boolean | undefined;
    }
}

const UUID_V4_REGEX =
    /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function generateRandomUuid(): string {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
        return crypto.randomUUID();
    }
    // RFC 4122 v4 fallback for older browsers
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
        const r = Math.floor(Math.random() * 16);
        const v = c === "x" ? r : (r & 0x3) | 0x8;
        return v.toString(16);
    });
}

export function isValidUuidV4(value: unknown): value is string {
    return typeof value === "string" && UUID_V4_REGEX.test(value);
}

export function buildConsentRecord(
    categories: Pick<ConsentPreferences, "functional" | "analytics" | "marketing">,
    status: ConsentStatus,
    existingConsentId?: string
): ConsentRecord {
    const now = new Date();
    const expires = new Date(now.getTime() + CONSENT_RETENTION_DAYS * 24 * 60 * 60 * 1000);
    return {
        version: CONSENT_POLICY_VERSION,
        status,
        categories: {
            necessary: true,
            functional: Boolean(categories.functional),
            analytics: Boolean(categories.analytics),
            marketing: Boolean(categories.marketing),
        },
        updatedAt: now.toISOString(),
        expiresAt: expires.toISOString(),
        consentId: isValidUuidV4(existingConsentId) ? existingConsentId : generateRandomUuid(),
    };
}

export function hasConsentChoiceChanged(
    previous: ConsentRecord | null,
    next: Pick<ConsentPreferences, "functional" | "analytics" | "marketing">
): boolean {
    if (!previous) return true;
    return (
        previous.categories.functional !== Boolean(next.functional) ||
        previous.categories.analytics !== Boolean(next.analytics) ||
        previous.categories.marketing !== Boolean(next.marketing)
    );
}

export function resolveConsentEventAction(
    previous: ConsentRecord | null,
    next: Pick<ConsentPreferences, "functional" | "analytics" | "marketing">,
    status: ConsentStatus,
    explicitWithdrawal = false
): ConsentEventAction {
    if (explicitWithdrawal) return "withdrawn";
    if (previous) {
        const revokedOptional =
            (previous.categories.functional && !next.functional) ||
            (previous.categories.analytics && !next.analytics) ||
            (previous.categories.marketing && !next.marketing);
        const allOff = !next.functional && !next.analytics && !next.marketing;
        if (revokedOptional && allOff) {
            return "withdrawn";
        }
    }
    return status;
}

/**
 * Privacy-safe consent evidence logger with honest persistence reporting.
 * Single attempt with short timeout (no unlimited retries).
 * Failure NEVER blocks rejection/withdrawal; for opt-in actions, callers
 * inspect `persisted` and `allowOptionalTracking` to enforce safe degraded mode.
 */
export async function submitConsentEvidence(
    payload: ConsentEventPayload
): Promise<ConsentEvidenceResult> {
    if (typeof fetch !== "function") {
        return {
            status: "degraded_unavailable",
            persisted: false,
            allowOptionalTracking: false,
        };
    }
    try {
        const controller =
            typeof AbortController !== "undefined" ? new AbortController() : null;
        const timeoutId = controller
            ? setTimeout(() => controller.abort(), 3000)
            : null;
        try {
            const response = await fetch("/api/privacy/consent-event", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
                keepalive: true,
                cache: "no-store",
                signal: controller?.signal,
            });
            const body = (await response.json().catch(() => null)) as Partial<ConsentEvidenceResult> | null;
            if (
                response.ok &&
                body &&
                body.persisted === true &&
                (body.status === "recorded" || body.status === "duplicate_ignored")
            ) {
                return {
                    status: body.status,
                    persisted: true,
                    allowOptionalTracking: Boolean(body.allowOptionalTracking),
                };
            }
            return {
                status:
                    body?.status === "degraded_budget_reached" ||
                    body?.status === "degraded_rate_limited" ||
                    body?.status === "degraded_pending_migration" ||
                    body?.status === "degraded_invalid"
                        ? body.status
                        : "degraded_unavailable",
                persisted: false,
                allowOptionalTracking: false,
            };
        } finally {
            if (timeoutId) clearTimeout(timeoutId);
        }
    } catch {
        return {
            status: "degraded_unavailable",
            persisted: false,
            allowOptionalTracking: false,
        };
    }
}

export function isValidConsentRecord(raw: unknown): raw is ConsentRecord {
    if (!raw || typeof raw !== "object") return false;
    const candidate = raw as Partial<ConsentRecord>;
    if (candidate.version !== CONSENT_POLICY_VERSION) return false;
    if (
        candidate.status !== "accepted" &&
        candidate.status !== "rejected" &&
        candidate.status !== "customized"
    ) {
        return false;
    }
    if (!candidate.categories || typeof candidate.categories !== "object") return false;
    if (typeof candidate.expiresAt !== "string") return false;
    const expiresMs = Date.parse(candidate.expiresAt);
    if (Number.isNaN(expiresMs) || Date.now() >= expiresMs) return false;
    return true;
}

export function readConsentCookie(): ConsentRecord | null {
    if (typeof document === "undefined") return null;
    try {
        const cookieStr = document.cookie || "";
        const prefix = `${CONSENT_COOKIE_NAME}=`;
        const part = cookieStr
            .split(";")
            .map((c) => c.trim())
            .find((c) => c.startsWith(prefix));
        if (!part) return null;
        const decoded = decodeURIComponent(part.slice(prefix.length));
        const parsed = JSON.parse(decoded);
        if (!isValidConsentRecord(parsed)) return null;
        return {
            version: parsed.version,
            status: parsed.status,
            categories: {
                necessary: true,
                functional: Boolean(parsed.categories.functional),
                analytics: Boolean(parsed.categories.analytics),
                marketing: Boolean(parsed.categories.marketing),
            },
            updatedAt: parsed.updatedAt,
            expiresAt: parsed.expiresAt,
            ...(isValidUuidV4(parsed.consentId) ? { consentId: parsed.consentId } : {}),
        };
    } catch {
        return null;
    }
}

export function writeConsentCookie(record: ConsentRecord): void {
    if (typeof document === "undefined") return;
    const maxAgeSeconds = CONSENT_RETENTION_DAYS * 24 * 60 * 60;
    const isHttps = typeof window !== "undefined" && window.location.protocol === "https:";
    const encoded = encodeURIComponent(JSON.stringify(record));
    const parts = [
        `${CONSENT_COOKIE_NAME}=${encoded}`,
        "Path=/",
        `Max-Age=${maxAgeSeconds}`,
        "SameSite=Lax",
    ];
    if (isHttps) {
        parts.push("Secure");
    }
    document.cookie = parts.join("; ");
}

function expireCookieEverywhere(name: string): void {
    if (typeof document === "undefined" || typeof window === "undefined") return;
    const expiry = "Thu, 01 Jan 1970 00:00:00 GMT";
    const hostname = window.location.hostname;
    const isHttps = window.location.protocol === "https:";
    const secureFlag = isHttps ? "; Secure" : "";

    // Host-only cookie deletion
    document.cookie = `${name}=; Expires=${expiry}; Max-Age=0; Path=/; SameSite=Lax${secureFlag}`;

    // Domain-scoped cookie deletion (e.g. .moroccanorganica.com and subdomains)
    const segments = hostname.split(".");
    if (segments.length >= 2 && !/^\d+\.\d+\.\d+\.\d+$/.test(hostname)) {
        for (let i = 0; i <= segments.length - 2; i++) {
            const domain = `.${segments.slice(i).join(".")}`;
            document.cookie = `${name}=; Expires=${expiry}; Max-Age=0; Path=/; Domain=${domain}; SameSite=Lax${secureFlag}`;
        }
    }
}

export function clearAnalyticsCookies(): void {
    if (typeof document === "undefined") return;
    const cookieNames = (document.cookie || "")
        .split(";")
        .map((c) => c.trim().split("=")[0])
        .filter(Boolean);

    const targets = new Set<string>(["_ga", "_gid", "_gat", "_gcl_au"]);
    for (const name of cookieNames) {
        if (
            name === "_ga" ||
            name.startsWith("_ga_") ||
            name === "_gid" ||
            name.startsWith("_gat") ||
            name.startsWith("_gcl_")
        ) {
            targets.add(name);
        }
    }

    targets.forEach((name) => expireCookieEverywhere(name));
}

export function clearFunctionalStorage(): void {
    if (typeof window === "undefined") return;
    try {
        window.localStorage.removeItem("moroccan_organica_promo_modal_seen");
    } catch {
        // Ignore storage restrictions
    }
}

export function ensureGtagShim(): void {
    if (typeof window === "undefined") return;
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== "function") {
        // Google gtag.js strictly requires the native Arguments object (not a rest-param Array).
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        window.gtag = function gtag(..._args: unknown[]) {
            // eslint-disable-next-line prefer-rest-params
            window.dataLayer?.push(arguments);
        };
    }
}

/**
 * Google Consent Mode V2 — Basic Consent Mode default baseline.
 * Sets all non-essential consent signals to 'denied' prior to any Google tag loading.
 */
export function initGoogleConsentDefault(): void {
    if (typeof window === "undefined") return;
    ensureGtagShim();
    if (window.__moConsentDefaultInitialized) return;
    window.__moConsentDefaultInitialized = true;

    window.gtag?.("consent", "default", {
        ad_storage: "denied",
        analytics_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
        functionality_storage: "denied",
        personalization_storage: "denied",
        security_storage: "granted",
        wait_for_update: 500,
    });
    window.gtag?.("set", "ads_data_redaction", true);
    window.gtag?.("set", "url_passthrough", false);
}

export function updateGoogleConsent(prefs: ConsentPreferences): void {
    if (typeof window === "undefined") return;
    initGoogleConsentDefault();

    window.gtag?.("consent", "update", {
        analytics_storage: prefs.analytics ? "granted" : "denied",
        ad_storage: prefs.marketing ? "granted" : "denied",
        ad_user_data: prefs.marketing ? "granted" : "denied",
        ad_personalization: prefs.marketing ? "granted" : "denied",
        functionality_storage: prefs.functional ? "granted" : "denied",
        personalization_storage: prefs.functional ? "granted" : "denied",
        security_storage: "granted",
    });
    window.gtag?.("set", "ads_data_redaction", !prefs.marketing);
}
