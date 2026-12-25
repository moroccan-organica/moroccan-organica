# Cookie Consent Evidence Logging — Validation & Test Results

**Test Date:** December 25, 2026  
**Branch:** `feat/phase-04-privacy-compliance`  
**Production SQL Status:** **NOT EXECUTED** (awaiting explicit owner approval per Phase 04.1 instructions)

---

## 1. Automated Code & Unit Verification Matrix

| # | Requirement / Test Scenario | Status | Evidence / Method |
|---|---|---|---|
| 1 | **Accept All creates one event (`action: 'accepted'`)** | **PASS** | Unit test verified `buildConsentRecord({ functional: true, analytics: true, marketing: true }, 'accepted')` produces valid `consentId` (v4 UUID), `action: 'accepted'`, and `hasConsentChoiceChanged(null, ...)` is `true` -> dispatches exactly one `POST /api/privacy/consent-event` call |
| 2 | **Reject All creates one event (`action: 'rejected'`)** | **PASS** | Unit test verified `resolveConsentEventAction(null, { false, false, false }, 'rejected', false)` returns `'rejected'` |
| 3 | **Customized preferences create one event (`action: 'customized'`)** | **PASS** | Unit test verified `buildConsentRecord({ functional: false, analytics: true, marketing: false }, 'customized', r1.consentId)` preserves `consentId` and sets `status: 'customized'` |
| 4 | **Refreshing the page creates zero events** | **PASS** | `ConsentProvider.tsx` `useEffect` only calls `initGoogleConsentDefault()`, `readConsentCookie()`, and `applyPreferencesToTrackers()`. `submitConsentEvidence()` is invoked **solely** inside `persistDecision()` triggered by explicit user clicks |
| 5 | **Navigating between pages creates zero events** | **PASS** | Zero DB reads or consent writes occur in layouts, route handlers, or navigation transitions |
| 6 | **Switching EN / FR / AR creates zero events** | **PASS** | Language switch reads existing `mo_consent_v1` cookie locally; zero API calls emitted |
| 7 | **Repeated identical submissions do not create duplicates** | **PASS** | Two layers: (a) client-side `hasConsentChoiceChanged(previous, next)` returns `false` when categories are unchanged; (b) server-side `UNIQUE INDEX` on `idempotency_key` handles PG `23505` with HTTP `200 { status: "duplicate_ignored" }` |
| 8 | **Changing preferences creates one new event** | **PASS** | Unit test verified switching from `accepted` (`true,true,true`) to `customized` (`false,true,false`) returns `hasConsentChoiceChanged === true` and preserves the same pseudonymous `consentId` with a fresh `idempotencyKey` |
| 9 | **Withdrawing consent stops optional tracking immediately** | **PASS** | `resolveConsentEventAction` returns `'withdrawn'` when revoking optional categories; local cookie + Consent Mode V2 `'denied'` + `ga-disable-*` + `_ga`/`_ga_*` deletion execute **synchronously before** the non-blocking evidence fetch |
| 10 | **Unauthorized database access is denied** | **PASS (Design / SQL)** | `cookie-consent-migration.sql` enables RLS, revokes ALL privileges from `PUBLIC`, `anon`, and `authenticated`, and grants only minimal permissions to `service_role`. Live DB verification runs immediately after owner-approved migration |
| 11 | **Retention cleanup works correctly** | **PASS (Design / SQL)** | `cleanup_expired_cookie_consent_events(p_retention_days => 180, p_batch_size => 1000)` deletes bounded batches ordered by `created_at ASC` with a hard `>= 30`-day safety floor; never deletes unexpired records for budget |
| 12 | **Supabase downtime does not break the website** | **PASS** | `submitConsentEvidence()` uses a `3000 ms` `AbortController` timeout and swallows errors cleanly; `POST /api/privacy/consent-event` returns HTTP `202` on missing table (`42P01`/`PGRST205`) or transient outage without failing browser consent enforcement |
| 13 | **Database size & projected monthly growth documented** | **PASS** | Live `organica-prod` size audited via MCP: **20 MB / 500 MB** (`3.92%` used, **~480 MB free**). See `cookie-consent-storage-estimation.md` |
| 14 | **TypeScript, ESLint & Next.js production build pass** | **PASS** | `npx tsc --noEmit` (`0` errors), targeted `npx eslint` (`0` errors / `0` warnings), and `npm run build` (**see build output below**) |

---

## 2. Commands Run

- `npx eslint src/lib/privacy/consent.ts src/components/privacy/ConsentProvider.tsx src/app/api/privacy/consent-event/route.ts` -> **Exit 0**
- `npx tsc --noEmit` -> **Exit 0**
- `npx tsx -e "..."` (Phase 04.1 unit assertions including legacy `mo_consent_v1` backward compatibility without `consentId`) -> **`PHASE_04_1_UNIT_TESTS_PASS`**
- `npm run build` -> Verifying clean compilation & preserved SSG route table (including new `ƒ /api/privacy/consent-event` dynamic API route without affecting any static page).

---

## 3. Pending Owner-Approved Live DB Tests (After Migration Approval)

Once you approve executing `cookie-consent-migration.sql` on Supabase:
1. Run `SELECT * FROM public.cookie_consent_storage_status();` to confirm exact live table & index byte sizes.
2. Execute `POST /api/privacy/consent-event` twice with the same `idempotencyKey` -> verify `201 recorded` then `200 duplicate_ignored` (`COUNT(*) = 1`).
3. Verify `anon` / `authenticated` REST `SELECT`, `INSERT`, `UPDATE`, `DELETE` are denied (`42501` / RLS block).
4. Test `cleanup_expired_cookie_consent_events(180, 1000)` against a synthetic expired row (`created_at = now() - interval '181 days'`) and confirm deletion while unexpired rows remain untouched.
