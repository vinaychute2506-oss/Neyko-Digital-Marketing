# NEYKO — Temporary Vercel Demo Deployment Preparation

**Status:** Prepared — **NOT DEPLOYED** (halted at pre-publish gate)  
**Target:** Temporary Vercel Preview URL (`*.vercel.app`)  
**Intended Production Canonical:** `https://neyko.com` (preserved)  
**Backend / Email Status:** Disconnected — Supabase & Resend remain disabled (`503` honest unavailable state on `/api/contact`)

---

## 1. Exact Repository & Workspace State

- **Git Initialization:** `C:\Users\Takemichi\Desktop\New folder` is currently **not** a Git repository (`fatal: not a git repository`). No Git remote is configured.
- **Lockfiles:**
  - App lockfile: `C:\Users\Takemichi\Desktop\New folder\package-lock.json`
  - Parent Desktop lockfile: `C:\Users\Takemichi\Desktop\package-lock.json` (triggers a non-fatal Next.js Turbopack root inference warning locally; does not affect Vercel builds when deploying only the project folder).
- **Environment Files:** Only `.env.example` exists on disk. No `.env.local` or `.env.production` file is present.
- **Local Build & Verification:**
  - `npm run lint`: ✅ `0` errors, `0` warnings
  - `npm run build`: ✅ `26` static/SSG + `3` dynamic routes compiled cleanly
  - `tests/verify_phase_8_6_5.mjs`: ✅ ALL PASSED (`16/16` routes, `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, `/opengraph-image`, security headers, `12/12` single-hop `308` redirects)

---

## 2. Exclusions & Clean Deployment Configuration

All local files are preserved on disk (zero deletions). Exclusions are enforced via `.gitignore` and `.vercelignore`:

### Updated `.gitignore`
Added exclusions for:
- `client-demo-*.mp4`
- `record-demo.js`
- `backups_8_5_6_r/`
- `backups_8_5_7/`
- `evidence_8_5_6/`
- `evidence_8_5_7/`
- `evidence_8_6/`
- `scratch/`
- `Zomato Pipeline/`

### Created `.vercelignore`
Excludes non-runtime workspace items from Vercel CLI uploads:
- `node_modules`, `.next`, `.git`, `.env*`
- `client-demo-*.mp4`, `record-demo.js`
- `backups_8_5_6_r`, `backups_8_5_7`, `evidence_8_5_6`, `evidence_8_5_7`, `evidence_8_6`, `scratch`, `Zomato Pipeline`
- `tests`, `scripts`, `supabase`, `AGENTS.md`, `CLAUDE.md`, `README.md`

### Created `vercel.json`
```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "nextjs",
  "buildCommand": "npm run build",
  "installCommand": "npm ci"
}
```

---

## 3. Temporary Preview `noindex` Safeguard

Preserved `https://neyko.com` as the production canonical domain across `layout.js`, all routes, and `sitemap.js`, while adding automatic `noindex` protection for preview/demo deployments:

- **`next.config.mjs`:** When `VERCEL_ENV === 'preview'` or `DEMO_NOINDEX === 'true'`, injects HTTP header `X-Robots-Tag: noindex, nofollow, noarchive` across `/:path*`.
- **`src/app/robots.js`:** When `VERCEL_ENV === 'preview'` or `DEMO_NOINDEX === 'true'`, serves `User-Agent: *` / `Disallow: /` on `/robots.txt`.
- In normal production mode (`https://neyko.com` without `DEMO_NOINDEX`), `robots.txt` allows `/` and points to `https://neyko.com/sitemap.xml`.

---

## 4. Environment Variable Requirements (Demo Mode vs. Future Production)

### Required for Temporary Vercel Demo (Keep Backend Disconnected)
| Variable | Value in Demo Mode | Purpose |
|---|---|---|
| `DEMO_NOINDEX` | `true` *(recommended if using Vercel's Production slot on a `*.vercel.app` URL)* | Forces `X-Robots-Tag: noindex, nofollow, noarchive` & `Disallow: /` |
| `NEXT_PUBLIC_SUPABASE_URL` | **Unset** | Keeps Supabase disabled (`503` honest contact state) |
| `SUPABASE_SERVICE_ROLE_KEY` | **Unset** | Server-only; do not add in demo mode |
| `RESEND_API_KEY` | **Unset** | Keeps email disabled in demo mode |
| `CRON_SECRET` | **Unset** | Outbox cron disabled in demo mode |

### Deferred Until Phase 8.5.7.4B / 8.5.7.4C / Production
- `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`
- `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `LEAD_NOTIFICATION_RECIPIENT`
- `CRON_SECRET`, `RATE_LIMIT_HASH_SECRET`, `NEXT_PUBLIC_APP_URL`

---

## 5. Remaining Blockers Before Full Production

1. Git repository initialization & remote setup (if deploying via GitHub/GitLab → Vercel) OR deploying directly via `vercel` CLI using `.vercelignore`.
2. Temporary demo `noindex` verification on the assigned `*.vercel.app` URL after preview publish.
3. Custom domain (`neyko.com`) approval and DNS/TLS configuration.
4. Phase 8.5.7.4B (Supabase live verification) and Phase 8.5.7.4C (controlled internal Resend test).

---

## 6. Deployment Steps (Awaiting Your Explicit Approval)

**Option 1 — Direct Vercel Preview via CLI (fastest, no Git repo required yet):**
1. Authenticate Vercel CLI (`vercel login`) and link/create project (`vercel link`).
2. Deploy to a Preview URL: `vercel` (sets `VERCEL_ENV=preview` automatically → `noindex` active, no custom domain, no Supabase/Resend).
3. Test the assigned `https://<preview>.vercel.app` URL: routes, images, animations, mobile layouts, `X-Robots-Tag: noindex`, `robots.txt` (`Disallow: /`), security headers, and `/contact` honest `503` behavior.

**Option 2 — Clean Git Repository → Vercel Preview:**
1. Run `git init` inside `C:\Users\Takemichi\Desktop\New folder` (`.gitignore` already excludes recordings, backups, evidence, scratch, and `Zomato Pipeline/`).
2. Review `git status` to confirm only app files + config are staged, then commit and push to a private Git repo.
3. Import into Vercel without adding Supabase/Resend env vars, set `DEMO_NOINDEX=true` on the temporary deployment, and verify the preview URL.
