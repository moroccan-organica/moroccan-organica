"use client";

import React, {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import {
    buildConsentRecord,
    clearAnalyticsCookies,
    clearFunctionalStorage,
    ConsentPreferences,
    ConsentRecord,
    ConsentStatus,
    DEFAULT_CONSENT_PREFERENCES,
    ensureGtagShim,
    initGoogleConsentDefault,
    readConsentCookie,
    updateGoogleConsent,
    writeConsentCookie,
} from "@/lib/privacy/consent";

interface ConsentContextValue {
    consent: ConsentRecord | null;
    preferences: ConsentPreferences;
    hasDecision: boolean;
    isReady: boolean;
    isBannerVisible: boolean;
    isModalOpen: boolean;
    openPreferences: () => void;
    closePreferences: () => void;
    acceptAll: () => void;
    rejectAll: () => void;
    savePreferences: (
        partial: Pick<ConsentPreferences, "functional" | "analytics" | "marketing">
    ) => void;
    withdrawConsent: () => void;
}

const ConsentContext = createContext<ConsentContextValue | undefined>(undefined);

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID?.trim() || "";

function enableGoogleAnalytics(gaId: string, prefs: ConsentPreferences): void {
    if (!gaId || typeof window === "undefined" || typeof document === "undefined") return;

    window[`ga-disable-${gaId}`] = false;
    ensureGtagShim();
    updateGoogleConsent(prefs);

    if (!window.__moGaScriptLoaded && !document.getElementById("mo-ga4-script")) {
        const script = document.createElement("script");
        script.id = "mo-ga4-script";
        script.async = true;
        script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
        document.head.appendChild(script);
        window.__moGaScriptLoaded = true;
    }

    if (window.__moGaConfiguredId !== gaId) {
        window.__moGaConfiguredId = gaId;
        window.gtag?.("js", new Date());
        window.gtag?.("config", gaId, {
            anonymize_ip: true,
            allow_google_signals: prefs.marketing,
            allow_ad_personalization_signals: prefs.marketing,
        });
    } else {
        window.gtag?.("config", gaId, {
            anonymize_ip: true,
            allow_google_signals: prefs.marketing,
            allow_ad_personalization_signals: prefs.marketing,
        });
    }
}

function disableGoogleAnalytics(gaId: string, prefs: ConsentPreferences): void {
    if (typeof window === "undefined") return;
    if (gaId) {
        window[`ga-disable-${gaId}`] = true;
    }
    updateGoogleConsent(prefs);
    clearAnalyticsCookies();
}

export function ConsentProvider({ children }: { children: React.ReactNode }) {
    const [consent, setConsent] = useState<ConsentRecord | null>(null);
    const [isReady, setIsReady] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const prevAnalyticsRef = useRef<boolean>(false);

    const applyPreferencesToTrackers = useCallback((prefs: ConsentPreferences) => {
        if (prefs.analytics) {
            if (GA_MEASUREMENT_ID) {
                enableGoogleAnalytics(GA_MEASUREMENT_ID, prefs);
            } else {
                updateGoogleConsent(prefs);
            }
            prevAnalyticsRef.current = true;
        } else {
            if (prevAnalyticsRef.current) {
                disableGoogleAnalytics(GA_MEASUREMENT_ID, prefs);
            } else {
                updateGoogleConsent(prefs);
            }
            prevAnalyticsRef.current = false;
        }

        if (!prefs.functional) {
            clearFunctionalStorage();
        }
    }, []);

    useEffect(() => {
        // Basic Consent Mode V2: always initialize default denied signals first.
        initGoogleConsentDefault();

        const stored = readConsentCookie();
        if (stored) {
            applyPreferencesToTrackers(stored.categories);
        }

        const frameId = window.requestAnimationFrame(() => {
            setConsent(stored);
            setIsReady(true);
        });
        return () => window.cancelAnimationFrame(frameId);
    }, [applyPreferencesToTrackers]);

    const persistDecision = useCallback(
        (
            categories: Pick<ConsentPreferences, "functional" | "analytics" | "marketing">,
            status: ConsentStatus
        ) => {
            const record = buildConsentRecord(categories, status);
            writeConsentCookie(record);
            setConsent(record);
            setIsModalOpen(false);
            applyPreferencesToTrackers(record.categories);
        },
        [applyPreferencesToTrackers]
    );

    const acceptAll = useCallback(() => {
        persistDecision(
            { functional: true, analytics: true, marketing: true },
            "accepted"
        );
    }, [persistDecision]);

    const rejectAll = useCallback(() => {
        persistDecision(
            { functional: false, analytics: false, marketing: false },
            "rejected"
        );
    }, [persistDecision]);

    const savePreferences = useCallback(
        (partial: Pick<ConsentPreferences, "functional" | "analytics" | "marketing">) => {
            const allAccepted = partial.functional && partial.analytics && partial.marketing;
            const allRejected = !partial.functional && !partial.analytics && !partial.marketing;
            const status: ConsentStatus = allAccepted
                ? "accepted"
                : allRejected
                    ? "rejected"
                    : "customized";
            persistDecision(partial, status);
        },
        [persistDecision]
    );

    const withdrawConsent = useCallback(() => {
        rejectAll();
    }, [rejectAll]);

    const openPreferences = useCallback(() => {
        setIsModalOpen(true);
    }, []);

    const closePreferences = useCallback(() => {
        setIsModalOpen(false);
    }, []);

    const preferences = consent?.categories ?? DEFAULT_CONSENT_PREFERENCES;
    const hasDecision = consent !== null;
    const isBannerVisible = isReady && !hasDecision && !isModalOpen;

    const value = useMemo<ConsentContextValue>(
        () => ({
            consent,
            preferences,
            hasDecision,
            isReady,
            isBannerVisible,
            isModalOpen,
            openPreferences,
            closePreferences,
            acceptAll,
            rejectAll,
            savePreferences,
            withdrawConsent,
        }),
        [
            consent,
            preferences,
            hasDecision,
            isReady,
            isBannerVisible,
            isModalOpen,
            openPreferences,
            closePreferences,
            acceptAll,
            rejectAll,
            savePreferences,
            withdrawConsent,
        ]
    );

    return (
        <ConsentContext.Provider value={value}>
            {children}
            {/* Consent-gated Vercel telemetry: zero analytics beacons before explicit Analytics consent */}
            {isReady && preferences.analytics && (
                <>
                    <Analytics />
                    <SpeedInsights />
                </>
            )}
        </ConsentContext.Provider>
    );
}

export function useConsent(): ConsentContextValue {
    const ctx = useContext(ConsentContext);
    if (!ctx) {
        throw new Error("useConsent must be used inside ConsentProvider");
    }
    return ctx;
}
