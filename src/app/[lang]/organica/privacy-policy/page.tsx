import { Metadata } from "next";
import { getStaticPageBySystemName, getGlobalSeoSettings } from "@/lib/queries";
import PrivacyPolicyClient from "./PrivacyPolicyClient";
import { getLocalizedHref } from "@/lib/utils";
import { buildAlternates } from "@/lib/seo/alternates";

export const revalidate = 2592000;

const SLUG = "privacy-policy";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ lang: string }>;
}): Promise<Metadata> {
    const { lang } = await params;
    const page = await getStaticPageBySystemName("PRIVACY_POLICY", lang);
    const globalSeo = await getGlobalSeoSettings(lang);
    const meta = {
        en: {
            title: "Privacy Policy | ORGANICA GROUP (Moroccan Organica)",
            description:
                "Learn how ORGANICA GROUP (SARL AU) collects, uses, protects, and manages your personal data and cookie preferences on moroccanorganica.com under Moroccan Law 09-08 and international privacy standards.",
            keywords: "Organica Group privacy policy, Moroccan Organica data protection, Law 09-08, GDPR, cookies",
        },
        fr: {
            title: "Politique de confidentialité | ORGANICA GROUP (Moroccan Organica)",
            description:
                "Découvrez comment ORGANICA GROUP (SARL AU) collecte, utilise et protège vos données personnelles et vos préférences de cookies sur moroccanorganica.com conformément à la loi 09-08 et au RGPD.",
            keywords: "Politique de confidentialité Organica Group, protection des données, loi 09-08, RGPD, cookies",
        },
        ar: {
            title: "سياسة الخصوصية | ORGANICA GROUP (Moroccan Organica)",
            description:
                "تعرف على كيفية جمع وحماية وإدارة بياناتك الشخصية وتفضيلات ملفات تعريف الارتباط لدى شركة ORGANICA GROUP (SARL AU) على موقع moroccanorganica.com وفق القانون المغربي 09-08.",
            keywords: "سياسة الخصوصية Organica Group، حماية البيانات الشخصية، القانون 09-08، ملفات تعريف الارتباط",
        },
    };

    const currentMeta = meta[lang as keyof typeof meta] || meta.en;

    const title = page?.translation?.metaTitle || currentMeta.title;
    const description = page?.translation?.metaDesc || currentMeta.description;
    const keywords = page?.translation?.keywords || currentMeta.keywords;

    return {
        title,
        description,
        keywords,
        openGraph: {
            title,
            description,
            images: page?.translation?.ogImage
                ? [page.translation.ogImage]
                : globalSeo?.ogImage
                    ? [globalSeo.ogImage]
                    : [],
            url: `https://www.moroccanorganica.com${getLocalizedHref(`/organica/${SLUG}`, lang)}`,
        },
        alternates: buildAlternates(`/organica/${SLUG}`, lang, page?.translation?.canonical),
    };
}

export default async function PrivacyPolicyPage({
    params,
}: {
    params: Promise<{ lang: string }>;
}) {
    const { lang } = await params;

    return (
        <main>
            <PrivacyPolicyClient lang={lang} />
        </main>
    );
}
