import { supabaseAdmin } from '@/lib/supabase-admin';
import { benefitsData } from '@/data/benefits';
import { BASE_URL } from '@/lib/seo/alternates';
import { MetadataRoute } from 'next';

// Cache sitemap for 1 hour at the Edge CDN (reduces Supabase load & Vercel CPU)
export const revalidate = 2592000;

const LANGUAGES = ['en', 'fr', 'ar'] as const;
type Lang = (typeof LANGUAGES)[number];

// Fallback date used only for purely static routes that do not have a DB record
const FALLBACK_LASTMOD = new Date('2026-02-04T00:00:00.000Z');

// System StaticPage rows already mapped to dedicated App Router routes
const MAPPED_SYSTEM_PAGES: Record<string, string> = {
    HOME: '/',
    SHOP: '/shop',
    BLOG: '/blog',
    CONTACT: '/contact',
    FAQ: '/faq',
    PRODUCTS: '/wholesale-of-moroccan-skincare',
    ORGANICA: '/organica/essential-oils-wholesale-suppliers',
    ABOUT_US: '/organica/about-organica-group-sarl',
    PRIVATE_LABEL: '/organica/argan-oil-private-label-manufacturer',
    ARGAN_OIL_OF_MOROCCO: '/organica/argan-oil-of-morocco',
    BENEFITS: '/organica/Benefits-Using-Natural-Beauty-Products',
    DELIVERY_INFO: '/organica/delivery-information',
    HOW_TO_ORDER: '/organica/how-to-order-pay',
    PRIVACY_POLICY: '/organica/privacy-policy',
    TERMS_CONDITIONS: '/organica/terms-conditions',
};

const CORE_ROUTES: { path: string; systemName?: string }[] = [
    { path: '/', systemName: 'HOME' },
    { path: '/shop', systemName: 'SHOP' },
    { path: '/blog', systemName: 'BLOG' },
    { path: '/contact', systemName: 'CONTACT' },
    { path: '/faq', systemName: 'FAQ' },
    { path: '/wholesale-of-moroccan-skincare', systemName: 'PRODUCTS' },
    { path: '/organica/essential-oils-wholesale-suppliers', systemName: 'ORGANICA' },
    { path: '/organica/about-organica-group-sarl', systemName: 'ABOUT_US' },
    { path: '/organica/argan-oil-private-label-manufacturer', systemName: 'PRIVATE_LABEL' },
    { path: '/organica/argan-oil-of-morocco', systemName: 'ARGAN_OIL_OF_MOROCCO' },
    { path: '/organica/Benefits-Using-Natural-Beauty-Products', systemName: 'BENEFITS' },
    { path: '/organica/delivery-information', systemName: 'DELIVERY_INFO' },
    { path: '/organica/how-to-order-pay', systemName: 'HOW_TO_ORDER' },
    { path: '/organica/privacy-policy', systemName: 'PRIVACY_POLICY' },
    { path: '/organica/cookie-policy' },
    { path: '/organica/legal-notice' },
    { path: '/organica/terms-conditions', systemName: 'TERMS_CONDITIONS' },
    { path: '/organica/return-refund-policy' },
    { path: '/organica/quality-control' },
    { path: '/organica/free-sample' },
];

function parseDate(value?: string | Date | null): Date {
    if (!value) return FALLBACK_LASTMOD;
    const d = value instanceof Date ? value : new Date(value);
    return Number.isNaN(d.getTime()) ? FALLBACK_LASTMOD : d;
}

function encodePathSegments(path: string): string {
    if (path === '/') return '/';
    return (
        '/' +
        path
            .replace(/^\/+|\/+$/g, '')
            .split('/')
            .map((seg) => encodeURIComponent(seg.trim()))
            .join('/')
    );
}

function localizedAbsoluteUrl(path: string, lang: Lang): string {
    const encoded = encodePathSegments(path);
    if (lang === 'en') {
        return encoded === '/' ? `${BASE_URL}/` : `${BASE_URL}${encoded}`;
    }
    return encoded === '/' ? `${BASE_URL}/${lang}` : `${BASE_URL}/${lang}${encoded}`;
}

function isCleanSlug(slug: string | null | undefined): slug is string {
    if (!slug || typeof slug !== 'string') return false;
    const trimmed = slug.trim();
    if (!trimmed || trimmed === '/' || /\s/.test(trimmed)) return false;
    return true;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const [productsRes, staticPagesRes, blogPostsRes] = await Promise.all([
        supabaseAdmin
            .from('Product')
            .select('id, placement, updatedAt, createdAt, translations:ProductTranslation(slug, language)')
            .eq('isAvailable', true),
        supabaseAdmin
            .from('StaticPage')
            .select('id, systemName, updatedAt, createdAt, translations:StaticPageTranslation(slug, language)'),
        supabaseAdmin
            .from('BlogPost')
            .select('slug, updatedAt, publishedAt, createdAt')
            .eq('status', 'published'),
    ]);

    const products = productsRes.data || [];
    const staticPages = staticPagesRes.data || [];
    const blogPosts = blogPostsRes.data || [];

    // Map real DB updatedAt timestamps by StaticPage.systemName
    const staticPageLastMod = new Map<string, Date>();
    for (const sp of staticPages) {
        if (sp.systemName) {
            staticPageLastMod.set(sp.systemName, parseDate(sp.updatedAt || sp.createdAt));
        }
    }

    const entries: MetadataRoute.Sitemap = [];
    const seenUrls = new Set<string>();

    const addEntry = (
        url: string,
        lastModified: Date,
        alternates: { en: string; fr: string; ar: string }
    ) => {
        if (seenUrls.has(url)) return;
        seenUrls.add(url);
        entries.push({
            url,
            lastModified,
            alternates: {
                languages: {
                    en: alternates.en,
                    fr: alternates.fr,
                    ar: alternates.ar,
                    'x-default': alternates.en,
                },
            },
        });
    };

    // 1. Core Static & Dedicated App Router Pages
    for (const route of CORE_ROUTES) {
        const lastMod = route.systemName
            ? staticPageLastMod.get(route.systemName) || FALLBACK_LASTMOD
            : FALLBACK_LASTMOD;

        const alternates = {
            en: localizedAbsoluteUrl(route.path, 'en'),
            fr: localizedAbsoluteUrl(route.path, 'fr'),
            ar: localizedAbsoluteUrl(route.path, 'ar'),
        };

        for (const lang of LANGUAGES) {
            addEntry(alternates[lang], lastMod, alternates);
        }
    }

    // 2. Products (/shop/[slug] & /organica/[slug]) with real updatedAt
    for (const product of products) {
        const section = (product as any).placement === 'shop' ? 'shop' : 'organica';
        const translations = ((product as any).translations || []) as { slug?: string; language?: string }[];
        const lastMod = parseDate((product as any).updatedAt || (product as any).createdAt);

        const enSlugRaw = translations.find((t) => t.language === 'en')?.slug;
        const frSlugRaw = translations.find((t) => t.language === 'fr')?.slug;
        const arSlugRaw = translations.find((t) => t.language === 'ar')?.slug;

        const fallbackSlug = [enSlugRaw, frSlugRaw, arSlugRaw].find(isCleanSlug);
        if (!fallbackSlug) continue;

        const enSlug = isCleanSlug(enSlugRaw) ? enSlugRaw.trim() : fallbackSlug.trim();
        const frSlug = isCleanSlug(frSlugRaw) ? frSlugRaw.trim() : enSlug;
        const arSlug = isCleanSlug(arSlugRaw) ? arSlugRaw.trim() : enSlug;

        const alternates = {
            en: localizedAbsoluteUrl(`/${section}/${enSlug}`, 'en'),
            fr: localizedAbsoluteUrl(`/${section}/${frSlug}`, 'fr'),
            ar: localizedAbsoluteUrl(`/${section}/${arSlug}`, 'ar'),
        };

        for (const lang of LANGUAGES) {
            addEntry(alternates[lang], lastMod, alternates);
        }
    }

    // 3. Published Blog Posts (/blog-details/[slug]) with real updatedAt
    for (const post of blogPosts) {
        if (!isCleanSlug(post.slug)) continue;
        const slug = post.slug.trim();
        const lastMod = parseDate(post.updatedAt || post.publishedAt || post.createdAt);

        const alternates = {
            en: localizedAbsoluteUrl(`/blog-details/${slug}`, 'en'),
            fr: localizedAbsoluteUrl(`/blog-details/${slug}`, 'fr'),
            ar: localizedAbsoluteUrl(`/blog-details/${slug}`, 'ar'),
        };

        for (const lang of LANGUAGES) {
            addEntry(alternates[lang], lastMod, alternates);
        }
    }

    // 4. Static Benefit Articles (/organica/[slug])
    for (const benefit of benefitsData) {
        if (!isCleanSlug(benefit.slug)) continue;
        const slug = benefit.slug.trim();

        const alternates = {
            en: localizedAbsoluteUrl(`/organica/${slug}`, 'en'),
            fr: localizedAbsoluteUrl(`/organica/${slug}`, 'fr'),
            ar: localizedAbsoluteUrl(`/organica/${slug}`, 'ar'),
        };

        for (const lang of LANGUAGES) {
            addEntry(alternates[lang], FALLBACK_LASTMOD, alternates);
        }
    }

    // 5. Any truly custom non-system StaticPage rows (resolved by /[lang]/[slug])
    for (const page of staticPages) {
        if (page.systemName && MAPPED_SYSTEM_PAGES[page.systemName]) continue;
        const translations = ((page as any).translations || []) as { slug?: string; language?: string }[];
        const lastMod = parseDate(page.updatedAt || page.createdAt);

        const enSlugRaw = translations.find((t) => t.language === 'en')?.slug;
        const frSlugRaw = translations.find((t) => t.language === 'fr')?.slug;
        const arSlugRaw = translations.find((t) => t.language === 'ar')?.slug;

        const fallbackSlug = [enSlugRaw, frSlugRaw, arSlugRaw].find(isCleanSlug);
        if (!fallbackSlug) continue;

        const enSlug = isCleanSlug(enSlugRaw) ? enSlugRaw.trim() : fallbackSlug.trim();
        const frSlug = isCleanSlug(frSlugRaw) ? frSlugRaw.trim() : enSlug;
        const arSlug = isCleanSlug(arSlugRaw) ? arSlugRaw.trim() : enSlug;

        const alternates = {
            en: localizedAbsoluteUrl(`/${enSlug}`, 'en'),
            fr: localizedAbsoluteUrl(`/${frSlug}`, 'fr'),
            ar: localizedAbsoluteUrl(`/${arSlug}`, 'ar'),
        };

        for (const lang of LANGUAGES) {
            addEntry(alternates[lang], lastMod, alternates);
        }
    }

    return entries;
}
