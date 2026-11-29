# Security & Exposure Report

## 1. HTTP Security Headers (`next.config.mjs`)

Verified on production server (`http://localhost:3001/`):
- `Content-Security-Policy`: `default-src 'self'; script-src 'self' 'unsafe-inline' blob:; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self' blob: data:; worker-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none';`
- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), browsing-topics=()`
- `X-Powered-By`: Disabled (`poweredByHeader: false`)

## 2. Secrets, Environment & Exposure Audit

- **`.env.local` / `.env.production`:** None present on disk; `.env*` is excluded in `.gitignore`.
- **Server-only secrets:** `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `CRON_SECRET`, `RATE_LIMIT_HASH_SECRET` are referenced exclusively in server-side `src/lib/` and `src/app/api/` modules — zero `NEXT_PUBLIC_` secret leakage.
- **Debug endpoints:** None present (`/api/contact` and `/api/cron/process-notifications` are the only API routes; `/api/contact` returns `503` without DB credentials, `/api/cron/process-notifications` requires `Authorization: Bearer <CRON_SECRET>`).
- **Development artifacts:** `evidence_8_6/`, `tests/`, `scripts/`, `backups_8_5_*`, `client-demo-*.mp4` are outside `public/` and `src/`, so Next.js does not serve them over HTTP.
