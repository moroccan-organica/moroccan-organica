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
    CONSENT_POLICY_VERSION,
    ConsentPreferences,
    ConsentRecord,
    ConsentStatus,
    DEFAULT_CONSENT_PREFERENCES,
    ensureGtagShim,
    generateRandomUuid,
    hasConsentChoiceChanged,
    initGoogleConsentDefault,
    readConsentCookie,
    resolveConsentEventAction,
    submitConsentEvidence,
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

const GA_180D_ROLLOUT_ISO = "2026-12-25T16:19:00.000Z";

function enableGoogleAnalytics(
    gaId: string,
    prefs: ConsentPreferences,
    consentUpdatedAt?: string
): void {
    if (!gaId || typeof window === "undefined" || typeof document === "undefined") return;

    // Returning visitors who consented BEFORE the 180-day cap deploy may still hold
    // legacy 24-month _ga / _ga_* cookies. Clear them once so GA4 immediately recreates
    // them with cookie_expires = 180 days and cookie_update = false.
    if (
        consentUpdatedAt &&
        !Number.isNaN(Date.parse(consentUpdatedAt)) &&
        Date.parse(consentUpdatedAt) < Date.parse(GA_180D_ROLLOUT_ISO) &&
        !window.__moGaScriptLoaded
    ) {
        clearAnalyticsCookies();
    }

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

    // 180-day (6-month) max cookie lifetime to align with CNDP Deliberation D-939-2025.
    // cookie_update: false prevents sliding renewal beyond 6 months from initial consent.
    const gaConfig = {
        anonymize_ip: true,
        cookie_expires: 180 * 24 * 60 * 60,
        cookie_update: false,
        allow_google_signals: prefs.marketing,
        allow_ad_personalization_signals: prefs.marketing,
    };

    if (window.__moGaConfiguredId !== gaId) {
        window.__moGaConfiguredId = gaId;
        window.gtag?.("js", new Date());
        window.gtag?.("config", gaId, gaConfig);
    } else {
        window.gtag?.("config", gaId, gaConfig);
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

    const applyPreferencesToTrackers = useCallback(
        (prefs: ConsentPreferences, consentUpdatedAt?: string) => {
            if (prefs.analytics) {
                if (GA_MEASUREMENT_ID) {
                    enableGoogleAnalytics(GA_MEASUREMENT_ID, prefs, consentUpdatedAt);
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
        },
        []
    );

    useEffect(() => {
        // Basic Consent Mode V2: always initialize default denied signals first.
        initGoogleConsentDefault();

        const stored = readConsentCookie();
        if (stored) {
            applyPreferencesToTrackers(stored.categories, stored.updatedAt);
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
            status: ConsentStatus,
            explicitWithdrawal = false
        ) => {
            const previous = consent ?? readConsentCookie();
            const changed = hasConsentChoiceChanged(previous, categories);
            const action = resolveConsentEventAction(
                previous,
                categories,
                status,
                explicitWithdrawal
            );
            const requestsOptionalTracking =
                categories.functional || categories.analytics || categories.marketing;

            // Rejection & withdrawal ALWAYS execute synchronously and locally, even if Supabase is down.
            if (!requestsOptionalTracking) {
                const record = buildConsentRecord(categories, status, previous?.consentId);
                writeConsentCookie(record);
                setConsent(record);
                setIsModalOpen(false);
                applyPreferencesToTrackers(record.categories);

                if (changed && record.consentId) {
                    void submitConsentEvidence({
                        consentId: record.consentId,
                        idempotencyKey: generateRandomUuid(),
                        action,
                        functional: false,
                        analytics: false,
                        marketing: false,
                        policyVersion: CONSENT_POLICY_VERSION,
                    });
                }
                return;
            }

            // No-op if preferences did not change
            if (!changed) {
                setIsModalOpen(false);
                return;
            }

            // For opt-in decisions (accepted / customized), record consent evidence BEFORE authorizing
            // new optional tracking. If evidence cannot be persisted (budget reached / outage / pending migration),
            // enter safe degraded mode: deny optional tracking rather than authorizing unrecorded opt-ins.
            const candidateRecord = buildConsentRecord(categories, status, previous?.consentId);
            setIsModalOpen(false);

            void (async () => {
                const result = await submitConsentEvidence({
                    consentId: candidateRecord.consentId!,
                    idempotencyKey: generateRandomUuid(),
                    action,
                    functional: candidateRecord.categories.functional,
                    analytics: candidateRecord.categories.analytics,
                    marketing: candidateRecord.categories.marketing,
                    policyVersion: CONSENT_POLICY_VERSION,
                });

                if (result.persisted && result.allowOptionalTracking) {
                    writeConsentCookie(candidateRecord);
                    setConsent(candidateRecord);
                    applyPreferencesToTrackers(candidateRecord.categories);
                } else {
                    const degradedRecord = buildConsentRecord(
                        { functional: false, analytics: false, marketing: false },
                        "rejected",
                        candidateRecord.consentId
                    );
                    writeConsentCookie(degradedRecord);
                    setConsent(degradedRecord);
                    applyPreferencesToTrackers(degradedRecord.categories);
                }
            })();
        },
        [applyPreferencesToTrackers, consent]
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
        persistDecision(
            { functional: false, analytics: false, marketing: false },
            "rejected",
            true
        );
    }, [persistDecision]);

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
