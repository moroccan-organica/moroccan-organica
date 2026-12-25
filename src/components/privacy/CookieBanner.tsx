"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, SlidersHorizontal } from "lucide-react";
import { useConsent } from "./ConsentProvider";
import { getLocalizedHref } from "@/lib/utils";

interface CookieBannerProps {
    lang: string;
}

const BANNER_COPY = {
    en: {
        regionLabel: "Cookie consent notice",
        title: "Your Privacy & Cookie Choices",
        description:
            "We use strictly necessary cookies to operate our shop and checkout securely. With your consent, we also use optional functional and analytics technologies to remember display preferences and understand site performance. You can accept all, reject non-essential cookies, or customize your preferences at any time.",
        acceptAll: "Accept all",
        rejectAll: "Reject all",
        customize: "Customize preferences",
        privacyPolicy: "Privacy Policy",
        cookiePolicy: "Cookie Policy",
    },
    fr: {
        regionLabel: "Bannière de consentement aux cookies",
        title: "Votre vie privée et vos préférences de cookies",
        description:
            "Nous utilisons des cookies strictement nécessaires au fonctionnement sécurisé de notre boutique et du paiement. Avec votre accord, nous utilisons également des cookies fonctionnels et analytiques optionnels pour mémoriser certains réglages et mesurer l'audience. Vous pouvez tout accepter, tout refuser ou personnaliser vos choix à tout moment.",
        acceptAll: "Tout accepter",
        rejectAll: "Tout refuser",
        customize: "Personnaliser mes préférences",
        privacyPolicy: "Politique de confidentialité",
        cookiePolicy: "Politique de cookies",
    },
    ar: {
        regionLabel: "إشعار الموافقة على ملفات تعريف الارتباط",
        title: "خصوصيتك وتفضيلات ملفات تعريف الارتباط",
        description:
            "نستخدم ملفات تعريف الارتباط الضرورية لتشغيل المتجر وإتمام الطلبات بأمان. وبموافقتك، نستخدم أيضاً تقنيات وظيفية وتحليلية اختيارية لتحسين تجربة التصفح وفهم أداء الموقع. يمكنك قبول الكل أو رفض غير الضروري أو تخصيص تفضيلاتك في أي وقت.",
        acceptAll: "قبول الكل",
        rejectAll: "رفض الكل",
        customize: "تخصيص التفضيلات",
        privacyPolicy: "سياسة الخصوصية",
        cookiePolicy: "سياسة ملفات تعريف الارتباط",
    },
} as const;

export function CookieBanner({ lang }: CookieBannerProps) {
    const { isBannerVisible, acceptAll, rejectAll, openPreferences } = useConsent();

    if (!isBannerVisible) return null;

    const isRTL = lang === "ar";
    const t = BANNER_COPY[(lang as keyof typeof BANNER_COPY)] || BANNER_COPY.en;

    return (
        <aside
            role="region"
            aria-label={t.regionLabel}
            dir={isRTL ? "rtl" : "ltr"}
            className="fixed inset-x-0 bottom-0 z-[90] px-3 pb-3 sm:px-5 sm:pb-5 pointer-events-none"
        >
            <div
                className="pointer-events-auto mx-auto max-w-5xl rounded-2xl border border-[#DDB64D]/45 shadow-2xl backdrop-blur-md text-[#FAFBF0] px-4 py-4 sm:px-6 sm:py-5"
                style={{
                    background:
                        "linear-gradient(135deg, rgba(16, 45, 28, 0.97) 0%, rgba(21, 59, 36, 0.97) 60%, rgba(28, 70, 44, 0.97) 100%)",
                }}
            >
                <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6">
                    {/* Text */}
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1.5">
                            <ShieldCheck
                                className="w-4 h-4 text-[#DDB64D] shrink-0"
                                aria-hidden="true"
                            />
                            <h2 className="text-sm sm:text-base font-serif font-bold text-[#FAFBF0]">
                                {t.title}
                            </h2>
                        </div>
                        <p className="text-xs sm:text-[13px] leading-relaxed text-[#DCE5D7]">
                            {t.description}{" "}
                            <span className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 ms-1">
                                <Link
                                    prefetch={false}
                                    href={getLocalizedHref("/organica/privacy-policy", lang)}
                                    className="underline decoration-[#DDB64D]/70 underline-offset-2 text-[#F2D78B] hover:text-white transition-colors"
                                >
                                    {t.privacyPolicy}
                                </Link>
                                <span aria-hidden="true" className="text-[#DDB64D]/50">
                                    •
                                </span>
                                <Link
                                    prefetch={false}
                                    href={getLocalizedHref("/organica/cookie-policy", lang)}
                                    className="underline decoration-[#DDB64D]/70 underline-offset-2 text-[#F2D78B] hover:text-white transition-colors"
                                >
                                    {t.cookiePolicy}
                                </Link>
                            </span>
                        </p>
                    </div>

                    {/* Equal-accessibility action controls — zero dark patterns */}
                    <div className="flex flex-col sm:flex-row lg:flex-nowrap items-stretch sm:items-center gap-2.5 shrink-0">
                        <button
                            type="button"
                            onClick={rejectAll}
                            data-testid="cookie-reject-all"
                            className="px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold border border-[#FAFBF0]/45 bg-[#102D1C]/80 text-[#FAFBF0] hover:bg-[#FAFBF0]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDB64D] transition-colors whitespace-nowrap cursor-pointer"
                        >
                            {t.rejectAll}
                        </button>
                        <button
                            type="button"
                            onClick={openPreferences}
                            data-testid="cookie-customize"
                            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold border border-[#DDB64D]/65 bg-[#153B24] text-[#F2D78B] hover:bg-[#1E5032] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDB64D] transition-colors whitespace-nowrap cursor-pointer"
                        >
                            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{t.customize}</span>
                        </button>
                        <button
                            type="button"
                            onClick={acceptAll}
                            data-testid="cookie-accept-all"
                            className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-[#102D1C] hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-all whitespace-nowrap shadow-sm cursor-pointer"
                            style={{
                                background:
                                    "linear-gradient(135deg, #F2D78B 0%, #DDB64D 55%, #C89B2B 100%)",
                            }}
                        >
                            {t.acceptAll}
                        </button>
                    </div>
                </div>
            </div>
        </aside>
    );
}
