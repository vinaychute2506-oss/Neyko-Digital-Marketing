-- Migration: 20261124000003_atomic_lead_outbox_trigger.sql
-- Description: Enforces 100% ACID atomicity between lead insertion and outbox job creation.
-- When a lead is inserted into public.leads, two notification jobs are automatically created
-- within the exact same database transaction.
-- Safe to execute repeatedly (Idempotent).

-- 1. Create trigger function for automatic outbox job enrollment
CREATE OR REPLACE FUNCTION public.handle_lead_outbox_enrollment()
RETURNS TRIGGER AS $$
DECLARE
    v_internal_recipient TEXT;
    v_lead_payload JSONB;
BEGIN
    -- Determine internal alert recipient (configurable via PostgreSQL setting or default)
    v_internal_recipient := NULLIF(current_setting('app.settings.lead_notification_recipient', true), '');
    IF v_internal_recipient IS NULL THEN
        v_internal_recipient := 'inbound-leads@neyko.com';
    END IF;

    -- Serialize the complete lead row to JSONB snapshot
    v_lead_payload := to_jsonb(NEW);

    -- 1. Enroll Internal Team Alert Job
    INSERT INTO public.lead_notifications (
        lead_id,
        notification_type,
        recipient,
        subject,
        payload,
        status,
        attempts,
        max_attempts,
        next_retry_at,
        idempotency_key,
        created_at,
        updated_at
    ) VALUES (
        NEW.id,
        'internal_alert',
        v_internal_recipient,
        '[Inbound Lead] ' || COALESCE(NEW.company, 'Direct Individual') || ' - ' || COALESCE(NEW.service_interest, 'General'),
        v_lead_payload,
        'pending',
        0,
        3,
        now(),
        NEW.id::text || ':internal_alert',
        now(),
        now()
    )
    ON CONFLICT (idempotency_key) DO NOTHING;

    -- 2. Enroll Visitor Submission Receipt Job
    INSERT INTO public.lead_notifications (
        lead_id,
        notification_type,
        recipient,
        subject,
        payload,
        status,
        attempts,
        max_attempts,
        next_retry_at,
        idempotency_key,
        created_at,
        updated_at
    ) VALUES (
        NEW.id,
        'visitor_receipt',
        NEW.email,
        'Confirmation: We received your inquiry | NEYKO',
        v_lead_payload,
        'pending',
        0,
        3,
        now(),
        NEW.id::text || ':visitor_receipt',
        now(),
        now()
    )
    ON CONFLICT (idempotency_key) DO NOTHING;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 2. Attach trigger to public.leads
DROP TRIGGER IF EXISTS trg_enroll_lead_outbox ON public.leads;
CREATE TRIGGER trg_enroll_lead_outbox
    AFTER INSERT ON public.leads
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_lead_outbox_enrollment();

-- 3. Document trigger purpose
COMMENT ON FUNCTION public.handle_lead_outbox_enrollment() IS 
    'Atomic transactional trigger automatically enrolling internal_alert and visitor_receipt outbox jobs upon lead insertion.';
