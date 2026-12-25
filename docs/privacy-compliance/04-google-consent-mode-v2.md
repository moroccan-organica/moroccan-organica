# 04 — Google Consent Mode V2 Implementation

## Mode Selected: Basic Consent Mode V2

Moroccan Organica implements **Basic Consent Mode V2** — the strictest privacy-first implementation:

1. **Before Consent (First Visit / Rejected State):**
   - `initGoogleConsentDefault()` runs immediately on client mount inside `ConsentProvider`.
   - Pushes `gtag('consent', 'default', ...)` into `window.dataLayer` with:
     - `ad_storage: 'denied'`
     - `analytics_storage: 'denied'`
     - `ad_user_data: 'denied'`
     - `ad_personalization: 'denied'`
     - `functionality_storage: 'denied'`
     - `personalization_storage: 'denied'`
     - `security_storage: 'granted'`
     - `wait_for_update: 500`
   - Sets `ads_data_redaction: true` and `url_passthrough: false`.
   - **Does NOT load `https://www.googletagmanager.com/gtag/js`** and **does NOT send any cookieless pings or analytics requests** to Google or Vercel Analytics.

2. **When Analytics Consent Is Granted (Customize -> Analytics or Accept All):**
   - Calls `updateGoogleConsent(prefs)` so `analytics_storage` transitions to `'granted'` (while `ad_storage`, `ad_user_data`, and `ad_personalization` remain `'denied'` unless `marketing` is also enabled).
   - Dynamically injects `<script id="mo-ga4-script" async src="https://www.googletagmanager.com/gtag/js?id=${NEXT_PUBLIC_GA_ID}">` once.
   - Configures GA4 with `anonymize_ip: true` and `allow_google_signals` / `allow_ad_personalization_signals` strictly tied to `prefs.marketing`.
   - Never sends customer names, emails, phone numbers, shipping addresses, or raw order PII to GA4.

3. **When Analytics Consent Is Withdrawn:**
   - Sets `window['ga-disable-' + NEXT_PUBLIC_GA_ID] = true` to immediately halt GA4 measurement in the active session.
   - Calls `gtag('consent', 'update', ...)` setting all optional signals back to `'denied'`.
   - Deletes first-party `_ga`, `_ga_*`, `_gid`, `_gat`, and `_gcl_*` cookies across host and apex domain scopes via `clearAnalyticsCookies()`.
   - Unmounts `<Analytics />` and `<SpeedInsights />`.
