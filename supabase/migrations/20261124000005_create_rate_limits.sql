-- Migration: 20261124000005_create_rate_limits.sql
-- Description: Shared, atomic, database-backed rate limiter in PostgreSQL.
-- Replaces development-only in-memory limiter with a distributed atomic token window.
-- Safe to execute repeatedly (Idempotent).

-- 1. Create rate_limits table
CREATE TABLE IF NOT EXISTS public.rate_limits (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ip_hash TEXT NOT NULL,
    window_start TIMESTAMPTZ NOT NULL,
    request_count INTEGER NOT NULL DEFAULT 1,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT uq_ip_window UNIQUE (ip_hash, window_start)
);

-- 2. Index for lookup performance
CREATE INDEX IF NOT EXISTS idx_rate_limits_ip_window 
    ON public.rate_limits (ip_hash, window_start);

CREATE INDEX IF NOT EXISTS idx_rate_limits_created 
    ON public.rate_limits (created_at);

-- 3. Stored Procedure: Atomic Check and Increment
-- Executes within a single atomic PostgreSQL statement (INSERT ... ON CONFLICT DO UPDATE).
-- Zero race conditions, no window skew, completely shared across serverless instances.
CREATE OR REPLACE FUNCTION public.check_and_increment_rate_limit(
    p_ip_hash TEXT,
    p_window_seconds INT DEFAULT 900,  -- 15 minutes default
    p_max_requests INT DEFAULT 5       -- 5 requests max default
)
RETURNS TABLE (
    allowed BOOLEAN,
    remaining INT,
    reset_at TIMESTAMPTZ
) AS $$
DECLARE
    v_now TIMESTAMPTZ := now();
    -- Normalize window_start to fixed boundary intervals
    v_window_start TIMESTAMPTZ := to_timestamp(floor(extract(epoch from v_now) / p_window_seconds) * p_window_seconds);
    v_reset_at TIMESTAMPTZ := v_window_start + (p_window_seconds || ' seconds')::INTERVAL;
    v_count INT;
BEGIN
    -- Atomic upsert: Check & increment in one database statement
    INSERT INTO public.rate_limits (ip_hash, window_start, request_count, created_at, updated_at)
    VALUES (p_ip_hash, v_window_start, 1, v_now, v_now)
    ON CONFLICT (ip_hash, window_start)
    DO UPDATE SET 
        request_count = public.rate_limits.request_count + 1,
        updated_at = v_now
    RETURNING request_count INTO v_count;

    IF v_count <= p_max_requests THEN
        RETURN QUERY SELECT TRUE, (p_max_requests - v_count), v_reset_at;
    ELSE
        RETURN QUERY SELECT FALSE, 0, v_reset_at;
    END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 4. Stored Procedure: Periodic Cleanup for Expired Windows
CREATE OR REPLACE FUNCTION public.cleanup_expired_rate_limits(
    p_older_than_seconds INT DEFAULT 3600
)
RETURNS INT AS $$
DECLARE
    v_deleted INT;
BEGIN
    DELETE FROM public.rate_limits
    WHERE created_at < now() - (p_older_than_seconds || ' seconds')::INTERVAL;
    GET DIAGNOSTICS v_deleted = ROW_COUNT;
    RETURN v_deleted;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 5. Strict Row-Level Security
ALTER TABLE public.rate_limits ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.rate_limits FROM PUBLIC;
REVOKE ALL ON public.rate_limits FROM anon;
REVOKE ALL ON public.rate_limits FROM authenticated;

GRANT ALL ON public.rate_limits TO service_role;

DROP POLICY IF EXISTS "service_role_rate_limits_access" ON public.rate_limits;
CREATE POLICY "service_role_rate_limits_access" 
    ON public.rate_limits 
    FOR ALL 
    TO service_role 
    USING (true) 
    WITH CHECK (true);

COMMENT ON TABLE public.rate_limits IS 
    'Atomic rate-limiting counters keyed by salted IP hashes.';
