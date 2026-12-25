# 07 — Morocco CNDP & Law No. 09-08 Readiness

> **Disclaimer:** This document summarizes technical and website readiness measures implemented for ORGANICA GROUP (SARL AU) with respect to Moroccan Law No. 09-08 (*Loi n° 09-08 relative à la protection des personnes physiques à l'égard du traitement des données à caractère personnel*) and CNDP guidance. It does **not** constitute formal legal advice and does **not** replace formal filings with the CNDP (`www.cndp.ma`).

## 1. Technical & Informational Measures Implemented on Website

- **Transparent Information Notice (Art. 5, Law 09-08):** Upgraded Privacy Policy in EN/FR/AR explicitly identifies the data controller (`ORGANICA GROUP`, SARL AU, RC `97533` Marrakech, ICE `002289651000045`, registered office Sidi Ghanem Marrakech), purposes, data recipients, retention periods, and data subject rights.
- **Explicit Prior Consent (Art. 4, Law 09-08):** Optional cookies, Google Analytics 4, Vercel Analytics, embedded Google Maps, and newsletter subscription require explicit, unbundled, opt-in consent.
- **Data Subject Rights Workflow (Arts. 7–9, Law 09-08):** Access, rectification, deletion, objection, and consent withdrawal instructions are published clearly with direct contact (`contact@moroccanorganica.com`, `+212 648-273228`) and a permanent Footer **Manage Cookies** center.
- **Data Security & Confidentiality (Arts. 23–24, Law 09-08):** HTTPS/TLS, Supabase RLS deny-all on customer/order tables, tokenized Stripe/PayPal payments, and newly enforced `ADMIN` role checks on `/api/admin/orders`, `/api/admin/customers`, and `/api/admin/orders/[id]`.
- **Form-Level Notices:** All public inquiry, sample, quote, and checkout forms link directly to the Privacy Policy.

## 2. Administrative Actions Required by Owner / Moroccan Legal Counsel (Not Executed Automatically)

1. **CNDP Prior Declarations / Authorizations (Arts. 12–13, Law 09-08):** Confirm with Moroccan legal counsel and file the appropriate CNDP declarations (e.g., customer/order management, B2B CRM/prospection, website contact forms) via `www.cndp.ma`.
2. **Cross-Border Transfer Authorization (Arts. 43–44, Law 09-08):** Because Supabase (EU Central — Frankfurt, Germany), Vercel (US/Global Edge), Stripe, PayPal, and Google Analytics involve international transfers outside Morocco, verify adequacy status (EU/EEA is recognized by CNDP; US processors may require formal CNDP transfer authorization or standard contractual guarantees).
3. **Publication of CNDP Receipt Numbers:** Once obtained from CNDP, add the official receipt/authorization numbers (`N° de récépissé / d'autorisation CNDP`) to `/organica/privacy-policy` and public forms.
4. **Internal Rights-Request SOP:** Designate an internal person responsible for responding to `contact@moroccanorganica.com` access/deletion requests within statutory timelines.
