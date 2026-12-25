"use client";

import React from "react";
import Link from "next/link";
import { Cookie, SlidersHorizontal, ShieldCheck } from "lucide-react";
import InnerHero from "@/components/common/InnerHero";
import { useConsent } from "@/components/privacy/ConsentProvider";
import { COOKIE_INVENTORY } from "@/lib/privacy/cookie-inventory";
import { CONSENT_POLICY_VERSION, CONSENT_RETENTION_DAYS } from "@/lib/privacy/consent";
import { getLocalizedHref } from "@/lib/utils";

interface CookiePolicyClientProps {
    lang: string;
}

const COPY = {
    en: {
        heroTitle: "Cookie Policy",
        heroDesc: "Transparent inventory of all cookies, local storage keys, and consent controls on moroccanorganica.com.",
        breadcrumbCurrent: "Cookie Policy",
        lastUpdated: "Policy version",
        openModalBtn: "Manage Cookie Preferences",
        privacyLink: "Read Privacy Policy",
        whatTitle: "1. What Are Cookies & Similar Technologies?",
        whatBody:
            "Cookies are small text files placed on your device by websites you visit. Modern web applications also use browser localStorage and sessionStorage to keep your shopping cart intact or remember optional display preferences. ORGANICA GROUP (SARL AU) uses these technologies responsibly and transparently.",
        howTitle: "2. How Consent Works (Google Consent Mode V2 — Basic Mode)",
        howBullets: [
            "Strictly Necessary technologies run automatically because the shop, cart, checkout, payment security (Stripe / PayPal), and anti-spam verification (Cloudflare Turnstile) cannot function without them.",
            "Optional Functional, Analytics, and Marketing categories remain disabled by default until you actively opt in.",
            "Google Analytics 4 is configured under Google Consent Mode V2 (Basic Mode): ad_storage, analytics_storage, ad_user_data, and ad_personalization default to \"denied\", and no gtag.js script is loaded before you grant Analytics consent.",
            `Your choice is stored in a minimal first-party cookie (mo_consent_v1) containing a random pseudonymous consent UUID (treated as pseudonymous data under GDPR Art. 4(5), without IP address, email, name, or user account link), retained for ${CONSENT_RETENTION_DAYS} days. Explicit consent choices and changes are also recorded server-side as pseudonymous consent evidence (provisional ${CONSENT_RETENTION_DAYS}-day retention, subject to legal review).`,
            "If you withdraw Analytics consent, tracking is disabled immediately and first-party Google Analytics cookies (_ga, _ga_*) are removed from your browser.",
            "Browser vs. Server Storage: your active preference cookie (mo_consent_v1) is stored locally in your browser. Separately, explicit consent decisions and subsequent changes are recorded server-side in our Supabase database (cookie_consent_events) using only a random pseudonymous consent UUID, action type, category flags, policy version, and server timestamp—never IP addresses, emails, names, or browsing history—with a provisional 180-day retention period.",
            "Google Analytics Cookie Lifetime vs. Server Retention: browser cookies (_ga, _ga_*) are capped at 180 days (6 months) with automatic sliding renewal disabled (cookie_update: false) to align with Moroccan CNDP Deliberation No. D-939-2025 (28 November 2025). Server-side GA4 event retention is configured separately inside Google Analytics Admin.",
        ],
        tableTitle: "3. Real Inventory of Cookies & Browser Storage",
        tableHeaders: ["Name / Technology", "Provider", "Category", "Type", "Retention", "Consent", "Purpose"],
        categoryLabels: {
            necessary: "Strictly Necessary",
            functional: "Functional",
            analytics: "Analytics",
            marketing: "Marketing",
        },
        yes: "Required",
        no: "Exempt",
        browserTitle: "4. Managing Cookies in Your Browser",
        browserBody:
            "In addition to our Cookie Preferences Center, you can delete or block cookies directly through your browser settings (Chrome, Safari, Firefox, Edge). Please note that blocking strictly necessary storage may prevent the shopping cart or checkout from functioning properly.",
        contactTitle: "5. Questions?",
        contactBody:
            "If you have any questions regarding our use of cookies, contact ORGANICA GROUP (SARL AU) at contact@moroccanorganica.com.",
    },
    fr: {
        heroTitle: "Politique de cookies",
        heroDesc: "Inventaire transparent des cookies, du stockage local et de la gestion du consentement sur moroccanorganica.com.",
        breadcrumbCurrent: "Politique de cookies",
        lastUpdated: "Version de la politique",
        openModalBtn: "Gérer mes préférences de cookies",
        privacyLink: "Lire la Politique de confidentialité",
        whatTitle: "1. Qu'est-ce qu'un cookie ou un traceur ?",
        whatBody:
            "Un cookie est un petit fichier texte enregistré sur votre appareil lors de la consultation d'un site web. Les applications web utilisent également le stockage local (localStorage et sessionStorage) pour conserver votre panier ou certains choix d'affichage. ORGANICA GROUP (SARL AU) utilise ces technologies de manière transparente et proportionnée.",
        howTitle: "2. Fonctionnement du consentement (Google Consent Mode V2 — Mode basique)",
        howBullets: [
            "Les technologies strictement nécessaires fonctionnent automatiquement pour assurer le panier, le paiement sécurisé (Stripe / PayPal) et la protection anti-spam (Cloudflare Turnstile).",
            "Les catégories optionnelles (Fonctionnel, Analytique et Marketing) restent désactivées par défaut tant que vous ne les activez pas.",
            "Google Analytics 4 est intégré selon Google Consent Mode V2 en mode basique : ad_storage, analytics_storage, ad_user_data et ad_personalization sont initialisés sur « denied », et le script gtag.js n'est jamais chargé avant votre consentement Analytique.",
            `Votre décision est enregistrée dans un cookie interne minimal (mo_consent_v1) contenant un identifiant UUID aléatoire pseudonymisé (traité comme donnée pseudonymisée au sens de l'art. 4(5) du RGPD, sans adresse IP, e-mail, nom ni compte utilisateur), conservé pendant ${CONSENT_RETENTION_DAYS} jours. Les choix explicites et leurs modifications sont également journalisés côté serveur à titre de preuve pseudonymisée (conservation provisoire de ${CONSENT_RETENTION_DAYS} jours, sous réserve de validation juridique).`,
            "En cas de retrait du consentement Analytique, la collecte est immédiatement stoppée et les cookies _ga / _ga_* sont supprimés.",
            "Stockage navigateur vs serveur : votre cookie actif (mo_consent_v1) est conservé localement dans votre navigateur. En parallèle, chaque décision explicite ou modification est enregistrée côté serveur dans Supabase (cookie_consent_events) avec uniquement un identifiant UUID aléatoire pseudonymisé, le type d'action, les catégories choisies, la version de la politique et l'horodatage serveur—sans adresse IP, e-mail, nom ni historique de navigation—pour une durée provisoire de 180 jours.",
            "Durée des cookies GA4 vs conservation serveur : les cookies navigateur (_ga, _ga_*) sont plafonnés à 180 jours (6 mois) sans renouvellement glissant (cookie_update: false) conformément à la délibération CNDP n° D-939-2025 du 28 novembre 2025. La rétention des événements côté serveur GA4 est paramétrée séparément dans Google Analytics Admin.",
        ],
        tableTitle: "3. Inventaire réel des cookies et stockages utilisés",
        tableHeaders: ["Nom / Technologie", "Fournisseur", "Catégorie", "Type", "Durée", "Consentement", "Finalité"],
        categoryLabels: {
            necessary: "Strictement nécessaire",
            functional: "Fonctionnel",
            analytics: "Analytique",
            marketing: "Marketing",
        },
        yes: "Requis",
        no: "Exempté",
        browserTitle: "4. Paramétrage dans votre navigateur",
        browserBody:
            "Outre notre centre de préférences, vous pouvez supprimer ou bloquer les cookies depuis les paramètres de votre navigateur (Chrome, Safari, Firefox, Edge). Le blocage des stockages strictement nécessaires peut toutefois empêcher le bon fonctionnement du panier ou du paiement.",
        contactTitle: "5. Questions",
        contactBody:
            "Pour toute question relative aux cookies, contactez ORGANICA GROUP (SARL AU) à contact@moroccanorganica.com.",
    },
    ar: {
        heroTitle: "سياسة ملفات تعريف الارتباط",
        heroDesc: "قائمة شفافة بجميع ملفات تعريف الارتباط وتخزين المتصفح وضوابط الموافقة على moroccanorganica.com.",
        breadcrumbCurrent: "سياسة ملفات تعريف الارتباط",
        lastUpdated: "إصدار السياسة",
        openModalBtn: "إدارة تفضيلات ملفات تعريف الارتباط",
        privacyLink: "قراءة سياسة الخصوصية",
        whatTitle: "1. ما هي ملفات تعريف الارتباط والتقنيات المشابهة؟",
        whatBody:
            "ملفات تعريف الارتباط هي ملفات نصية صغيرة تُحفظ على جهازك عند زيارة المواقع الإلكترونية. كما تستخدم تطبيقات الويب تخزين المتصفح (localStorage وsessionStorage) للحفاظ على سلة التسوق أو تفضيلات العرض الاختيارية. تستخدم ORGANICA GROUP (SARL AU) هذه التقنيات بشفافية ومسؤولية.",
        howTitle: "2. كيف تعمل الموافقة (Google Consent Mode V2 — الوضع الأساسي)",
        howBullets: [
            "تعمل التقنيات الضرورية تلقائياً لأن المتجر وسلة التسوق والدفع الآمن (Stripe وPayPal) وحماية النماذج (Cloudflare Turnstile) لا يمكن أن تعمل بدونها.",
            "تظل الفئات الاختيارية (الوظيفية والتحليلية والتسويقية) معطّلة افتراضياً حتى تقوم بتفعيلها بنفسك.",
            "يُضبط Google Analytics 4 وفق Google Consent Mode V2 الأساسي: تكون إشارات ad_storage وanalytics_storage وad_user_data وad_personalization مضبوطة على «denied» افتراضياً، ولا يتم تحميل gtag.js أبداً قبل موافقتك على التحليلات.",
            `يُحفظ قرارك في ملف تعريف ارتباط داخلي بسيط (mo_consent_v1) يحتوي على معرّف UUID عشوائي مستعار (يُعامل كبيانات مستعارة وفق المادة 4(5) من GDPR دون عنوان IP أو بريد إلكتروني أو اسم أو حساب)، لمدة ${CONSENT_RETENTION_DAYS} يوماً. كما تُسجَّل قرارات الموافقة الصريحة وتغييراتها على الخادم كدليل مستعار لإثبات الامتثال (مدة احتفاظ مؤقتة ${CONSENT_RETENTION_DAYS} يوماً قابلة للمراجعة القانونية).`,
            "عند سحب الموافقة على التحليلات، يتوقف التتبع فوراً وتُزال ملفات _ga و_ga_* من متصفحك.",
            "التمييز بين تخزين المتصفح والخادم: يُحفظ ملف تفضيلاتك النشط (mo_consent_v1) محلياً في متصفحك. وبشكل منفصل، تُسجَّل قرارات الموافقة الصريحة وتغييراتها على الخادم في قاعدة بيانات Supabase (جدول cookie_consent_events) باستخدام معرّف UUID عشوائي مستعار، ونوع القرار، والفئات المختارة، وإصدار السياسة، وتوقيت الخادم فقط—دون عنوان IP أو بريد إلكتروني أو اسم أو سجل تصفح—لمدة احتفاظ مؤقتة قدرها 180 يوماً.",
            "التمييز بين عمر ملفات GA4 ومدة حفظ بيانات الخادم: حُدِّد عمر ملفات تعريف الارتباط (_ga و_ga_*) في المتصفح بحد أقصى 180 يوماً (6 أشهر) مع إيقاف التمديد التلقائي (cookie_update: false) اتساقاً مع مداولة اللجنة الوطنية CNDP رقم D-939-2025 بتاريخ 28 نوفمبر 2025. أما مدة الاحتفاظ بالبيانات على خوادم Google فتُضبط بشكل منفصل داخل إعدادات GA4.",
        ],
        tableTitle: "3. الجرد الفعلي لملفات تعريف الارتباط وتخزين المتصفح",
        tableHeaders: ["الاسم / التقنية", "المزوّد", "الفئة", "النوع", "المدة", "الموافقة", "الغرض"],
        categoryLabels: {
            necessary: "ضروري",
            functional: "وظيفي",
            analytics: "تحليلات",
            marketing: "تسويق",
        },
        yes: "مطلوبة",
        no: "معفى",
        browserTitle: "4. إدارة ملفات تعريف الارتباط عبر المتصفح",
        browserBody:
            "إضافةً إلى مركز تفضيلات ملفات تعريف الارتباط، يمكنك حذف أو حظر الملفات من إعدادات متصفحك (Chrome أو Safari أو Firefox أو Edge)، مع العلم بأن حظر التخزين الضروري قد يعطّل عمل سلة التسوق أو الدفع.",
        contactTitle: "5. هل لديك استفسار؟",
        contactBody:
            "لأي استفسار حول ملفات تعريف الارتباط، يرجى مراسلة ORGANICA GROUP (SARL AU) على contact@moroccanorganica.com.",
    },
} as const;

export default function CookiePolicyClient({ lang }: CookiePolicyClientProps) {
    const { openPreferences } = useConsent();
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
                breadcrumbs={[
                    {
                        label: isAr ? "الصفحة الرئيسية" : lang === "fr" ? "Accueil" : "Home",
                        href: getLocalizedHref("/", lang),
                    },
                    { label: t.breadcrumbCurrent },
                ]}
            />

            <section className="py-12 md:py-16">
                <div className="container-main max-w-5xl space-y-6">
                    {/* Quick Action Bar */}
                    <div className="rounded-2xl bg-white border border-[#D5DFC1] shadow-sm p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <span className="w-10 h-10 rounded-full bg-[#E4EDC7] flex items-center justify-center shrink-0">
                                <Cookie className="w-5 h-5 text-[#153B24]" aria-hidden="true" />
                            </span>
                            <div>
                                <p className="text-sm font-bold text-[#153B24]">
                                    {t.lastUpdated}: {CONSENT_POLICY_VERSION}
                                </p>
                                <p className="text-xs text-[#4A6452]">
                                    ORGANICA GROUP (SARL AU) — moroccanorganica.com
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-wrap gap-2.5">
                            <button
                                type="button"
                                onClick={openPreferences}
                                data-testid="cookie-policy-manage-btn"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#153B24] text-[#FAFBF0] text-xs sm:text-sm font-semibold hover:bg-[#1E4F32] transition-colors cursor-pointer"
                            >
                                <SlidersHorizontal className="w-4 h-4 text-[#DDB64D]" aria-hidden="true" />
                                <span>{t.openModalBtn}</span>
                            </button>
                            <Link
                                prefetch={false}
                                href={getLocalizedHref("/organica/privacy-policy", lang)}
                                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#153B24]/25 bg-white text-[#153B24] text-xs sm:text-sm font-semibold hover:bg-[#E4EDC7] transition-colors"
                            >
                                <ShieldCheck className="w-4 h-4 text-[#398B16]" aria-hidden="true" />
                                <span>{t.privacyLink}</span>
                            </Link>
                        </div>
                    </div>

                    {/* Section 1 & 2 */}
                    <div className="rounded-2xl bg-white border border-[#D5DFC1] p-6 sm:p-8 space-y-6">
                        <div>
                            <h2 className="font-serif text-xl font-bold text-[#153B24] mb-2.5">
                                {t.whatTitle}
                            </h2>
                            <p className="text-sm sm:text-[15px] text-[#2B4634] leading-relaxed">
                                {t.whatBody}
                            </p>
                        </div>
                        <div className="border-t border-[#E4EDC7] pt-6">
                            <h2 className="font-serif text-xl font-bold text-[#153B24] mb-3">
                                {t.howTitle}
                            </h2>
                            <ul className="space-y-2 list-disc ps-5 text-sm sm:text-[15px] text-[#2B4634] leading-relaxed">
                                {t.howBullets.map((item, idx) => (
                                    <li key={idx}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Section 3: Real Cookie & Storage Table */}
                    <div className="rounded-2xl bg-white border border-[#D5DFC1] p-6 sm:p-8">
                        <h2 className="font-serif text-xl font-bold text-[#153B24] mb-4">
                            {t.tableTitle}
                        </h2>
                        <div className="overflow-x-auto -mx-2 px-2">
                            <table className="w-full text-xs sm:text-sm border-collapse min-w-[720px]">
                                <thead>
                                    <tr className="bg-[#153B24] text-[#FAFBF0]">
                                        {t.tableHeaders.map((header) => (
                                            <th
                                                key={header}
                                                className="text-start font-semibold px-3 py-3 first:rounded-ts-xl last:rounded-te-xl"
                                            >
                                                {header}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#E4EDC7]">
                                    {COOKIE_INVENTORY.map((item) => (
                                        <tr key={item.name} className="hover:bg-[#FAFBF0]">
                                            <td className="px-3 py-3 font-mono text-xs font-semibold text-[#153B24] align-top">
                                                {item.name}
                                            </td>
                                            <td className="px-3 py-3 text-[#2B4634] align-top">
                                                {item.provider}
                                            </td>
                                            <td className="px-3 py-3 align-top">
                                                <span
                                                    className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                                                        item.category === "necessary"
                                                            ? "bg-[#E4EDC7] text-[#153B24]"
                                                            : item.category === "analytics"
                                                                ? "bg-amber-100 text-amber-900"
                                                                : "bg-emerald-50 text-emerald-900"
                                                    }`}
                                                >
                                                    {t.categoryLabels[item.category]}
                                                </span>
                                            </td>
                                            <td className="px-3 py-3 text-[#4A6452] align-top whitespace-nowrap">
                                                {item.storageType}
                                            </td>
                                            <td className="px-3 py-3 text-[#2B4634] align-top">
                                                {item.retention[langKey]}
                                            </td>
                                            <td className="px-3 py-3 align-top whitespace-nowrap">
                                                <span
                                                    className={`text-xs font-semibold ${
                                                        item.consentRequired ? "text-amber-800" : "text-[#398B16]"
                                                    }`}
                                                >
                                                    {item.consentRequired ? t.yes : t.no}
                                                </span>
                                            </td>
                                            <td className="px-3 py-3 text-[#2B4634] align-top leading-relaxed">
                                                {item.purpose[langKey]}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Section 4 & 5 */}
                    <div className="rounded-2xl bg-white border border-[#D5DFC1] p-6 sm:p-8 space-y-5">
                        <div>
                            <h2 className="font-serif text-xl font-bold text-[#153B24] mb-2">
                                {t.browserTitle}
                            </h2>
                            <p className="text-sm sm:text-[15px] text-[#2B4634] leading-relaxed">
                                {t.browserBody}
                            </p>
                        </div>
                        <div className="border-t border-[#E4EDC7] pt-5">
                            <h2 className="font-serif text-xl font-bold text-[#153B24] mb-2">
                                {t.contactTitle}
                            </h2>
                            <p className="text-sm sm:text-[15px] text-[#2B4634] leading-relaxed">
                                {t.contactBody}
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
