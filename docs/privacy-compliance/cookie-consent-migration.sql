-- =============================================================================
-- PHASE 04.2 — Hardened Cookie Consent Evidence Log Migration
-- Project: Moroccan Organica (organica-prod / cxrndkybpmaeswmjsahq)
-- Status: PROPOSAL ONLY — DO NOT EXECUTE ON PRODUCTION WITHOUT OWNER APPROVAL
-- Target DB: PostgreSQL 17.6 (Supabase Free Plan — 500 MB database limit)
-- Storage Budget: 10 MB (10,485,760 bytes — table + indexes combined)
-- =============================================================================

BEGIN;

-- 1. Compact enum type for explicit consent actions (4 bytes/row)
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM pg_type t
        JOIN pg_namespace n ON n.oid = t.typnamespace
        WHERE n.nspname = 'public' AND t.typname = 'consent_action'
    ) THEN
        CREATE TYPE public.consent_action AS ENUM (
            'accepted',
            'rejected',
            'customized',
            'withdrawn'
        );
    END IF;
END
$$;

-- 2. Minimal, pseudonymous consent evidence table
--    Note: consent_id is a random PSEUDONYMOUS UUID (GDPR Art. 4(5)), not anonymous.
--    Explicitly excludes: IP, email, customer_id, phone, user_agent,
--    browser fingerprint, page URLs, browsing history, cookie payloads.
CREATE TABLE IF NOT EXISTS public.cookie_consent_events (
    id              bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    consent_id      uuid NOT NULL,
    idempotency_key uuid NOT NULL,
    action          public.consent_action NOT NULL,
    functional      boolean NOT NULL,
    analytics       boolean NOT NULL,
    marketing       boolean NOT NULL,
    policy_version  varchar(32) NOT NULL CHECK (char_length(policy_version) BETWEEN 1 AND 32),
    created_at      timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT cookie_consent_action_consistency_chk CHECK (
        (action = 'accepted' AND functional = true AND analytics = true AND marketing = true)
        OR (action IN ('rejected', 'withdrawn') AND functional = false AND analytics = false AND marketing = false)
        OR (action = 'customized' AND (functional OR analytics OR marketing) AND NOT (functional AND analytics AND marketing))
    )
) WITH (
    autovacuum_vacuum_scale_factor = 0.05,
    autovacuum_analyze_scale_factor = 0.05
);

-- 3. Essential indexes ONLY (minimizes index storage on Supabase Free Plan)
CREATE UNIQUE INDEX IF NOT EXISTS cookie_consent_events_idempotency_key_uidx
    ON public.cookie_consent_events (idempotency_key);

CREATE INDEX IF NOT EXISTS cookie_consent_events_created_at_idx
    ON public.cookie_consent_events (created_at);

-- 4. Single-row automated budget monitor & distributed rate-guard state table
--    Stores zero user data and zero IP addresses (always exactly 1 row).
CREATE TABLE IF NOT EXISTS public.cookie_consent_budget_state (
    id                  smallint PRIMARY KEY CHECK (id = 1),
    budget_bytes        bigint NOT NULL DEFAULT 10485760 CHECK (budget_bytes >= 1048576),
    last_total_bytes    bigint NOT NULL DEFAULT 0,
    last_status         text NOT NULL DEFAULT 'OK' CHECK (last_status IN ('OK', 'WARNING_70', 'CRITICAL_85', 'BUDGET_REACHED_100')),
    last_checked_at     timestamptz NOT NULL DEFAULT now(),
    last_alert_level    text,
    last_alert_at       timestamptz,
    warning_count       integer NOT NULL DEFAULT 0,
    window_started_at   timestamptz NOT NULL DEFAULT now(),
    window_insert_count integer NOT NULL DEFAULT 0,
    global_max_per_min  integer NOT NULL DEFAULT 120 CHECK (global_max_per_min BETWEEN 10 AND 1000)
);

INSERT INTO public.cookie_consent_budget_state (id)
VALUES (1)
ON CONFLICT (id) DO NOTHING;

-- 5. Strict Row Level Security (RLS) — zero public access
ALTER TABLE public.cookie_consent_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cookie_consent_budget_state ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.cookie_consent_events FROM PUBLIC, anon, authenticated;
REVOKE ALL ON TABLE public.cookie_consent_budget_state FROM PUBLIC, anon, authenticated;

-- Service role accesses events ONLY via controlled functions or server-side admin reads
GRANT SELECT, INSERT, DELETE ON TABLE public.cookie_consent_events TO service_role;
GRANT SELECT, UPDATE ON TABLE public.cookie_consent_budget_state TO service_role;
GRANT USAGE, SELECT ON SEQUENCE public.cookie_consent_events_id_seq TO service_role;

-- Explicitly excluded from supabase_realtime publication.

-- 6. Storage status reader (read-only helper for monitoring / ops checks)
CREATE OR REPLACE FUNCTION public.cookie_consent_storage_status(
    p_budget_bytes bigint DEFAULT 10485760
)
RETURNS TABLE (
    total_bytes       bigint,
    table_bytes       bigint,
    index_bytes       bigint,
    total_pretty      text,
    row_estimate      bigint,
    pct_of_budget     numeric,
    budget_status     text,
    warning_count     integer,
    last_alert_at     timestamptz
)
LANGUAGE sql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
    WITH sizes AS (
        SELECT
            pg_total_relation_size('public.cookie_consent_events'::regclass) AS total_bytes,
            pg_relation_size('public.cookie_consent_events'::regclass)       AS table_bytes,
            pg_indexes_size('public.cookie_consent_events'::regclass)        AS index_bytes,
            COALESCE((
                SELECT c.reltuples::bigint
                FROM pg_class c
                JOIN pg_namespace n ON n.oid = c.relnamespace
                WHERE n.nspname = 'public' AND c.relname = 'cookie_consent_events'
            ), 0) AS row_estimate
    ),
    state AS (
        SELECT warning_count, last_alert_at
        FROM public.cookie_consent_budget_state
        WHERE id = 1
    )
    SELECT
        s.total_bytes,
        s.table_bytes,
        s.index_bytes,
        pg_size_pretty(s.total_bytes) AS total_pretty,
        GREATEST(s.row_estimate, 0) AS row_estimate,
        round((s.total_bytes::numeric / NULLIF(p_budget_bytes, 0)) * 100, 2) AS pct_of_budget,
        CASE
            WHEN s.total_bytes >= p_budget_bytes THEN 'BUDGET_REACHED_100'
            WHEN s.total_bytes >= (p_budget_bytes * 0.85) THEN 'CRITICAL_85'
            WHEN s.total_bytes >= (p_budget_bytes * 0.70) THEN 'WARNING_70'
            ELSE 'OK'
        END AS budget_status,
        COALESCE(st.warning_count, 0),
        st.last_alert_at
    FROM sizes s
    LEFT JOIN state st ON true;
$$;

REVOKE ALL ON FUNCTION public.cookie_consent_storage_status(bigint) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.cookie_consent_storage_status(bigint) TO service_role;

-- 7. Concurrency-safe, budget-guarded, distributed-rate-limited insert RPC
--    Never silently deletes valid consent evidence when budget is reached.
--    Emits PostgreSQL WARNING logs at 70%, 85%, and 100% threshold transitions.
CREATE OR REPLACE FUNCTION public.record_cookie_consent_event(
    p_consent_id      uuid,
    p_idempotency_key uuid,
    p_action          public.consent_action,
    p_functional      boolean,
    p_analytics       boolean,
    p_marketing       boolean,
    p_policy_version  varchar(32)
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
    v_state        public.cookie_consent_budget_state%ROWTYPE;
    v_total_bytes  bigint;
    v_new_status   text;
    v_pct          numeric;
    v_now          timestamptz := now();
    v_should_alert boolean := false;
BEGIN
    -- Validate action <-> boolean consistency
    IF NOT (
        (p_action = 'accepted' AND p_functional = true AND p_analytics = true AND p_marketing = true)
        OR (p_action IN ('rejected', 'withdrawn') AND p_functional = false AND p_analytics = false AND p_marketing = false)
        OR (p_action = 'customized' AND (p_functional OR p_analytics OR p_marketing) AND NOT (p_functional AND p_analytics AND p_marketing))
    ) THEN
        RAISE EXCEPTION 'Inconsistent consent action and category flags' USING ERRCODE = '22023';
    END IF;

    -- Idempotency fast path (does not consume rate limit or budget)
    IF EXISTS (
        SELECT 1 FROM public.cookie_consent_events WHERE idempotency_key = p_idempotency_key
    ) THEN
        RETURN jsonb_build_object(
            'status', 'duplicate_ignored',
            'persisted', true,
            'allow_optional_tracking', (p_functional OR p_analytics OR p_marketing)
        );
    END IF;

    -- Serialize admission checks atomically across concurrent serverless instances
    PERFORM pg_advisory_xact_lock(hashtext('public.cookie_consent_budget_guard'));

    -- Re-check idempotency after acquiring lock
    IF EXISTS (
        SELECT 1 FROM public.cookie_consent_events WHERE idempotency_key = p_idempotency_key
    ) THEN
        RETURN jsonb_build_object(
            'status', 'duplicate_ignored',
            'persisted', true,
            'allow_optional_tracking', (p_functional OR p_analytics OR p_marketing)
        );
    END IF;

    SELECT * INTO v_state
    FROM public.cookie_consent_budget_state
    WHERE id = 1
    FOR UPDATE;

    -- Measure actual storage (table + indexes combined)
    v_total_bytes := pg_total_relation_size('public.cookie_consent_events'::regclass);
    v_pct := round((v_total_bytes::numeric / NULLIF(v_state.budget_bytes, 0)) * 100, 2);
    v_new_status := CASE
        WHEN v_total_bytes >= v_state.budget_bytes THEN 'BUDGET_REACHED_100'
        WHEN v_total_bytes >= (v_state.budget_bytes * 0.85) THEN 'CRITICAL_85'
        WHEN v_total_bytes >= (v_state.budget_bytes * 0.70) THEN 'WARNING_70'
        ELSE 'OK'
    END;

    -- Threshold transition alert logging (avoids log spam while surfacing actionable warnings)
    v_should_alert := (
        v_new_status <> 'OK'
        AND (
            v_state.last_alert_level IS DISTINCT FROM v_new_status
            OR v_state.last_alert_at IS NULL
            OR v_now - v_state.last_alert_at >= interval '6 hours'
        )
    );

    -- Reset rolling 1-minute global window if expired
    IF v_now - v_state.window_started_at >= interval '60 seconds' THEN
        v_state.window_started_at := v_now;
        v_state.window_insert_count := 0;
    END IF;

    -- Budget reached safeguard: NEVER silently delete valid evidence; refuse new inserts cleanly
    IF v_new_status = 'BUDGET_REACHED_100' THEN
        IF v_should_alert THEN
            RAISE WARNING '[cookie_consent_budget] BUDGET_REACHED_100: % bytes (% %% of % byte budget). New optional tracking blocked until owner expands budget or exports/archives expired rows.',
                v_total_bytes, v_pct, v_state.budget_bytes;
        END IF;

        UPDATE public.cookie_consent_budget_state
        SET last_total_bytes = v_total_bytes,
            last_status = v_new_status,
            last_checked_at = v_now,
            last_alert_level = CASE WHEN v_should_alert THEN v_new_status ELSE last_alert_level END,
            last_alert_at = CASE WHEN v_should_alert THEN v_now ELSE last_alert_at END,
            warning_count = CASE WHEN v_should_alert THEN warning_count + 1 ELSE warning_count END,
            window_started_at = v_state.window_started_at,
            window_insert_count = v_state.window_insert_count
        WHERE id = 1;

        RETURN jsonb_build_object(
            'status', 'degraded_budget_reached',
            'persisted', false,
            'allow_optional_tracking', false,
            'budget_status', v_new_status,
            'pct_of_budget', v_pct
        );
    END IF;

    -- Distributed global rate-limit safeguard (protects Free Plan across all Vercel instances)
    IF v_state.window_insert_count >= v_state.global_max_per_min THEN
        UPDATE public.cookie_consent_budget_state
        SET last_total_bytes = v_total_bytes,
            last_status = v_new_status,
            last_checked_at = v_now,
            window_started_at = v_state.window_started_at,
            window_insert_count = v_state.window_insert_count
        WHERE id = 1;

        RETURN jsonb_build_object(
            'status', 'degraded_rate_limited',
            'persisted', false,
            'allow_optional_tracking', false,
            'budget_status', v_new_status,
            'pct_of_budget', v_pct
        );
    END IF;

    -- Emit actionable warning at 70% / 85% thresholds
    IF v_should_alert THEN
        RAISE WARNING '[cookie_consent_budget] %: % bytes (% %% of % byte budget). Review consent volume and confirm daily cleanup job is active.',
            v_new_status, v_total_bytes, v_pct, v_state.budget_bytes;
    END IF;

    INSERT INTO public.cookie_consent_events (
        consent_id,
        idempotency_key,
        action,
        functional,
        analytics,
        marketing,
        policy_version
    ) VALUES (
        p_consent_id,
        p_idempotency_key,
        p_action,
        p_functional,
        p_analytics,
        p_marketing,
        p_policy_version
    );

    UPDATE public.cookie_consent_budget_state
    SET last_total_bytes = v_total_bytes,
        last_status = v_new_status,
        last_checked_at = v_now,
        last_alert_level = CASE WHEN v_should_alert THEN v_new_status ELSE last_alert_level END,
        last_alert_at = CASE WHEN v_should_alert THEN v_now ELSE last_alert_at END,
        warning_count = CASE WHEN v_should_alert THEN warning_count + 1 ELSE warning_count END,
        window_started_at = v_state.window_started_at,
        window_insert_count = v_state.window_insert_count + 1
    WHERE id = 1;

    RETURN jsonb_build_object(
        'status', 'recorded',
        'persisted', true,
        'allow_optional_tracking', (p_functional OR p_analytics OR p_marketing),
        'budget_status', v_new_status,
        'pct_of_budget', v_pct
    );
END;
$$;

REVOKE ALL ON FUNCTION public.record_cookie_consent_event(uuid, uuid, public.consent_action, boolean, boolean, boolean, varchar) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.record_cookie_consent_event(uuid, uuid, public.consent_action, boolean, boolean, boolean, varchar) TO service_role;

-- 8. Daily bounded retention cleanup function (provisional 180-day retention)
--    Deletes ONLY expired rows in batches of 1,000; never touches unexpired evidence.
--    Also prunes pg_cron history older than 14 days if pg_cron is installed.
CREATE OR REPLACE FUNCTION public.cleanup_expired_cookie_consent_events(
    p_retention_days integer DEFAULT 180,
    p_batch_size     integer DEFAULT 1000
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
    v_deleted_events integer := 0;
    v_deleted_cron   integer := 0;
    v_total_bytes    bigint;
    v_budget_bytes   bigint;
    v_pct            numeric;
    v_status         text;
BEGIN
    IF p_retention_days < 30 THEN
        RAISE EXCEPTION 'Refusing retention cleanup below safety floor of 30 days (got %)', p_retention_days;
    END IF;

    IF p_batch_size < 1 OR p_batch_size > 10000 THEN
        RAISE EXCEPTION 'Batch size must be between 1 and 10000 (got %)', p_batch_size;
    END IF;

    WITH expired AS (
        SELECT id
        FROM public.cookie_consent_events
        WHERE created_at < (now() - make_interval(days => p_retention_days))
        ORDER BY created_at ASC
        LIMIT p_batch_size
    )
    DELETE FROM public.cookie_consent_events t
    USING expired e
    WHERE t.id = e.id;

    GET DIAGNOSTICS v_deleted_events = ROW_COUNT;

    -- Keep cron execution history compact on Supabase Free Plan
    IF EXISTS (SELECT 1 FROM pg_extension WHERE extname = 'pg_cron') THEN
        EXECUTE 'DELETE FROM cron.job_run_details WHERE end_time < now() - interval ''14 days''';
        GET DIAGNOSTICS v_deleted_cron = ROW_COUNT;
    END IF;

    -- Refresh automated budget snapshot after daily cleanup
    SELECT budget_bytes INTO v_budget_bytes FROM public.cookie_consent_budget_state WHERE id = 1;
    v_total_bytes := pg_total_relation_size('public.cookie_consent_events'::regclass);
    v_pct := round((v_total_bytes::numeric / NULLIF(v_budget_bytes, 0)) * 100, 2);
    v_status := CASE
        WHEN v_total_bytes >= v_budget_bytes THEN 'BUDGET_REACHED_100'
        WHEN v_total_bytes >= (v_budget_bytes * 0.85) THEN 'CRITICAL_85'
        WHEN v_total_bytes >= (v_budget_bytes * 0.70) THEN 'WARNING_70'
        ELSE 'OK'
    END;

    IF v_status <> 'OK' THEN
        RAISE WARNING '[cookie_consent_budget] Daily check %: % bytes (% %% of % byte budget).',
            v_status, v_total_bytes, v_pct, v_budget_bytes;
    END IF;

    UPDATE public.cookie_consent_budget_state
    SET last_total_bytes = v_total_bytes,
        last_status = v_status,
        last_checked_at = now()
    WHERE id = 1;

    RETURN jsonb_build_object(
        'deleted_events', v_deleted_events,
        'deleted_cron_logs', v_deleted_cron,
        'total_bytes', v_total_bytes,
        'pct_of_budget', v_pct,
        'budget_status', v_status
    );
END;
$$;

REVOKE ALL ON FUNCTION public.cleanup_expired_cookie_consent_events(integer, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.cleanup_expired_cookie_consent_events(integer, integer) TO service_role;

COMMIT;

-- =============================================================================
-- 9. DAILY SCHEDULED CLEANUP (enable ONLY AFTER owner approves pg_cron on prod)
--
-- CREATE EXTENSION IF NOT EXISTS pg_cron;
--
-- SELECT cron.schedule(
--     'cleanup-expired-cookie-consent-events',
--     '15 3 * * *', -- Daily at 03:15 UTC
--     $$SELECT public.cleanup_expired_cookie_consent_events(180, 1000);$$
-- );
--
-- Verify job & history:
--   SELECT jobid, jobname, schedule, active FROM cron.job;
--   SELECT count(*) FROM cron.job_run_details;
-- Unschedule:
--   SELECT cron.unschedule('cleanup-expired-cookie-consent-events');
-- =============================================================================
