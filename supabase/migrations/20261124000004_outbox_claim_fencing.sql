-- Migration: 20261124000004_outbox_claim_fencing.sql
-- Description: Adds cryptographically unique claim token lease fencing to public.lead_notifications.
-- Prevents stale workers from updating or completing a job after its lease has been reclaimed.
-- Safe to execute repeatedly (Idempotent).

-- 1. Add claim_token column to lead_notifications
ALTER TABLE public.lead_notifications 
    ADD COLUMN IF NOT EXISTS claim_token UUID;

-- 2. Index on claim_token for rapid verification
CREATE INDEX IF NOT EXISTS idx_outbox_claim_token 
    ON public.lead_notifications (claim_token) 
    WHERE claim_token IS NOT NULL;

-- 3. Replace claim_next_notification_job stored procedure with token generation
CREATE OR REPLACE FUNCTION public.claim_next_notification_job(
    p_worker_id TEXT,
    p_stale_seconds INT DEFAULT 300
)
RETURNS SETOF public.lead_notifications AS $$
DECLARE
    v_new_token UUID := gen_random_uuid();
BEGIN
    RETURN QUERY
    UPDATE public.lead_notifications
    SET status = 'processing',
        claim_token = v_new_token,
        locked_at = now(),
        locked_by = p_worker_id,
        attempts = public.lead_notifications.attempts + 1,
        last_attempt_at = now(),
        updated_at = now()
    WHERE id = (
        SELECT id FROM public.lead_notifications
        WHERE (
            -- Case A: Pending or retry scheduled and due
            (status IN ('pending', 'retry_scheduled')
             AND next_retry_at <= now()
             AND (locked_at IS NULL OR locked_at < now() - (p_stale_seconds || ' seconds')::INTERVAL))
            OR
            -- Case B: Stale processing job whose worker lease expired
            (status = 'processing'
             AND locked_at < now() - (p_stale_seconds || ' seconds')::INTERVAL)
        )
        ORDER BY created_at ASC
        LIMIT 1
        FOR UPDATE SKIP LOCKED
    )
    RETURNING *;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 4. Stored Procedure: Fenced Job Completion
CREATE OR REPLACE FUNCTION public.complete_notification_job_fenced(
    p_job_id UUID,
    p_claim_token UUID,
    p_provider_message_id TEXT
)
RETURNS BOOLEAN AS $$
DECLARE
    v_rows_affected INT;
BEGIN
    UPDATE public.lead_notifications
    SET status = 'sent',
        provider_message_id = p_provider_message_id,
        provider_error = NULL,
        claim_token = NULL,
        locked_at = NULL,
        locked_by = NULL,
        updated_at = now()
    WHERE id = p_job_id 
      AND claim_token = p_claim_token;

    GET DIAGNOSTICS v_rows_affected = ROW_COUNT;
    RETURN (v_rows_affected > 0);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 5. Stored Procedure: Fenced Job Failure
CREATE OR REPLACE FUNCTION public.fail_notification_job_fenced(
    p_job_id UUID,
    p_claim_token UUID,
    p_error_message TEXT,
    p_is_transient BOOLEAN
)
RETURNS TABLE (
    success BOOLEAN,
    new_status TEXT,
    next_retry TIMESTAMPTZ
) AS $$
DECLARE
    v_attempts INT;
    v_max_attempts INT;
    v_should_retry BOOLEAN;
    v_backoff_seconds INT;
    v_next_retry TIMESTAMPTZ := NULL;
    v_status TEXT;
    v_rows_affected INT;
BEGIN
    -- Fetch current attempt count and threshold
    SELECT attempts, max_attempts INTO v_attempts, v_max_attempts
    FROM public.lead_notifications
    WHERE id = p_job_id AND claim_token = p_claim_token;

    IF NOT FOUND THEN
        -- Lease lost: Stale worker update rejected!
        RETURN QUERY SELECT FALSE, 'STALE_LEASE'::TEXT, NULL::TIMESTAMPTZ;
        RETURN;
    END IF;

    v_should_retry := p_is_transient AND (v_attempts < v_max_attempts);
    
    IF v_should_retry THEN
        v_backoff_seconds := LEAST(3600, (2 ^ v_attempts) * 60);
        v_next_retry := now() + (v_backoff_seconds || ' seconds')::INTERVAL;
        v_status := 'retry_scheduled';
    ELSE
        v_status := 'permanently_failed';
    END IF;

    UPDATE public.lead_notifications
    SET status = v_status,
        provider_error = substring(p_error_message from 1 for 500),
        next_retry_at = COALESCE(v_next_retry, next_retry_at),
        claim_token = NULL,
        locked_at = NULL,
        locked_by = NULL,
        updated_at = now()
    WHERE id = p_job_id 
      AND claim_token = p_claim_token;

    GET DIAGNOSTICS v_rows_affected = ROW_COUNT;
    RETURN QUERY SELECT (v_rows_affected > 0), v_status, v_next_retry;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

COMMENT ON COLUMN public.lead_notifications.claim_token IS 
    'Cryptographically unique token assigned per worker claim to fence out stale updates.';
