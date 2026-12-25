# 10 — Customer Data Security & Privacy Audit

**Audit Date:** December 25, 2026  
**Scope:** Next.js `16.1.6` App Router codebase (`src/app/api/**`, `src/lib/auth.ts`, `src/proxy.ts`, `next.config.ts`), Supabase PostgreSQL (`organica-prod` `cxrndkybpmaeswmjsahq`) RLS & table permissions, payment flows, and client storage.

---

## 1. Verified Strong Controls

- **Supabase Row-Level Security (RLS):** 100% of tables in `public` and `private_backups` have `RLS enabled = true`. Sensitive tables (`Customer`, `Order`, `OrderItem`, `Address`, `User`, `private_backups."ProductTranslation_backup_phase02_2"`) have **0 public RLS policies** (deny-all via Supabase REST API for `anon`/`authenticated`).
- **PCI / Payment Card Isolation:** Raw card numbers, expiry dates, and CVCs are **never** collected, processed, logged, or stored by Moroccan Organica servers. Card entry uses Stripe Elements tokenization (`js.stripe.com`) and PayPal uses hosted redirect approval.
- **Admin Authentication:** NextAuth `CredentialsProvider` uses `bcryptjs` password verification and JWT sessions (`HttpOnly`, `SameSite=Lax`, `Secure` on HTTPS).
- **Anti-Spam & Bot Protection:** Public inquiry endpoints (`/api/contact`) validate Cloudflare Turnstile tokens plus honeypot field checks.
- **No `X-Powered-By` Header:** `poweredByHeader: false` is configured in `next.config.ts`.
- **Zero PII in Cookie Consent Storage:** `mo_consent_v1` stores only category booleans, policy version, and timestamps.

---

## 2. Vulnerabilities Discovered & Remediated in Phase 04 Branch

### [CRITICAL — FIXED IN BRANCH] Unauthenticated PII Exposure on `GET /api/admin/orders`
- **File:** `src/app/api/admin/orders/route.ts`
- **Finding:** `GET /api/admin/orders` queried Supabase via `supabaseAdmin` (service role bypassing RLS) **without calling `getServerSession(authOptions)`** and was outside `src/proxy.ts` middleware protection. Any unauthenticated visitor could retrieve customer `firstName`, `lastName`, `email`, shipping `city`/`country`, and order histories.
- **Remediation Applied:** Enforced `getServerSession(authOptions)` (`401 Unauthorized` when missing) AND `session.user?.role !== 'ADMIN'` (`403 Forbidden`).

### [HIGH — FIXED IN BRANCH] Missing `ADMIN` Role Check on Customer & Order Mutation Routes
- **Files:** `src/app/api/admin/customers/route.ts`, `src/app/api/admin/orders/[id]/route.ts`
- **Finding:** Verified `if (!session)` only without verifying `session.user?.role === 'ADMIN'`.
- **Remediation Applied:** Added strict `session.user?.role !== 'ADMIN'` (`403 Forbidden`) check on both endpoints.

### [LOW — FIXED IN BRANCH] Broken Legal Links on Checkout Page
- **File:** `src/app/[lang]/checkout/CheckoutClient.tsx`
- **Finding:** Checkout linked to `/${lang}/terms-conditions` and `/${lang}/privacy-policy` (which 404/redirect) instead of localized `/organica/terms-conditions` and `/organica/privacy-policy`.
- **Remediation Applied:** Updated links to `getLocalizedHref('/organica/terms-conditions', lang)` and `getLocalizedHref('/organica/privacy-policy', lang)`.

---

## 3. Remaining Security Hardening Recommendations (Planned Follow-Up — Not Modified Without Controlled QA)

| Priority | Area | Finding | Recommended Remediation |
|---|---|---|---|
| **HIGH** | Blog & Upload Admin APIs | `/api/blog/posts` (`POST`), `/api/blog/posts/[id]` (`PUT`/`DELETE`), `/api/blog/categories`, `/api/blog/media`, `/api/blog/upload`, `/api/products/upload` should all enforce `session && session.user?.role === 'ADMIN'` consistently | Add shared `requireAdminSession()` helper across all admin mutation & upload routes |
| **HIGH** | Checkout Total Integrity | `src/app/api/checkout/stripe/route.ts` and `paypal/route.ts` accept client-supplied `total` instead of strictly recomputing line-item prices from database `ProductVariant` rows | Recompute subtotal, shipping, and total server-side from authoritative DB prices in a dedicated controlled checkout release (intentionally not altered in Phase 04 to avoid risking live payment regressions) |
| **MEDIUM** | SMTP TLS Verification | `src/app/api/contact/route.ts` line 88 uses `tls: { rejectUnauthorized: false }` | Confirm valid TLS certificate on SMTP host and set `rejectUnauthorized: true` |
| **MEDIUM** | API Rate Limiting | `/api/contact` relies on Turnstile + honeypot without server-side IP rate limiting; `/api/auth` login has no brute-force throttle | Enable Vercel Firewall / Edge rate limiting rules on `/api/contact`, `/api/checkout/*`, and `/api/auth/*` |
| **MEDIUM** | HTTP Security Headers | Add explicit `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN`, and tailored `Content-Security-Policy` in `next.config.ts` | Test carefully on Preview first so Stripe, PayPal, Turnstile, GA4, and Google Maps embeds are whitelisted cleanly |
| **LOW** | Footer Newsletter Backend | Footer newsletter form now enforces explicit unchecked consent, but does not yet persist subscriber emails to a database or email marketing provider (double opt-in) | If newsletter campaigns will be launched, connect to a consented double-opt-in mailing list with unsubscribe endpoint |
