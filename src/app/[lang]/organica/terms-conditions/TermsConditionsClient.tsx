"use client";

import React from "react";
import Link from "next/link";
import { FileText, Mail } from "lucide-react";
import InnerHero from "@/components/common/InnerHero";
import { getLocalizedHref } from "@/lib/utils";

interface TermsConditionsClientProps {
    lang: string;
}

interface TermsSection {
    title: string;
    paragraphs?: string[];
    bullets?: string[];
}

const CONTENT: Record<
    "en" | "fr" | "ar",
    {
        heroTitle: string;
        heroDesc: string;
        breadcrumbCurrent: string;
        lastUpdatedLabel: string;
        lastUpdatedValue: string;
        intro: string;
        sections: TermsSection[];
        relatedTitle: string;
        links: { label: string; href: string }[];
    }
> = {
    en: {
        heroTitle: "Terms & Conditions",
        heroDesc: "Website terms of use and conditions governing online Shop, B2B wholesale, and private-label orders with ORGANICA GROUP (SARL AU).",
        breadcrumbCurrent: "Terms & Conditions",
        lastUpdatedLabel: "Last updated",
        lastUpdatedValue: "December 25, 2026",
        intro: "These Terms & Conditions govern (Part A) general access to and use of https://www.moroccanorganica.com and (Part B) online Shop orders, B2B wholesale transactions, and private-label supply agreements entered into with ORGANICA GROUP (Société à Responsabilité Limitée à Associé Unique — SARL AU, RC 97533 Marrakech, ICE 002289651000045, registered office: LOT 377 N°3/6 1ER ETAGE ZONE INDUSTRIEL SIDI GHANEM MARRAKECH, Marrakech, Morocco).",
        sections: [
            {
                title: "1. Acceptance & Scope (Website Use vs. Commercial Sales)",
                paragraphs: [
                    "By browsing moroccanorganica.com, submitting an inquiry, or placing an order, you agree to these Terms & Conditions. For B2B bulk wholesale and custom private-label orders, any signed commercial quotation, proforma invoice, or supply agreement takes precedence over these general terms where specific clauses differ.",
                ],
            },
            {
                title: "2. Eligibility & Acceptable Use",
                paragraphs: [
                    "Our website and e-commerce services are intended for adults aged 18 and older and authorized business representatives. You agree not to misuse the website, bypass security controls, submit false inquiries, scrape catalog content for unauthorized commercial resale, or interfere with site availability.",
                ],
            },
            {
                title: "3. Product Descriptions & Natural Variations",
                paragraphs: [
                    "ORGANICA GROUP takes great care to present accurate descriptions, formats, and photographs of our Moroccan oils, soaps, clays, hydrosols, and botanical products. Because our products are derived from natural and artisanal agricultural ingredients, minor variations in color, aroma, or viscosity may naturally occur between harvests and batches.",
                    "Cosmetic products are intended for external cosmetic use unless explicitly designated as culinary-grade. Product descriptions on our website are informational and do not constitute medical advice.",
                ],
            },
            {
                title: "4. Online Shop Orders, Pricing & Payment",
                bullets: [
                    "Prices displayed on our online Shop are shown in the currency stated at checkout and exclude destination-country import duties, local VAT, or customs brokerage fees unless expressly stated.",
                    "Online Shop orders may be paid securely via Stripe (credit/debit card) or PayPal. B2B wholesale and export orders may also be paid by bank wire transfer per the issued proforma invoice.",
                    "An order becomes binding once payment is confirmed (or deposit terms on a B2B proforma invoice are fulfilled) and ORGANICA GROUP confirms order acceptance.",
                    "ORGANICA GROUP reserves the right to cancel or refund an order in the event of an obvious pricing error, inventory unavailability, export restriction, or suspected fraudulent transaction.",
                ],
            },
            {
                title: "5. Wholesale, Bulk & Private Label Orders",
                paragraphs: [
                    "Wholesale bulk orders and private-label manufacturing projects are subject to minimum order quantities (MOQ), written artwork/packaging approval, and production lead times confirmed in your proforma invoice. Once custom packaging or private-label production has begun after client approval, orders cannot be cancelled without covering incurred production and material costs.",
                ],
            },
            {
                title: "6. Shipping, Delivery & Customs",
                paragraphs: [
                    "Processing times, courier partners (DHL Express, FedEx, UPS, Aramex, EMS, and freight forwarders), estimated international transit times, and customs responsibilities are detailed in our Delivery Information page. International buyers are responsible for verifying destination import rules and paying applicable import duties or taxes.",
                ],
            },
            {
                title: "7. Returns, Damaged Goods & Refunds",
                paragraphs: [
                    "Because cosmetic oils, clays, hydrosols, and bulk formulations are hygiene-sensitive products, eligibility for returns, damaged-shipment claims (to be reported with photos within 48 hours of delivery), and refunds is governed by our Return & Refund Policy.",
                ],
            },
            {
                title: "8. Intellectual Property",
                paragraphs: [
                    "All content on moroccanorganica.com—including text, product photographs, brand names, logos, layouts, and source code—is owned by ORGANICA GROUP (SARL AU) or used under license. You may not copy, frame, reproduce, or exploit our content or trademarks without prior written authorization.",
                ],
            },
            {
                title: "9. Privacy & Cookies",
                paragraphs: [
                    "Personal data processing and cookie preferences are governed by our Privacy Policy and Cookie Policy, which form an integral part of our legal framework.",
                ],
            },
            {
                title: "10. Limitation of Liability",
                paragraphs: [
                    "We provide moroccanorganica.com with reasonable professional care, without guaranteeing uninterrupted availability. To the maximum extent permitted by applicable law, ORGANICA GROUP shall not be liable for indirect, consequential, or lost-profit damages resulting from carrier delays, customs inspections, force majeure events, or misuse of products.",
                    "Nothing in these Terms excludes or limits any mandatory statutory right or liability that cannot lawfully be excluded under applicable Moroccan law or mandatory consumer protection legislation in the buyer's country of residence.",
                ],
            },
            {
                title: "11. Governing Law & Dispute Resolution",
                paragraphs: [
                    "These Terms & Conditions are governed by the laws of the Kingdom of Morocco. In the event of any dispute, both parties agree to seek an amicable resolution first by contacting contact@moroccanorganica.com or orders@moroccanorganica.com. Failing amicable settlement, commercial disputes fall under the competent courts of Marrakech, Morocco, without prejudice to any mandatory jurisdiction protections applicable to individual consumers under mandatory local law.",
                ],
            },
            {
                title: "12. Updates & Contact",
                paragraphs: [
                    "We may revise these Terms & Conditions periodically. The version applicable to an order is the version published at the time the order is confirmed. For questions, contact ORGANICA GROUP (SARL AU) at contact@moroccanorganica.com or +212 648-273228.",
                ],
            },
        ],
        relatedTitle: "Related Policies",
        links: [
            { label: "Delivery Information", href: "/organica/delivery-information" },
            { label: "Return & Refund Policy", href: "/organica/return-refund-policy" },
            { label: "Privacy Policy", href: "/organica/privacy-policy" },
            { label: "Legal Notice", href: "/organica/legal-notice" },
        ],
    },
    fr: {
        heroTitle: "Conditions Générales",
        heroDesc: "Conditions d'utilisation du site et conditions générales de vente en ligne, grossiste B2B et marque blanche d'ORGANICA GROUP (SARL AU).",
        breadcrumbCurrent: "Conditions Générales",
        lastUpdatedLabel: "Dernière mise à jour",
        lastUpdatedValue: "25 décembre 2026",
        intro: "Les présentes Conditions Générales régissent (Partie A) l'accès et l'utilisation du site https://www.moroccanorganica.com et (Partie B) les commandes passées sur la boutique en ligne, les ventes en gros B2B et les prestations de marque blanche conclues avec ORGANICA GROUP (SARL à Associé Unique, RC 97533 Marrakech, ICE 002289651000045, siège social : LOT 377 N°3/6 1ER ETAGE ZONE INDUSTRIEL SIDI GHANEM MARRAKECH, Marrakech, Maroc).",
        sections: [
            {
                title: "1. Champ d'application (CGU et CGV)",
                paragraphs: [
                    "En naviguant sur moroccanorganica.com ou en passant commande, vous acceptez les présentes conditions. Pour les commandes en gros B2B et projets marque blanche, tout devis signé, facture proforma ou contrat spécifique prévaut en cas de divergence.",
                ],
            },
            {
                title: "2. Éligibilité et utilisation loyale du site",
                paragraphs: [
                    "Le site s'adresse aux personnes majeures (18 ans et plus) et aux représentants d'entreprises autorisés. Toute utilisation abusive, extraction automatisée non autorisée, fausse demande ou tentative d'atteinte à la sécurité du site est interdite.",
                ],
            },
            {
                title: "3. Descriptions des produits et variations naturelles",
                paragraphs: [
                    "ORGANICA GROUP décrit ses huiles, savons noirs, argiles, hydrolats et produits botaniques avec le plus grand soin. S'agissant d'ingrédients naturels et artisanaux, de légères variations de couleur, d'odeur ou de texture peuvent exister d'un lot à l'autre. Les descriptions sont purement informatives et ne constituent pas un avis médical.",
                ],
            },
            {
                title: "4. Commandes en ligne, prix et paiements",
                bullets: [
                    "Les prix affichés sur la boutique s'entendent hors droits de douane, TVA locale à l'importation ou frais de dédouanement dans le pays de destination.",
                    "Les commandes de la boutique sont réglées en ligne via Stripe (carte bancaire) ou PayPal. Les commandes B2B en gros peuvent également être réglées par virement bancaire selon facture proforma.",
                    "La commande devient définitive après confirmation du paiement (ou versement de l'acompte convenu en B2B) et validation par ORGANICA GROUP.",
                    "ORGANICA GROUP se réserve le droit d'annuler et de rembourser une commande en cas d'erreur manifeste de prix, de rupture de stock, de restriction d'exportation ou de suspicion de fraude.",
                ],
            },
            {
                title: "5. Ventes en gros B2B et Marque blanche",
                paragraphs: [
                    "Les commandes en gros et fabrications en marque blanche sont soumises aux quantités minimales (MOQ), à la validation écrite des maquettes/étiquettes et aux délais indiqués sur la facture proforma. Après validation et lancement en production, une commande personnalisée ne peut être annulée sans prise en charge des frais engagés.",
                ],
            },
            {
                title: "6. Expédition, livraison et douanes",
                paragraphs: [
                    "Les délais de préparation, transporteurs internationaux (DHL Express, FedEx, UPS, Aramex, EMS, transitaires) et modalités douanières sont précisés sur notre page Informations de livraison. L'acheteur est responsable des formalités et taxes d'importation dans son pays.",
                ],
            },
            {
                title: "7. Retours, produits endommagés et remboursements",
                paragraphs: [
                    "Les produits cosmétiques naturels étant sensibles sur le plan de l'hygiène, les conditions de retour, de signalement d'avarie sous 48 heures avec photos et de remboursement sont détaillées dans notre Politique de retours et remboursements.",
                ],
            },
            {
                title: "8. Propriété intellectuelle",
                paragraphs: [
                    "Tous les contenus du site (textes, photos, marques, logos, design et code) appartiennent à ORGANICA GROUP (SARL AU) ou à ses partenaires. Toute reproduction sans autorisation écrite préalable est interdite.",
                ],
            },
            {
                title: "9. Confidentialité et cookies",
                paragraphs: [
                    "Le traitement de vos données personnelles et vos choix de cookies sont régis par notre Politique de confidentialité et notre Politique de cookies.",
                ],
            },
            {
                title: "10. Responsabilité",
                paragraphs: [
                    "ORGANICA GROUP ne saurait être tenue responsable des retards imputables aux transporteurs, aux contrôles douaniers, à un cas de force majeure ou à une mauvaise utilisation des produits. Aucune clause des présentes conditions n'exclut ni ne limite les droits impératifs reconnus aux consommateurs par la législation marocaine ou par les lois impératives de leur pays de résidence.",
                ],
            },
            {
                title: "11. Droit applicable et règlement des litiges",
                paragraphs: [
                    "Les présentes Conditions Générales sont régies par le droit du Royaume du Maroc. Avant toute action contentieuse, les parties s'engagent à rechercher une solution amiable en contactant contact@moroccanorganica.com ou orders@moroccanorganica.com. À défaut d'accord amiable, les litiges commerciaux relèvent des tribunaux compétents de Marrakech, sous réserve des règles impératives de compétence applicables aux consommateurs.",
                ],
            },
            {
                title: "12. Modifications et contact",
                paragraphs: [
                    "ORGANICA GROUP peut modifier les présentes conditions à tout moment ; les conditions applicables restent celles en vigueur à la date de validation de la commande. Contact : contact@moroccanorganica.com | +212 648-273228.",
                ],
            },
        ],
        relatedTitle: "Politiques associées",
        links: [
            { label: "Informations de livraison", href: "/organica/delivery-information" },
            { label: "Retours et remboursements", href: "/organica/return-refund-policy" },
            { label: "Politique de confidentialité", href: "/organica/privacy-policy" },
            { label: "Mentions légales", href: "/organica/legal-notice" },
        ],
    },
    ar: {
        heroTitle: "الشروط والأحكام",
        heroDesc: "شروط استخدام الموقع وشروط البيع الإلكتروني والبيع بالجملة والعلامة الخاصة مع شركة ORGANICA GROUP (SARL AU).",
        breadcrumbCurrent: "الشروط والأحكام",
        lastUpdatedLabel: "آخر تحديث",
        lastUpdatedValue: "25 ديسمبر 2026",
        intro: "تحكم هذه الشروط والأحكام (القسم أ) استخدام موقع https://www.moroccanorganica.com و(القسم ب) طلبات المتجر الإلكتروني وطلبات الجملة B2B والعلامة الخاصة مع شركة ORGANICA GROUP (شركة ذات مسؤولية محدودة ذات شريك وحيد — SARL AU، السجل التجاري 97533 مراكش، التعريف الموحد ICE 002289651000045، المقر الاجتماعي: LOT 377 N°3/6 1ER ETAGE ZONE INDUSTRIEL SIDI GHANEM MARRAKECH، مراكش، المغرب).",
        sections: [
            {
                title: "1. النطاق والقبول (استخدام الموقع وشروط البيع)",
                paragraphs: [
                    "باستخدامك لموقع moroccanorganica.com أو تقديم استفسار أو طلب شراء، فإنك توافق على هذه الشروط. وبالنسبة لطلبات الجملة B2B ومشاريع العلامة الخاصة، تسود الشروط الخاصة المحددة في الفاتورة المبدئية أو العقد التجاري الموقع عند وجود اختلاف.",
                ],
            },
            {
                title: "2. الأهلية والاستخدام المشروع",
                paragraphs: [
                    "يُوجّه الموقع للبالغين (18 عاماً فأكثر) وممثلي الشركات المعتمدين. يُحظر إساءة استخدام الموقع أو محاولة تجاوز الحماية أو استخراج البيانات أو الصور تجارياً دون إذن كتابي.",
                ],
            },
            {
                title: "3. أوصاف المنتجات والاختلافات الطبيعية",
                paragraphs: [
                    "نحرص على دقة أوصاف وصور الزيوت والصابون البلدي والطين والمقطرات المغربية. ونظراً لأن مكوناتنا طبيعية، قد تظهر اختلافات طبيعية طفيفة في اللون أو الرائحة بين دفعات الإنتاج. ولا تمثل المعلومات المنشورة استشارة طبية.",
                ],
            },
            {
                title: "4. طلبات المتجر الإلكتروني والأسعار والدفع",
                bullets: [
                    "لا تشمل الأسعار المعروضة الرسوم الجمركية أو ضرائب الاستيراد المحلية في بلد الوجهة ما لم يُذكر خلاف ذلك صراحة.",
                    "تُسدد طلبات المتجر بأمان عبر Stripe (البطاقة البنكية) أو PayPal، كما تُسدد طلبات الجملة عبر التحويل البنكي وفق الفاتورة المبدئية.",
                    "يصبح الطلب مؤكداً بعد تأكيد الدفع وموافقة ORGANICA GROUP على الطلب.",
                    "تحتفظ ORGANICA GROUP بحق إلغاء الطلب ورد المبلغ في حال حدوث خطأ سعري واضح أو نفاد المخزون أو قيود تصدير أو اشتباه في عملية احتيالية.",
                ],
            },
            {
                title: "5. طلبات الجملة والعلامة الخاصة",
                paragraphs: [
                    "تخضع طلبات الجملة والعلامة الخاصة للحد الأدنى للطلب (MOQ) واعتماد التصاميم والعبوات كتابياً ومهل الإنتاج المحددة في الفاتورة المبدئية. ولا يمكن إلغاء الطلبات المخصصة بعد بدء الإنتاج دون تغطية التكاليف المتكبدة.",
                ],
            },
            {
                title: "6. الشحن والتوصيل والجمارك",
                paragraphs: [
                    "تُوضَّح مدد التجهيز وشركات الشحن الدولي (DHL وFedEx وUPS وAramex وEMS) ومسؤولية الرسوم الجمركية بالتفصيل في صفحة معلومات التوصيل.",
                ],
            },
            {
                title: "7. الإرجاع والأضرار والاسترداد",
                paragraphs: [
                    "نظراً لطبيعة المنتجات التجميلية وحساسيتها الصحية، تخضع شروط الإرجاع والإبلاغ عن الأضرار خلال 48 ساعة بالصور وإجراءات الاسترداد لسياسة الإرجاع والاسترداد الخاصة بنا.",
                ],
            },
            {
                title: "8. الملكية الفكرية",
                paragraphs: [
                    "جميع النصوص والصور والشعارات والتصاميم والأكواد في الموقع مملوكة لشركة ORGANICA GROUP (SARL AU) أو مرخّصة لها ولا يجوز نسخها أو استغلالها دون إذن كتابي مسبق.",
                ],
            },
            {
                title: "9. الخصوصية وملفات تعريف الارتباط",
                paragraphs: [
                    "تخضع معالجة البيانات الشخصية وتفضيلات ملفات تعريف الارتباط لسياسة الخصوصية وسياسة ملفات تعريف الارتباط المنشورتين على الموقع.",
                ],
            },
            {
                title: "10. حدود المسؤولية",
                paragraphs: [
                    "لا تتحمل ORGANICA GROUP المسؤولية عن تأخر شركات الشحن أو التفتيش الجمركي أو القوة القاهرة أو سوء استخدام المنتجات. ولا يُلغي أي بند في هذه الشروط الحقوق الإلزامية للمستهلكين بموجب القانون المغربي أو قوانين حماية المستهلك الإلزامية في بلد إقامة المشتري.",
                ],
            },
            {
                title: "11. القانون الواجب التطبيق وتسوية النزاعات",
                paragraphs: [
                    "تخضع هذه الشروط لقوانين المملكة المغربية. ويسعى الطرفان أولاً إلى تسوية ودية عبر contact@moroccanorganica.com أو orders@moroccanorganica.com، وعند تعذر ذلك تختص المحاكم المختصة بمراكش بالنزاعات التجارية مع مراعاة قواعد الاختصاص الإلزامية لحماية المستهلك عند انطباقها.",
                ],
            },
            {
                title: "12. التحديثات والتواصل",
                paragraphs: [
                    "قد نحدّث هذه الشروط دورياً، وتنطبق النسخة السارية وقت تأكيد الطلب. للتواصل: contact@moroccanorganica.com | +212 648-273228.",
                ],
            },
        ],
        relatedTitle: "سياسات ذات صلة",
        links: [
            { label: "معلومات التوصيل", href: "/organica/delivery-information" },
            { label: "سياسة الإرجاع والاسترداد", href: "/organica/return-refund-policy" },
            { label: "سياسة الخصوصية", href: "/organica/privacy-policy" },
            { label: "الإشعار القانوني", href: "/organica/legal-notice" },
        ],
    },
};

export default function TermsConditionsClient({ lang }: TermsConditionsClientProps) {
    const isAr = lang === "ar";
    const langKey = (lang === "fr" || lang === "ar" ? lang : "en") as "en" | "fr" | "ar";
    const t = CONTENT[langKey];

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
                <div className="container-main max-w-4xl space-y-5">
                    <div className="rounded-2xl bg-white border border-[#D5DFC1] shadow-sm p-6 sm:p-8">
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-[#E4EDC7]">
                            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#153B24] bg-[#E4EDC7] px-3 py-1 rounded-full">
                                <FileText className="w-4 h-4 text-[#398B16]" aria-hidden="true" />
                                ORGANICA GROUP (SARL AU)
                            </span>
                            <span className="text-xs text-[#4A6452]">
                                {t.lastUpdatedLabel}: <strong>{t.lastUpdatedValue}</strong>
                            </span>
                        </div>
                        <p className="text-sm sm:text-[15px] text-[#2B4634] leading-relaxed">
                            {t.intro}
                        </p>
                    </div>

                    {t.sections.map((section) => (
                        <article
                            key={section.title}
                            className="rounded-2xl bg-white border border-[#D5DFC1] shadow-xs p-6 sm:p-7"
                        >
                            <h2 className="font-serif text-lg sm:text-xl font-bold text-[#153B24] mb-3">
                                {section.title}
                            </h2>
                            {section.paragraphs?.map((para, idx) => (
                                <p
                                    key={idx}
                                    className="text-sm sm:text-[15px] text-[#2B4634] leading-relaxed mb-3 last:mb-0"
                                >
                                    {para}
                                </p>
                            ))}
                            {section.bullets && (
                                <ul className="mt-2 space-y-2 list-disc ps-5 text-sm sm:text-[15px] text-[#2B4634] leading-relaxed">
                                    {section.bullets.map((bullet, idx) => (
                                        <li key={idx}>{bullet}</li>
                                    ))}
                                </ul>
                            )}
                        </article>
                    ))}

                    <div className="rounded-2xl bg-[#F2F6E2] border border-[#C5D9A3] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-2 text-sm font-bold text-[#153B24]">
                            <Mail className="w-4 h-4 text-[#398B16]" aria-hidden="true" />
                            <span>{t.relatedTitle}</span>
                        </div>
                        <div className="flex flex-wrap gap-2.5">
                            {t.links.map((item) => (
                                <Link
                                    key={item.href}
                                    prefetch={false}
                                    href={getLocalizedHref(item.href, lang)}
                                    className="px-4 py-2 rounded-full bg-white border border-[#C5D9A3] text-xs font-semibold text-[#153B24] hover:bg-[#153B24] hover:text-white transition-colors"
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
