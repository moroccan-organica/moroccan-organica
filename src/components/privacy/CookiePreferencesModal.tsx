"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { X, ShieldCheck, Lock, SlidersHorizontal, BarChart3, Megaphone } from "lucide-react";
import { useConsent } from "./ConsentProvider";
import { CONSENT_POLICY_VERSION } from "@/lib/privacy/consent";
import { getLocalizedHref } from "@/lib/utils";

interface CookiePreferencesModalProps {
    lang: string;
}

const MODAL_COPY = {
    en: {
        title: "Cookie Preferences Center",
        subtitle:
            "Manage how Moroccan Organica uses cookies and browser storage. Non-essential categories remain off until you explicitly enable them. You may change or withdraw your consent at any time.",
        alwaysActive: "Always active",
        enabled: "Enabled",
        disabled: "Disabled",
        categories: {
            necessary: {
                title: "Strictly Necessary Cookies",
                description:
                    "Essential for core e-commerce operations: shopping cart persistence, secure checkout, Stripe and PayPal payment security, Cloudflare Turnstile anti-spam verification, and storing your cookie consent choice. Cannot be disabled.",
            },
            functional: {
                title: "Functional Cookies & Embedded Content",
                description:
                    "Remember optional display preferences (such as dismissing informational banners) and allow loading embedded interactive Google Maps on our Contact page.",
            },
            analytics: {
                title: "Analytics & Performance Cookies",
                description:
                    "Allow Google Analytics 4 (under Basic Consent Mode V2) and aggregated site performance metrics to help us understand page visits and improve website speed. Disabled by default and cleared immediately upon withdrawal.",
            },
            marketing: {
                title: "Marketing & Advertising Cookies",
                description:
                    "Reserved for advertising measurement and Google Consent Mode V2 ad signals. Moroccan Organica currently does not run third-party advertising pixels on this website.",
            },
        },
        save: "Save preferences",
        rejectAll: "Reject all",
        acceptAll: "Accept all",
        close: "Close cookie preferences",
        privacyPolicy: "Privacy Policy",
        cookiePolicy: "Cookie Policy",
        policyVersion: "Policy version",
    },
    fr: {
        title: "Centre de préférences des cookies",
        subtitle:
            "Gérez l'utilisation des cookies et du stockage local sur Moroccan Organica. Les catégories optionnelles restent désactivées tant que vous ne les activez pas. Vous pouvez modifier ou retirer votre consentement à tout moment.",
        alwaysActive: "Toujours actif",
        enabled: "Activé",
        disabled: "Désactivé",
        categories: {
            necessary: {
                title: "Cookies strictement nécessaires",
                description:
                    "Indispensables au fonctionnement de la boutique : conservation du panier, paiement sécurisé via Stripe et PayPal, protection anti-spam Cloudflare Turnstile et mémorisation de vos préférences de consentement. Ne peuvent pas être désactivés.",
            },
            functional: {
                title: "Cookies fonctionnels et contenus intégrés",
                description:
                    "Mémorisent certains choix d'affichage optionnels (comme la fermeture de bannières d'information) et autorisent l'affichage de la carte Google Maps interactive sur la page Contact.",
            },
            analytics: {
                title: "Cookies analytiques et de performance",
                description:
                    "Autorisent Google Analytics 4 (Google Consent Mode V2 en mode basique) et la mesure agrégée des performances afin d'améliorer le site. Désactivés par défaut et supprimés immédiatement en cas de retrait.",
            },
            marketing: {
                title: "Cookies marketing et publicitaires",
                description:
                    "Réservés à la mesure publicitaire et aux signaux publicitaires Google Consent Mode V2. Moroccan Organica ne déploie actuellement aucun pixel publicitaire tiers sur ce site.",
            },
        },
        save: "Enregistrer mes préférences",
        rejectAll: "Tout refuser",
        acceptAll: "Tout accepter",
        close: "Fermer les préférences des cookies",
        privacyPolicy: "Politique de confidentialité",
        cookiePolicy: "Politique de cookies",
        policyVersion: "Version de la politique",
    },
    ar: {
        title: "مركز تفضيلات ملفات تعريف الارتباط",
        subtitle:
            "تحكم في كيفية استخدام Moroccan Organica لملفات تعريف الارتباط وتخزين المتصفح. تظل الفئات الاختيارية معطّلة افتراضياً حتى تقوم بتفعيلها، ويمكنك تعديل موافقتك أو سحبها في أي وقت.",
        alwaysActive: "مفعّل دائماً",
        enabled: "مفعّل",
        disabled: "معطّل",
        categories: {
            necessary: {
                title: "ملفات تعريف الارتباط الضرورية",
                description:
                    "أساسية لتشغيل المتجر الإلكتروني بأمان: حفظ سلة التسوق، إتمام الدفع عبر Stripe وPayPal، حماية النماذج من البريد العشوائي عبر Cloudflare Turnstile، وحفظ قرار موافقتك على ملفات تعريف الارتباط. لا يمكن تعطيلها.",
            },
            functional: {
                title: "الملفات الوظيفية والمحتوى المضمّن",
                description:
                    "تحتفظ بتفضيلات العرض الاختيارية وتسمح بتحميل خريطة Google Maps التفاعلية في صفحة الاتصال.",
            },
            analytics: {
                title: "ملفات التحليلات والأداء",
                description:
                    "تسمح بتفعيل Google Analytics 4 (وفق Google Consent Mode V2 الأساسي) وقياسات الأداء المجمّعة لتحسين سرعة الموقع وتجربة التصفح. معطّلة افتراضياً وتُحذف فوراً عند سحب الموافقة.",
            },
            marketing: {
                title: "ملفات التسويق والإعلانات",
                description:
                    "مخصصة لإشارات القياس الإعلاني ضمن Google Consent Mode V2. لا يستخدم موقع Moroccan Organica حالياً أي أدوات تتبع إعلانية من أطراف ثالثة.",
            },
        },
        save: "حفظ التفضيلات",
        rejectAll: "رفض الكل",
        acceptAll: "قبول الكل",
        close: "إغلاق نافذة تفضيلات ملفات تعريف الارتباط",
        privacyPolicy: "سياسة الخصوصية",
        cookiePolicy: "سياسة ملفات تعريف الارتباط",
        policyVersion: "إصدار السياسة",
    },
} as const;

export function CookiePreferencesModal({ lang }: CookiePreferencesModalProps) {
    const {
        isModalOpen,
        preferences,
        closePreferences,
        savePreferences,
        acceptAll,
        rejectAll,
    } = useConsent();

    if (!isModalOpen) return null;

    return (
        <CookiePreferencesDialog
            lang={lang}
            initialFunctional={preferences.functional}
            initialAnalytics={preferences.analytics}
            initialMarketing={preferences.marketing}
            onClose={closePreferences}
            onSave={savePreferences}
            onAcceptAll={acceptAll}
            onRejectAll={rejectAll}
        />
    );
}

interface CookiePreferencesDialogProps {
    lang: string;
    initialFunctional: boolean;
    initialAnalytics: boolean;
    initialMarketing: boolean;
    onClose: () => void;
    onSave: (partial: { functional: boolean; analytics: boolean; marketing: boolean }) => void;
    onAcceptAll: () => void;
    onRejectAll: () => void;
}

function CookiePreferencesDialog({
    lang,
    initialFunctional,
    initialAnalytics,
    initialMarketing,
    onClose,
    onSave,
    onAcceptAll,
    onRejectAll,
}: CookiePreferencesDialogProps) {
    const [draft, setDraft] = useState({
        functional: initialFunctional,
        analytics: initialAnalytics,
        marketing: initialMarketing,
    });

    const closeBtnRef = useRef<HTMLButtonElement | null>(null);

    useEffect(() => {
        const frameId = requestAnimationFrame(() => closeBtnRef.current?.focus());
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                onClose();
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => {
            cancelAnimationFrame(frameId);
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [onClose]);

    const closePreferences = onClose;
    const savePreferences = onSave;
    const acceptAll = onAcceptAll;
    const rejectAll = onRejectAll;

    const isRTL = lang === "ar";
    const t = MODAL_COPY[(lang as keyof typeof MODAL_COPY)] || MODAL_COPY.en;

    const optionalRows = [
        {
            key: "functional" as const,
            icon: SlidersHorizontal,
            title: t.categories.functional.title,
            description: t.categories.functional.description,
        },
        {
            key: "analytics" as const,
            icon: BarChart3,
            title: t.categories.analytics.title,
            description: t.categories.analytics.description,
        },
        {
            key: "marketing" as const,
            icon: Megaphone,
            title: t.categories.marketing.title,
            description: t.categories.marketing.description,
        },
    ];

    return (
        <div
            className="fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-5 bg-black/65 backdrop-blur-sm"
            role="presentation"
            onClick={closePreferences}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="cookie-preferences-title"
                dir={isRTL ? "rtl" : "ltr"}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl bg-[#FAFBF0] text-[#153B24] border border-[#C5D9A3] shadow-2xl overflow-hidden"
            >
                {/* Header */}
                <div
                    className="px-5 py-4 sm:px-6 sm:py-5 text-[#FAFBF0] flex items-start justify-between gap-4 border-b border-[#DDB64D]/35 shrink-0"
                    style={{
                        background:
                            "linear-gradient(135deg, #102D1C 0%, #153B24 55%, #20492C 100%)",
                    }}
                >
                    <div className="flex items-start gap-3">
                        <span className="w-9 h-9 rounded-full bg-[#DDB64D]/15 border border-[#DDB64D]/45 flex items-center justify-center shrink-0 mt-0.5">
                            <ShieldCheck className="w-5 h-5 text-[#DDB64D]" aria-hidden="true" />
                        </span>
                        <div>
                            <h2
                                id="cookie-preferences-title"
                                className="text-lg sm:text-xl font-serif font-bold text-[#FAFBF0]"
                            >
                                {t.title}
                            </h2>
                            <p className="text-xs sm:text-sm text-[#DCE5D7] mt-1 leading-relaxed">
                                {t.subtitle}
                            </p>
                        </div>
                    </div>
                    <button
                        ref={closeBtnRef}
                        type="button"
                        onClick={closePreferences}
                        aria-label={t.close}
                        className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-[#FAFBF0] flex items-center justify-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDB64D] transition-colors cursor-pointer"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>

                {/* Body */}
                <div className="overflow-y-auto px-5 py-4 sm:px-6 sm:py-5 space-y-3.5">
                    {/* Strictly Necessary (Locked On) */}
                    <div className="rounded-xl border border-[#C5D9A3] bg-white p-4">
                        <div className="flex items-center justify-between gap-3 mb-1.5">
                            <div className="flex items-center gap-2.5">
                                <Lock className="w-4 h-4 text-[#153B24] shrink-0" aria-hidden="true" />
                                <h3 className="text-sm sm:text-base font-bold text-[#153B24]">
                                    {t.categories.necessary.title}
                                </h3>
                            </div>
                            <span className="text-[11px] font-semibold uppercase tracking-wide px-2.5 py-1 rounded-full bg-[#E4EDC7] text-[#153B24] shrink-0">
                                {t.alwaysActive}
                            </span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#35533F] leading-relaxed">
                            {t.categories.necessary.description}
                        </p>
                    </div>

                    {/* Optional Categories */}
                    {optionalRows.map((row) => {
                        const Icon = row.icon;
                        const checked = draft[row.key];
                        return (
                            <div
                                key={row.key}
                                className="rounded-xl border border-[#D5DFC1] bg-white p-4 transition-colors hover:border-[#A5C47E]"
                            >
                                <div className="flex items-center justify-between gap-3 mb-1.5">
                                    <div className="flex items-center gap-2.5">
                                        <Icon
                                            className="w-4 h-4 text-[#398B16] shrink-0"
                                            aria-hidden="true"
                                        />
                                        <h3
                                            id={`cookie-cat-${row.key}`}
                                            className="text-sm sm:text-base font-bold text-[#153B24]"
                                        >
                                            {row.title}
                                        </h3>
                                    </div>
                                    <button
                                        type="button"
                                        role="switch"
                                        aria-checked={checked}
                                        aria-labelledby={`cookie-cat-${row.key}`}
                                        data-testid={`cookie-toggle-${row.key}`}
                                        onClick={() =>
                                            setDraft((prev) => ({
                                                ...prev,
                                                [row.key]: !prev[row.key],
                                            }))
                                        }
                                        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#153B24] focus-visible:ring-offset-2 cursor-pointer ${
                                            checked
                                                ? "bg-[#153B24] border-[#153B24]"
                                                : "bg-[#E4EDC7] border-[#B9D399]"
                                        }`}
                                    >
                                        <span className="sr-only">
                                            {checked ? t.enabled : t.disabled}
                                        </span>
                                        <span
                                            className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                                                checked
                                                    ? isRTL
                                                        ? "-translate-x-6"
                                                        : "translate-x-6"
                                                    : isRTL
                                                        ? "-translate-x-1"
                                                        : "translate-x-1"
                                            }`}
                                        />
                                    </button>
                                </div>
                                <p className="text-xs sm:text-sm text-[#35533F] leading-relaxed">
                                    {row.description}
                                </p>
                            </div>
                        );
                    })}

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-[#4A6452]">
                        <div className="flex items-center gap-3">
                            <Link
                                prefetch={false}
                                href={getLocalizedHref("/organica/privacy-policy", lang)}
                                onClick={closePreferences}
                                className="underline hover:text-[#153B24]"
                            >
                                {t.privacyPolicy}
                            </Link>
                            <span aria-hidden="true">•</span>
                            <Link
                                prefetch={false}
                                href={getLocalizedHref("/organica/cookie-policy", lang)}
                                onClick={closePreferences}
                                className="underline hover:text-[#153B24]"
                            >
                                {t.cookiePolicy}
                            </Link>
                        </div>
                        <span>
                            {t.policyVersion}: {CONSENT_POLICY_VERSION}
                        </span>
                    </div>
                </div>

                {/* Footer Actions — equally prominent, no dark patterns */}
                <div className="px-5 py-4 sm:px-6 border-t border-[#D5DFC1] bg-[#F2F6E2] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 shrink-0">
                    <div className="flex flex-col sm:flex-row gap-2.5">
                        <button
                            type="button"
                            onClick={rejectAll}
                            data-testid="modal-reject-all"
                            className="px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold border border-[#153B24]/35 bg-white text-[#153B24] hover:bg-[#E4EDC7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#153B24] transition-colors cursor-pointer"
                        >
                            {t.rejectAll}
                        </button>
                        <button
                            type="button"
                            onClick={acceptAll}
                            data-testid="modal-accept-all"
                            className="px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold border border-[#153B24]/35 bg-white text-[#153B24] hover:bg-[#E4EDC7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#153B24] transition-colors cursor-pointer"
                        >
                            {t.acceptAll}
                        </button>
                    </div>
                    <button
                        type="button"
                        onClick={() => savePreferences(draft)}
                        data-testid="modal-save-preferences"
                        className="px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold text-[#FAFBF0] bg-[#153B24] hover:bg-[#1E4F32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDB64D] transition-colors shadow-sm cursor-pointer"
                    >
                        {t.save}
                    </button>
                </div>
            </div>
        </div>
    );
}
