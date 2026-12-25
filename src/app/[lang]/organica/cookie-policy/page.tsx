import { Metadata } from "next";
import { getGlobalSeoSettings } from "@/lib/queries";
import CookiePolicyClient from "./CookiePolicyClient";
import { getLocalizedHref } from "@/lib/utils";
import { buildAlternates } from "@/lib/seo/alternates";

export const revalidate = 2592000;

const SLUG = "cookie-policy";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ lang: string }>;
}): Promise<Metadata> {
    const { lang } = await params;
    const globalSeo = await getGlobalSeoSettings(lang);
    const meta = {
        en: {
            title: "Cookie Policy | ORGANICA GROUP (Moroccan Organica)",
            description:
                "Complete inventory of cookies, local storage, and Google Consent Mode V2 settings used on moroccanorganica.com. Manage or withdraw your cookie preferences anytime.",
        },
        fr: {
            title: "Politique de cookies | ORGANICA GROUP (Moroccan Organica)",
            description:
                "Inventaire complet des cookies, du stockage local et de Google Consent Mode V2 utilisés sur moroccanorganica.com. Gérez ou retirez votre consentement à tout moment.",
        },
        ar: {
            title: "سياسة ملفات تعريف الارتباط | ORGANICA GROUP (Moroccan Organica)",
            description:
                "قائمة كاملة بملفات تعريف الارتباط وتخزين المتصفح وإعدادات Google Consent Mode V2 على moroccanorganica.com مع إمكانية تعديل الموافقة أو سحبها في أي وقت.",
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

export default async function CookiePolicyPage({
    params,
}: {
    params: Promise<{ lang: string }>;
}) {
    const { lang } = await params;

    return (
        <main>
            <CookiePolicyClient lang={lang} />
        </main>
    );
}
