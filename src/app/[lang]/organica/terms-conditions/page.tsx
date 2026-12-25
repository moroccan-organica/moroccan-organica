import { Metadata } from "next";
import { getStaticPageBySystemName, getGlobalSeoSettings } from "@/lib/queries";
import TermsConditionsClient from "./TermsConditionsClient";
import { getLocalizedHref } from "@/lib/utils";
import { buildAlternates } from "@/lib/seo/alternates";

export const revalidate = 2592000;

const SLUG = "terms-conditions";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ lang: string }>;
}): Promise<Metadata> {
    const { lang } = await params;
    const page = await getStaticPageBySystemName("TERMS_CONDITIONS", lang);
    const globalSeo = await getGlobalSeoSettings(lang);
    const meta = {
        en: {
            title: "Terms & Conditions | ORGANICA GROUP (Moroccan Organica)",
            description:
                "Website terms of use and e-commerce / B2B wholesale conditions of sale for ORGANICA GROUP (SARL AU) on moroccanorganica.com.",
            keywords: "Organica Group Terms & Conditions, Moroccan Organica terms of sale, B2B wholesale terms",
        },
        fr: {
            title: "Conditions Générales | ORGANICA GROUP (Moroccan Organica)",
            description:
                "Conditions générales d'utilisation du site et conditions de vente en ligne et B2B en gros d'ORGANICA GROUP (SARL AU) sur moroccanorganica.com.",
            keywords: "Conditions Générales Organica Group, CGU, CGV, grossiste cosmétique marocain",
        },
        ar: {
            title: "الشروط والأحكام | ORGANICA GROUP (Moroccan Organica)",
            description:
                "الشروط العامة لاستخدام الموقع وشروط البيع الإلكتروني والبيع بالجملة لشركة ORGANICA GROUP (SARL AU) على موقع moroccanorganica.com.",
            keywords: "شروط وأحكام Organica Group، شروط البيع، موروكان أورغانيكا",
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

export default async function TermsConditionsPage({
    params,
}: {
    params: Promise<{ lang: string }>;
}) {
    const { lang } = await params;

    return (
        <main>
            <TermsConditionsClient lang={lang} />
        </main>
    );
}
