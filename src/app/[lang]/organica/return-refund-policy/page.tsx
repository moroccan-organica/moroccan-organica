import { Metadata } from "next";
import { getGlobalSeoSettings } from "@/lib/queries";
import ReturnRefundPolicyClient from "./ReturnRefundPolicyClient";
import { getLocalizedHref } from "@/lib/utils";
import { buildAlternates } from "@/lib/seo/alternates";

export const revalidate = 2592000;

const SLUG = "return-refund-policy";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ lang: string }>;
}): Promise<Metadata> {
    const { lang } = await params;
    const globalSeo = await getGlobalSeoSettings(lang);
    const meta = {
        en: {
            title: "Return & Refund Policy | ORGANICA GROUP (Moroccan Organica)",
            description:
                "Return, damaged-shipment reporting, cosmetic hygiene rules, and refund conditions for online Shop, B2B wholesale, and private-label orders at Moroccan Organica.",
        },
        fr: {
            title: "Politique de retours et remboursements | ORGANICA GROUP",
            description:
                "Conditions de retour, signalement d'avarie sous 48h, règles d'hygiène cosmétique et remboursement pour les commandes boutique, gros B2B et marque blanche.",
        },
        ar: {
            title: "سياسة الإرجاع والاسترداد | ORGANICA GROUP (Moroccan Organica)",
            description:
                "شروط الإرجاع، والإبلاغ عن الشحنات المتضررة خلال 48 ساعة، وضوابط سلامة مستحضرات التجميل، وإجراءات الاسترداد لطلبات المتجر والجملة والعلامة الخاصة.",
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

export default async function ReturnRefundPolicyPage({
    params,
}: {
    params: Promise<{ lang: string }>;
}) {
    const { lang } = await params;

    return (
        <main>
            <ReturnRefundPolicyClient lang={lang} />
        </main>
    );
}
