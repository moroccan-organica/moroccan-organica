"use client";

import React from "react";
import Link from "next/link";
import { Shield } from "lucide-react";
import { getLocalizedHref } from "@/lib/utils";

interface FormPrivacyNoticeProps {
    lang: string;
    variant?: "inquiry" | "order";
    className?: string;
}

const NOTICE_COPY = {
    en: {
        inquiryPrefix:
            "Your contact details are processed by ORGANICA GROUP (SARL AU) solely to respond to your inquiry, prepare your quotation or sample request, and follow up on our business correspondence. Learn more in our ",
        orderPrefix:
            "Your contact, shipping, and order details are processed by ORGANICA GROUP (SARL AU) to fulfill your order, coordinate delivery, process secure payments via Stripe or PayPal, and satisfy legal accounting obligations. Learn more in our ",
        privacyLink: "Privacy Policy",
        suffix: ".",
    },
    fr: {
        inquiryPrefix:
            "Vos coordonnées sont traitées par ORGANICA GROUP (SARL AU) uniquement pour répondre à votre demande, établir votre devis ou demande d'échantillon et assurer le suivi commercial. Pour en savoir plus, consultez notre ",
        orderPrefix:
            "Vos coordonnées et informations de livraison sont traitées par ORGANICA GROUP (SARL AU) pour exécuter votre commande, assurer l'expédition, traiter le paiement sécurisé via Stripe ou PayPal et respecter nos obligations comptables. Consultez notre ",
        privacyLink: "Politique de confidentialité",
        suffix: ".",
    },
    ar: {
        inquiryPrefix:
            "تُعالج بيانات التواصل الخاصة بك من قِبل شركة ORGANICA GROUP (SARL AU) فقط للرد على استفسارك أو إعداد عرض السعر أو طلب العينة ومتابعة مراسلاتك. لمزيد من التفاصيل، راجع ",
        orderPrefix:
            "تُعالج بياناتك وعنوان الشحن وتفاصيل الطلب من قِبل ORGANICA GROUP (SARL AU) لتنفيذ طلبك وتنسيق التوصيل ومعالجة الدفع الآمن عبر Stripe أو PayPal والوفاء بالالتزامات المحاسبية القانونية. راجع ",
        privacyLink: "سياسة الخصوصية",
        suffix: ".",
    },
} as const;

export function FormPrivacyNotice({
    lang,
    variant = "inquiry",
    className = "",
}: FormPrivacyNoticeProps) {
    const t = NOTICE_COPY[(lang as keyof typeof NOTICE_COPY)] || NOTICE_COPY.en;
    const prefix = variant === "order" ? t.orderPrefix : t.inquiryPrefix;

    return (
        <div
            className={`flex items-start gap-2 rounded-xl border border-[#D5DFC1] bg-[#FAFBF0]/80 px-3.5 py-2.5 text-xs leading-relaxed text-[#35533F] ${className}`}
        >
            <Shield className="w-3.5 h-3.5 text-[#398B16] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
                {prefix}
                <Link
                    prefetch={false}
                    href={getLocalizedHref("/organica/privacy-policy", lang)}
                    className="font-semibold text-[#153B24] underline underline-offset-2 hover:text-[#398B16]"
                >
                    {t.privacyLink}
                </Link>
                {t.suffix}
            </p>
        </div>
    );
}
