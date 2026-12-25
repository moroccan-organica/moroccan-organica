"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, SlidersHorizontal, Mail, Phone, Building2 } from "lucide-react";
import InnerHero from "@/components/common/InnerHero";
import { useConsent } from "@/components/privacy/ConsentProvider";
import { getLocalizedHref } from "@/lib/utils";

interface PrivacyPolicyClientProps {
    lang: string;
}

interface PolicySection {
    id: string;
    title: string;
    paragraphs?: string[];
    bullets?: string[];
    showCookieButton?: boolean;
}

interface PrivacyLocaleContent {
    heroTitle: string;
    heroDesc: string;
    breadcrumbCurrent: string;
    lastUpdatedLabel: string;
    lastUpdatedValue: string;
    intro: string;
    controllerCardTitle: string;
    controllerRows: { label: string; value: string }[];
    manageCookiesBtn: string;
    cookiePolicyLinkLabel: string;
    legalNoticeLinkLabel: string;
    sections: PolicySection[];
}

const CONTENT: Record<"en" | "fr" | "ar", PrivacyLocaleContent> = {
    en: {
        heroTitle: "Privacy Policy",
        heroDesc: "How ORGANICA GROUP (SARL AU) collects, uses, safeguards, and respects your personal data on moroccanorganica.com.",
        breadcrumbCurrent: "Privacy Policy",
        lastUpdatedLabel: "Last updated",
        lastUpdatedValue: "December 25, 2026",
        intro: "ORGANICA GROUP, operating the website moroccanorganica.com (\"Moroccan Organica\", \"we\", \"us\", or \"our\"), is committed to protecting the confidentiality, integrity, and security of the personal information entrusted to us by our retail customers, B2B wholesale buyers, private-label partners, and website visitors.",
        controllerCardTitle: "Data Controller Identity",
        controllerRows: [
            { label: "Legal Entity", value: "ORGANICA GROUP — Société à Responsabilité Limitée à Associé Unique (SARL AU)" },
            { label: "Commercial Register (RC)", value: "RC 97533 — Commercial Court of Marrakech (Tribunal de commerce Marrakech)" },
            { label: "ICE", value: "002289651000045" },
            { label: "Registered Office (Siège Social)", value: "LOT 377 N°3/6 1ER ETAGE ZONE INDUSTRIEL SIDI GHANEM MARRAKECH, Marrakech, Kingdom of Morocco" },
            { label: "Operational / Commercial Address", value: "JW8W+XC8, Rue El Bayrouni, Marrakech 40150, Morocco" },
            { label: "Privacy Contact", value: "contact@moroccanorganica.com | +212 648-273228" },
        ],
        manageCookiesBtn: "Manage Cookie Preferences",
        cookiePolicyLinkLabel: "View Full Cookie Policy",
        legalNoticeLinkLabel: "View Legal Notice",
        sections: [
            {
                id: "scope",
                title: "1. Scope & Applicability",
                paragraphs: [
                    "This Privacy Policy applies to all personal data collected through https://www.moroccanorganica.com (in English, French, and Arabic), including our online Shop, wholesale quotation and private-label request forms, free sample requests, customer support inquiries, email communications, and order fulfillment workflows.",
                    "Our primary legal framework is Moroccan Law No. 09-08 on the protection of individuals with regard to the processing of personal data, overseen by the Commission Nationale de contrôle de la protection des Données à caractère Personnel (CNDP). Where we serve customers located in the European Economic Area (EEA), the United Kingdom, or other jurisdictions with mandatory data protection statutes, we also apply the principles of the EU General Data Protection Regulation (GDPR) and equivalent international standards.",
                ],
            },
            {
                id: "data-collected",
                title: "2. Categories of Personal Data We Collect",
                paragraphs: ["We collect only the personal data strictly relevant to your interaction with us:"],
                bullets: [
                    "Identification & Contact Data: first name, last name, company or brand name, email address, phone/WhatsApp number, and preferred language.",
                    "Order & Shipping Data: delivery street address, city, state/province, postal code, country, ordered products, quantities, order notes, order reference, and invoice records.",
                    "Commercial Inquiry & Sample Data: requested bulk volumes, target destination country, product interest, and project details submitted via Contact, Wholesale Quote, RFQ, or Free Sample forms.",
                    "Payment Metadata: payment status, payment method (Stripe card checkout, PayPal, or B2B bank wire), transaction identifiers, and billing confirmations. We NEVER collect, process, or store raw credit/debit card numbers or CVV codes on Moroccan Organica servers.",
                    "Technical & Security Data: anti-bot verification signals (Cloudflare Turnstile) on forms, server security logs, and—only if you explicitly grant Analytics consent—aggregated browsing and performance metrics via Google Analytics 4 and Vercel Analytics.",
                ],
            },
            {
                id: "collection-methods",
                title: "3. How We Collect Your Information",
                bullets: [
                    "Directly from you when you submit an order on our Shop, request a wholesale quote or private-label consultation, request a sample, subscribe to our newsletter, or contact us by email, phone, or WhatsApp.",
                    "Automatically through strictly necessary storage required to keep your shopping cart and checkout working properly.",
                    "Through optional analytics or functional technologies ONLY after you provide explicit, informed consent via our Cookie Preferences Center.",
                ],
            },
            {
                id: "purposes",
                title: "4. Purposes of Processing",
                bullets: [
                    "Order Fulfillment: processing Shop purchases, preparing shipments, coordinating with international couriers, and providing tracking numbers.",
                    "B2B & Wholesale Inquiries: preparing proforma invoices, wholesale quotations, sample shipments, and private-label manufacturing proposals.",
                    "Payment Processing & Fraud Prevention: facilitating secure payments through Stripe, PayPal, or bank transfer and protecting forms against automated spam.",
                    "Customer Support: answering pre-sales, delivery, quality, and after-sales inquiries.",
                    "Legal, Tax & Export Compliance: maintaining commercial invoices, export declarations, and statutory accounting records under Moroccan commercial and tax law.",
                    "Website Analytics & Improvement (Consent-Based Only): understanding aggregated page visits and site speed only if you opt in to Analytics cookies.",
                    "Marketing Communications (Opt-In Only): sending promotional updates only when you explicitly subscribe and opt in.",
                ],
            },
            {
                id: "legal-bases",
                title: "5. Legal Bases for Processing",
                bullets: [
                    "Performance of a Contract or Pre-Contractual Steps: processing Shop orders, delivery details, wholesale quotes, and sample requests initiated at your request.",
                    "Compliance with Legal Obligations: retaining invoices, tax records, and export documentation required by Moroccan law, as well as maintaining minimal pseudonymous consent evidence (legal compliance & accountability under Law 09-08 and GDPR Art. 5(2) / 7(1)).",
                    "Your Explicit Consent: loading optional Functional cookies/embeds (such as embedded Google Maps), Analytics tracking (Google Analytics 4, Vercel Analytics), and sending optional newsletter communications. You may withdraw consent at any time.",
                    "Legitimate Interests: maintaining platform security, preventing bot/spam abuse via Cloudflare Turnstile, and protecting the integrity of our infrastructure, balanced against your rights and freedoms.",
                ],
            },
            {
                id: "payments",
                title: "6. Payment Processing & Financial Security",
                paragraphs: [
                    "Online Shop orders can be paid securely via Stripe (credit/debit cards) or PayPal. Wholesale and bulk export orders may also be settled via international bank wire transfer according to proforma invoice instructions.",
                    "Card payments are tokenized and processed directly by Stripe, Inc. (PCI-DSS Level 1 certified) and PayPal. Moroccan Organica never receives or stores your complete payment card number, expiration date, or security code (CVC).",
                ],
            },
            {
                id: "processors",
                title: "7. Service Providers & Data Recipients",
                paragraphs: [
                    "We do not sell, rent, or trade your personal data to third parties. We share personal data strictly on a need-to-know basis with vetted infrastructure, payment, security, and logistics providers:",
                ],
                bullets: [
                    "Vercel Inc. — Website hosting, global edge delivery, and (only with Analytics consent) aggregated Web Analytics & Speed Insights.",
                    "Supabase Inc. — Managed PostgreSQL database hosting (Primary region: EU Central — Frankfurt, Germany) storing product catalog and order records with Row-Level Security enabled.",
                    "Stripe, Inc. & PayPal Holdings, Inc. — Secure online payment processing and fraud screening on Checkout.",
                    "Cloudflare, Inc. — Cloudflare Turnstile bot and spam protection on public inquiry forms.",
                    "Google LLC — Google Analytics 4 (strictly gated behind Analytics consent under Google Consent Mode V2 Basic Mode) and optional embedded Google Maps on the Contact page (gated behind Functional consent or manual click).",
                    "Email & Logistics Partners — SMTP mail delivery infrastructure and international export carriers (such as DHL Express, FedEx, UPS, Aramex, EMS, or nominated freight forwarders) strictly to deliver your messages and shipments.",
                ],
            },
            {
                id: "transfers",
                title: "8. International Data Transfers",
                paragraphs: [
                    "Because ORGANICA GROUP operates from Marrakech, Morocco and serves international buyers worldwide using global cloud infrastructure (including the European Union and the United States), your personal data may be processed outside your country of residence.",
                    "Where international transfers occur, we rely on encrypted transport (HTTPS/TLS), reputable cloud and payment processors implementing appropriate contractual and technical safeguards (such as Standard Contractual Clauses or equivalent frameworks), and strict data minimization. Note that for formal CNDP cross-border transfer registrations under Moroccan Law 09-08, ORGANICA GROUP maintains internal compliance governance subject to ongoing legal review.",
                ],
            },
            {
                id: "retention",
                title: "9. Data Retention Periods",
                bullets: [
                    "Order, Invoice & Export Accounting Records: retained for up to 10 years in accordance with Moroccan commercial and tax retention requirements.",
                    "Customer Support & B2B Quotation Inquiries: retained for up to 3 years from the last active correspondence, unless converted into an active commercial relationship.",
                    "Cookie Consent Preferences (mo_consent_v1) & Server Evidence Log: browser cookie stored for 180 days (6 months). Explicit consent decisions and changes are also recorded server-side using a random pseudonymous UUID (no IP address, email, name, or browsing history) for a provisional 180-day retention period pending final legal validation.",
                    "Analytics Cookies (_ga, _ga_*): only created if you grant Analytics consent; browser cookie lifetime is capped at 180 days (6 months, cookie_update: false) to align with CNDP Deliberation No. D-939-2025, and cookies are deleted immediately upon withdrawal. Server-side GA4 event retention is configured separately in GA4 Admin.",
                    "Newsletter Subscriptions: retained until you unsubscribe or request deletion.",
                ],
            },
            {
                id: "security",
                title: "10. Security Measures",
                paragraphs: [
                    "We implement technical and organizational safeguards designed to protect personal data against unauthorized access, alteration, disclosure, or destruction, including HTTPS/TLS encryption in transit, PostgreSQL Row-Level Security (RLS) denying public API access to customer and order tables, role-based administrative authentication with bcrypt password hashing and HttpOnly session cookies, tokenized third-party payment processing, and anti-bot verification on public forms.",
                ],
            },
            {
                id: "cookies",
                title: "11. Cookies, Browser Storage & Google Consent Mode V2",
                paragraphs: [
                    "We operate a strict prior-consent model. No Google Analytics script or optional tracking cookie is loaded before you actively accept Analytics cookies. We implement Google Consent Mode V2 (Basic Mode), initializing ad_storage, analytics_storage, ad_user_data, and ad_personalization to \"denied\" by default.",
                    "You can review every cookie and browser storage key used on our site in our Cookie Policy, and you can modify or withdraw your choices at any time using the button below or the permanent \"Manage Cookies\" link in the website footer.",
                ],
                showCookieButton: true,
            },
            {
                id: "rights",
                title: "12. Your Privacy Rights",
                paragraphs: [
                    "Under Moroccan Law No. 09-08 (Articles 7 to 9) and, where applicable, the EU/UK GDPR, you have the right to:",
                ],
                bullets: [
                    "Access: request confirmation of whether we process your personal data and obtain a copy.",
                    "Rectification: request correction of inaccurate or incomplete personal information.",
                    "Erasure / Deletion: request deletion of your personal data where no overriding legal or accounting retention obligation applies.",
                    "Objection & Restriction: object to processing based on legitimate interests or direct marketing, and request restriction of processing in applicable circumstances.",
                    "Withdraw Consent: withdraw your cookie or marketing consent at any time without affecting the lawfulness of prior processing.",
                    "Data Portability (where applicable under GDPR): receive personal data you provided in a structured, commonly used format.",
                ],
            },
            {
                id: "marketing",
                title: "13. Marketing & Newsletter Communications",
                paragraphs: [
                    "Marketing newsletters are strictly optional and never required to place an order or submit a wholesale inquiry. You may opt out at any time by emailing contact@moroccanorganica.com or using any unsubscribe instruction in our communications.",
                ],
            },
            {
                id: "children",
                title: "14. Children's Privacy",
                paragraphs: [
                    "Our website, B2B wholesale services, and online Shop are intended for business buyers and adults aged 18 and over. We do not knowingly collect personal data from children under 16. If you believe a minor has submitted personal information to us, please contact us immediately so we can delete it.",
                ],
            },
            {
                id: "external-links",
                title: "15. External Links & WhatsApp",
                paragraphs: [
                    "Our website includes external links to third-party platforms such as WhatsApp (wa.me), social media channels (Facebook, Instagram, LinkedIn, Pinterest, TikTok, X), Google Maps, and Google Play. Clicking an external link takes you outside moroccanorganica.com, where the respective provider's privacy policy governs your interaction. We do not embed hidden WhatsApp tracking scripts on our pages.",
                ],
            },
            {
                id: "supervisory",
                title: "16. Supervisory Authority & Complaints",
                paragraphs: [
                    "If you believe your data protection rights have not been respected, please contact us first so we can resolve your request promptly. You also have the right to lodge a complaint with the Moroccan National Control Commission for the Protection of Personal Data (CNDP — www.cndp.ma) or, if you reside in the EEA or the United Kingdom, with your local data protection supervisory authority.",
                ],
            },
            {
                id: "updates",
                title: "17. Changes to This Privacy Policy",
                paragraphs: [
                    "We may update this Privacy Policy periodically to reflect legal, technical, or operational developments. The revision date at the top of this page indicates when it was last updated. Material changes to cookie processing will also update our consent policy version and prompt you to review your choices.",
                ],
            },
            {
                id: "contact",
                title: "18. How to Exercise Your Rights & Contact Us",
                paragraphs: [
                    "To exercise your data protection rights or ask any privacy question, please contact ORGANICA GROUP (SARL AU) by email at contact@moroccanorganica.com (for order-related matters: orders@moroccanorganica.com), by phone at +212 648-273228, or by post at LOT 377 N°3/6 1ER ETAGE ZONE INDUSTRIEL SIDI GHANEM MARRAKECH, Marrakech, Morocco. We aim to acknowledge and respond to verified requests within 30 calendar days.",
                ],
            },
        ],
    },
    fr: {
        heroTitle: "Politique de confidentialité",
        heroDesc: "Comment ORGANICA GROUP (SARL AU) collecte, utilise et protège vos données personnelles sur moroccanorganica.com.",
        breadcrumbCurrent: "Politique de confidentialité",
        lastUpdatedLabel: "Dernière mise à jour",
        lastUpdatedValue: "25 décembre 2026",
        intro: "ORGANICA GROUP, éditeur du site moroccanorganica.com (« Moroccan Organica », « nous »), s'engage à protéger la confidentialité, l'intégrité et la sécurité des données personnelles confiées par ses clients particuliers, acheteurs professionnels B2B, partenaires marque blanche et visiteurs.",
        controllerCardTitle: "Identité du responsable de traitement",
        controllerRows: [
            { label: "Raison sociale", value: "ORGANICA GROUP — Société à Responsabilité Limitée à Associé Unique (SARL AU)" },
            { label: "Registre du Commerce (RC)", value: "RC 97533 — Tribunal de commerce de Marrakech" },
            { label: "ICE", value: "002289651000045" },
            { label: "Siège social (officiel)", value: "LOT 377 N°3/6 1ER ETAGE ZONE INDUSTRIEL SIDI GHANEM MARRAKECH, Marrakech, Royaume du Maroc" },
            { label: "Adresse opérationnelle / commerciale", value: "JW8W+XC8, Rue El Bayrouni, Marrakech 40150, Maroc" },
            { label: "Contact confidentialité", value: "contact@moroccanorganica.com | +212 648-273228" },
        ],
        manageCookiesBtn: "Gérer mes préférences de cookies",
        cookiePolicyLinkLabel: "Consulter la Politique de cookies",
        legalNoticeLinkLabel: "Consulter les Mentions légales",
        sections: [
            {
                id: "scope",
                title: "1. Champ d'application et cadre juridique",
                paragraphs: [
                    "La présente Politique de confidentialité s'applique à l'ensemble des données personnelles collectées via https://www.moroccanorganica.com (en anglais, français et arabe), y compris notre boutique en ligne, nos formulaires de devis grossiste et marque blanche, nos demandes d'échantillons gratuits, le support client et le traitement des commandes.",
                    "Nos traitements relèvent principalement de la loi marocaine n° 09-08 relative à la protection des personnes physiques à l'égard du traitement des données à caractère personnel, placée sous le contrôle de la CNDP. Pour les clients situés dans l'Espace économique européen (EEE) ou au Royaume-Uni, nous appliquons également les principes du Règlement Général sur la Protection des Données (RGPD).",
                ],
            },
            {
                id: "data-collected",
                title: "2. Catégories de données personnelles collectées",
                paragraphs: ["Nous collectons uniquement les données strictement nécessaires à nos échanges :"],
                bullets: [
                    "Données d'identification et de contact : prénom, nom, nom de société ou de marque, adresse e-mail, numéro de téléphone/WhatsApp et langue préférée.",
                    "Données de commande et de livraison : adresse postale, ville, région, code postal, pays, articles commandés, quantités, notes de commande et factures.",
                    "Demandes commerciales B2B : volumes souhaités, pays de destination, produits ciblés et informations transmises via nos formulaires Contact, Devis Grossiste, RFQ ou Échantillon gratuit.",
                    "Informations de paiement : statut du paiement, mode choisi (Stripe, PayPal ou virement bancaire) et référence de transaction. Nous ne collectons ni ne stockons JAMAIS vos numéros complets de carte bancaire ou codes CVC sur nos serveurs.",
                    "Données techniques et de sécurité : vérification anti-robot Cloudflare Turnstile sur les formulaires, journaux techniques et—uniquement après votre consentement Analytique—statistiques agrégées de fréquentation via Google Analytics 4 et Vercel Analytics.",
                ],
            },
            {
                id: "collection-methods",
                title: "3. Modalités de collecte",
                bullets: [
                    "Directement auprès de vous lors d'une commande, d'une demande de devis, d'échantillon, d'inscription à la newsletter ou d'un échange par e-mail, téléphone ou WhatsApp.",
                    "Automatiquement via les mécanismes techniques strictement nécessaires au fonctionnement du panier et du tunnel de commande.",
                    "Via les technologies optionnelles (fonctionnelles ou analytiques) UNIQUEMENT après votre accord explicite dans notre centre de préférences.",
                ],
            },
            {
                id: "purposes",
                title: "4. Finalités des traitements",
                bullets: [
                    "Exécution des commandes en ligne, préparation logistique, expédition internationale et suivi des colis.",
                    "Traitement des demandes B2B, établissement des devis, factures proforma et propositions marque blanche.",
                    "Sécurisation des paiements via Stripe et PayPal et protection des formulaires contre les abus automatisés.",
                    "Gestion du service client et du suivi après-vente.",
                    "Respect des obligations légales, fiscales, comptables et douanières applicables au Maroc.",
                    "Mesure d'audience agrégée et amélioration technique du site (uniquement avec consentement Analytique).",
                    "Envoi de la newsletter commerciale (uniquement sur inscription explicite).",
                ],
            },
            {
                id: "legal-bases",
                title: "5. Bases légales",
                bullets: [
                    "Exécution d'un contrat ou de mesures précontractuelles (commandes, devis, échantillons).",
                    "Obligation légale : conservation des factures et pièces comptables/exportation, et tenue de preuves minimales pseudonymisées de consentement (principe de responsabilité au titre de la loi 09-08 et du RGPD art. 5(2) / 7(1)).",
                    "Consentement explicite (cookies fonctionnels, carte Google Maps intégrée, Google Analytics 4, Vercel Analytics et newsletter). Retirable à tout moment.",
                    "Intérêt légitime (sécurité de la plateforme, prévention du spam via Cloudflare Turnstile).",
                ],
            },
            {
                id: "payments",
                title: "6. Sécurité des paiements",
                paragraphs: [
                    "Les commandes de la boutique en ligne sont réglées de façon sécurisée via Stripe (carte bancaire) ou PayPal. Les commandes en gros B2B peuvent également être réglées par virement bancaire international selon facture proforma.",
                    "Les paiements par carte sont traités et tokenisés directement par Stripe, Inc. (certifié PCI-DSS niveau 1) et PayPal. ORGANICA GROUP n'a jamais accès à votre numéro complet de carte bancaire ni à votre cryptogramme.",
                ],
            },
            {
                id: "processors",
                title: "7. Prestataires et sous-traitants",
                paragraphs: [
                    "Nous ne vendons, ne louons et n'échangeons jamais vos données personnelles. Les données sont partagées uniquement avec les prestataires techniques et logistiques strictement nécessaires :",
                ],
                bullets: [
                    "Vercel Inc. — Hébergement web, distribution CDN et (uniquement après consentement Analytique) Vercel Web Analytics & Speed Insights.",
                    "Supabase Inc. — Base de données PostgreSQL hébergée en Union européenne (Francfort, Allemagne) avec Row-Level Security activée.",
                    "Stripe, Inc. & PayPal — Traitement sécurisé des paiements en ligne.",
                    "Cloudflare, Inc. — Protection anti-spam Cloudflare Turnstile sur les formulaires.",
                    "Google LLC — Google Analytics 4 (strictement conditionné au consentement Analytique sous Google Consent Mode V2 mode basique) et Google Maps intégré sur la page Contact (conditionné au consentement Fonctionnel ou clic manuel).",
                    "Transporteurs internationaux et messagerie — DHL Express, FedEx, UPS, Aramex, EMS ou transitaires et serveur SMTP pour l'acheminement de vos commandes et messages.",
                ],
            },
            {
                id: "transfers",
                title: "8. Transferts internationaux de données",
                paragraphs: [
                    "En raison de notre activité d'exportation depuis Marrakech et de l'utilisation d'infrastructures cloud internationales (notamment dans l'Union européenne et aux États-Unis), certaines données peuvent être traitées hors de votre pays de résidence.",
                    "Ces transferts s'appuient sur le chiffrement en transit (HTTPS/TLS), la minimisation des données et les garanties contractuelles et techniques de nos prestataires. Les démarches administratives applicables auprès de la CNDP au titre de la loi 09-08 font l'objet d'un suivi de conformité dédié par ORGANICA GROUP.",
                ],
            },
            {
                id: "retention",
                title: "9. Durées de conservation",
                bullets: [
                    "Commandes, factures et documents comptables/export : jusqu'à 10 ans conformément aux obligations légales marocaines.",
                    "Demandes de contact et devis B2B : jusqu'à 3 ans après le dernier échange actif.",
                    "Préférences de cookies (mo_consent_v1) et journal de preuve : cookie conservé 180 jours (6 mois) dans votre navigateur. Les décisions explicites sont également enregistrées côté serveur via un identifiant UUID aléatoire pseudonymisé (sans IP, e-mail, nom ni historique de navigation) pendant une durée provisoire de 180 jours en attente de validation juridique.",
                    "Cookies Google Analytics (_ga, _ga_*) : créés uniquement en cas d'acceptation Analytique ; durée de vie navigateur plafonnée à 180 jours (6 mois, cookie_update: false) conformément à la délibération CNDP n° D-939-2025, et supprimés immédiatement en cas de retrait. La conservation serveur GA4 se règle séparément dans GA4 Admin.",
                    "Newsletter : jusqu'à votre désinscription ou demande de suppression.",
                ],
            },
            {
                id: "security",
                title: "10. Mesures de sécurité",
                paragraphs: [
                    "Nous mettons en œuvre des mesures techniques et organisationnelles adaptées : chiffrement HTTPS/TLS, politiques PostgreSQL Row-Level Security (RLS) bloquant l'accès public aux tables clients et commandes, authentification administrateur sécurisée (mots de passe hachés avec bcrypt et cookies de session HttpOnly), paiement tokenisé sans stockage de carte, et protection anti-bot.",
                ],
            },
            {
                id: "cookies",
                title: "11. Cookies et Google Consent Mode V2",
                paragraphs: [
                    "Aucun script Google Analytics ni cookie optionnel n'est chargé avant votre consentement explicite. Nous appliquons Google Consent Mode V2 en mode basique, avec ad_storage, analytics_storage, ad_user_data et ad_personalization initialisés sur « denied » par défaut.",
                    "Vous pouvez modifier ou retirer votre consentement à tout moment via le bouton ci-dessous ou le lien permanent « Gérer les cookies » en pied de page.",
                ],
                showCookieButton: true,
            },
            {
                id: "rights",
                title: "12. Vos droits",
                paragraphs: [
                    "Conformément à la loi marocaine n° 09-08 et, le cas échéant, au RGPD, vous disposez des droits suivants :",
                ],
                bullets: [
                    "Droit d'accès et de confirmation du traitement de vos données.",
                    "Droit de rectification des données inexactes ou incomplètes.",
                    "Droit d'effacement dans les limites permises par nos obligations légales et comptables.",
                    "Droit d'opposition et de limitation du traitement.",
                    "Droit de retirer votre consentement aux cookies ou à la newsletter à tout moment.",
                    "Droit à la portabilité lorsque le RGPD est applicable.",
                ],
            },
            {
                id: "marketing",
                title: "13. Communications marketing",
                paragraphs: [
                    "L'inscription à la newsletter est entièrement facultative et n'est jamais exigée pour commander ou demander un devis. Vous pouvez vous désinscrire à tout moment en écrivant à contact@moroccanorganica.com.",
                ],
            },
            {
                id: "children",
                title: "14. Protection des mineurs",
                paragraphs: [
                    "Nos services s'adressent aux professionnels et aux personnes majeures (18 ans et plus). Nous ne collectons pas sciemment de données auprès de mineurs de moins de 16 ans.",
                ],
            },
            {
                id: "external-links",
                title: "15. Liens externes et WhatsApp",
                paragraphs: [
                    "Le site contient des liens externes vers WhatsApp (wa.me), nos réseaux sociaux, Google Maps et Google Play. Ces services tiers disposent de leurs propres politiques de confidentialité. Aucun script de suivi WhatsApp n'est intégré dans nos pages.",
                ],
            },
            {
                id: "supervisory",
                title: "16. Autorité de contrôle",
                paragraphs: [
                    "En cas de difficulté persistante après nous avoir contactés, vous pouvez saisir la Commission Nationale de contrôle de la protection des Données à caractère Personnel (CNDP — www.cndp.ma) ou, si vous résidez dans l'EEE ou au Royaume-Uni, l'autorité nationale compétente de protection des données.",
                ],
            },
            {
                id: "updates",
                title: "17. Mises à jour de la politique",
                paragraphs: [
                    "Nous pouvons actualiser la présente politique pour refléter toute évolution légale ou technique. La date figurant en haut de cette page indique la dernière révision. Tout changement majeur concernant les cookies entraîne une mise à jour de la version de consentement.",
                ],
            },
            {
                id: "contact",
                title: "18. Exercer vos droits et nous contacter",
                paragraphs: [
                    "Pour toute demande relative à vos données personnelles, écrivez à ORGANICA GROUP (SARL AU) à contact@moroccanorganica.com (commandes : orders@moroccanorganica.com), appelez le +212 648-273228 ou écrivez à LOT 377 N°3/6 1ER ETAGE ZONE INDUSTRIEL SIDI GHANEM MARRAKECH, Marrakech, Maroc. Nous répondons aux demandes vérifiées dans un délai indicatif de 30 jours calendaires.",
                ],
            },
        ],
    },
    ar: {
        heroTitle: "سياسة الخصوصية",
        heroDesc: "كيف تقوم شركة ORGANICA GROUP (SARL AU) بجمع بياناتك الشخصية واستخدامها وحمايتها على موقع moroccanorganica.com.",
        breadcrumbCurrent: "سياسة الخصوصية",
        lastUpdatedLabel: "آخر تحديث",
        lastUpdatedValue: "25 ديسمبر 2026",
        intro: "تلتزم شركة ORGANICA GROUP، المشغّلة لموقع moroccanorganica.com («Moroccan Organica»)، بحماية خصوصية وسرية وأمن المعلومات الشخصية التي يشاركها معنا عملاء المتجر الإلكتروني، ومشترو الجملة B2B، وشركاء العلامة الخاصة، وزوار الموقع.",
        controllerCardTitle: "هوية المسؤول عن معالجة البيانات",
        controllerRows: [
            { label: "الاسم القانوني للشركة", value: "ORGANICA GROUP — شركة ذات مسؤولية محدودة ذات شريك وحيد (SARL AU)" },
            { label: "السجل التجاري (RC)", value: "97533 — المحكمة التجارية بمراكش" },
            { label: "التعريف الموحد للمقاولة (ICE)", value: "002289651000045" },
            { label: "المقر الاجتماعي (الرسمي)", value: "LOT 377 N°3/6 1ER ETAGE ZONE INDUSTRIEL SIDI GHANEM MARRAKECH، مراكش، المملكة المغربية" },
            { label: "العنوان التشغيلي والتجاري", value: "JW8W+XC8، شارع البيروني، مراكش 40150، المغرب" },
            { label: "التواصل بشأن الخصوصية", value: "contact@moroccanorganica.com | +212 648-273228" },
        ],
        manageCookiesBtn: "إدارة تفضيلات ملفات تعريف الارتباط",
        cookiePolicyLinkLabel: "عرض سياسة ملفات تعريف الارتباط",
        legalNoticeLinkLabel: "عرض الإشعار القانوني",
        sections: [
            {
                id: "scope",
                title: "1. النطاق والإطار القانوني",
                paragraphs: [
                    "تنطبق سياسة الخصوصية هذه على جميع البيانات الشخصية التي يتم جمعها عبر موقع https://www.moroccanorganica.com (بالإنجليزية والفرنسية والعربية)، بما في ذلك المتجر الإلكتروني، ونماذج طلبات الجملة والعلامة الخاصة والعينات المجانية، والتواصل مع خدمة العملاء ومعالجة الطلبات.",
                    "تخضع معالجة البيانات أساساً للقانون المغربي رقم 09-08 المتعلق بحماية الأشخاص الذاتيين تجاه معالجة المعطيات ذات الطابع الشخصي تحت إشراف اللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي (CNDP). وبالنسبة للعملاء داخل المنطقة الاقتصادية الأوروبية أو المملكة المتحدة، نراعي أيضاً مبادئ اللائحة الأوروبية لحماية البيانات (GDPR).",
                ],
            },
            {
                id: "data-collected",
                title: "2. فئات البيانات الشخصية التي نجمعها",
                paragraphs: ["نقتصر على جمع البيانات الضرورية فقط للتعامل مع طلبك:"],
                bullets: [
                    "بيانات الهوية والتواصل: الاسم الشخصي والعائلي، اسم الشركة أو العلامة التجارية، البريد الإلكتروني، رقم الهاتف أو واتساب، واللغة المفضلة.",
                    "بيانات الطلب والشحن: عنوان التوصيل، المدينة، الولاية أو الجهة، الرمز البريدي، البلد، المنتجات والكميات المطلوبة، وملاحظات الطلب والفواتير.",
                    "بيانات الاستفسارات التجارية والعينات: الكميات المطلوبة بالجملة، بلد الوجهة، المنتجات المختارة وتفاصيل مشروعك في نماذج الاتصال أو عرض السعر أو العينة المجانية.",
                    "بيانات الدفع المرجعية: حالة الدفع ووسيلة الدفع (Stripe أو PayPal أو التحويل البنكي) ومعرّف المعاملة. لا نجمع ولا نخزن أبداً أرقام البطاقات البنكية الكاملة أو رموز الأمان (CVC) على خوادمنا.",
                    "البيانات التقنية والأمنية: التحقق ضد البريد العشوائي عبر Cloudflare Turnstile في النماذج، وسجلات الأمان، وإحصاءات الأداء المجمّعة عبر Google Analytics 4 وVercel Analytics فقط بعد موافقتك الصريحة على التحليلات.",
                ],
            },
            {
                id: "collection-methods",
                title: "3. كيف نجمع بياناتك",
                bullets: [
                    "مباشرة منك عند إتمام طلب في المتجر أو إرسال طلب عرض سعر أو عينة أو الاشتراك في النشرة البريدية أو مراسلتنا عبر البريد الإلكتروني أو الهاتف أو واتساب.",
                    "تلقائياً عبر التخزين الضروري لتشغيل سلة التسوق وإتمام الدفع بأمان.",
                    "عبر ملفات تعريف الارتباط الاختيارية (الوظيفية أو التحليلية) فقط بعد منح موافقتك الصريحة في مركز تفضيلات ملفات تعريف الارتباط.",
                ],
            },
            {
                id: "purposes",
                title: "4. أغراض معالجة البيانات",
                bullets: [
                    "تنفيذ طلبات المتجر، وتجهيز الشحنات، والتنسيق مع شركات النقل الدولي، وتزويدك برقم التتبع.",
                    "الرد على استفسارات الجملة وإعداد عروض الأسعار والفواتير المبدئية ومشاريع العلامة الخاصة.",
                    "معالجة المدفوعات الآمنة عبر Stripe وPayPal وحماية النماذج من الاستخدام الآلي العشوائي.",
                    "تقديم الدعم وخدمة ما بعد البيع.",
                    "الامتثال للالتزامات القانونية والضريبية والمحاسبية والجمركية المعمول بها في المغرب.",
                    "قياس الأداء وتحسين تجربة التصفح (فقط في حال موافقتك على ملفات التحليلات).",
                    "إرسال النشرة الإخبارية والعروض (فقط في حال اشتراكك الاختياري).",
                ],
            },
            {
                id: "legal-bases",
                title: "5. الأسس القانونية للمعالجة",
                bullets: [
                    "تنفيذ عقد أو إجراءات ما قبل التعاقد (الطلبات، عروض الأسعار، طلبات العينات).",
                    "الامتثال لالتزام قانوني: حفظ الفواتير والوثائق المحاسبية والتصديرية، والاحتفاظ بأدلة مستعارة مختصرة للموافقة لإثبات الامتثال بموجب القانون 09-08 ومبدأ المساءلة في GDPR.",
                    "موافقتك الصريحة (ملفات الوظائف، خريطة Google المضمّنة، Google Analytics 4، Vercel Analytics، والنشرة البريدية) مع إمكانية سحبها في أي وقت.",
                    "المصلحة المشروعة (أمن الموقع وحماية النماذج من البريد العشوائي عبر Cloudflare Turnstile).",
                ],
            },
            {
                id: "payments",
                title: "6. معالجة المدفوعات وأمن المعاملات المالية",
                paragraphs: [
                    "يمكن سداد طلبات المتجر الإلكتروني بأمان عبر Stripe (بطاقات الائتمان والخصم) أو PayPal، كما يمكن سداد طلبات الجملة عبر التحويل البنكي الدولي وفق الفاتورة المبدئية.",
                    "تتم معالجة بيانات البطاقات وتشفيرها مباشرة لدى Stripe, Inc. (المعتمد وفق PCI-DSS المستوى الأول) وPayPal دون أن تمر أرقام البطاقات الكاملة عبر خوادم Moroccan Organica.",
                ],
            },
            {
                id: "processors",
                title: "7. مزودو الخدمات والجهات المستقبلة للبيانات",
                paragraphs: [
                    "نحن لا نبيع ولا نؤجر ولا نتاجر ببياناتك الشخصية. نشارك البيانات في أضيق نطاق لازم فقط مع مزودين موثوقين لتشغيل الخدمة:",
                ],
                bullets: [
                    "Vercel Inc. — استضافة الموقع وتوزيع المحتوى، و(فقط بعد موافقة التحليلات) قياسات الأداء المجمّعة.",
                    "Supabase Inc. — استضافة قاعدة بيانات PostgreSQL (المنطقة الأساسية: فرانكفورت، الاتحاد الأوروبي) مع تفعيل سياسات الحماية Row-Level Security.",
                    "Stripe, Inc. وPayPal — معالجة المدفوعات الإلكترونية والوقاية من الاحتيال.",
                    "Cloudflare, Inc. — خدمة Cloudflare Turnstile لحماية النماذج من البوتات.",
                    "Google LLC — Google Analytics 4 (لا يُحمَّل إلا بعد موافقة التحليلات ضمن Google Consent Mode V2 الأساسي) وخريطة Google في صفحة الاتصال (بعد موافقة الوظائف أو التفعيل اليدوي).",
                    "شركات الشحن الدولي والبريد الإلكتروني — DHL Express وFedEx وUPS وAramex وEMS ومزود البريد SMTP لإيصال الطلبات والرسائل.",
                ],
            },
            {
                id: "transfers",
                title: "8. نقل البيانات عبر الحدود",
                paragraphs: [
                    "نظراً لعمل ORGANICA GROUP من مراكش وخدمتها لعملاء حول العالم باستخدام بنية سحابية دولية (في الاتحاد الأوروبي والولايات المتحدة)، قد تُعالج بعض البيانات خارج بلد إقامتك.",
                    "نعتمد في ذلك على التشفير أثناء النقل (HTTPS/TLS)، وتقليل البيانات، والضمانات التعاقدية والتقنية لدى مزودي البنية السحابية والدفع، مع متابعة إجراءات الامتثال المعمول بها أمام اللجنة الوطنية CNDP بموجب القانون 09-08.",
                ],
            },
            {
                id: "retention",
                title: "9. مدة الاحتفاظ بالبيانات",
                bullets: [
                    "سجلات الطلبات والفواتير والوثائق المحاسبية والتصديرية: حتى 10 سنوات وفق القوانين التجارية والضريبية المغربية.",
                    "استفسارات التواصل وعروض الأسعار B2B: حتى 3 سنوات من آخر تواصل نشط.",
                    "تفضيلات ملفات تعريف الارتباط (mo_consent_v1) وسجل الإثبات: يُحفظ ملف المتصفح لمدة 180 يوماً (6 أشهر)، كما تُسجَّل قرارات الموافقة الصريحة على الخادم باستخدام معرّف UUID عشوائي مستعار (دون عنوان IP أو بريد إلكتروني أو سجل تصفح) لمدة احتفاظ مؤقتة قدرها 180 يوماً قيد المراجعة القانونية.",
                    "ملفات Google Analytics (_ga, _ga_*): تُنشأ فقط عند قبول التحليلات؛ حُدِّد عمرها في المتصفح بحد أقصى 180 يوماً (6 أشهر، cookie_update: false) اتساقاً مع مداولة CNDP رقم D-939-2025، وتُحذف فوراً عند سحب الموافقة. أما مدة الاحتفاظ بالبيانات على خوادم Google فتُضبط بشكل منفصل داخل GA4 Admin.",
                    "الاشتراك في النشرة البريدية: حتى إلغاء الاشتراك أو طلب الحذف.",
                ],
            },
            {
                id: "security",
                title: "10. التدابير الأمنية",
                paragraphs: [
                    "نطبق إجراءات تقنية وتنظيمية لحماية بياناتك، تشمل التشفير الكامل HTTPS/TLS، وسياسات Row-Level Security في قاعدة البيانات لمنع الوصول العام لبيانات العملاء والطلبات، ومصادقة إدارية مشفرة باستخدام bcrypt وملفات جلسة HttpOnly، ومعالجة دفع آمنة دون تخزين أرقام البطاقات، وحماية النماذج ضد البريد العشوائي.",
                ],
            },
            {
                id: "cookies",
                title: "11. ملفات تعريف الارتباط وGoogle Consent Mode V2",
                paragraphs: [
                    "نعتمد مبدأ الموافقة المسبقة الصارمة؛ فلا يتم تحميل Google Analytics أو أي ملفات اختيارية قبل موافقتك. كما نطبق Google Consent Mode V2 (الوضع الأساسي) بحيث تكون إشارات ad_storage وanalytics_storage وad_user_data وad_personalization مضبوطة على «denied» افتراضياً.",
                    "يمكنك تعديل اختياراتك أو سحب موافقتك في أي وقت عبر الزر أدناه أو عبر رابط «إدارة ملفات تعريف الارتباط» الدائم في تذييل الموقع.",
                ],
                showCookieButton: true,
            },
            {
                id: "rights",
                title: "12. حقوقك المتعلقة بالخصوصية",
                paragraphs: ["بموجب القانون المغربي رقم 09-08 ووفق اللائحة الأوروبية GDPR عند انطباقها، يحق لك:"],
                bullets: [
                    "الحق في الولوج إلى بياناتك الشخصية والحصول على نسخة منها.",
                    "الحق في تصحيح البيانات غير الدقيقة أو غير المكتملة.",
                    "الحق في طلب حذف البيانات متى لم يمنع ذلك التزام قانوني أو محاسبي.",
                    "الحق في الاعتراض على المعالجة أو تقييدها والاعتراض على التسويق المباشر.",
                    "الحق في سحب موافقتك على ملفات تعريف الارتباط أو النشرة البريدية في أي وقت.",
                    "الحق في نقل البيانات عند انطباق GDPR.",
                ],
            },
            {
                id: "marketing",
                title: "13. الاتصالات التسويقية والنشرة البريدية",
                paragraphs: [
                    "الاشتراك في النشرة البريدية اختياري تماماً وغير مطلوب لإجراء طلب أو إرسال استفسار. يمكنك إلغاء الاشتراك في أي وقت بمراسلتنا على contact@moroccanorganica.com.",
                ],
            },
            {
                id: "children",
                title: "14. خصوصية الأطفال",
                paragraphs: [
                    "موقعنا ومتجرنا وخدمات الجملة مخصصة للبالغين (18 عاماً فأكثر) والمهنيين، ولا نجمع عن قصد بيانات شخصية من الأطفال دون سن 16 عاماً.",
                ],
            },
            {
                id: "external-links",
                title: "15. الروابط الخارجية وواتساب",
                paragraphs: [
                    "يحتوي موقعنا على روابط خارجية إلى واتساب (wa.me) ومنصات التواصل الاجتماعي وخرائط Google وGoogle Play. تخضع زيارتك لتلك المنصات لسياسات الخصوصية الخاصة بها، ولا نُدمج أي أكواد تتبع مخفية لواتساب داخل صفحاتنا.",
                ],
            },
            {
                id: "supervisory",
                title: "16. الجهة الرقابية وتقديم الشكاوى",
                paragraphs: [
                    "إذا رأيت أن حقوقك لم تُحترم، يرجى التواصل معنا أولاً لمعالجة طلبك بسرعة. كما يحق لك تقديم شكوى إلى اللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي بالمغرب (CNDP — www.cndp.ma) أو إلى هيئة حماية البيانات المختصة في بلدك داخل المنطقة الاقتصادية الأوروبية أو المملكة المتحدة.",
                ],
            },
            {
                id: "updates",
                title: "17. تحديثات سياسة الخصوصية",
                paragraphs: [
                    "قد نقوم بتحديث هذه السياسة من حين لآخر لمواكبة التطورات القانونية أو التقنية، ويظهر تاريخ آخر تحديث أعلى الصفحة. كما تؤدي أي تغييرات جوهرية في استخدام ملفات تعريف الارتباط إلى تحديث إصدار الموافقة وإعادة عرض خياراتك.",
                ],
            },
            {
                id: "contact",
                title: "18. كيفية ممارسة حقوقك والتواصل معنا",
                paragraphs: [
                    "لممارسة أي من حقوقك أو طرح أي استفسار حول الخصوصية، يمكنك مراسلة ORGANICA GROUP (SARL AU) عبر البريد الإلكتروني contact@moroccanorganica.com (وللطلبات: orders@moroccanorganica.com)، أو الهاتف +212 648-273228، أو البريد إلى LOT 377 N°3/6 1ER ETAGE ZONE INDUSTRIEL SIDI GHANEM MARRAKECH، مراكش، المغرب. نعمل على الرد على الطلبات المتحقق منها خلال 30 يوماً.",
                ],
            },
        ],
    },
};

export default function PrivacyPolicyClient({ lang }: PrivacyPolicyClientProps) {
    const { openPreferences } = useConsent();
    const isAr = lang === "ar";
    const t = CONTENT[(lang as keyof typeof CONTENT)] || CONTENT.en;

    return (
        <div
            className="min-h-screen"
            dir={isAr ? "rtl" : "ltr"}
            style={{
                background:
                    "radial-gradient(ellipse at 0% 0%, rgba(228, 237, 199, 0.45), transparent 45%), linear-gradient(180deg, #FAFBF0 0%, #F4F7E8 100%)",
            }}
        >
            <InnerHero
                title={t.heroTitle}
                description={t.heroDesc}
                breadcrumbs={[
                    {
                        label: isAr ? "الصفحة الرئيسية" : lang === "fr" ? "Accueil" : "Home",
                        href: getLocalizedHref("/", lang),
                    },
                    { label: t.breadcrumbCurrent },
                ]}
            />

            <section className="py-12 md:py-16">
                <div className="container-main max-w-4xl">
                    {/* Top Summary & Controller Card */}
                    <div className="rounded-2xl bg-white border border-[#D5DFC1] shadow-sm p-6 sm:p-8 mb-8">
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-4 border-b border-[#E4EDC7]">
                            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#153B24] bg-[#E4EDC7] px-3 py-1 rounded-full">
                                <ShieldCheck className="w-4 h-4 text-[#398B16]" aria-hidden="true" />
                                {t.controllerCardTitle}
                            </span>
                            <span className="text-xs font-medium text-[#4A6452]">
                                {t.lastUpdatedLabel}: <strong>{t.lastUpdatedValue}</strong>
                            </span>
                        </div>

                        <p className="text-sm sm:text-base text-[#24402D] leading-relaxed mb-6">
                            {t.intro}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl bg-[#FAFBF0] border border-[#D5DFC1] p-4 sm:p-5">
                            {t.controllerRows.map((row) => (
                                <div key={row.label} className="space-y-0.5">
                                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#4A6452]">
                                        {row.label}
                                    </p>
                                    <p className="text-xs sm:text-sm font-medium text-[#153B24]">
                                        {row.value}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="mt-5 flex flex-wrap items-center gap-3">
                            <button
                                type="button"
                                onClick={openPreferences}
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#153B24] text-[#FAFBF0] text-xs sm:text-sm font-semibold hover:bg-[#1E4F32] transition-colors cursor-pointer"
                            >
                                <SlidersHorizontal className="w-4 h-4 text-[#DDB64D]" aria-hidden="true" />
                                <span>{t.manageCookiesBtn}</span>
                            </button>
                            <Link
                                prefetch={false}
                                href={getLocalizedHref("/organica/cookie-policy", lang)}
                                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#153B24]/25 bg-white text-[#153B24] text-xs sm:text-sm font-semibold hover:bg-[#E4EDC7] transition-colors"
                            >
                                {t.cookiePolicyLinkLabel}
                            </Link>
                            <Link
                                prefetch={false}
                                href={getLocalizedHref("/organica/legal-notice", lang)}
                                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#153B24]/25 bg-white text-[#153B24] text-xs sm:text-sm font-semibold hover:bg-[#E4EDC7] transition-colors"
                            >
                                <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>{t.legalNoticeLinkLabel}</span>
                            </Link>
                        </div>
                    </div>

                    {/* Policy Sections */}
                    <div className="space-y-5">
                        {t.sections.map((section) => (
                            <article
                                key={section.id}
                                id={section.id}
                                className="rounded-2xl bg-white border border-[#D5DFC1] shadow-xs p-6 sm:p-7"
                            >
                                <h2 className="font-serif text-lg sm:text-xl font-bold text-[#153B24] mb-3">
                                    {section.title}
                                </h2>
                                {section.paragraphs?.map((para, idx) => (
                                    <p
                                        key={idx}
                                        className="text-sm sm:text-[15px] text-[#2B4634] leading-relaxed mb-3 last:mb-0"
                                    >
                                        {para}
                                    </p>
                                ))}
                                {section.bullets && (
                                    <ul className="mt-2 space-y-2 list-disc ps-5 text-sm sm:text-[15px] text-[#2B4634] leading-relaxed">
                                        {section.bullets.map((bullet, idx) => (
                                            <li key={idx}>{bullet}</li>
                                        ))}
                                    </ul>
                                )}
                                {section.showCookieButton && (
                                    <div className="mt-4 pt-3 border-t border-[#E4EDC7] flex flex-wrap gap-3">
                                        <button
                                            type="button"
                                            onClick={openPreferences}
                                            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#153B24] text-[#FAFBF0] text-xs sm:text-sm font-semibold hover:bg-[#1E4F32] transition-colors cursor-pointer"
                                        >
                                            <SlidersHorizontal className="w-4 h-4 text-[#DDB64D]" aria-hidden="true" />
                                            <span>{t.manageCookiesBtn}</span>
                                        </button>
                                        <Link
                                            prefetch={false}
                                            href={getLocalizedHref("/organica/cookie-policy", lang)}
                                            className="inline-flex items-center px-4 py-2 rounded-full border border-[#153B24]/30 text-[#153B24] text-xs sm:text-sm font-semibold hover:bg-[#E4EDC7] transition-colors"
                                        >
                                            {t.cookiePolicyLinkLabel}
                                        </Link>
                                    </div>
                                )}
                            </article>
                        ))}
                    </div>

                    {/* Direct Privacy Contact Bar */}
                    <div
                        className="mt-8 rounded-2xl p-6 sm:p-8 text-[#FAFBF0] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                        style={{
                            background: "linear-gradient(135deg, #102D1C 0%, #153B24 60%, #20492C 100%)",
                        }}
                    >
                        <div className="space-y-1">
                            <p className="font-serif text-lg font-bold text-[#F2D78B]">
                                ORGANICA GROUP (SARL AU)
                            </p>
                            <p className="text-xs sm:text-sm text-[#DCE5D7]">
                                LOT 377 N°3/6 1ER ETAGE ZONE INDUSTRIEL SIDI GHANEM MARRAKECH, Marrakech, Morocco
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-2.5 shrink-0">
                            <a
                                href="mailto:contact@moroccanorganica.com"
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#DDB64D] text-[#102D1C] text-xs sm:text-sm font-bold hover:brightness-105 transition-all"
                            >
                                <Mail className="w-4 h-4" aria-hidden="true" />
                                <span>contact@moroccanorganica.com</span>
                            </a>
                            <a
                                href="tel:+212648273228"
                                dir="ltr"
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#DDB64D]/50 text-[#FAFBF0] text-xs sm:text-sm font-semibold hover:bg-white/10 transition-colors"
                            >
                                <Phone className="w-4 h-4 text-[#DDB64D]" aria-hidden="true" />
                                <span>+212 648-273228</span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
