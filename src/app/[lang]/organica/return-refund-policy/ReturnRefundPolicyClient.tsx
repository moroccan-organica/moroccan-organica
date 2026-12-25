"use client";

import React from "react";
import Link from "next/link";
import { RotateCcw, AlertTriangle, Mail, Phone } from "lucide-react";
import InnerHero from "@/components/common/InnerHero";
import { getLocalizedHref } from "@/lib/utils";

interface ReturnRefundPolicyClientProps {
    lang: string;
}

const CONTENT = {
    en: {
        heroTitle: "Return & Refund Policy",
        heroDesc: "Clear conditions for damaged goods, cosmetic hygiene requirements, B2B bulk / private-label orders, and refund processing.",
        breadcrumbCurrent: "Return & Refund Policy",
        lastUpdated: "Last updated: December 25, 2026",
        intro: "At ORGANICA GROUP (SARL AU), every botanical oil, soap, clay, and cosmetic shipment is inspected and packed at our Marrakech facility prior to dispatch. Because our catalog serves both individual online Shop buyers and international B2B wholesale / private-label clients, this policy clearly distinguishes standard Shop orders from custom and bulk commercial orders.",
        sections: [
            {
                title: "1. Damaged, Defective, or Incorrect Deliveries (48-Hour Claim Window)",
                bullets: [
                    "In line with our Delivery Information policy, please inspect your parcel upon arrival. If any item arrives damaged, leaked, defective, or incorrect, notify us within 48 hours of delivery.",
                    "Email orders@moroccanorganica.com (or message us on WhatsApp at +212 648-273228) with your order reference number and clear photographs of the outer shipping box, internal protective packaging, and affected product(s).",
                    "Once verified, ORGANICA GROUP will arrange a replacement shipment, credit note, or full/partial refund appropriate to the confirmed issue.",
                ],
            },
            {
                title: "2. Cosmetic Hygiene & Sealed-Product Eligibility",
                paragraphs: [
                    "For health, safety, and cosmetic hygiene reasons, opened, unsealed, or partially used cosmetic oils, soaps, clays, scrubs, hydrosols, or skincare formulations cannot be returned or resold unless confirmed defective or damaged upon arrival.",
                    "To qualify for return consideration, eligible standard Shop products must be unopened, unused, with intact tamper-evident seals and original packaging.",
                ],
            },
            {
                title: "3. B2B Wholesale Bulk & Private-Label Orders",
                bullets: [
                    "Custom private-label orders (personalized bottles, custom printed labels, bespoke formulations, or tailored packaging) are manufactured to client specifications and are non-returnable and non-refundable once production starts, except in cases of verified manufacturing defect or non-conformity with approved specifications.",
                    "Bulk B2B wholesale shipments (drums, jerrycans, IBCs, and wholesale lots) are governed by the terms stated on the confirmed proforma invoice and pre-shipment quality documentation. Any non-conformity claim must be submitted in writing within 48 hours of receipt with batch/lot photos.",
                    "We strongly recommend ordering evaluation samples prior to committing to large wholesale or private-label production runs.",
                ],
            },
            {
                title: "4. Standard Online Shop Returns & Cancellations",
                paragraphs: [
                    "Order Cancellation Before Dispatch: If your Shop order has not yet been packed or handed over to the courier, contact orders@moroccanorganica.com immediately to request cancellation.",
                    "Return Authorization Required: Please do not ship any parcel back without first obtaining written Return Authorization and return shipping instructions from orders@moroccanorganica.com. Specific return-window conditions, return shipping responsibility, and any statutory consumer withdrawal rights applicable in your jurisdiction will be confirmed in writing with your Return Authorization.",
                ],
            },
            {
                title: "5. Customs Refusals & Undeliverable Parcels",
                paragraphs: [
                    "As stated in our Delivery Information policy, international customs duties, VAT, and import clearance remain the buyer's responsibility. If a shipment is refused at customs, returned due to unpaid import duties, or undeliverable because of an incorrect address provided at checkout, outbound shipping fees, return carrier charges, and customs costs cannot be refunded.",
                ],
            },
            {
                title: "6. Refund Processing",
                paragraphs: [
                    "Approved refunds are issued back to the original payment method (Stripe card, PayPal account, or bank transfer for B2B orders) after verification or receipt and inspection of approved returned items. Processing times by your card issuer or PayPal may vary depending on your financial institution.",
                ],
            },
        ],
        ctaTitle: "Need Return or Claim Assistance?",
        ctaBody: "Include your order reference and photos (for transit damage) so our Marrakech support team can assist promptly.",
        deliveryLinkLabel: "View Delivery Information",
        termsLinkLabel: "View Terms & Conditions",
    },
    fr: {
        heroTitle: "Politique de retours et remboursements",
        heroDesc: "Conditions applicables aux colis endommagés, à l'hygiène cosmétique, aux commandes en gros B2B / marque blanche et aux remboursements.",
        breadcrumbCurrent: "Retours et remboursements",
        lastUpdated: "Dernière mise à jour : 25 décembre 2026",
        intro: "Chez ORGANICA GROUP (SARL AU), chaque commande est contrôlée et emballée avec soin dans notre unité de Marrakech avant expédition. Cette politique distingue les commandes standards de la boutique en ligne des commandes professionnelles en gros (B2B) et en marque blanche.",
        sections: [
            {
                title: "1. Produits endommagés, défectueux ou erreur de préparation (délai de 48 h)",
                bullets: [
                    "Conformément à notre page Informations de livraison, vérifiez votre colis à réception. En cas d'avarie, de fuite, de défaut ou d'erreur d'article, contactez-nous dans les 48 heures suivant la livraison.",
                    "Écrivez à orders@moroccanorganica.com (ou via WhatsApp au +212 648-273228) en joignant votre numéro de commande et des photos nettes du carton extérieur, de l'emballage intérieur et des produits concernés.",
                    "Après vérification, ORGANICA GROUP proposera un remplacement, un avoir ou un remboursement total ou partiel selon le constat.",
                ],
            },
            {
                title: "2. Hygiène cosmétique et produits scellés",
                paragraphs: [
                    "Pour des raisons de sécurité et d'hygiène cosmétique, les huiles, savons, argiles, gommages et hydrolats ouverts, descellés ou partiellement utilisés ne peuvent être ni repris ni revendus, sauf défaut avéré ou dommage au transport.",
                    "Tout produit éligible à un retour doit être non ouvert, non utilisé, dans son emballage d'origine intact et scellé.",
                ],
            },
            {
                title: "3. Commandes B2B en gros et Marque blanche",
                bullets: [
                    "Les commandes en marque blanche (flacons personnalisés, étiquettes imprimées sur mesure, conditionnements spécifiques) sont fabriquées selon vos spécifications et ne sont ni retournables ni remboursables après lancement en production, sauf défaut de fabrication avéré.",
                    "Les commandes en gros B2B (bidons, fûts, lots grossistes) sont régies par les conditions de la facture proforma acceptée. Toute réclamation doit être formulée par écrit sous 48 heures avec photos du lot.",
                    "Nous recommandons vivement la commande d'échantillons d'évaluation avant toute production en volume ou marque blanche.",
                ],
            },
            {
                title: "4. Retours et annulations — Boutique en ligne",
                paragraphs: [
                    "Annulation avant expédition : si votre commande n'a pas encore été remise au transporteur, contactez immédiatement orders@moroccanorganica.com.",
                    "Autorisation préalable requise : aucun colis ne doit être retourné sans autorisation écrite préalable et instructions d'expédition de orders@moroccanorganica.com. Les modalités précises de retour, frais d'expédition retour et droits impératifs de rétractation applicables selon votre pays de résidence sont confirmés lors de l'autorisation de retour.",
                ],
            },
            {
                title: "5. Refus en douane et adresse incorrecte",
                paragraphs: [
                    "Les droits de douane et taxes d'importation dans le pays de destination incombent à l'acheteur. En cas de refus en douane, de non-paiement des taxes ou d'adresse de livraison erronée, les frais d'expédition aller/retour et frais douaniers ne sont pas remboursables.",
                ],
            },
            {
                title: "6. Traitement des remboursements",
                paragraphs: [
                    "Les remboursements approuvés sont effectués via le moyen de paiement initial (carte Stripe, PayPal ou virement bancaire en B2B) après validation ou réception et contrôle des articles retournés.",
                ],
            },
        ],
        ctaTitle: "Besoin d'aide pour un retour ou une réclamation ?",
        ctaBody: "Indiquez votre numéro de commande et joignez des photos en cas d'avarie afin que notre équipe à Marrakech traite votre dossier rapidement.",
        deliveryLinkLabel: "Voir les Informations de livraison",
        termsLinkLabel: "Voir les Conditions Générales",
    },
    ar: {
        heroTitle: "سياسة الإرجاع والاسترداد",
        heroDesc: "شروط واضحة للشحنات المتضررة، وضوابط سلامة مستحضرات التجميل، وطلبات الجملة والعلامة الخاصة، وإجراءات الاسترداد.",
        breadcrumbCurrent: "سياسة الإرجاع والاسترداد",
        lastUpdated: "آخر تحديث: 25 ديسمبر 2026",
        intro: "تحرص شركة ORGANICA GROUP (SARL AU) على فحص وتغليف كل طلب بعناية في منشأتنا بمراكش قبل الشحن. ونظراً لخدمتنا لعملاء المتجر الإلكتروني وطلبات الجملة والعلامة الخاصة معاً، توضح هذه السياسة القواعد الخاصة بكل فئة.",
        sections: [
            {
                title: "1. المنتجات المتضررة أو المعيبة أو غير المطابقة (خلال 48 ساعة)",
                bullets: [
                    "وفق صفحة معلومات التوصيل، يرجى فحص الطرد فور الاستلام. في حال وصول أي منتج تالفاً أو متسرباً أو غير مطابق للطلب، يرجى إبلاغنا خلال 48 ساعة من الاستلام.",
                    "راسلنا على orders@moroccanorganica.com (أو عبر واتساب على +212 648-273228) مع رقم الطلب وصور واضحة للعبوة الخارجية والتغليف الداخلي والمنتجات المتضررة.",
                    "بعد التحقق، ستوفر ORGANICA GROUP بديلاً أو رصيداً أو استرداداً كاملاً أو جزئياً بما يتناسب مع الحالة المؤكدة.",
                ],
            },
            {
                title: "2. سلامة مستحضرات التجميل والعبوات المختومة",
                paragraphs: [
                    "لاعتبارات الصحة والسلامة التجميلية، لا يمكن إرجاع الزيوت أو الصابون أو الطين أو المقشرات أو المقطرات المفتوحة أو التي أُزيل ختمها أو استُخدم جزء منها إلا في حال ثبوت عيب أو تلف عند الوصول.",
                    "يشترط لقبول أي طلب إرجاع للمنتجات القياسية أن تكون غير مفتوحة وغير مستخدمة وبعبوتها الأصلية المختومة.",
                ],
            },
            {
                title: "3. طلبات الجملة B2B والعلامة الخاصة",
                bullets: [
                    "تُصنّع طلبات العلامة الخاصة (العبوات والملصقات المخصصة) وفق مواصفات العميل ولا تقبل الإرجاع أو الاسترداد بعد بدء الإنتاج إلا في حال ثبوت عيب تصنيعي مؤكد.",
                    "تخضع طلبات الجملة (العبوات الكبيرة والدفعات التجارية) لشروط الفاتورة المبدئية المعتمدة، ويجب تقديم أي مطالبة عدم مطابقة كتابياً خلال 48 ساعة من الاستلام مع صور الدفعة.",
                    "نوصي بطلب عينات تقييمية قبل الالتزام بطلبات الجملة الكبيرة أو العلامة الخاصة.",
                ],
            },
            {
                title: "4. الإلغاء والإرجاع لطلبات المتجر القياسية",
                paragraphs: [
                    "الإلغاء قبل الشحن: إذا لم يُسلَّم طلبك بعد لشركة الشحن، راسل orders@moroccanorganica.com فوراً لطلب الإلغاء.",
                    "إذن الإرجاع المسبق: يرجى عدم إعادة شحن أي طرد قبل الحصول على موافقة كتابية وتعليمات الشحن من orders@moroccanorganica.com. ويتم تأكيد شروط مهلة الإرجاع وتكاليف شحن الإرجاع وأي حقوق استهلاكية إلزامية سارية في بلدك كتابياً ضمن إذن الإرجاع.",
                ],
            },
            {
                title: "5. الرفض الجمركي والعناوين غير الصحيحة",
                paragraphs: [
                    "تقع الرسوم الجمركية وضرائب الاستيراد على عاتق المشتري. في حال رفض الطرد في الجمارك أو إعادته بسبب عدم سداد الرسوم أو خطأ عنوان التوصيل، لا يمكن استرداد تكاليف الشحن والرسوم الجمركية.",
                ],
            },
            {
                title: "6. معالجة المبالغ المستردة",
                paragraphs: [
                    "تُرد المبالغ المعتمدة عبر وسيلة الدفع الأصلية (بطاقة Stripe أو PayPal أو التحويل البنكي لطلبات الجملة) بعد التحقق أو استلام وفحص المنتجات المرتجعة المعتمدة.",
                ],
            },
        ],
        ctaTitle: "هل تحتاج مساعدة بخصوص إرجاع أو شحنة؟",
        ctaBody: "يرجى إرفاق رقم الطلب وصور واضحة (في حال تلف أثناء الشحن) ليتمكن فريقنا في مراكش من مساعدتك بسرعة.",
        deliveryLinkLabel: "عرض معلومات التوصيل",
        termsLinkLabel: "عرض الشروط والأحكام",
    },
} as const;

export default function ReturnRefundPolicyClient({ lang }: ReturnRefundPolicyClientProps) {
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
                                <RotateCcw className="w-4 h-4 text-[#398B16]" aria-hidden="true" />
                                ORGANICA GROUP (SARL AU)
                            </span>
                            <span className="text-xs font-medium text-[#4A6452]">
                                {t.lastUpdated}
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
                            {"paragraphs" in section &&
                                section.paragraphs?.map((para, idx) => (
                                    <p
                                        key={idx}
                                        className="text-sm sm:text-[15px] text-[#2B4634] leading-relaxed mb-3 last:mb-0"
                                    >
                                        {para}
                                    </p>
                                ))}
                            {"bullets" in section && section.bullets && (
                                <ul className="mt-2 space-y-2 list-disc ps-5 text-sm sm:text-[15px] text-[#2B4634] leading-relaxed">
                                    {section.bullets.map((bullet, idx) => (
                                        <li key={idx}>{bullet}</li>
                                    ))}
                                </ul>
                            )}
                        </article>
                    ))}

                    <div
                        className="rounded-2xl p-6 sm:p-8 text-[#FAFBF0] flex flex-col sm:flex-row sm:items-center justify-between gap-5"
                        style={{
                            background: "linear-gradient(135deg, #102D1C 0%, #153B24 60%, #20492C 100%)",
                        }}
                    >
                        <div className="space-y-1.5">
                            <div className="flex items-center gap-2 text-[#F2D78B]">
                                <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                                <h3 className="font-serif text-lg font-bold">{t.ctaTitle}</h3>
                            </div>
                            <p className="text-xs sm:text-sm text-[#DCE5D7] max-w-xl">
                                {t.ctaBody}
                            </p>
                            <div className="flex flex-wrap gap-3 pt-2">
                                <Link
                                    prefetch={false}
                                    href={getLocalizedHref("/organica/delivery-information", lang)}
                                    className="text-xs underline text-[#F2D78B] hover:text-white"
                                >
                                    {t.deliveryLinkLabel}
                                </Link>
                                <span aria-hidden="true" className="text-[#DDB64D]/50">
                                    •
                                </span>
                                <Link
                                    prefetch={false}
                                    href={getLocalizedHref("/organica/terms-conditions", lang)}
                                    className="text-xs underline text-[#F2D78B] hover:text-white"
                                >
                                    {t.termsLinkLabel}
                                </Link>
                            </div>
                        </div>
                        <div className="flex flex-col gap-2 shrink-0">
                            <a
                                href="mailto:orders@moroccanorganica.com"
                                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#DDB64D] text-[#102D1C] text-xs sm:text-sm font-bold hover:brightness-105 transition-all"
                            >
                                <Mail className="w-4 h-4" aria-hidden="true" />
                                <span>orders@moroccanorganica.com</span>
                            </a>
                            <a
                                href="tel:+212648273228"
                                dir="ltr"
                                className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full border border-[#DDB64D]/50 text-[#FAFBF0] text-xs font-semibold hover:bg-white/10 transition-colors"
                            >
                                <Phone className="w-3.5 h-3.5 text-[#DDB64D]" aria-hidden="true" />
                                <span>+212 648-273228</span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
