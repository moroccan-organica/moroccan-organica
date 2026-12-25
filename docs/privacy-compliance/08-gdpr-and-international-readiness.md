# 08 — GDPR, ePrivacy & International Privacy Readiness

Because Moroccan Organica exports and sells online to buyers in the European Economic Area (EEA), the United Kingdom, North America, and worldwide, the website implements international privacy-by-design controls aligned with **Regulation (EU) 2016/679 (GDPR)**, the **ePrivacy Directive (Art. 5(3))**, **EDPB Cookie Banner Taskforce Guidelines**, and **CNIL recommendations**:

## Controls Implemented

1. **No Pre-Consent Tracking (ePrivacy Art. 5(3)):**
   - Zero Google Analytics (`gtag.js`), Vercel Analytics, or Google Maps embed network requests fire before explicit user opt-in.
   - Zero `_ga` / `_ga_*` cookies are set on first load or after clicking **Reject all**.
2. **Zero Dark Patterns (EDPB Cookie Banner Guidelines):**
   - **Accept all**, **Reject all**, and **Customize preferences** appear on the first layer with equal accessibility and clear contrast.
   - Non-essential toggles default to **OFF** inside the Preferences Center.
   - Refusing optional cookies never blocks browsing, Shop filtering, Cart, Checkout, or inquiry forms.
3. **Easy Consent Withdrawal (GDPR Art. 7(3)):**
   - Permanent **Manage Cookies** triggers in the Footer (both in the Support column and bottom bar) and on the Privacy Policy and Cookie Policy pages reopen the Preferences Center anytime.
   - Withdrawing Analytics consent immediately disables GA4 (`window['ga-disable-...'] = true`), pushes `denied` signals via Consent Mode V2, and deletes `_ga` / `_ga_*` cookies.
4. **Google Consent Mode V2 (Basic Mode):**
   - Supports `ad_storage`, `analytics_storage`, `ad_user_data`, and `ad_personalization`, all initialized to `denied` prior to consent.
5. **Consent Retention & Policy Versioning:**
   - `mo_consent_v1` expires after **180 days** (6 months, matching CNIL recommendation) and invalidates automatically if `CONSENT_POLICY_VERSION` changes.
6. **Lawful Bases & Unbundled Marketing:**
   - Checkout and inquiry forms rely on contract / pre-contractual necessity without bundling newsletter opt-in.
   - Footer newsletter requires an explicit unchecked marketing checkbox.
7. **Consumer Rights Preservation:**
   - Upgraded Terms & Conditions explicitly preserve mandatory statutory consumer rights under local law (no unlawful global waivers).

## Owner / Legal Counsel Review Items for EU/UK Sales
- Confirm Data Processing Agreements (DPAs) are executed in the Vercel, Supabase, Stripe, PayPal, Cloudflare, and Google dashboards.
- If targeting EU/UK consumers at scale (rather than primarily B2B export), consult counsel regarding whether an EU/UK Article 27 representative or standardized 14-day EU consumer withdrawal clause is required.
