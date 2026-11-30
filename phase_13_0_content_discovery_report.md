# NEYKO — Phase 13.0: Client Content Integration — Read-Only Discovery Report

**Baseline:** Phases 11/11.1 (Mobile) and Phases 12/12.1 (Futuristic Motion) signed off; `9/9` regression suites and `144/144` responsive checks passing.  
**Reference Source:** `evidence_11_content_audit/NEYKO_Website_Content_Audit_and_Client_Requirements.pdf` + read-only inspection of all 16 retained routes in `src/`.  
**Strict Boundaries Observed:** Zero website files edited; zero fabricated metrics, testimonials, addresses, or client data; Supabase and Resend remain disconnected.

---

## 1. Executive Summary
The NEYKO website (`A.I. Tech. Growth. Everything.`) has complete structural copy and portfolio-aligned positioning across all 16 retained routes, including full 6-page alignment for **Meta Ads** and **Google Ads** on `/services/growth-performance`.

However, transitioning the site from a **conceptual / illustrative public demo** to a **commercially launch-ready agency site** depends on client-supplied facts and assets in three tiers:
1. **Priority 1 (Launch Blockers):** Legal entity registration & privacy/terms details (`/privacy`, `/terms`), official business contact info & clickable social URLs (`/contact`, `Footer.jsx`), and final domain confirmation (`neyko.com` vs. alternate) for SEO canonicals & JSON-LD.
2. **Priority 2 (Credibility & Proof):** Real approved imagery, short-form reels, storefront/dashboard screenshots, scope/deliverables, and any client-approved outcomes for `/work`, `/work/cremevora`, `/work/waak`, `/work/aadil-fragrances`, and `/services/*`, plus client decisions on LinkedIn Ads scope and sanitized Meta/Google Ads sample sheets.
3. **Priority 3 (Optional Brand & Hiring):** Agency founding story, leadership/team bios & portraits (`/about`), and active job openings (`/careers`).

---

## 2. Reference PDF Alignment vs. Remaining Gaps
- **`NEYKO Business Portfolio 2026`:**
  - *Already Accurate:* Central tagline (`A.I. Tech. Growth. Everything.`), 4 Primary Capabilities, 6 Complementary Disciplines, 5-Stage NEYKO Method (`Discover → Improve`), conceptual Selected Work (`Crèmevora`, `WAAK`, `Aadil Fragrances`), 4 Additional Formats (`Travel & Hospitality`, `Fashion & Retail`, `Fitness & Wellness`, `Events & Experiences`), and `@neyko.creative` handle.
  - *Needs Client Input:* Real deliverables/photography to replace or supplement conceptual SVG artwork, verified contact email/phone/address, and confirmation on whether additional client brands should be added.
- **`NEYKO Meta & Google Ads (6-Page PDF)`:**
  - *Already Accurate:* Complete 5-step Meta Ads and Google Ads workflows, access requirements, Website CRO (6 points), research, audience & offer strategy, creative SOP, budget/forecasting, campaign mix (Search, Shopping, PMax, Display, Video, Demand Gen), and reporting cadence in `src/data/services.js` + `PaidMediaPlaybook.jsx`.
  - *Needs Client Decision:* Whether to publish sanitized downloadable/sub-page templates for the 9 Meta Ads sample references (`CRO sample`, `Research sample`, `Competitor sample`, `Audience sample`, `Cohort sample`, `Offers sample`, `Creative SOP`, `Hero products`, `Budget plan`, `Forecast`) and external/internal guidance link for Google Ads.

---

## 3. Page-by-Page Content Audit (All 16 Retained Routes)

| Route | Accurate & Keep As-Is | Needs Rewrite / Expansion | Missing Client Info / Assets | Priority |
| :--- | :--- | :--- | :--- | :--- |
| **`/` (Homepage)** | 11-section architecture, 3D N hero, positioning copy, 4 Capabilities accordion, 5-Stage Method, AI Orbit, Measurement Dashboard (`Illustrative Framework`). | Replace conceptual Selected Work previews if real client photography is approved; update `Footer.jsx` social links & direct contact info. | Approved work thumbnails/assets; verified social URLs & email; backend auth later. | **P1 / P2** |
| **`/about`** | `One partner. Every touchpoint.`, 4 Operating Levers, Point of View (`The Story` + `The System`), `THINK / MAKE / GROW`, 5-Stage Method. | Optionally add founding story, agency background, and team section if client wants public team presence. | Optional: agency story, founder/team names, roles, bios, headshots, studio photos. | **P3** |
| **`/services`** | Overview of 4 Primary Capabilities + 6 Complementary Disciplines; clean routing to detail pages. | Keep copy intact unless client revises capability scope. | Final sign-off on capability list & discipline mapping. | **P2** |
| **`/services/growth-performance`** | Capability overview, 4-step Performance Loop, interactive `Meta Ads \| Google Ads` tabs covering all 6 PDF pages. | Add LinkedIn Ads playbook tab/section only if client confirms LinkedIn is a core standalone offering; link sanitized sample sheets if approved. | Decision on LinkedIn Ads scope; sanitized Meta/Google sample templates & Google Ads guide link. | **P2** |
| **`/services/brand-social`** | Positioning, social management, editorial calendars, platform presence, 3-step Brand & Social Architecture. | Add visual proof gallery / social grid examples alongside existing copy. | Approved social post examples, grid visuals, and brand creative samples. | **P2** |
| **`/services/content-production`** | Photography, art direction, short-form reels, campaign films, creative concepting, 3-step Creative Engine. | Add embedded or poster-backed media reel showcase. | `2–4` short-form reels/clips (`MP4 < 10MB` + posters) and product photography samples. | **P2** |
| **`/services/digital-data`** | Web/Shopify support, landing pages, CRO, Meta Pixel, GTM, dashboards, 3-step framework. | Add sanitized storefront & analytics visual examples. | Redacted/anonymized Shopify/web UI and dashboard screenshots. | **P2** |
| **`/work`** | 3 Selected Work cards (`Crèmevora`, `WAAK`, `Aadil Fragrances`) + 4 Additional Formats (`Hospitality`, `Fashion`, `Fitness`, `Events`). | Transition conceptual-only framing to client-approved showcase cards once real assets arrive. | Written approval for existing brands (or replacement projects) + hero imagery (`min 1600×1000px`). | **P2** |
| **`/work/cremevora`** | Positioning (`The Art of Sweet Giving.`), 3 focus pillars, capabilities applied, conceptual disclosure. | Expand with client-approved scope, deliverables, and real visuals (remove conceptual-only limitation if real case study is supplied). | Approved bakery/gifting photography, storefront screenshots, verified outcomes/testimonials (if any). | **P2** |
| **`/work/waak`** | Menswear storefront direction (`New Perspective`), 3 focus pillars, capabilities applied. | Expand with real storefront UX screenshots, deliverables, and verified outcomes (if shareable). | Approved WAAK storefront screenshots/lookbook imagery & outcome sign-off. | **P2** |
| **`/work/aadil-fragrances`** | Retail perfume direction (`Aadil Eau de Parfum`), 3 focus pillars, capabilities applied. | Expand with real bottle/product visuals, carousel samples, and verified campaign outcomes (if shareable). | Approved fragrance photography/social assets & outcome sign-off. | **P2** |
| **`/ai-solutions`** | `AI Solutions & Automation.`, 3 capability cards, 8-node orbit, `Illustrative Planning Preview`. | Keep illustrative disclaimer intact; optionally add real anonymized workflow examples. | Optional: client-approved real automation workflow examples. | **P3** |
| **`/contact`** | Validated intake brief (`?service=` / `?category=` prefill), confidentiality note, honest `503` banner. | Display verified official email, optional phone/WhatsApp, city/office hours alongside the form. | Official business email, optional phone/WhatsApp, city/office details; backend authorization later. | **P1** |
| **`/careers`** | `Work with NEYKO.` page structure and General Inquiry CTA to `/contact`. | Replace `"No active openings listed right now"` placeholder if actively hiring. | Optional: open role titles, descriptions, remote/hybrid policy, hiring email. | **P3** |
| **`/privacy`** | 3-section informational privacy structure (`noindex` currently). | Remove *Pre-Launch Note* placeholder; insert binding entity, jurisdiction, cookie/analytics disclosure, and privacy contact; consider indexing once finalized. | Registered legal entity name, reg #, country/jurisdiction, privacy email, GA4/Pixel disclosure preference. | **P1** |
| **`/terms`** | 3-section informational terms structure (`noindex` currently). | Remove *Pre-Launch Note* placeholder; insert binding legal entity, governing law/jurisdiction, and legal notice email. | Registered legal entity name, governing law/jurisdiction, legal notice email. | **P1** |

---

## 4. Prioritized Page-by-Page Content Implementation Roadmap

1. **Phase 13.1 — Priority 1: Domain, Contact, Footer & Legal Readiness (Pre-Launch Gate)**
   - **Files:** `src/app/privacy/page.js`, `src/app/terms/page.js`, `src/components/home/ContactForm.jsx`, `src/components/layout/Footer.jsx`, SEO metadata / `JsonLd.jsx` (`sameAs` + canonical domain).
   - **Action:** Insert confirmed domain, verified email/phone/city, clickable social URLs, and binding legal entity/jurisdiction details; remove *Pre-Launch Note* callouts.
2. **Phase 13.2 — Priority 2: Selected Work Case Studies & Service Proof**
   - **Files:** `src/data/projects.js`, `src/app/work/page.js`, `src/app/work/[slug]/page.js`, `src/components/home/PortfolioMasonry.jsx`, `src/data/services.js`, `src/app/services/[slug]/page.js`, `src/components/services/PaidMediaPlaybook.jsx`, `public/images/` (new approved assets).
   - **Action:** Integrate approved project photography/videos, real deliverables, any client-verified metrics/testimonials, sanitized service screenshots/reels, and client decisions on LinkedIn Ads & Meta/Google Ads sample sheets.
3. **Phase 13.3 — Priority 3: Optional About/Team, AI Examples & Careers**
   - **Files:** `src/app/about/page.js`, `src/app/careers/page.js`, `src/components/home/AiEngine.jsx`.
   - **Action:** Add agency origin story, team bios/headshots, real automation examples, and active job listings if supplied.
4. **Post-Content Gate (Separate Authorization Required):**
   - Connect Supabase & Resend (Phase 8.5.7.4B / 8.5.7.4C) so `/contact` transitions from `503` demo mode to live lead capture, followed by full SEO, mobile, and regression verification.
