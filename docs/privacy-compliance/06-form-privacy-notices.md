# 06 — Form Privacy Notices & User Transparency

All public data-collection forms now display a clear, localized privacy notice (`src/components/privacy/FormPrivacyNotice.tsx`) linked directly to `/organica/privacy-policy`, without forcing marketing opt-in to submit orders or inquiries.

| Form / Component | File | Purpose & Legal Basis | Marketing Consent |
|---|---|---|---|
| Contact Page Form | `src/app/[lang]/contact/ContactClient.tsx` | Pre-contractual inquiry response (`FormPrivacyNotice variant="inquiry"`) + `ConsentGatedMap` for Google Maps embed | Not requested (no bundled opt-in) |
| Homepage RFQ Form | `src/components/sections/RFQSection.tsx` | Wholesale quotation request (`FormPrivacyNotice variant="inquiry"`) | Not requested |
| Wholesale Product Quote Form | `src/components/shop/WholesaleQuoteForm.tsx` | Product-specific B2B quote (`FormPrivacyNotice variant="inquiry"`) | Not requested |
| Free Sample Request Form | `src/app/[lang]/organica/free-sample/FreeSampleForm.tsx` | Sample kit evaluation (`FormPrivacyNotice variant="inquiry"`) | Not requested |
| Shop Checkout Form | `src/app/[lang]/checkout/CheckoutClient.tsx` | Order fulfillment, shipping & Stripe/PayPal payment (`FormPrivacyNotice variant="order"`). Also fixed broken `/terms-conditions` & `/privacy-policy` links to point to `/organica/terms-conditions` & `/organica/privacy-policy` via `getLocalizedHref` | Not requested |
| Footer Newsletter Form | `src/components/common/Footer.tsx` | Optional marketing updates | Explicit **unchecked** consent checkbox linked to Privacy Policy (Note: newsletter currently displays confirmation UI only and does not yet persist emails to a backend list — documented for owner review) |
