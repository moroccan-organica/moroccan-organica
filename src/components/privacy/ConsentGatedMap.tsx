"use client";

import React, { useState } from "react";
import { MapPin, ExternalLink, ShieldCheck } from "lucide-react";
import { useConsent } from "./ConsentProvider";

interface ConsentGatedMapProps {
    lang: string;
    embedSrc: string;
    externalHref: string;
    title: string;
    addressLabel: string;
}

const MAP_COPY = {
    en: {
        noticeTitle: "Interactive Google Map (Third-Party Content)",
        noticeBody:
            "To protect your privacy, Google Maps is not loaded automatically until you enable Functional cookies or click the button below.",
        loadOnce: "Load Interactive Map",
        manageCookies: "Manage Cookies",
        openExternal: "Open in Google Maps",
    },
    fr: {
        noticeTitle: "Carte interactive Google Maps (Contenu tiers)",
        noticeBody:
            "Pour protéger votre vie privée, Google Maps n'est pas chargé automatiquement tant que vous n'avez pas activé les cookies Fonctionnels ou cliqué ci-dessous.",
        loadOnce: "Afficher la carte interactive",
        manageCookies: "Gérer les cookies",
        openExternal: "Ouvrir dans Google Maps",
    },
    ar: {
        noticeTitle: "خريطة Google التفاعلية (محتوى طرف ثالث)",
        noticeBody:
            "حمايةً لخصوصيتك، لا يتم تحميل خرائط Google تلقائياً إلا بعد تفعيل ملفات تعريف الارتباط الوظيفية أو النقر على الزر أدناه.",
        loadOnce: "تحميل الخريطة التفاعلية",
        manageCookies: "إدارة ملفات تعريف الارتباط",
        openExternal: "فتح في خرائط Google",
    },
} as const;

export function ConsentGatedMap({
    lang,
    embedSrc,
    externalHref,
    title,
    addressLabel,
}: ConsentGatedMapProps) {
    const { preferences, openPreferences } = useConsent();
    const [loadedManually, setLoadedManually] = useState(false);

    const t = MAP_COPY[(lang as keyof typeof MAP_COPY)] || MAP_COPY.en;
    const canRenderMap = preferences.functional || loadedManually;

    if (canRenderMap) {
        return (
            <iframe
                title={title}
                src={embedSrc}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
            />
        );
    }

    return (
        <div
            className="w-full h-full flex flex-col items-center justify-center text-center p-6 sm:p-10"
            style={{
                background:
                    "radial-gradient(ellipse at 30% 20%, rgba(228, 237, 199, 0.75), transparent 60%), linear-gradient(135deg, #FAFBF0 0%, #F2F6E2 100%)",
            }}
        >
            <span className="w-12 h-12 rounded-full bg-[#153B24]/10 border border-[#C5D9A3] flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6 text-[#153B24]" aria-hidden="true" />
            </span>
            <h3 className="font-serif text-lg sm:text-xl font-bold text-[#153B24] mb-2">
                {t.noticeTitle}
            </h3>
            <p className="text-xs sm:text-sm text-[#35533F] max-w-lg mb-2 leading-relaxed">
                {t.noticeBody}
            </p>
            <p className="text-xs font-medium text-[#153B24]/80 mb-5">{addressLabel}</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                    type="button"
                    onClick={() => setLoadedManually(true)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#153B24] text-[#FAFBF0] text-xs sm:text-sm font-semibold hover:bg-[#1E4F32] transition-colors cursor-pointer"
                >
                    <ShieldCheck className="w-4 h-4 text-[#DDB64D]" aria-hidden="true" />
                    <span>{t.loadOnce}</span>
                </button>
                <button
                    type="button"
                    onClick={openPreferences}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#153B24]/30 bg-white text-[#153B24] text-xs sm:text-sm font-semibold hover:bg-[#E4EDC7] transition-colors cursor-pointer"
                >
                    {t.manageCookies}
                </button>
                <a
                    href={externalHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#C5D9A3] bg-white/80 text-[#153B24] text-xs sm:text-sm font-medium hover:border-[#153B24] transition-colors"
                >
                    <span>{t.openExternal}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
            </div>
        </div>
    );
}
