-- Migration: 20261124000002_create_outbox_table.sql
-- Description: Dedicated transactional notification outbox table with atomic job claiming,
-- idempotency enforcement, exponential backoff scheduling, and stale worker recovery.
-- Safe to execute repeatedly (Idempotent).

-- 1. Create the dedicated lead_notifications outbox table
CREATE TABLE IF NOT EXISTS public.lead_notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lead_id UUID NOT NULL REFERENCES public.leads(id) ON DELETE CASCADE,
    
    -- Notification category and destination
    notification_type TEXT NOT NULL 
        CONSTRAINT chk_outbox_type CHECK (notification_type IN ('internal_alert', 'visitor_receipt')),
    recipient TEXT NOT NULL 
        CONSTRAINT chk_outbox_recipient CHECK (char_length(trim(recipient)) >= 5 AND char_length(recipient) <= 255),
    subject TEXT NOT NULL 
        CONSTRAINT chk_outbox_subject CHECK (char_length(trim(subject)) >= 1 AND char_length(subject) <= 255),
    
    -- Structured render payload (pre-escaped parameters & metadata)
    payload JSONB NOT NULL DEFAULT '{}'::jsonb,
    
    -- State machine: pending -> processing -> sent | retry_scheduled -> permanently_failed
    status TEXT NOT NULL DEFAULT 'pending' 
        CONSTRAINT chk_outbox_status CHECK (status IN ('pending', 'processing', 'sent', 'retry_scheduled', 'permanently_failed')),
    
    -- Retry policy and exponential backoff
    attempts INTEGER NOT NULL DEFAULT 0,
    max_attempts INTEGER NOT NULL DEFAULT 3,
    last_attempt_at TIMESTAMPTZ,
    next_retry_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    
    -- Atomic claiming and worker concurrency locks
    locked_at TIMESTAMPTZ,
    locked_by TEXT,
    
    -- Upstream provider audit telemetry (Resend)
    provider_message_id TEXT,
    provider_error TEXT,
    
    -- Idempotency key to prevent duplicate email dispatches
    idempotency_key TEXT UNIQUE,
    
    -- Audit timestamps
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Indexes for queue performance and stale lock sweeps
CREATE INDEX IF NOT EXISTS idx_outbox_pending_queue 
    ON public.lead_notifications (status, next_retry_at, created_at) 
    WHERE status IN ('pending', 'retry_scheduled');

CREATE INDEX IF NOT EXISTS idx_outbox_lead_id 
    ON public.lead_notifications (lead_id);

CREATE INDEX IF NOT EXISTS idx_outbox_stale_recovery 
    ON public.lead_notifications (status, locked_at) 
    WHERE status = 'processing';

CREATE INDEX IF NOT EXISTS idx_outbox_idempotency 
    ON public.lead_notifications (idempotency_key);

-- 3. Automatic updated_at trigger
DROP TRIGGER IF EXISTS trg_lead_notifications_updated_at ON public.lead_notifications;
CREATE TRIGGER trg_lead_notifications_updated_at
    BEFORE UPDATE ON public.lead_notifications
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_leads_updated_at();

-- 4. PostgreSQL Stored Function: Atomic Job Claiming with SKIP LOCKED
-- Safely claims the next eligible notification job for a worker instance,
-- preventing race conditions and recovering stale jobs automatically.
CREATE OR REPLACE FUNCTION public.claim_next_notification_job(
    p_worker_id TEXT,
    p_stale_seconds INT DEFAULT 300
)
RETURNS SETOF public.lead_notifications AS $$
BEGIN
    RETURN QUERY
    UPDATE public.lead_notifications
    SET status = 'processing',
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
            -- Case B: Stale processing job whose worker died or timed out
            (status = 'processing'
             AND locked_at < now() - (p_stale_seconds || ' seconds')::INTERVAL)
        )
        ORDER BY created_at ASC
        LIMIT 1
        FOR UPDATE SKIP LOCKED
    )
    RETURNING *;
END;
$$ LANGUAGE plpgsql;

-- 5. Strict Row-Level Security (RLS) Configuration
ALTER TABLE public.lead_notifications ENABLE ROW LEVEL SECURITY;

-- Deny all public access
REVOKE ALL ON public.lead_notifications FROM PUBLIC;
REVOKE ALL ON public.lead_notifications FROM anon;
REVOKE ALL ON public.lead_notifications FROM authenticated;

-- Grant access to service_role exclusively
GRANT ALL ON public.lead_notifications TO service_role;

DROP POLICY IF EXISTS "service_role_outbox_access" ON public.lead_notifications;
CREATE POLICY "service_role_outbox_access" 
    ON public.lead_notifications 
    FOR ALL 
    TO service_role 
    USING (true) 
    WITH CHECK (true);

-- 6. Comments
COMMENT ON TABLE public.lead_notifications IS 'Durable transactional email notification outbox with concurrency control.';
COMMENT ON COLUMN public.lead_notifications.idempotency_key IS 'Unique key (e.g. leadId:type) ensuring no duplicate job creation.';
COMMENT ON COLUMN public.lead_notifications.locked_by IS 'Identifier of worker node currently holding processing lock.';
