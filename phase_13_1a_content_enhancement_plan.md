# NEYKO — Phase 13.1A: Approved Website Content Audit & Enhancement Plan

**Status:** Read-Only Content Audit Complete (No source files modified)  
**Target Next Stage:** Phase 13.1B (Approved Content Implementation — Pending User Sign-Off)

---

## A. Executive Summary
Across the 8 authorized core marketing routes (`/`, `/about`, `/services`, `/services/growth-performance`, `/services/brand-social`, `/services/content-production`, `/services/digital-data`, `/ai-solutions`) and 8 supporting routes (`/work`, `/work/cremevora`, `/work/waak`, `/work/aadil-fragrances`, `/contact`, `/careers`, `/privacy`, `/terms`), NEYKO's existing copy is structurally strong, honest, and aligned with the approved brand architecture (`A.I. TECH. GROWTH. EVERYTHING.`, 4 Primary Capabilities, 6 Complementary Disciplines, and 5-Stage NEYKO Method).

Rather than rewriting working copy for the sake of change, this audit identifies **8 surgical, high-impact copy refinements** that:
- Eliminate cross-page phrase repetition (`"Not here to just post."`, `"into one focused operating model"`, and `"AI-powered ideation"` repeated 3× on `/ai-solutions`).
- Sharpen immediate communication of **human strategy + AI speed + connected system value**.
- Clarify how each capability feeds the next (e.g., how organic brand consistency strengthens paid creative testing, and how instrumentation informs CRO and spend).
- Preserve all conceptual disclosures, illustrative disclaimers, Meta/Google Ads 6-page workflows, mobile `44px` touch targets, animations, and `503` contact behavior.

---

## B. Repository Baseline
Verified locally before audit execution:
- **Repository:** `https://github.com/vinaychute2506-oss/Neyko-Digital-Marketing.git`
- **Current Branch:** `main`
- **Local `HEAD` SHA:** `20812a93155a45b2903ec450c3ae3879f7bc37b7`
- **Remote `origin/main` SHA:** `20812a93155a45b2903ec450c3ae3879f7bc37b7`
- **Recent Commits (`git log -5 --oneline`):**
  - `20812a9` — `feat: complete mobile optimisation, futuristic motion, and phase 13.0 content discovery (phases 11-13.0)`
  - `4a67b51` — `feat: complete NEYKO frontend refinement phases 10.1-10.5`
  - `2030d43` — `feat: adopt official NEYKO N logo, 3D hero brand sculpture, and dev CSP fix`
  - `8660f7b` — `feat: add complete NEYKO digital agency website`
  - `46b28ab` — `Initial commit`
- **Working Tree Status (`git status --short`):** Clean (zero uncommitted or untracked changes prior to creating this report).

---

## C. Reference Document Inventory
- **Reviewed & Available Locally:**
  - `evidence_11_content_audit/NEYKO_Website_Content_Audit_and_Client_Requirements.pdf`
  - `phase_13_0_content_discovery_report.md`
  - `phase_13_0_client_input_checklist.md`
  - `evidence_11_mobile_optimisation/phase_11_mobile_optimisation_report.md`
  - `phase_12_futuristic_motion_report.md`
  - `AGENTS.md`
- **Missing as Standalone Local Files (Already Integrated into Repo Data/Components):**
  - `NEYKO Business Portfolio 2026` PDF (not stored as a file in workspace; its approved capabilities, disciplines, 5-stage method, and conceptual work structure are already represented in `src/data/services.js`, `src/data/projects.js`, and `src/app/about/page.js`).
  - `Official NEYKO Meta & Google Ads (6-Page PDF)` (not stored as a file in workspace; its 6-page Meta Ads and Google Ads workflows are already integrated in `src/data/services.js` and `src/components/services/PaidMediaPlaybook.jsx`).

---

## D. Page-by-Page Content Assessment

### 1. `/` (Homepage)
- **Files:** `src/components/home/Hero.jsx`, `HumanPlusAi.jsx`, `ServicesSection.jsx`, `ProblemWorkflow.jsx`, `BrandSocialContentSection.jsx`, `AiEngine.jsx`, `PortfolioMasonry.jsx`, `IntelligenceDashboard.jsx`, `ContactForm.jsx`
- **Current Quality:** High. Clear 11-section progression and strong visual hierarchy.
- **Strong Copy to Preserve:** `A.I. Tech. Growth. Everything.`, `One partner. Every touchpoint.`, `Four capabilities. One connected plan.`, 5-Stage NEYKO Method, Measurement Dashboard (`Illustrative Framework`), and Contact CTAs.
- **Weaknesses / Opportunities:**
  - `Hero.jsx` (line 102) uses `"intelligent tools"` instead of explicitly signaling practical AI speed (`"practical AI workflows"`).
  - `ServicesSection.jsx` (line 30) reuses `"into one focused operating model"` verbatim from `/about` (line 45).

### 2. `/about`
- **File:** `src/app/about/page.js`
- **Current Quality:** Strong positioning (`One partner. Every touchpoint.`, 4 Operating Levers, `THINK / MAKE / GROW`, 5-Stage Method).
- **Strong Copy to Preserve:** Lines 41–96 (`Who We Are`, `4 Operating Levers`, `01 // THE STORY`), `THINK / MAKE / GROW`, and `5-Stage Method`.
- **Weaknesses / Opportunities:** Line 104 repeats `"Not here to just post."` verbatim from `Hero.jsx`. Replacing that opener with a system-focused opener differentiates `/about` cleanly without inventing any founder/team/location details.

### 3. `/services`
- **Files:** `src/app/services/page.js`, `src/data/services.js`
- **Current Quality:** Clean overview of the 4 Primary Capabilities and 6 Complementary Disciplines.
- **Strong Copy to Preserve:** `Four capabilities. One connected plan.`, `Built to work better together.`, and all 6 Complementary Discipline cards.
- **Weaknesses / Opportunities:** Line 32 can clarify that the 4 capabilities operate through the 5-stage `Discover → Improve` method.

### 4. `/services/growth-performance`
- **Files:** `src/app/services/[slug]/page.js`, `src/data/services.js`, `src/components/services/PaidMediaPlaybook.jsx`
- **Current Quality:** Thorough, PDF-aligned 5-step Meta Ads and Google Ads workflows with accessible tabs and hash routing.
- **Strong Copy to Preserve:** All Meta Ads & Google Ads tab content (lines 33–280 of `src/data/services.js`), `The Performance Loop`, and platform CTAs.
- **Weaknesses / Opportunities:** `shortDesc` (`services.js` line 12) can briefly note how paid media connects directly to conversion tracking and landing-page CRO.

### 5. `/services/brand-social`
- **File:** `src/data/services.js` (lines 283–305)
- **Current Quality:** Clear positioning and 3-step `Brand & Social Architecture`.
- **Strong Copy to Preserve:** `"Turn brand priorities into content that works."` and 3-step framework.
- **Weaknesses / Opportunities:** `description` (line 288) can stay crisp while clarifying how consistent organic brand presence feeds paid campaign performance.

### 6. `/services/content-production`
- **File:** `src/data/services.js` (lines 307–329)
- **Current Quality:** Strong and distinct (`"Make something worth watching."`, `"When the idea becomes the asset..."`).
- **Recommendation:** Preserve as-is; no unnecessary rewrite needed.

### 7. `/services/digital-data`
- **File:** `src/data/services.js` (lines 331–355)
- **Current Quality:** Clear web, Shopify, CRO, Meta Pixel, GTM, and reporting coverage.
- **Weaknesses / Opportunities:** `shortDesc` (line 335) can clarify *why* instrumentation matters (turning storefront and event signals into clearer media and CRO decisions).

### 8. `/ai-solutions`
- **Files:** `src/app/ai-solutions/page.js`, `src/components/home/AiEngine.jsx`, `src/components/home/InteractiveDemo.jsx`
- **Current Quality:** Honest, well-structured, and clearly labeled as an `Illustrative Planning Preview`.
- **Strong Copy to Preserve:** All 8 connected system nodes, `Tech that moves work.`, and `Deterministic Preview Input` disclaimers.
- **Weaknesses / Opportunities:** `"AI-powered ideation"` appears 3 times across `/ai-solutions/page.js` (line 32), `AiEngine.jsx` (line 114), and `AiEngine.jsx` (line 136). Varying the page intro copy (`page.js` line 32) removes repetition and highlights `"Human strategy. AI speed. Real growth."`.

### 9. Remaining 8 Routes (Consistency Check Only)
- `/work`, `/work/cremevora`, `/work/waak`, `/work/aadil-fragrances`: Conceptual disclosures intact; no Phase 13.1B edits proposed (real media belongs to Phase 13.2).
- `/contact`, `/careers`, `/privacy`, `/terms`: Honest `503` state, `noindex` legal drafts, and Pre-Launch Notes intact; untouched until Phase 13.3 / Phase 14.

---

## E. Proposed Copy Change Register

| Change ID | Route | Component / Source | File (Line) | Current Copy | Proposed Copy | Reason | Source | Priority | Layout Risk | Approval |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **C-01** | `/` | `Hero` | `src/components/home/Hero.jsx` (L102) | `Not here to just post. NEYKO combines sharp creative thinking, data-led marketing, digital experiences and intelligent tools into one connected growth partner.` | `Not here to just post. NEYKO combines sharp creative thinking, data-led marketing, digital experiences and practical AI workflows into one connected growth partner.` | Immediately signals NEYKO's AI-native positioning (`Human strategy. AI speed. Real growth.`) with matching character length. | Approved Brand Positioning | High | None | Pending |
| **C-02** | `/` | `ServicesSection` | `src/components/home/ServicesSection.jsx` (L30) | `We bring performance marketing, brand social, content production and digital & data foundations into one focused operating model.` | `Performance marketing, brand social, content production and digital & data foundations—structured to work as one connected growth system.` | Removes verbatim repetition of `"into one focused operating model"` from `/about` and sharpens connected-system value. | Approved Service Architecture | Medium | None | Pending |
| **C-03** | `/about` | `AboutPage` (`02 // THE SYSTEM`) | `src/app/about/page.js` (L104) | `Not here to just post. We combine sharp creative thinking, data-led paid media, digital storefront foundations and practical intelligent tools so campaigns run with alignment instead of fragmented handoffs.` | `Built to replace fragmented agency handoffs. Strategy, creative, paid media, storefront foundations and practical AI workflows operate together so every channel reinforces the next.` | Eliminates repeating the homepage `"Not here to just post."` opener and clearly explains how disciplines operate together. | Approved Brand Positioning | High | None | Pending |
| **C-04** | `/services` | `ServicesIndexPage` | `src/app/services/page.js` (L32) | `We organize client engagements around four integrated capabilities—uniting strategy, creative, media, web foundations and measurement.` | `Four integrated capabilities—uniting strategy, creative, media, web foundations and measurement through our five-stage Discover-to-Improve method.` | Connects the 4 Primary Capabilities directly to the 5-Stage NEYKO Method (`Discover → Improve`). | Approved Service Architecture | Medium | None | Pending |
| **C-05** | `/services`, `/services/growth-performance` | `services` data (`growth-performance`) | `src/data/services.js` (L12) | `Paid media strategy, campaign management, lead generation and e-commerce acquisition built around business objectives.` | `Paid media strategy, campaign execution, lead generation and e-commerce acquisition—paired with CRO and conversion tracking around clear business goals.` | Clarifies how paid media connects with Digital & Data (`CRO` and tracking) rather than operating in isolation. | Meta & Google Ads Alignment | Medium | Low | Pending |
| **C-06** | `/services`, `/services/brand-social` | `services` data (`brand-social`) | `src/data/services.js` (L288) | `Not just more content. A recognisable voice, better formats and stronger consistency so every platform feels unmistakably yours—giving organic community and paid campaigns more to work with.` | `Not just more posts. A recognisable voice, structured editorial calendars and cohesive formats so every platform feels unmistakably yours—fueling both organic community and paid campaigns.` | Tightens phrasing (`"more posts"` vs `"more content"`) and emphasizes structured editorial planning. | Brand & Social Scope | Low | None | Pending |
| **C-07** | `/services`, `/services/digital-data` | `services` data (`digital-data`) | `src/data/services.js` (L335) | `Website development, Shopify support, landing pages, CRO, Meta Pixel, Google Tag Manager and campaign reporting.` | `Websites, Shopify storefronts, conversion-focused landing pages, CRO, Meta Pixel, Google Tag Manager and clear reporting—turning user behaviour into sharper decisions.` | Explains the business value of instrumentation (`user behaviour into sharper decisions`) while matching card height. | Digital & Data Scope | Medium | Low | Pending |
| **C-08** | `/ai-solutions` | `AiSolutionsPage` | `src/app/ai-solutions/page.js` (L32) | `Practical assistants, AI-powered ideation, smarter workflows and useful automation—applied thoughtfully to connect creative, media and measurement tools.` | `Human strategy paired with practical AI workflows, smart automation and connected instrumentation—applied where they save time and sharpen creative, media and measurement decisions.` | Eliminates 3× repetition of `"AI-powered ideation"` on `/ai-solutions` and reflects `"Human strategy. AI speed. Real growth."` honestly. | Approved Brand Positioning | High | None | Pending |

---

## F. Content Requiring Client Approval
- All **8 proposed copy refinements (`C-01` through `C-08`)** require user sign-off prior to Phase 13.1B implementation.
- **Explicitly Excluded Pending Client Supply (Phase 13.2 / 13.3 / 14):**
  - Real project images, campaign reels, verified metrics/KPIs, or client testimonials for `Crèmevora`, `WAAK`, `Aadil Fragrances` (or replacement brands).
  - Official contact email, phone/WhatsApp, office address, social URLs, legal entity details, and final domain confirmation (`neyko.com` vs. `neykodigital.com`).
  - LinkedIn Ads standalone playbook decision and sanitized Meta/Google Ads sample template links.

---

## G. Visual and Responsive Risks
- **Card Height & Wrapping (`C-05`, `C-07`):** In `ServicesIndexPage` (`/services`), the 4 capability cards share a `md:grid-cols-2` layout (`min-h-[340px]`). Proposed `shortDesc` strings stay within ~18–23 words so card heights remain balanced on `320px–1440px` without wrapping distortion.
- **Hero Above-the-Fold (`C-01`):** Replacing `"intelligent tools"` with `"practical AI workflows"` adds only 4 characters, preserving the Phase 11.1 mobile above-the-fold framing of the 3D N sculpture on `375×812`.
- **Headline Safety:** Zero `<h1>` headlines are lengthened or altered, ensuring `0` clipped headings and `0` horizontal overflow.

---

## H. Phase 13.1B Implementation Plan
1. **Exact Proposed Source File List:**
   - `src/components/home/Hero.jsx` (`C-01`)
   - `src/components/home/ServicesSection.jsx` (`C-02`)
   - `src/app/about/page.js` (`C-03`)
   - `src/app/services/page.js` (`C-04`)
   - `src/data/services.js` (`C-05`, `C-06`, `C-07`)
   - `src/app/ai-solutions/page.js` (`C-08`)
2. **Implementation Sequence:** Apply approved `C-01`–`C-08` edits in one controlled pass after user approval, preserving all JSX structure, Tailwind classes, motion wrappers, and accessibility attributes.
3. **Verification Requirements:** Run `npm run lint`, `npm run build`, the Phase 11.1 `144`-check viewport matrix, and all `9` existing regression suites (`verify_phase_8_6_3`–`8_6_6`, `verify_meta_google_ads`, `verify_meta_google_mobile_and_cta`, `verify_phase_10_1`, `10_4`, `10_5`).
4. **Acceptance Criteria:** `0` lint/build errors, `0` horizontal overflow, `0` clipped headings, all `9` regression suites passing, and user visual approval.

---

## I. Final Boundary Verification
- Zero website source files, tests, configurations, dependencies, environment variables, or backend/Supabase/Resend files were modified during Phase 13.1A.
- Only `phase_13_1a_content_enhancement_plan.md` was created.
