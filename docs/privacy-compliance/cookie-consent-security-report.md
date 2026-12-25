# Cookie Consent Evidence Logging — Security Report

**Date:** December 25, 2026  
**Scope:** `public.cookie_consent_events` schema proposal, `POST /api/privacy/consent-event`, and `src/lib/privacy/consent.ts`.

---

## 1. Data Minimization (Zero PII Stored or Logged)

| Explicitly Forbidden Field | Stored in DB? | Sent by Client? | Logged to Console? |
|---|---|---|---|
| IP Address | **NO** | **NO** | **NO** (only truncated volatile SHA-256 hash in RAM for rate limiting) |
| Email Address | **NO** | **NO** | **NO** |
| Customer ID / User ID | **NO** | **NO** | **NO** |
| Phone Number | **NO** | **NO** | **NO** |
| Browser Fingerprint / User-Agent | **NO** | **NO** | **NO** |
| Page URL / Browsing History / Replay | **NO** | **NO** | **NO** |
| Complete Cookie Payload | **NO** | **NO** | **NO** |

Only stored: `id` (bigint), `consent_id` (random v4 UUID), `idempotency_key` (random v4 UUID), `action` (`consent_action` enum), `functional` (bool), `analytics` (bool), `marketing` (bool), `policy_version` (`varchar(32)`), `created_at` (server `timestamptz`).

---

## 2. Database Access Controls (RLS & Grants)

- `ALTER TABLE public.cookie_consent_events ENABLE ROW LEVEL SECURITY;`
- `REVOKE ALL ON TABLE public.cookie_consent_events FROM PUBLIC, anon, authenticated;`
- **Zero public policies:** `SELECT`, `INSERT`, `UPDATE`, and `DELETE` via Supabase REST API (`anon` / `authenticated` JWT) are completely denied.
- Only server-side `service_role` (strictly kept in server-only `src/lib/supabase-admin.ts`, never exposed to client bundles) can insert events or run `cleanup_expired_cookie_consent_events` / `cookie_consent_storage_status`.
- Functions use `SECURITY DEFINER` with locked `SET search_path = public, pg_temp` and revoked execute permission from `PUBLIC`, `anon`, and `authenticated`.
- Table is **excluded** from `supabase_realtime`.

---

## 3. API Endpoint Hardening (`POST /api/privacy/consent-event`)

- **Method restriction:** `GET` returns `405 Method Not Allowed`.
- **Payload size cap:** Both declared `Content-Length` and actual UTF-8 byte length are strictly capped at **`1024 bytes`** (`413 Payload Too Large`).
- **Exact-key allowlist:** Rejects requests with missing OR extra keys (prevents injection of `ip`, `email`, `userId`, etc.) with `400 Bad Request`.
- **Strict type & value validation:**
  - `consentId` & `idempotencyKey`: strict RFC 4122 UUID v4 regex.
  - `action`: enum allowlist (`accepted`, `rejected`, `customized`, `withdrawn`).
  - `functional`, `analytics`, `marketing`: strict `typeof === "boolean"`.
  - `policyVersion`: exact allowlist matching `CONSENT_POLICY_VERSION` (`2026-12-25.v1`).
- **Idempotency / Duplicate prevention:** Unique index on `idempotency_key`; Postgres error `23505` returns HTTP `200 { status: "duplicate_ignored" }`.
- **Abuse & flooding protection:** Ephemeral in-memory rate limiter (`12` requests / `60s` per volatile SHA-256 hashed source key, bounded map size `<= 2000` buckets, returns `429 Too Many Requests` with `Retry-After: 60`).
- **Safe failure & privacy fallback:** If Supabase is unavailable or migration SQL has not yet been applied (`42P01` / `PGRST205`), returns HTTP `202` gracefully without exposing DB error internals and without blocking the visitor's cookie preference / withdrawal.
- **No sensitive logging:** On unexpected DB error, logs only the short error code (`[consent-event] insert failed with code: ...`).

---

## 4. Residual Considerations

- In serverless multi-instance environments (Vercel), in-memory rate limiting is per-instance; enabling a Vercel Firewall rate-limit rule on `/api/privacy/consent-event` adds global edge protection with zero database cost.
- Because the API route is intentionally anonymous (public visitors have no login session), the endpoint prevents PII storage and bounds abuse via size cap + exact schema + idempotency + rate limiting.
