-- =============================================================================
-- PHASE 04.2 — Rollback Script for Hardened Cookie Consent Evidence Log
-- Project: Moroccan Organica (organica-prod / cxrndkybpmaeswmjsahq)
-- Status: PROPOSAL ONLY — DO NOT EXECUTE WITHOUT OWNER APPROVAL
-- Note: Browser cookie mo_consent_v1 & Consent Mode V2 keep rejection/withdrawal
--       functional even if this database subsystem is rolled back.
-- =============================================================================

BEGIN;

-- 1. Unschedule daily pg_cron job if it exists
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM pg_extension WHERE extname = 'pg_cron') THEN
        IF EXISTS (
            SELECT 1 FROM cron.job WHERE jobname = 'cleanup-expired-cookie-consent-events'
        ) THEN
            PERFORM cron.unschedule('cleanup-expired-cookie-consent-events');
        END IF;
    END IF;
END
$$;

-- 2. Drop RPC / helper functions
DROP FUNCTION IF EXISTS public.record_cookie_consent_event(uuid, uuid, public.consent_action, boolean, boolean, boolean, varchar);
DROP FUNCTION IF EXISTS public.cleanup_expired_cookie_consent_events(integer, integer);
DROP FUNCTION IF EXISTS public.cookie_consent_storage_status(bigint);

-- 3. Drop consent evidence & budget state tables
--    CAUTION: Export required audit evidence to secure offline storage before dropping.
DROP TABLE IF EXISTS public.cookie_consent_events;
DROP TABLE IF EXISTS public.cookie_consent_budget_state;

-- 4. Drop enum type
DROP TYPE IF EXISTS public.consent_action;

COMMIT;
