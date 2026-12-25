"use client";

import React from "react";
import Link from "next/link";
import { Building2, Server, Scale, Mail, Phone, Globe } from "lucide-react";
import InnerHero from "@/components/common/InnerHero";
import { getLocalizedHref } from "@/lib/utils";

interface LegalNoticeClientProps {
    lang: string;
}

const COPY = {
    en: {
        heroTitle: "Legal Notice",
        heroDesc: "Official publisher identification, corporate registration details, and hosting disclosures for moroccanorganica.com.",
        breadcrumbCurrent: "Legal Notice",
        publisherTitle: "1. Website Publisher",
        publisherRows: [
            { label: "Registered Company Name", value: "ORGANICA GROUP" },
            { label: "Legal Structure", value: "Société à Responsabilité Limitée à Associé Unique (SARL AU)" },
            { label: "Share Capital", value: "10,000.00 MAD" },
            { label: "Commercial Register (RC)", value: "RC 97533 (Chronological No. 5724) — Commercial Court of Marrakech (Tribunal de commerce Marrakech)" },
            { label: "ICE (Identifiant Commun de l'Entreprise)", value: "002289651000045" },
            { label: "Date of Incorporation", value: "June 28, 2019" },
            { label: "Registered Business Activity", value: "Export of Argan products and derivatives (EXPORTATEUR DE PRODUITS D'ARGAN ET SES DERIVES)" },
            { label: "Registered Office (Siège Social)", value: "LOT 377 N°3/6 1ER ETAGE ZONE INDUSTRIEL SIDI GHANEM MARRAKECH, Marrakech, Kingdom of Morocco" },
            { label: "Country of Registration", value: "Kingdom of Morocco" },
            { label: "Website", value: "https://www.moroccanorganica.com" },
        ],
        contactTitle: "2. Official Contact Channels",
        contactRows: [
            { label: "General & Privacy Inquiries", value: "contact@moroccanorganica.com" },
            { label: "Orders & Customer Support", value: "orders@moroccanorganica.com" },
            { label: "Wholesale & Private Label", value: "inquiry@moroccanorganica.com" },
            { label: "Telephone / WhatsApp", value: "+212 648-273228" },
        ],
        hostingTitle: "3. Technical Hosting & Infrastructure",
        hostingItems: [
            "Web Application & Edge CDN Hosting: Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, United States (https://vercel.com).",
            "Database Infrastructure: Supabase Inc., managed PostgreSQL database hosted in Central EU (Frankfurt, Germany) (https://supabase.com).",
            "Payment Processing: Stripe, Inc. (PCI-DSS certified) and PayPal Holdings, Inc.",
        ],
        ipTitle: "4. Intellectual Property",
        ipBody:
            "All trademarks, logos, product photographs, texts, graphics, structure, and software code published on moroccanorganica.com are the exclusive property of ORGANICA GROUP (SARL AU) or its licensed partners. Any unauthorized reproduction, scraping, redistribution, or commercial exploitation without prior written consent is strictly prohibited.",
        liabilityTitle: "5. Content Accuracy & External Links",
        liabilityBody:
            "ORGANICA GROUP strives to keep all product specifications, wholesale information, and legal disclosures accurate and up to date. However, botanical and artisanal cosmetic products may exhibit minor natural variations between harvests. External links (including social networks, Google Maps, and WhatsApp) are provided for convenience; ORGANICA GROUP does not control and is not responsible for the content or privacy practices of external websites.",
        relatedTitle: "Related Legal Policies",
        privacyLabel: "Privacy Policy",
        cookieLabel: "Cookie Policy",
        termsLabel: "Terms & Conditions",
        returnsLabel: "Returns & Refunds",
    },
    fr: {
        heroTitle: "Mentions légales",
        heroDesc: "Identification officielle de l'éditeur, immatriculation au registre du commerce et informations d'hébergement de moroccanorganica.com.",
        breadcrumbCurrent: "Mentions légales",
        publisherTitle: "1. Éditeur du site",
        publisherRows: [
            { label: "Dénomination sociale", value: "ORGANICA GROUP" },
            { label: "Forme juridique", value: "Société à Responsabilité Limitée à Associé Unique (SARL AU)" },
            { label: "Capital social", value: "10 000,00 MAD" },
            { label: "Registre du Commerce (RC)", value: "RC 97533 (N° Chronologique 5724) — Tribunal de commerce de Marrakech" },
            { label: "Identifiant Commun de l'Entreprise (ICE)", value: "002289651000045" },
            { label: "Date d'immatriculation", value: "28/06/2019" },
            { label: "Activité exercée", value: "EXPORTATEUR DE PRODUITS D'ARGAN ET SES DERIVES" },
            { label: "Siège social", value: "LOT 377 N°3/6 1ER ETAGE ZONE INDUSTRIEL SIDI GHANEM MARRAKECH, Marrakech, Royaume du Maroc" },
            { label: "Pays d'immatriculation", value: "Royaume du Maroc" },
            { label: "Site web", value: "https://www.moroccanorganica.com" },
        ],
        contactTitle: "2. Coordonnées officielles",
        contactRows: [
            { label: "Contact général & Confidentialité", value: "contact@moroccanorganica.com" },
            { label: "Commandes & Service client", value: "orders@moroccanorganica.com" },
            { label: "Vente en gros & Marque blanche", value: "inquiry@moroccanorganica.com" },
            { label: "Téléphone / WhatsApp", value: "+212 648-273228" },
        ],
        hostingTitle: "3. Hébergement et infrastructure technique",
        hostingItems: [
            "Hébergement web et CDN : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (https://vercel.com).",
            "Base de données : Supabase Inc., base PostgreSQL hébergée en Europe centrale (Francfort, Allemagne) (https://supabase.com).",
            "Prestataires de paiement : Stripe, Inc. (certifié PCI-DSS) et PayPal.",
        ],
        ipTitle: "4. Propriété intellectuelle",
        ipBody:
            "L'ensemble des marques, logos, photographies de produits, textes, graphismes, mises en page et codes sources présents sur moroccanorganica.com sont la propriété exclusive d'ORGANICA GROUP (SARL AU) ou de ses partenaires autorisés. Toute reproduction, extraction ou exploitation non autorisée est strictement interdite.",
        liabilityTitle: "5. Exactitude des informations et liens externes",
        liabilityBody:
            "ORGANICA GROUP veille à l'exactitude et à la mise à jour régulière des informations publiées sur ce site. Les produits cosmétiques naturels et artisanaux peuvent toutefois présenter de légères variations naturelles d'une récolte à l'autre. Les liens externes (réseaux sociaux, Google Maps, WhatsApp) renvoient vers des plateformes tierces indépendantes dont ORGANICA GROUP ne contrôle ni le contenu ni la politique de confidentialité.",
        relatedTitle: "Autres pages légales",
        privacyLabel: "Politique de confidentialité",
        cookieLabel: "Politique de cookies",
        termsLabel: "Conditions générales",
        returnsLabel: "Retours et remboursements",
    },
    ar: {
        heroTitle: "الإشعار القانوني",
        heroDesc: "الهوية القانونية الرسمية للناشر وبيانات السجل التجاري والاستضافة الخاصة بموقع moroccanorganica.com.",
        breadcrumbCurrent: "الإشعار القانوني",
        publisherTitle: "1. ناشر الموقع",
        publisherRows: [
            { label: "التسمية القانونية للشركة", value: "ORGANICA GROUP" },
            { label: "الشكل القانوني", value: "شركة ذات مسؤولية محدودة ذات شريك وحيد (SARL AU)" },
            { label: "رأس المال", value: "10,000.00 درهم مغربي (MAD)" },
            { label: "السجل التجاري (RC)", value: "97533 (الرقم الترتيبي 5724) — المحكمة التجارية بمراكش" },
            { label: "التعريف الموحد للمقاولة (ICE)", value: "002289651000045" },
            { label: "تاريخ التسجيل", value: "28/06/2019" },
            { label: "النشاط المسجل", value: "تصدير منتجات الأركان ومشتقاتها (EXPORTATEUR DE PRODUITS D'ARGAN ET SES DERIVES)" },
            { label: "المقر الاجتماعي", value: "LOT 377 N°3/6 1ER ETAGE ZONE INDUSTRIEL SIDI GHANEM MARRAKECH، مراكش، المملكة المغربية" },
            { label: "بلد التسجيل", value: "المملكة المغربية" },
            { label: "الموقع الإلكتروني", value: "https://www.moroccanorganica.com" },
        ],
        contactTitle: "2. قنوات التواصل الرسمية",
        contactRows: [
            { label: "التواصل العام والخصوصية", value: "contact@moroccanorganica.com" },
            { label: "الطلبات وخدمة العملاء", value: "orders@moroccanorganica.com" },
            { label: "البيع بالجملة والعلامة الخاصة", value: "inquiry@moroccanorganica.com" },
            { label: "الهاتف / واتساب", value: "+212 648-273228" },
        ],
        hostingTitle: "3. الاستضافة والبنية التقنية",
        hostingItems: [
            "استضافة الموقع وشبكة التوزيع CDN: شركة Vercel Inc.، الولايات المتحدة (https://vercel.com).",
            "استضافة قاعدة البيانات: شركة Supabase Inc.، قاعدة بيانات PostgreSQL مستضافة في أوروبا الوسطى (فرانكفورت، ألمانيا) (https://supabase.com).",
            "معالجة المدفوعات: Stripe, Inc. (معتمد وفق معيار PCI-DSS) وPayPal.",
        ],
        ipTitle: "4. الملكية الفكرية",
        ipBody:
            "جميع العلامات التجارية والشعارات وصور المنتجات والنصوص والتصاميم والأكواد البرمجية المنشورة على moroccanorganica.com هي ملكية حصرية لشركة ORGANICA GROUP (SARL AU) أو لشركائها المرخّصين. يُمنع أي نسخ أو استنساخ أو استغلال تجاري دون إذن كتابي مسبق.",
        liabilityTitle: "5. دقة المحتوى والروابط الخارجية",
        liabilityBody:
            "تحرص ORGANICA GROUP على دقة وتحديث جميع المعلومات المنشورة في الموقع، مع مراعاة أن المنتجات التجميلية الطبيعية قد تشهد اختلافات طبيعية طفيفة بين مواسم الحصاد. كما أن الروابط الخارجية (مثل واتساب ووسائل التواصل وخرائط Google) تخضع لسياسات مزوديها المستقلين.",
        relatedTitle: "السياسات القانونية ذات الصلة",
        privacyLabel: "سياسة الخصوصية",
        cookieLabel: "سياسة ملفات تعريف الارتباط",
        termsLabel: "الشروط والأحكام",
        returnsLabel: "سياسة الإرجاع والاسترداد",
    },
} as const;

export default function LegalNoticeClient({ lang }: LegalNoticeClientProps) {
    const isAr = lang === "ar";
    const langKey = (lang === "fr" || lang === "ar" ? lang : "en") as "en" | "fr" | "ar";
    const t = COPY[langKey];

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
                backgroundImage="/images/about/moroccanorganica-dhl-global-export-marrakech.webp"
                breadcrumbs={[
                    {
                        label: isAr ? "الصفحة الرئيسية" : lang === "fr" ? "Accueil" : "Home",
                        href: getLocalizedHref("/", lang),
                    },
                    { label: t.breadcrumbCurrent },
                ]}
            />

            <section className="py-12 md:py-16">
                <div className="container-main max-w-4xl space-y-6">
                    {/* Publisher Identification */}
                    <div className="rounded-2xl bg-white border border-[#D5DFC1] shadow-sm p-6 sm:p-8">
                        <div className="flex items-center gap-2.5 mb-5">
                            <Building2 className="w-5 h-5 text-[#398B16]" aria-hidden="true" />
                            <h2 className="font-serif text-xl font-bold text-[#153B24]">
                                {t.publisherTitle}
                            </h2>
                        </div>
                        <dl className="divide-y divide-[#E4EDC7]">
                            {t.publisherRows.map((row) => (
                                <div
                                    key={row.label}
                                    className="py-3 grid grid-cols-1 sm:grid-cols-[240px_1fr] gap-1 sm:gap-4"
                                >
                                    <dt className="text-xs sm:text-sm font-bold text-[#153B24]">
                                        {row.label}
                                    </dt>
                                    <dd className="text-xs sm:text-sm text-[#2B4634]">{row.value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>

                    {/* Contact Details */}
                    <div className="rounded-2xl bg-white border border-[#D5DFC1] shadow-xs p-6 sm:p-8">
                        <div className="flex items-center gap-2.5 mb-4">
                            <Mail className="w-5 h-5 text-[#398B16]" aria-hidden="true" />
                            <h2 className="font-serif text-xl font-bold text-[#153B24]">
                                {t.contactTitle}
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {t.contactRows.map((row) => (
                                <div
                                    key={row.label}
                                    className="rounded-xl bg-[#FAFBF0] border border-[#D5DFC1] p-4"
                                >
                                    <p className="text-xs font-bold uppercase tracking-wider text-[#4A6452] mb-1">
                                        {row.label}
                                    </p>
                                    <p className="text-sm font-semibold text-[#153B24]" dir="ltr">
                                        {row.value}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Hosting */}
                    <div className="rounded-2xl bg-white border border-[#D5DFC1] shadow-xs p-6 sm:p-8">
                        <div className="flex items-center gap-2.5 mb-3">
                            <Server className="w-5 h-5 text-[#398B16]" aria-hidden="true" />
                            <h2 className="font-serif text-xl font-bold text-[#153B24]">
                                {t.hostingTitle}
                            </h2>
                        </div>
                        <ul className="space-y-2 list-disc ps-5 text-sm sm:text-[15px] text-[#2B4634] leading-relaxed">
                            {t.hostingItems.map((item, idx) => (
                                <li key={idx}>{item}</li>
                            ))}
                        </ul>
                    </div>

                    {/* IP & Liability */}
                    <div className="rounded-2xl bg-white border border-[#D5DFC1] shadow-xs p-6 sm:p-8 space-y-6">
                        <div>
                            <div className="flex items-center gap-2.5 mb-2">
                                <Scale className="w-5 h-5 text-[#398B16]" aria-hidden="true" />
                                <h2 className="font-serif text-xl font-bold text-[#153B24]">
                                    {t.ipTitle}
                                </h2>
                            </div>
                            <p className="text-sm sm:text-[15px] text-[#2B4634] leading-relaxed">
                                {t.ipBody}
                            </p>
                        </div>
                        <div className="border-t border-[#E4EDC7] pt-5">
                            <div className="flex items-center gap-2.5 mb-2">
                                <Globe className="w-5 h-5 text-[#398B16]" aria-hidden="true" />
                                <h2 className="font-serif text-xl font-bold text-[#153B24]">
                                    {t.liabilityTitle}
                                </h2>
                            </div>
                            <p className="text-sm sm:text-[15px] text-[#2B4634] leading-relaxed">
                                {t.liabilityBody}
                            </p>
                        </div>
                    </div>

                    {/* Related Legal Links */}
                    <div className="rounded-2xl bg-[#F2F6E2] border border-[#C5D9A3] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-2 text-sm font-bold text-[#153B24]">
                            <Phone className="w-4 h-4 text-[#398B16]" aria-hidden="true" />
                            <span>{t.relatedTitle}</span>
                        </div>
                        <div className="flex flex-wrap gap-2.5">
                            <Link
                                prefetch={false}
                                href={getLocalizedHref("/organica/privacy-policy", lang)}
                                className="px-4 py-2 rounded-full bg-white border border-[#C5D9A3] text-xs font-semibold text-[#153B24] hover:bg-[#153B24] hover:text-white transition-colors"
                            >
                                {t.privacyLabel}
                            </Link>
                            <Link
                                prefetch={false}
                                href={getLocalizedHref("/organica/cookie-policy", lang)}
                                className="px-4 py-2 rounded-full bg-white border border-[#C5D9A3] text-xs font-semibold text-[#153B24] hover:bg-[#153B24] hover:text-white transition-colors"
                            >
                                {t.cookieLabel}
                            </Link>
                            <Link
                                prefetch={false}
                                href={getLocalizedHref("/organica/terms-conditions", lang)}
                                className="px-4 py-2 rounded-full bg-white border border-[#C5D9A3] text-xs font-semibold text-[#153B24] hover:bg-[#153B24] hover:text-white transition-colors"
                            >
                                {t.termsLabel}
                            </Link>
                            <Link
                                prefetch={false}
                                href={getLocalizedHref("/organica/return-refund-policy", lang)}
                                className="px-4 py-2 rounded-full bg-white border border-[#C5D9A3] text-xs font-semibold text-[#153B24] hover:bg-[#153B24] hover:text-white transition-colors"
                            >
                                {t.returnsLabel}
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
