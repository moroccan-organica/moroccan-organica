# Final Legal Content & Cookie Configuration Review (CNDP D-939-2025)

**Date:** December 25, 2026  
**Reviewed Pages:**
- `https://www.moroccanorganica.com/ar/organica/cookie-policy` (and EN/FR equivalents)
- `https://www.moroccanorganica.com/ar/organica/privacy-policy` (and EN/FR equivalents)
- Global Footer copyright labels (`src/locales/{en,fr,ar}/common.json`)
- Live GA4 configuration (`src/components/privacy/ConsentProvider.tsx`) & cookie inventory (`src/lib/privacy/cookie-inventory.ts`)

> **Important Compliance Disclaimer:** This technical review aligns website disclosures and cookie lifetimes with **CNDP Deliberation No. D-939-2025 (28 November 2025)**, **Moroccan Law No. 09-08**, **EU GDPR (Art. 13)**, and **UK GDPR** principles. **No CNDP receipt number, authorization, or declaration filing is claimed or invented.** Formal legal compliance requires completing the owner administrative actions below.

---

## 1. Before-and-After Changes Applied

| Area | Before | After |
|---|---|---|
| **GA4 Browser Cookie Lifetime (`ConsentProvider.tsx`)** | Default **24 months (730 days)** — exceeded CNDP D-939-2025 6-month limit | Explicitly capped at **`cookie_expires: 15552000` (180 days / 6 months)** with **`cookie_update: false`** (no sliding extension). Basic Consent Mode V2 preserved (`denied` by default). |
| **Cookie Inventory (`cookie-inventory.ts`)** | `mo_consent_v1` said `"without any personal identifier"`; `_ga` said `"Up to 24 months"` | Consistently states **`mo_consent_v1` holds a random pseudonymous consent UUID (GDPR Art. 4(5))**; updates `_ga, _ga_*` to **180 days max (`cookie_update: false`)** and distinguishes **browser cookie lifetime** from **GA4 server-side retention**. |
| **Cookie Policy (`CookiePolicyClient.tsx`, EN/FR/AR)** | Lacked explicit CNDP D-939-2025 reference and browser-vs-server evidence separation | Clearly distinguishes **browser cookie (`mo_consent_v1`)** vs. **Supabase server-side consent evidence (`cookie_consent_events`, 180-day provisional retention)**, and browser GA4 cookie lifetime vs. GA4 server-side retention. |
| **Privacy Policy (`PrivacyPolicyClient.tsx`, EN/FR/AR)** | Listed only one address; `_ga` retention stated 24 months; consent-evidence legal basis not stated explicitly | Distinguishes **Registered Office (*Siège Social*, Sidi Ghanem — Modèle J)** from **Operational / Commercial Address (Rue El Bayrouni)**; states **accountability / legal compliance basis** for consent evidence retention; aligns `_ga` lifetime to **180 days (6 months)** with CNDP D-939-2025 reference. |
| **Company Identity (`src/locales/{en,fr,ar}/common.json`)** | Footer copyright displayed `Organica Group LTD` / `مجموعة أورغانيكا المحدودة` | Aligned across EN, FR, and AR to verified official Modèle J name: **`ORGANICA GROUP (SARL AU)`**. |

---

## 2. CNDP Deliberation No. D-939-2025 (28 November 2025) — Key Points

- Establishes the **simplified declaration model (`Form F-214`)** for personal data processing involving cookies/trackers stored on user terminals in Morocco.
- Requires **clear prior information** to users (controller identity, purposes, retention periods, rights) before cookies are placed.
- Establishes a **6-month (180-day) maximum retention** rule for cookie consent choices and covered cookie-derived personal data.
- **Note on Prior Consent:** Our implementation applies strict prior opt-in consent (Basic Consent Mode V2) for all non-essential analytics/functional/marketing technologies, which satisfies the strictest standard across Morocco, EU, and UK visitors.

---

## 3. Owner Administrative Action Checklist (Required for Formal Compliance)

1. **File CNDP Simplified Declaration (`Form F-214`):**
   - With Moroccan legal counsel, review and submit **Form F-214** (under Deliberation **D-939-2025**) at `https://www.cndp.ma` for cookie-related processing, plus check whether separate declarations apply for customer/order management and B2B contact forms.
   - Once the official receipt (`N° de récépissé CNDP`) is issued, provide it so we can add it to `/organica/privacy-policy` and `/organica/cookie-policy`.
2. **Verify Cross-Border Data Transfer Authorization (Arts. 43–44, Law 09-08):**
   - Supabase is hosted in **EU Central (Frankfurt, Germany)**; Vercel, Stripe, PayPal, Cloudflare, and Google involve **US/global infrastructure**. Confirm transfer authorizations/notifications with CNDP and counsel.
3. **Configure GA4 Server-Side Data Retention (Manual in Google Analytics Admin):**
   - Log in to **Google Analytics 4 → Admin → Data collection and modification → Data retention**:
     - Set **Event data retention** to the minimum allowed (**`2 months`** is strictly below the 6-month CNDP threshold; `14 months` exceeds 6 months).
     - Set **User data retention** to **`2 months`** if enabled.
     - Verify **Google Signals** and **Ads Personalization** remain **disabled** unless explicit Marketing consent is enabled.
4. **Confirm Modèle J Page 2 & Legal Retention Period:**
   - Decide whether the *Gérant*'s full name (Page 2 of Modèle J, no personal address/CIN) should appear on `/organica/legal-notice`.
   - Confirm with counsel whether `180 days` for `cookie_consent_events` should remain **180 days** (aligned with D-939-2025) or be extended under EU/UK accountability guidance.
