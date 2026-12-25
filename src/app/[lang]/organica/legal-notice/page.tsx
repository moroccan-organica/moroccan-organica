import { Metadata } from "next";
import { getGlobalSeoSettings } from "@/lib/queries";
import LegalNoticeClient from "./LegalNoticeClient";
import { getLocalizedHref } from "@/lib/utils";
import { buildAlternates } from "@/lib/seo/alternates";

export const revalidate = 2592000;

const SLUG = "legal-notice";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ lang: string }>;
}): Promise<Metadata> {
    const { lang } = await params;
    const globalSeo = await getGlobalSeoSettings(lang);
    const meta = {
        en: {
            title: "Legal Notice | ORGANICA GROUP (Moroccan Organica)",
            description:
                "Official company identification, commercial register (RC 97533 Marrakech), ICE (002289651000045), hosting, and legal disclosures for ORGANICA GROUP (SARL AU).",
        },
        fr: {
            title: "Mentions légales | ORGANICA GROUP (Moroccan Organica)",
            description:
                "Informations légales officielles d'ORGANICA GROUP (SARL AU) : RC 97533 Marrakech, ICE 002289651000045, siège social, hébergement et propriété intellectuelle.",
        },
        ar: {
            title: "الإشعار القانوني | ORGANICA GROUP (Moroccan Organica)",
            description:
                "البيانات القانونية الرسمية لشركة ORGANICA GROUP (SARL AU): السجل التجاري 97533 مراكش، التعريف الموحد للمقاولة ICE 002289651000045، المقر الاجتماعي والاستضافة.",
        },
    };
    const current = meta[lang as keyof typeof meta] || meta.en;

    return {
        title: current.title,
        description: current.description,
        openGraph: {
            title: current.title,
            description: current.description,
            images: globalSeo?.ogImage ? [globalSeo.ogImage] : [],
            url: `https://www.moroccanorganica.com${getLocalizedHref(`/organica/${SLUG}`, lang)}`,
        },
        alternates: buildAlternates(`/organica/${SLUG}`, lang),
    };
}

export default async function LegalNoticePage({
    params,
}: {
    params: Promise<{ lang: string }>;
}) {
    const { lang } = await params;

    return (
        <main>
            <LegalNoticeClient lang={lang} />
        </main>
    );
}
