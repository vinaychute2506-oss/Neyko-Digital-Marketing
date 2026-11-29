# Neyko-Digital-Marketing

**NEYKO — A.I. Tech. Growth. Everything.**  
One connected growth partner combining strategy, creative, media, technology and measurement.

---

## Tech Stack

- **Framework:** Next.js 16.3.1 (App Router, Turbopack)
- **UI:** React 19, Tailwind CSS v4, Framer Motion
- **3D / Visuals:** Three.js / React Three Fiber with `WebGLFallbackBoundary`
- **Validation:** Zod
- **Backend / Notifications (Paused in Demo Mode):** Supabase & Resend (`src/app/api/contact/route.js` returns HTTP `503` honestly when disconnected)

---

## Local Development

1. Install dependencies:
   ```bash
   npm ci
   ```
2. *(Optional for future backend phases)* Copy `.env.example` to `.env.local`. Leave Supabase and Resend variables unset for frontend demo mode.
3. Start the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

---

## Lint & Production Build

```bash
npm run lint
npm run build
npm run start
```

---

## Architecture & Capabilities

- **Four Primary Capabilities:**
  - Growth & Performance (`/services/growth-performance`, including Meta Ads `#meta-ads` and Google Ads `#google-ads`)
  - Brand & Social (`/services/brand-social`)
  - Content Production (`/services/content-production`)
  - Digital & Data (`/services/digital-data`)
- **Additional Routes:** `/about`, `/ai-solutions`, `/work` (with case studies), `/contact`, `/careers`, `/privacy`, `/terms`
- **SEO & Metadata:** Dynamic `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, `/opengraph-image`, `/twitter-image`, canonical URLs, and Schema.org JSON-LD (`Organization`, `WebSite`, `Service`, `CreativeWork`).

---

## Demo Deployment (Vercel Preview)

- Configured via `vercel.json` and `.vercelignore`.
- Preview deployments (`VERCEL_ENV === "preview"` or `DEMO_NOINDEX === "true"`) automatically emit `X-Robots-Tag: noindex, nofollow, noarchive` and `Disallow: /` in `robots.txt` while preserving `https://neyko.com` canonical configuration for production.
- See `evidence_8_6/final_demo_launch/vercel_deployment_preparation.md` for the full pre-deployment checklist.
