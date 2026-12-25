# 12 — Phase 04 Production Release Checklist

**Branch:** `feat/phase-04-privacy-compliance`  
**Deployment Status:** Ready for **Owner Review on Vercel Preview** — **NOT YET deployed to Production (`main`)**

---

## 1. Completed Technical & Compliance Gates

- [x] Official company data verified from `modele j organica group.pdf` (Page 1) — zero fabricated fields, zero exposed private personal data.
- [x] Complete real cookie, `localStorage`, `sessionStorage`, and third-party script inventory documented (`02-cookie-and-tracking-inventory.csv`).
- [x] Custom lightweight Cookie Consent Banner & Preferences Center built in EN, FR, and AR (with RTL), zero dark patterns, keyboard accessible.
- [x] Google Consent Mode V2 (**Basic Consent Mode**) implemented: default `denied` for `ad_storage`, `analytics_storage`, `ad_user_data`, `ad_personalization`; zero GA4 or Vercel Analytics requests before opt-in; immediate stop + `_ga`/`_ga_*` deletion on withdrawal.
- [x] Embedded Google Maps on `/contact` gated behind Functional consent or manual click (`ConsentGatedMap`).
- [x] Optional `MarketingModal` localStorage & `BlogPostViewTracker` sessionStorage gated behind Functional / Analytics consent respectively.
- [x] Upgraded `/organica/privacy-policy` and `/organica/terms-conditions` (EN/FR/AR + `revalidate = 2592000`).
- [x] Created `/organica/cookie-policy`, `/organica/legal-notice`, and `/organica/return-refund-policy` (EN/FR/AR + `revalidate = 2592000`) and added them to `src/app/sitemap.ts`.
- [x] Preserved `/organica/delivery-information` intact without inventing shipping rates or free shipping guarantees.
- [x] Added localized privacy notices to Contact, RFQ, Wholesale Quote, Free Sample, Checkout (also fixed broken checkout legal links), and Footer Newsletter (with unchecked consent checkbox).
- [x] Reorganized Footer Legal & Customer Support navigation with permanent **Manage Cookies** triggers.
- [x] Remediated **CRITICAL** missing authentication on `GET /api/admin/orders` and added `ADMIN` role enforcement on `/api/admin/customers` and `/api/admin/orders/[id]`.
- [x] `npx tsc --noEmit`, `npm run lint`, and `npm run build` verification (see `11-testing-and-verification-report.md`).
- [x] Local production browser verification & Vercel Preview deployment verification (see `11-testing-and-verification-report.md`).

---

## 2. Owner Sign-Off Items Required Before Production Merge (`main`)

1. **Review Vercel Preview URL** across EN, FR, and AR (Desktop + Mobile) — test Cookie Banner, Preferences Center, Footer Legal links, all 6 Legal Pages, and Checkout flow.
2. **Confirm Company Details (Page 2 / Missing Fields):**
   - Confirm whether Legal Representative (*Gérant*) full name from Page 2 of Modèle J should be listed on `/organica/legal-notice` (no private address or CIN).
   - Confirm whether to update Footer copyright label from `Organica Group LTD` to `ORGANICA GROUP (SARL AU)`.
3. **Confirm Legal / Regulatory Filings:**
   - Have Moroccan legal counsel review the Privacy Policy, Terms & Conditions, and Return & Refund Policy, and advise on CNDP Law 09-08 declarations/transfer authorizations (`www.cndp.ma`).
   - Confirm if any retail return-window days or fees should be added to Return & Refund Policy before ever touching Product structured data.
4. **Confirm GA4 Property Settings:**
   - Verify `NEXT_PUBLIC_GA_ID` is set in Vercel Production environment variables and GA4 retention/signals settings align with Consent Mode V2.
5. **Authorize Production Release:**
   - Once approved, merge `feat/phase-04-privacy-compliance` into `main` to deploy to `https://www.moroccanorganica.com/` (this will immediately activate the privacy system AND close the live `GET /api/admin/orders` authentication gap!).
