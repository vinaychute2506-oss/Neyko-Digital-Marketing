# Demo Deployment Checklist (Pre-Deployment Preparation)

**No external deployment, DNS, or backend changes have been executed.** Review and confirm the target hosting strategy before proceeding:

## Option A: Temporary Vercel Demo URL (Recommended First Step)
1. **Repository Hygiene:** Ensure `.env.local` is absent (already verified) and exclude/omit root scratch/backup/video files from the deployment commit if pushing via Git.
2. **Vercel Project Settings:**
   - Framework Preset: `Next.js`
   - Build Command: `npm run build`
   - Install Command: `npm ci`
   - Root Directory: `.`
3. **Environment Variables (Demo Mode):**
   - Leave `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `CRON_SECRET` **unset** so `/api/contact` continues returning honest `503` in demo mode.
   - Optionally set `NEXT_PUBLIC_APP_URL` to the temporary Vercel URL once assigned.
4. **Indexing Protection:** On a temporary `*.vercel.app` demo URL, keep preview/demo indexing disabled (`X-Robots-Tag: noindex` is automatic on Vercel Preview deployments; for a Vercel Production slot on a temporary URL, add `noindex` until the final domain is attached).

## Option B: Custom Production Domain (`https://neyko.com`)
1. Confirm `https://neyko.com` DNS & TLS configuration.
2. Complete **Phase 8.5.7.4B** (Supabase live verification) and **Phase 8.5.7.4C** (controlled internal Resend test) before accepting live customer enquiries.
3. Configure production secrets in Vercel Project Environment Variables (`NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `LEAD_NOTIFICATION_RECIPIENT`, `CRON_SECRET`, `RATE_LIMIT_HASH_SECRET`, `NEXT_PUBLIC_APP_URL=https://neyko.com`).
4. Run final live smoke test on `/`, `/services/growth-performance`, `/contact`, `/robots.txt`, `/sitemap.xml`, and `/opengraph-image`.
