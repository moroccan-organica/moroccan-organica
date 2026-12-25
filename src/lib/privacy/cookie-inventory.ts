import type { ConsentCategory } from "./consent";

export interface CookieInventoryItem {
    name: string;
    provider: string;
    category: ConsentCategory;
    storageType: "Cookie" | "localStorage" | "sessionStorage" | "Third-party script / embed";
    retention: {
        en: string;
        fr: string;
        ar: string;
    };
    purpose: {
        en: string;
        fr: string;
        ar: string;
    };
    consentRequired: boolean;
}

export const COOKIE_INVENTORY: CookieInventoryItem[] = [
    {
        name: "mo_consent_v1",
        provider: "Moroccan Organica (First-party)",
        category: "necessary",
        storageType: "Cookie",
        retention: {
            en: "180 days",
            fr: "180 jours",
            ar: "180 يوماً",
        },
        purpose: {
            en: "Stores your cookie consent choices, policy version, timestamp, and a random pseudonymous consent UUID (no IP address, email, name, or account link) so your decision is remembered across visits.",
            fr: "Enregistre vos choix de consentement, la version de la politique, l'horodatage et un identifiant UUID aléatoire pseudonymisé (sans adresse IP, e-mail, nom ni compte) afin de mémoriser votre décision.",
            ar: "يحفظ اختيارات موافقتك وإصدار السياسة وتاريخ التحديث ومعرّف UUID عشوائياً مستعاراً (دون عنوان IP أو بريد إلكتروني أو اسم أو حساب) لتذكر قرارك عبر الزيارات.",
        },
        consentRequired: false,
    },
    {
        name: "moroccan-organica-cart",
        provider: "Moroccan Organica (First-party)",
        category: "necessary",
        storageType: "localStorage",
        retention: {
            en: "Until cart is cleared or browser data is deleted",
            fr: "Jusqu'au vidage du panier ou à la suppression des données du navigateur",
            ar: "حتى إفراغ سلة التسوق أو مسح بيانات المتصفح",
        },
        purpose: {
            en: "Preserves selected products, variants, and quantities in your shopping cart between page visits.",
            fr: "Conserve les produits, formats et quantités sélectionnés dans votre panier entre les pages.",
            ar: "يحتفظ بالمنتجات والأحجام والكميات المختارة في سلة التسوق أثناء تصفحك للمتجر.",
        },
        consentRequired: false,
    },
    {
        name: "paypal_pending_order",
        provider: "Moroccan Organica (First-party)",
        category: "necessary",
        storageType: "sessionStorage",
        retention: {
            en: "Session only (cleared upon checkout completion)",
            fr: "Session uniquement (effacé après finalisation de la commande)",
            ar: "لجلسة التصفح فقط (يُمسح بعد إتمام الطلب)",
        },
        purpose: {
            en: "Maintains order reference continuity while redirecting to and returning from PayPal checkout.",
            fr: "Assure la continuité de la référence de commande lors de la redirection vers PayPal.",
            ar: "يحافظ على مرجع الطلب أثناء إعادة التوجيه إلى PayPal والعودة منه.",
        },
        consentRequired: false,
    },
    {
        name: "__stripe_mid, __stripe_sid",
        provider: "Stripe, Inc. (Checkout page only)",
        category: "necessary",
        storageType: "Cookie",
        retention: {
            en: "Up to 1 year (__stripe_mid) / 30 minutes (__stripe_sid)",
            fr: "Jusqu'à 1 an (__stripe_mid) / 30 minutes (__stripe_sid)",
            ar: "حتى سنة واحدة (__stripe_mid) / 30 دقيقة (__stripe_sid)",
        },
        purpose: {
            en: "Loaded exclusively on the Checkout page for secure card tokenization and PCI-compliant fraud prevention.",
            fr: "Chargés uniquement sur la page de paiement pour la tokenisation sécurisée des cartes et la prévention de la fraude.",
            ar: "تُحمَّل حصرياً في صفحة الدفع لحماية عمليات البطاقة والوقاية من الاحتيال وفق معايير PCI.",
        },
        consentRequired: false,
    },
    {
        name: "cf_clearance / Cloudflare Turnstile",
        provider: "Cloudflare, Inc. (Inquiry forms only)",
        category: "necessary",
        storageType: "Cookie",
        retention: {
            en: "Session to 30 minutes",
            fr: "Session à 30 minutes",
            ar: "من جلسة واحدة إلى 30 دقيقة",
        },
        purpose: {
            en: "Protects contact, quotation, and sample request forms against automated spam and bot abuse.",
            fr: "Protège les formulaires de contact, de devis et d'échantillons contre le spam et les bots.",
            ar: "يحمي نماذج الاتصال وطلبات عروض الأسعار والعينات من الرسائل الآلية العشوائية.",
        },
        consentRequired: false,
    },
    {
        name: "next-auth.session-token, next-auth.csrf-token",
        provider: "Moroccan Organica (Admin portal only)",
        category: "necessary",
        storageType: "Cookie",
        retention: {
            en: "Session / Admin authentication lifecycle (HttpOnly, SameSite=Lax)",
            fr: "Durée de session d'administration (HttpOnly, SameSite=Lax)",
            ar: "مدة جلسة الإدارة فقط (HttpOnly, SameSite=Lax)",
        },
        purpose: {
            en: "Authenticates authorized Organica Group administrators and protects administrative forms against CSRF attacks. Not set for public shoppers.",
            fr: "Authentifie les administrateurs autorisés d'Organica Group et protège l'interface d'administration contre les attaques CSRF. Non déposés pour les visiteurs publics.",
            ar: "يتحقق من هوية مسؤولي Organica Group المصرح لهم ويحمي لوحة الإدارة. لا يُستخدم للزوار العاديين.",
        },
        consentRequired: false,
    },
    {
        name: "moroccan_organica_promo_modal_seen",
        provider: "Moroccan Organica (First-party)",
        category: "functional",
        storageType: "localStorage",
        retention: {
            en: "Until cleared or Functional consent is withdrawn",
            fr: "Jusqu'à suppression ou retrait du consentement Fonctionnel",
            ar: "حتى المسح أو سحب الموافقة على ملفات الوظائف",
        },
        purpose: {
            en: "Remembers that you dismissed the private-label presentation banner so it does not reappear repeatedly.",
            fr: "Mémorise la fermeture de la fenêtre de présentation Marque Blanche afin qu'elle ne réapparaisse pas de façon répétée.",
            ar: "يتذكر إغلاقك لنافذة العلامة الخاصة حتى لا تظهر بشكل متكرر.",
        },
        consentRequired: true,
    },
    {
        name: "Google Maps Embed (Contact page)",
        provider: "Google LLC",
        category: "functional",
        storageType: "Third-party script / embed",
        retention: {
            en: "Controlled by Google when loaded",
            fr: "Contrôlé par Google lors du chargement",
            ar: "يخضع لسياسة Google عند التحميل",
        },
        purpose: {
            en: "Displays an interactive map of our Marrakech location on the Contact page only after Functional consent or explicit user activation.",
            fr: "Affiche une carte interactive de notre localisation à Marrakech sur la page Contact uniquement après consentement Fonctionnel ou activation volontaire.",
            ar: "يعرض خريطة تفاعلية لموقعنا في مراكش في صفحة الاتصال فقط بعد الموافقة على الوظائف أو التفعيل اليدوي.",
        },
        consentRequired: true,
    },
    {
        name: "_ga, _ga_*",
        provider: "Google Analytics 4 (Google LLC)",
        category: "analytics",
        storageType: "Cookie",
        retention: {
            en: "Up to 180 days (6 months max, cookie_update=false; deleted immediately on withdrawal). Server-side GA4 data retention is configured separately in GA4 Admin.",
            fr: "Jusqu'à 180 jours (6 mois max, cookie_update=false ; supprimés immédiatement en cas de retrait). La conservation serveur GA4 se paramètre séparément dans GA4 Admin.",
            ar: "حتى 180 يوماً كحد أقصى (6 أشهر، مع إيقاف التجديد التلقائي وحذف فوري عند سحب الموافقة). تُضبط مدة احتفاظ بيانات الخادم في GA4 بشكل منفصل.",
        },
        purpose: {
            en: "Measures aggregated website traffic, page popularity, and navigation trends under Google Consent Mode V2 (Basic). Never loaded before Analytics consent.",
            fr: "Mesure l'audience agrégée, les pages consultées et les tendances de navigation avec Google Consent Mode V2 (Basic). Jamais chargé avant consentement Analytique.",
            ar: "يقيس حركة الزيارات المجمّعة والصفحات الأكثر مشاهدة وفق Google Consent Mode V2 الأساسي. لا يُحمَّل أبداً قبل الموافقة.",
        },
        consentRequired: true,
    },
    {
        name: "Vercel Web Analytics & Speed Insights",
        provider: "Vercel Inc.",
        category: "analytics",
        storageType: "Third-party script / embed",
        retention: {
            en: "Cookieless aggregated telemetry (loaded only after Analytics consent)",
            fr: "Télémétrie agrégée sans cookie (chargée uniquement après consentement Analytique)",
            ar: "قياس أداء مجمّع بدون ملفات تعريف ارتباط (يُحمَّل فقط بعد موافقة التحليلات)",
        },
        purpose: {
            en: "Measures aggregated page load performance and Core Web Vitals to improve website speed and reliability.",
            fr: "Mesure les performances de chargement et les Core Web Vitals de manière agrégée pour améliorer la rapidité du site.",
            ar: "يقيس سرعة تحميل الصفحات ومؤشرات الأداء بشكل مجمّع لتحسين تجربة التصفح.",
        },
        consentRequired: true,
    },
    {
        name: "viewed_post_<id>",
        provider: "Moroccan Organica (First-party)",
        category: "analytics",
        storageType: "sessionStorage",
        retention: {
            en: "Browser session only (active only with Analytics consent)",
            fr: "Session du navigateur uniquement (actif uniquement avec consentement Analytique)",
            ar: "جلسة المتصفح فقط (يعمل فقط بعد موافقة التحليلات)",
        },
        purpose: {
            en: "Prevents counting duplicate article views within the same session for aggregate blog readership counts.",
            fr: "Évite le double comptage des lectures d'un même article pendant une session pour les statistiques agrégées du blog.",
            ar: "يمنع احتساب مشاهدات مكررة لنفس المقال خلال الجلسة الواحدة لإحصاءات القراءة المجمّعة.",
        },
        consentRequired: true,
    },
];
