-- Migration: 20261124000001_create_leads_table.sql
-- Description: Unified leads capture table with RLS, audit triggers, security constraints, and notification outbox support.
-- Safe to execute repeatedly (Idempotent).

-- 1. Ensure required cryptographic extensions exist
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 2. Create the unified public.leads table
CREATE TABLE IF NOT EXISTS public.leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    submission_type TEXT NOT NULL DEFAULT 'contact_form' 
        CONSTRAINT chk_submission_type CHECK (submission_type IN ('contact_form', 'strategy_demo')),
    
    -- Submitter core identification
    full_name TEXT NOT NULL 
        CONSTRAINT chk_full_name_length CHECK (char_length(trim(full_name)) >= 2 AND char_length(full_name) <= 100),
    email TEXT NOT NULL 
        CONSTRAINT chk_email_length CHECK (char_length(trim(email)) >= 5 AND char_length(email) <= 255),
    
    -- Commercial qualification attributes (Conditional per submission_type)
    company TEXT 
        CONSTRAINT chk_company_length CHECK (company IS NULL OR (char_length(trim(company)) >= 2 AND char_length(company) <= 100)),
    website TEXT 
        CONSTRAINT chk_website_length CHECK (website IS NULL OR char_length(website) <= 255),
    industry TEXT 
        CONSTRAINT chk_industry_enum CHECK (
            industry IS NULL OR industry IN (
                'e-commerce', 'hospitality', 'real-estate', 'education', 
                'healthcare', 'fashion', 'restaurants', 'startups', 'professional-services'
            )
        ),
    service_interest TEXT 
        CONSTRAINT chk_service_enum CHECK (
            service_interest IS NULL OR service_interest IN (
                'ai-marketing', 'social-media', 'performance-ads', 'ai-content', 
                'branding', 'website', 'automation', 'not-sure'
            )
        ),
    budget_tier TEXT 
        CONSTRAINT chk_budget_enum CHECK (
            budget_tier IS NULL OR budget_tier IN (
                'Under ₹50K', '₹50K–₹1L', '₹1L–₹3L', '₹3L–₹5L', '₹5L+'
            )
        ),
    primary_goal TEXT 
        CONSTRAINT chk_goal_enum CHECK (
            primary_goal IS NULL OR primary_goal IN (
                'leads', 'sales', 'footfall', 'brand', 'creative',
                'Increase Footfall', 'Generate Leads', 'Increase Sales', 'Brand Awareness'
            )
        ),
    location TEXT 
        CONSTRAINT chk_location_length CHECK (location IS NULL OR char_length(location) <= 100),
    
    -- JSONB metadata for non-sensitive contextual telemetry
    metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
    
    -- Operational status lifecycle
    status TEXT NOT NULL DEFAULT 'new' 
        CONSTRAINT chk_status_enum CHECK (status IN ('new', 'contacted', 'qualified', 'disqualified', 'archived')),
    
    -- Durable notification outbox architecture (Phase 8.5.7.2 foundation)
    notification_status TEXT NOT NULL DEFAULT 'pending' 
        CONSTRAINT chk_notification_status CHECK (notification_status IN ('pending', 'processing', 'sent', 'failed', 'disabled')),
    notification_sent BOOLEAN NOT NULL DEFAULT FALSE,
    notification_id TEXT,
    notification_error TEXT,
    notification_attempts INTEGER NOT NULL DEFAULT 0,
    
    -- Anti-abuse telemetry (anonymized)
    ip_hash TEXT,
    user_agent TEXT,
    
    -- Audit timestamps
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),

    -- Conditional business logic constraint: Contact form submissions require company and industry
    CONSTRAINT chk_contact_form_requirements CHECK (
        submission_type != 'contact_form' OR (
            company IS NOT NULL AND char_length(trim(company)) >= 2 AND
            industry IS NOT NULL
        )
    )
);

-- 3. Create high-efficiency indexes for query optimization
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON public.leads (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_email ON public.leads (email);
CREATE INDEX IF NOT EXISTS idx_leads_submission_type ON public.leads (submission_type);
CREATE INDEX IF NOT EXISTS idx_leads_status ON public.leads (status);
CREATE INDEX IF NOT EXISTS idx_leads_notification_outbox ON public.leads (notification_status, created_at) 
    WHERE notification_status IN ('pending', 'failed');

-- 4. Automatic updated_at trigger function
CREATE OR REPLACE FUNCTION public.handle_leads_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_leads_updated_at ON public.leads;
CREATE TRIGGER trg_leads_updated_at
    BEFORE UPDATE ON public.leads
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_leads_updated_at();

-- 5. Strict Row-Level Security (RLS) Configuration
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Deny all public and anonymous privileges
REVOKE ALL ON public.leads FROM PUBLIC;
REVOKE ALL ON public.leads FROM anon;
REVOKE ALL ON public.leads FROM authenticated;

-- Ensure service_role has explicit table permissions
GRANT ALL ON public.leads TO service_role;

-- Defense-in-depth: Explicit service_role policy (Supabase service_role additionally has bypassrls)
DROP POLICY IF EXISTS "service_role_lead_access" ON public.leads;
CREATE POLICY "service_role_lead_access" 
    ON public.leads 
    FOR ALL 
    TO service_role 
    USING (true) 
    WITH CHECK (true);

-- 6. Add descriptive table and column comments
COMMENT ON TABLE public.leads IS 'Unified inbound prospect leads and strategy consultation requests.';
COMMENT ON COLUMN public.leads.submission_type IS 'Origin pipeline identifier: contact_form or strategy_demo.';
COMMENT ON COLUMN public.leads.ip_hash IS 'Salted SHA-256 hash of client IP for privacy-preserving rate limiting.';
COMMENT ON COLUMN public.leads.notification_status IS 'State machine for asynchronous email notifications: pending, processing, sent, failed, disabled.';
COMMENT ON COLUMN public.leads.metadata IS 'Structured non-sensitive telemetry such as referrer, route origin, or blueprint parameters.';
