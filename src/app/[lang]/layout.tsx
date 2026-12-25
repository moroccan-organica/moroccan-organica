import "../globals.css";
import type { Metadata } from "next";
import { Inter, Playfair_Display, Cairo } from "next/font/google";
import { Providers } from "@/app/providers";
import { getDictionary } from '@/lib/dictionaries';
import { LayoutContent } from "@/components/common/LayoutContent";
import { getWholesaleProducts, getGlobalSeoSettings } from "@/lib/queries";
import Script from "next/script";
import { organizationSchema, localBusinessSchema, renderSchemas } from "@/lib/seo/schemas";
import { buildAlternates } from "@/lib/seo/alternates";
import { getLocalizedHref } from "@/lib/utils";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  display: "swap",
  variable: "--font-cairo",
});

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const globalSeo = await getGlobalSeoSettings(lang);

  const siteName = globalSeo?.translation?.siteName || "Argan oil wholesale company - in Bulk - Morocco";
  const defaultDesc = globalSeo?.translation?.defaultMetaDesc || "Buy Moroccan Wholesale argan oil and organic cosmetics products company. Using traditional ingredients and natural products for beauty skincare haircare.";
  const keywords = globalSeo?.translation?.defaultKeywords || "Argan oil, Argan oil benefits for skin, prickly pear oil, argan oil for hair, argan oil for face, pure argan oil, argan oil for skin, argan oil price, 100%pure,  bulk, beauty products, argan oil of morocco, beauty products online, beauty, beauty brand, cosmetic";

  const baseUrl = 'https://www.moroccanorganica.com';
  const canonicalUrl = `${baseUrl}${getLocalizedHref('/', lang)}`;

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: siteName,
      template: "%s",
    },
    description: defaultDesc,
    keywords: keywords,
    alternates: buildAlternates('/', lang),
    openGraph: {
      type: 'website',
      siteName: 'Organica Group SARL',
      title: siteName,
      description: defaultDesc,
      images: globalSeo?.ogImage ? [globalSeo.ogImage] : [],
      url: canonicalUrl,
    },
    twitter: {
      card: 'summary_large_image',
      site: globalSeo?.twitterHandle || undefined,
    },
    icons: {
      icon: [
        { url: '/favicon.ico' },
        { url: '/favicon.png', type: 'image/png' },
      ],
      apple: '/favicon.png',
    },
    authors: [{ name: "Organica group" }],
    robots: "index, follow",
    verification: {
      google: "GYexpNY8JLj8oWDm_xFozN_w0NFFyseYNRh1NamgLUM",
    },
    other: {
      "revisit-after": "1 days",
      "X-UA-Compatible": "IE=edge",
    },
  };
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'ar' }, { lang: 'fr' }]
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang, 'common') as any;
  const rawTopProducts = await getWholesaleProducts(lang);
  // Only serialize the lightweight fields actually read by Header MegaMenu & Footer
  // across all 800+ pages (saves ~55 KB of RSC payload per page & per ISR read).
  const topProducts = rawTopProducts.map((p: any) => ({
    id: p.id,
    title: p.title,
    slug: p.slug,
    image: p.image,
    categoryId: p.categoryId,
    basePath: p.basePath || 'organica',
  }));

  return (
    <html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} ${cairo.variable} antialiased`}
        suppressHydrationWarning
      >
        <Providers lang={lang}>
          {/* Global Structured Data: WebSite + Organization + LocalBusiness */}
          <Script
            id="schema-org"
            strategy="afterInteractive"
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: renderSchemas(
                {
                  "@context": "https://schema.org",
                  "@type": "WebSite",
                  "@id": "https://www.moroccanorganica.com/#website",
                  "name": "Organica Group SARL",
                  "alternateName": ["Moroccan Organica", "Organic Moroccan Beauty", "Argan Oil Wholesale Morocco"],
                  "url": `https://www.moroccanorganica.com${getLocalizedHref('/', lang)}`,
                  "publisher": { "@id": "https://www.moroccanorganica.com/#organization" },
                  "inLanguage": lang === 'ar' ? 'ar' : (lang === 'fr' ? 'fr' : 'en'),
                  "potentialAction": {
                    "@type": "SearchAction",
                    "target": {
                      "@type": "EntryPoint",
                      "urlTemplate": `https://www.moroccanorganica.com${getLocalizedHref('/shop', lang)}?q={search_term_string}`
                    },
                    "query-input": "required name=search_term_string"
                  },
                  "hasPart": [
                    {
                      "@type": "SiteNavigationElement",
                      "name": "Shop",
                      "url": `https://www.moroccanorganica.com${getLocalizedHref('/shop', lang)}`
                    },
                    {
                      "@type": "SiteNavigationElement",
                      "name": "About Us",
                      "url": `https://www.moroccanorganica.com${getLocalizedHref('/organica/about-organica-group-sarl', lang)}`
                    },
                    {
                      "@type": "SiteNavigationElement",
                      "name": "Private Label",
                      "url": `https://www.moroccanorganica.com${getLocalizedHref('/organica/argan-oil-private-label-manufacturer', lang)}`
                    },
                    {
                      "@type": "SiteNavigationElement",
                      "name": "FAQ",
                      "url": `https://www.moroccanorganica.com${getLocalizedHref('/faq', lang)}`
                    },
                    {
                      "@type": "SiteNavigationElement",
                      "name": "Contact",
                      "url": `https://www.moroccanorganica.com${getLocalizedHref('/contact', lang)}`
                    }
                  ]
                },
                organizationSchema(),
                localBusinessSchema()
              )
            }}
          />
          <LayoutContent dict={dict} lang={lang} topProducts={topProducts}>
            {children}
          </LayoutContent>
        </Providers>
      </body>
    </html>
  );
}
