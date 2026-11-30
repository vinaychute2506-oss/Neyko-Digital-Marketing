# NEYKO — Phase 12: Futuristic Motion & Animation Experience Report

**Baseline Commit:** `4a67b51` (`main`) + Phase 11 / 11.1 mobile optimizations
**Scope:** Animation-only upgrade preserving all NEYKO colors, typography, copy, layouts, Phase 11.1 `44px` touch targets, honest `503` contact state, SEO metadata, and `evidence_11_content_audit/`.

---

## 1. Animation Architecture Audit
- **Installed Libraries:** `framer-motion` (`^13.1.0`), `gsap` (`^3.15.0`), `@react-three/fiber` (`^9.7.0`), `@react-three/drei` (`^10.7.8`), `three` (`^0.185.1`). Zero new dependencies were added.
- **Baseline Gaps Identified:**
  - `whileInView` was previously only used in `RevealText.jsx`, leaving section cards (`HowWeWorkTimeline`, `AiEngine`, `PortfolioMasonry`, `BrandSocialContentSection`) static on scroll.
  - `HeroCanvas.jsx` ran its `useFrame` loop continuously even when scrolled offscreen.
  - `AiEngine` 8-node lever switching, `IntelligenceDashboard` SVG curve transitions, and `PaidMediaPlaybook` tab switching lacked shared-layout or path-drawing motion.

---

## 2. Components and Files Modified
1. **`src/lib/mediaHooks.js`** — Added `useInViewport(ref, rootMargin = "160px")` via `IntersectionObserver` to pause offscreen 3D RAF loops.
2. **`src/app/globals.css`** — Added GPU-composited `.text-gradient-animated` (`neyko-gradient-shift`), `.animate-ambient-drift`, and `.animate-ambient-drift-reverse` keyframes (all disabled under `@media (prefers-reduced-motion: reduce)`).
3. **`src/components/ui/MotionPrimitives.jsx`** *(new)* — Reusable `MotionReveal`, `MotionStagger`, and `MotionStaggerItem` using `whileInView` (`viewport={{ once: true, amount: 0.08–0.1 }}`) animating only `opacity` and `transform`, with static fallbacks for `useReducedMotion()`.
4. **`src/components/home/Hero.jsx`** — Coordinated hero entrance (eyebrow pill, narrative, dual CTAs with `active:scale-[0.985]` micro-press, staggered `One System:` capability chips with hover lift), ambient background drift, and `.text-gradient-animated` on `Everything.` while keeping `<h1>` at `opacity: 1` for immediate SSR & reduced-motion visibility.
5. **`src/components/home/HeroCanvas.jsx`** — Added `useInViewport` (`frameloop={inView && !reducedMotion ? "always" : "demand"}`), responsive `dpr`, subtle `z`-axis micro-tilt, orbital halo breathing pulse, and slow ambient particle drift around the official 3D N sculpture.
6. **`src/components/layout/Navbar.jsx`** — Added smooth floating navbar initial entrance (`y: -12 → 0`) and snappier mobile drawer exit transition (`0.18s`).
7. **`src/components/home/HowWeWorkTimeline.jsx`** — Staggered 5-stage NEYKO Method card reveals (`MotionStagger`) + hover elevation (`hover:-translate-y-1`).
8. **`src/components/home/AiEngine.jsx`** — Staggered 3-pillar card reveals (`AI Solutions`, `Smart Automation`, `Tech Integration`) and `<AnimatePresence mode="wait">` transitions when switching the 8 connected system nodes.
9. **`src/components/home/IntelligenceDashboard.jsx`** — Animated illustrative SVG trend line drawing (`motion.path` `pathLength: 0 → 1`) when switching between `The Right Signals`, `The Right Cadence`, and `The Right Context` (strictly keeping `"Illustrative Framework"` / `"Directional Model"`).
10. **`src/components/services/PaidMediaPlaybook.jsx`** — Shared-layout capsule indicator (`layoutId="paidMediaTabBg"`) on the `Meta Ads | Google Ads` switcher.
11. **`src/components/home/PortfolioMasonry.jsx` & `src/components/home/BrandSocialContentSection.jsx`** — Staggered Selected Work card reveals and smooth editorial mockup entrance/hover depth.
12. **`src/components/home/ContactForm.jsx`** — Added tactile `active:scale-[0.985]` submit button feedback while preserving validation and `503` behavior.

---

## 3. Performance & Accessibility Findings
- **GPU Compositing:** All new CSS & Framer Motion animations animate `transform`, `opacity`, `background-position`, or SVG `pathLength` without triggering layout recalculations.
- **Offscreen 3D Pause:** `HeroCanvas` pauses its RAF loop (`frameloop="demand"`) when scrolled out of the viewport; `WorkflowCanvas` pauses (`frameloop="never"`) when offscreen or hidden.
- **Reduced Motion & WebGL Fallback:** Verified via `verify_phase_8_6_4.mjs` (`prefers-reduced-motion: reduce` `heroVisible: true`, `0` errors; WebGL disabled static fallback `passed: true`, `0` uncaught errors).
- **Phase 11.1 Mobile Preservation:** Verified `144 / 144` checks (`0` horizontal overflow, `0` clipped headings, `0` console errors, `44px` touch targets preserved).

---

## 4. Regression & Build Results (Phase 12.1 Final Verification)
- **ESLint (`npm run lint`) & Production Build (`npm run build`):** Both exited `0` (`28/28` routes).
- **Phase 11.1 144-Check Viewport Matrix (`scratch/verify_phase_11_after.mjs`):** `144 / 144` checks (`0` overflow failures, `0` clipped headings, `0` console errors, `reducedMotionHeroVisible: true`).
- **Resolution of `verify_phase_8_6_6.mjs` `/ai-solutions` Timeout:** Updated `tests/verify_phase_8_6_6.mjs` from `waitUntil: 'networkidle'` (which waited on `troika-three-text`'s `blob:` Web Worker URL) to `waitUntil: 'load'` + `document.fonts.ready` + explicit visible `<h1>` readiness + `500ms` settle across all 16 routes, without altering AI Solutions functionality.
- **All 9 Existing Regression Suites — PASSED (Exit Code 0):**
  - `tests/verify_phase_8_6_3.mjs`: **ALL PASSED**
  - `tests/verify_phase_8_6_4.mjs`: **ALL PASSED** (including reduced motion, drawer Escape focus trap, and WebGL fallback)
  - `tests/verify_phase_8_6_5.mjs`: **ALL PASSED**
  - `tests/verify_phase_8_6_6.mjs`: **ALL PASSED** (`16` routes audited, `0` console errors, `0` page errors, `0` failed requests, valid JSON-LD & `neyko.com` canonicals)
  - `tests/verify_meta_google_ads.mjs`: **PASS**
  - `tests/verify_meta_google_mobile_and_cta.mjs`: **PASS**
  - `scratch/verify_phase_10_1.mjs`: **ALL PASSED**
  - `scratch/verify_phase_10_4.mjs`: **ALL PASSED**
  - `scratch/verify_phase_10_5.mjs`: **ALL PASSED**

---

## 5. Before / After Visual Evidence
- **Before Screenshots:** `evidence_12_motion/before/` (`home_1440.png`, `ai_1440.png`, `services_ads_1440.png`, `work_1440.png`)
- **After Screenshots & Video Recording:** `evidence_12_motion/after/` (`home_1440.png`, `ai_1440.png`, `services_ads_1440.png`, `work_1440.png`, and `neyko_motion_tour.webm`)

---

## 6. Remaining Limitations
- Physical iOS/Android device motion smoothness testing is still recommended prior to commercial launch.
- Stopping here for final Phase 12 sign-off before client content updates (keeping Supabase and Resend disconnected).
