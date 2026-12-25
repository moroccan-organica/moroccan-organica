# 03 — Consent Architecture

## Overview

Moroccan Organica implements a lightweight, custom, zero-bloat client-side Consent Management architecture designed to preserve Next.js App Router static generation (`revalidate = 2592000`), Edge CDN cacheability, Core Web Vitals, and full EN/FR/AR + RTL localization.

## Components & Modules

| File | Responsibility |
|---|---|
| `src/lib/privacy/consent.ts` | Typed consent schema, cookie read/write (`mo_consent_v1`), 180-day expiry & policy-version validation, `_ga`/`_ga_*` cookie cleanup on withdrawal, Google Consent Mode V2 default/update helpers |
| `src/lib/privacy/cookie-inventory.ts` | Single source of truth for real cookies/storage across EN/FR/AR |
| `src/components/privacy/ConsentProvider.tsx` | React Context, Consent Mode V2 Basic Mode script loader for GA4, consent-gated Vercel Analytics & Speed Insights |
| `src/components/privacy/CookieBanner.tsx` | Non-blocking bottom banner with 3 equally accessible actions (`Accept all`, `Reject all`, `Customize preferences`) |
| `src/components/privacy/CookiePreferencesModal.tsx` | Accessible dialog (`role="dialog"`, `aria-modal="true"`, Escape close, `role="switch"` toggles) for granular category control and withdrawal |
| `src/components/privacy/ConsentGatedMap.tsx` | Privacy-first wrapper preventing Google Maps iframe requests on `/contact` until Functional consent or explicit user click |
| `src/components/privacy/FormPrivacyNotice.tsx` | Reusable localized privacy notice linked to `/organica/privacy-policy` on all public forms |

## Consent Persistence Model (`mo_consent_v1`)

```json
{
  "version": "2026-12-25.v1",
  "status": "accepted | rejected | customized",
  "categories": {
    "necessary": true,
    "functional": false,
    "analytics": false,
    "marketing": false
  },
  "updatedAt": "2026-12-25T15:00:00.000Z",
  "expiresAt": "2027-06-23T15:00:00.000Z"
}
```

- **Attributes:** `Path=/; Max-Age=15552000 (180 days); SameSite=Lax` + `Secure` on HTTPS.
- **Privacy Minimization:** Zero personal identifiers, zero IP address, zero user ID, zero browser fingerprinting.
- **Re-Prompt Triggers:** Missing cookie, expired `expiresAt`, or mismatch with `CONSENT_POLICY_VERSION`.
- **CDN Safety:** All consent UI renders purely client-side inside `ConsentProvider` so Edge-cached HTML (`851+` SSG pages) remains completely generic and never varies per visitor.
