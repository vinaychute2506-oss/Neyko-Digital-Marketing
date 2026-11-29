// tests/verify_phase_8_6_4.mjs
// Comprehensive Verification Suite for Phase 8.6.4:
// Interaction Completion, Conversion Journeys, Accessibility & Frontend Functional Integrity
import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

const BASE_URL = 'http://localhost:3001';
const AFTER_DIR = path.resolve('evidence_8_6/phase_8_6_4/screenshots/after');
const RESULTS_PATH = path.resolve('evidence_8_6/phase_8_6_4/verification_results.json');

if (!fs.existsSync(AFTER_DIR)) {
  fs.mkdirSync(AFTER_DIR, { recursive: true });
}

const RETAINED_ROUTES = [
  '/',
  '/about',
  '/services',
  '/services/growth-performance',
  '/services/brand-social',
  '/services/content-production',
  '/services/digital-data',
  '/work',
  '/work/cremevora',
  '/work/waak',
  '/work/aadil-fragrances',
  '/ai-solutions',
  '/contact',
  '/careers',
  '/privacy',
  '/terms'
];

const VIEWPORTS = [
  { name: 'mobile-375', width: 375, height: 812, hasTouch: true },
  { name: 'mobile-390', width: 390, height: 844, hasTouch: true },
  { name: 'tablet-768', width: 768, height: 1024, hasTouch: true },
  { name: 'laptop-1366', width: 1366, height: 768, hasTouch: false },
  { name: 'desktop-1440', width: 1440, height: 900, hasTouch: false }
];

async function runVerification() {
  const browser = await chromium.launch({ headless: true });
  const results = {
    timestamp: new Date().toISOString(),
    responsiveMatrix: {
      totalChecks: 0,
      passedChecks: 0,
      failedChecks: 0,
      nestedInteractiveFailures: 0,
      details: []
    },
    navigationAndDrawer: {},
    homeInteractions: {},
    crossJourneys: {},
    aiSolutionsPreview: {},
    contactFormIntegrity: {},
    reducedMotion: {},
    webglFallback: {},
    screenshotsCaptured: [],
    allPassed: false
  };

  const log = (cat, name, pass, info) => {
    console.log(`[${pass ? 'PASS' : 'FAIL'}] [${cat}] ${name}${info ? ' -> ' + JSON.stringify(info) : ''}`);
  };

  try {
    console.log('=== PHASE 8.6.4 COMPREHENSIVE VERIFICATION SUITE ===\n');

    // -------------------------------------------------------------------------
    // 1. RESPONSIVE 16 ROUTES x 5 VIEWPORTS = 80 CHECKS (+ NESTED INTERACTIVE DOM AUDIT)
    // -------------------------------------------------------------------------
    console.log('--- 1. 16 Routes x 5 Viewports Responsive & Console Audit (80 checks) ---');
    for (const vp of VIEWPORTS) {
      const ctx = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        hasTouch: vp.hasTouch
      });
      const page = await ctx.newPage();

      for (const routePath of RETAINED_ROUTES) {
        const errors = [];
        const onConsole = (m) => { if (m.type() === 'error') errors.push(m.text()); };
        const onPageError = (e) => errors.push(`[UNCAUGHT] ${e.message}`);
        page.on('console', onConsole);
        page.on('pageerror', onPageError);

        const resp = await page.goto(`${BASE_URL}${routePath}`, { waitUntil: 'load', timeout: 20000 });
        await page.waitForTimeout(350);

        const status = resp ? resp.status() : 0;
        const audit = await page.evaluate(() => {
          const overflow = document.documentElement.scrollWidth > window.innerWidth;
          const nestedInteractive = document.querySelectorAll('a button, a a, button a, button button').length;
          const canvases = Array.from(document.querySelectorAll('canvas'));
          const badTouchCanvas = canvases.filter((c) => {
            const touchAction = window.getComputedStyle(c).touchAction;
            return touchAction !== 'pan-y' && touchAction !== 'auto';
          }).length;
          return { overflow, nestedInteractive, canvasCount: canvases.length, badTouchCanvas };
        });

        page.off('console', onConsole);
        page.off('pageerror', onPageError);

        const pass = status === 200 && errors.length === 0 && !audit.overflow && audit.nestedInteractive === 0;
        results.responsiveMatrix.totalChecks++;
        if (pass) results.responsiveMatrix.passedChecks++;
        else results.responsiveMatrix.failedChecks++;
        if (audit.nestedInteractive > 0) results.responsiveMatrix.nestedInteractiveFailures++;

        results.responsiveMatrix.details.push({
          viewport: vp.name,
          route: routePath,
          status,
          errorsCount: errors.length,
          errors,
          overflow: audit.overflow,
          nestedInteractive: audit.nestedInteractive,
          canvasCount: audit.canvasCount,
          passed: pass
        });

        log('Matrix', `${vp.name} ${routePath}`, pass, {
          status,
          errors: errors.length,
          overflow: audit.overflow,
          nestedInteractive: audit.nestedInteractive
        });

        // Key visual baseline after captures
        if (vp.name === 'desktop-1440' && routePath === '/') {
          await page.screenshot({ path: path.join(AFTER_DIR, 'home-desktop-1440x900.png'), fullPage: true });
          results.screenshotsCaptured.push('home-desktop-1440x900.png');
        } else if (vp.name === 'desktop-1440' && routePath === '/services/growth-performance') {
          await page.screenshot({ path: path.join(AFTER_DIR, 'services-growth-performance-desktop-1440x900.png'), fullPage: false });
          results.screenshotsCaptured.push('services-growth-performance-desktop-1440x900.png');
        } else if (vp.name === 'desktop-1440' && routePath === '/work/cremevora') {
          await page.screenshot({ path: path.join(AFTER_DIR, 'work-cremevora-desktop-1440x900.png'), fullPage: false });
          results.screenshotsCaptured.push('work-cremevora-desktop-1440x900.png');
        } else if (vp.name === 'mobile-375' && routePath === '/') {
          // Wait for non-blocking BrandIntroLoader to complete its 1.35s cycle & fade out
          await page.waitForTimeout(1800);
          await page.screenshot({ path: path.join(AFTER_DIR, 'home-mobile-375x812.png'), fullPage: false });
          results.screenshotsCaptured.push('home-mobile-375x812.png');
        }
      }
      await ctx.close();
    }

    // -------------------------------------------------------------------------
    // 2. NAVIGATION, PARENT ACTIVE STATES, MOBILE DRAWER FOCUS TRAP & 404
    // -------------------------------------------------------------------------
    console.log('\n--- 2. Navigation, Parent Highlighting, Drawer Focus Trap & 404 ---');
    const desktopCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const navPage = await desktopCtx.newPage();

    await navPage.goto(`${BASE_URL}/services/growth-performance`, { waitUntil: 'load' });
    await navPage.waitForTimeout(300);
    const servicesActive = await navPage.getAttribute('header nav a[href="/services"]', 'aria-current');

    await navPage.goto(`${BASE_URL}/work/cremevora`, { waitUntil: 'load' });
    await navPage.waitForTimeout(300);
    const workActive = await navPage.getAttribute('header nav a[href="/work"]', 'aria-current');

    // Skip to main content link present and focusable
    const skipHref = await navPage.getAttribute('a[href="#main-content"]', 'href');

    // 404 Route Links
    const notFoundResp = await navPage.goto(`${BASE_URL}/nonexistent-route-check-864`, { waitUntil: 'load' });
    const notFoundStatus = notFoundResp ? notFoundResp.status() : 0;
    const notFoundLinks = await navPage.evaluate(() => {
      return {
        home: !!document.querySelector('a[href="/"]'),
        services: !!document.querySelector('a[href="/services"]'),
        contact: !!document.querySelector('a[href="/contact"]')
      };
    });

    await desktopCtx.close();

    // Mobile drawer focus trap + inert + Escape + navigation close
    const mobileCtx = await browser.newContext({ viewport: { width: 375, height: 812 }, hasTouch: true });
    const mobPage = await mobileCtx.newPage();
    await mobPage.goto(`${BASE_URL}/`, { waitUntil: 'load' });
    await mobPage.waitForTimeout(400);

    const toggleSel = 'button[aria-controls="mobile-navigation-drawer"]';
    await mobPage.click(toggleSel);
    await mobPage.waitForSelector('#mobile-navigation-drawer', { state: 'visible', timeout: 5000 });
    await mobPage.waitForTimeout(450);

    await mobPage.screenshot({ path: path.join(AFTER_DIR, 'mobile-drawer-375x812.png'), fullPage: false });
    results.screenshotsCaptured.push('mobile-drawer-375x812.png');

    const drawerOpenedState = await mobPage.evaluate(() => ({
      role: document.getElementById('mobile-navigation-drawer')?.getAttribute('role'),
      modal: document.getElementById('mobile-navigation-drawer')?.getAttribute('aria-modal'),
      mainInert: document.getElementById('main-content')?.hasAttribute('inert'),
      footerInert: document.querySelector('footer')?.hasAttribute('inert'),
      focusInsideDrawer: !!document.getElementById('mobile-navigation-drawer')?.contains(document.activeElement)
    }));

    // Tab 12 times across drawer and ensure focus NEVER leaves drawer / toggle!
    let focusStayedTrapped = true;
    for (let i = 0; i < 12; i++) {
      await mobPage.keyboard.press('Tab');
      const ok = await mobPage.evaluate(() => {
        const d = document.getElementById('mobile-navigation-drawer');
        return !!d && d.contains(document.activeElement);
      });
      if (!ok) {
        focusStayedTrapped = false;
        break;
      }
    }

    // Press Escape -> closes drawer & returns focus to hamburger toggle
    await mobPage.keyboard.press('Escape');
    await mobPage.waitForTimeout(450);
    const afterEscape = await mobPage.evaluate(() => ({
      drawerPresent: !!document.getElementById('mobile-navigation-drawer'),
      mainInert: document.getElementById('main-content')?.hasAttribute('inert'),
      focusBackOnToggle: document.activeElement?.getAttribute('aria-controls') === 'mobile-navigation-drawer'
    }));

    // Re-open drawer and click Contact CTA link inside drawer -> closes on navigation
    await mobPage.click(toggleSel);
    await mobPage.waitForSelector('#mobile-navigation-drawer', { state: 'visible', timeout: 5000 });
    await mobPage.click('#mobile-navigation-drawer a[href="/contact"]');
    await mobPage.waitForURL('**/contact', { timeout: 10000 });
    await mobPage.waitForTimeout(450);
    const navigatedUrl = mobPage.url();
    const drawerClosedOnNav = !(await mobPage.evaluate(() => !!document.getElementById('mobile-navigation-drawer')));

    await mobileCtx.close();

    const navPass =
      servicesActive === 'page' &&
      workActive === 'page' &&
      skipHref === '#main-content' &&
      notFoundStatus === 404 &&
      notFoundLinks.home &&
      notFoundLinks.services &&
      notFoundLinks.contact &&
      drawerOpenedState.role === 'dialog' &&
      drawerOpenedState.modal === 'true' &&
      drawerOpenedState.mainInert &&
      drawerOpenedState.footerInert &&
      focusStayedTrapped &&
      !afterEscape.drawerPresent &&
      !afterEscape.mainInert &&
      afterEscape.focusBackOnToggle &&
      navigatedUrl.endsWith('/contact') &&
      drawerClosedOnNav;

    results.navigationAndDrawer = {
      servicesActive,
      workActive,
      skipHref,
      notFoundStatus,
      notFoundLinks,
      drawerOpenedState,
      focusStayedTrapped,
      afterEscape,
      navigatedUrl,
      drawerClosedOnNav,
      passed: navPass
    };
    log('Nav & Drawer', 'Parent Active + Skip Link + 404 + Focus Trap + Escape', navPass, results.navigationAndDrawer);

    // -------------------------------------------------------------------------
    // 3. HOMEPAGE INTERACTIVE COMPONENTS & WAI-ARIA KEYBOARD NAVIGATION
    // -------------------------------------------------------------------------
    console.log('\n--- 3. Homepage Accordions, Tablists & Connected Lever Keyboard Controls ---');
    const homeCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const hPage = await homeCtx.newPage();
    await hPage.goto(`${BASE_URL}/`, { waitUntil: 'load' });
    await hPage.waitForTimeout(600);

    // 3a. Services Accordion (#services)
    const initGrowthExpanded = await hPage.getAttribute('#capability-trigger-growth-performance', 'aria-expanded');
    await hPage.click('#capability-trigger-brand-social');
    await hPage.waitForTimeout(300);
    const brandExpanded = await hPage.getAttribute('#capability-trigger-brand-social', 'aria-expanded');
    const growthCollapsedAfter = await hPage.getAttribute('#capability-trigger-growth-performance', 'aria-expanded');
    const brandPanelRole = await hPage.getAttribute('#capability-panel-brand-social', 'role');
    await hPage.click('#capability-trigger-brand-social');
    await hPage.waitForTimeout(300);
    const brandCollapsedAgain = await hPage.getAttribute('#capability-trigger-brand-social', 'aria-expanded');

    // 3b. Growth & Performance Tablist (#growth-performance) + roving focus
    const initResearchSelected = await hPage.getAttribute('#tab-research', 'aria-selected');
    await hPage.focus('#tab-research');
    await hPage.keyboard.press('ArrowRight');
    await hPage.waitForSelector('#growth-tabpanel:has-text("Diagnose")', { timeout: 5000 });
    const loopSelectedArrow = await hPage.getAttribute('#tab-loop', 'aria-selected');
    const focusMovedToLoop = await hPage.evaluate(() => document.activeElement?.id === 'tab-loop');
    const loopPanelText = (await hPage.locator('#growth-tabpanel').innerText()).toLowerCase();
    await hPage.keyboard.press('ArrowLeft');
    await hPage.waitForSelector('#growth-tabpanel:has-text("Brand Audit")', { timeout: 5000 });
    const researchBackArrow = await hPage.getAttribute('#tab-research', 'aria-selected');
    const focusBackToResearch = await hPage.evaluate(() => document.activeElement?.id === 'tab-research');

    // 3c. AiEngine 8 Connected Nodes + Arrow Keyboard Switching
    const nodeButtons = hPage.locator('button[aria-controls="connected-lever-panel"]');
    const nodeCount = await nodeButtons.count();
    await nodeButtons.nth(2).click();
    await hPage.waitForTimeout(200);
    const node2Pressed = await nodeButtons.nth(2).getAttribute('aria-pressed');
    await nodeButtons.nth(2).focus();
    await hPage.keyboard.press('ArrowRight');
    await hPage.waitForTimeout(200);
    const node3PressedArrow = await nodeButtons.nth(3).getAttribute('aria-pressed');

    // 3d. IntelligenceDashboard Vertical Reporting Tablist (#measurement) + roving focus
    const signalsInit = await hPage.getAttribute('#measure-tab-signals', 'aria-selected');
    await hPage.click('#measure-tab-cadence');
    await hPage.waitForTimeout(200);
    const cadenceSelected = await hPage.getAttribute('#measure-tab-cadence', 'aria-selected');
    await hPage.focus('#measure-tab-cadence');
    await hPage.keyboard.press('ArrowDown');
    await hPage.waitForTimeout(200);
    const contextArrowSelected = await hPage.getAttribute('#measure-tab-context', 'aria-selected');
    const focusMovedToContext = await hPage.evaluate(() => document.activeElement?.id === 'measure-tab-context');
    const panelTitleAfterArrow = await hPage.locator('#measurement-detail-panel h3').innerText();

    await homeCtx.close();

    const homeIntPass =
      initGrowthExpanded === 'true' &&
      brandExpanded === 'true' &&
      growthCollapsedAfter === 'false' &&
      brandPanelRole === 'region' &&
      brandCollapsedAgain === 'false' &&
      initResearchSelected === 'true' &&
      loopSelectedArrow === 'true' &&
      focusMovedToLoop &&
      loopPanelText.includes('diagnose') &&
      researchBackArrow === 'true' &&
      focusBackToResearch &&
      nodeCount === 8 &&
      node2Pressed === 'true' &&
      node3PressedArrow === 'true' &&
      signalsInit === 'true' &&
      cadenceSelected === 'true' &&
      contextArrowSelected === 'true' &&
      focusMovedToContext &&
      panelTitleAfterArrow.includes('Decision & Context Lens');

    results.homeInteractions = {
      accordionOk: initGrowthExpanded === 'true' && brandExpanded === 'true' && growthCollapsedAfter === 'false' && brandPanelRole === 'region' && brandCollapsedAgain === 'false',
      growthTabsOk: initResearchSelected === 'true' && loopSelectedArrow === 'true' && focusMovedToLoop && loopPanelText.includes('diagnose') && researchBackArrow === 'true' && focusBackToResearch,
      aiNodesOk: nodeCount === 8 && node2Pressed === 'true' && node3PressedArrow === 'true',
      dashboardTabsOk: signalsInit === 'true' && cadenceSelected === 'true' && contextArrowSelected === 'true' && focusMovedToContext && panelTitleAfterArrow.includes('Decision & Context Lens'),
      passed: homeIntPass
    };
    log('Home UI', 'Accordions, Tablists, Nodes & Dashboard', homeIntPass, results.homeInteractions);

    // -------------------------------------------------------------------------
    // 4. CROSS-CAPABILITY, CROSS-WORK & CAREERS CONVERSION JOURNEYS
    // -------------------------------------------------------------------------
    console.log('\n--- 4. Cross-Capability, Cross-Work & Careers Navigation ---');
    const journeyCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const jPage = await journeyCtx.newPage();

    // Service detail -> Explore Other Capabilities -> digital-data
    await jPage.goto(`${BASE_URL}/services/growth-performance`, { waitUntil: 'load' });
    await jPage.waitForTimeout(300);
    const serviceCtaHref = await jPage.getAttribute('a[href^="/contact?service="]', 'href');
    await jPage.click('a[href="/services/digital-data"]');
    await jPage.waitForURL('**/services/digital-data', { timeout: 10000 });
    const serviceCrossUrl = jPage.url();

    // Work detail -> Related Capabilities clickable tag + Next Work + Pre-filled Contact CTA
    await jPage.goto(`${BASE_URL}/work/cremevora`, { waitUntil: 'load' });
    await jPage.waitForTimeout(300);
    const cremevoraTagLinks = await jPage.locator('a[href^="/services/"]').count();
    const cremevoraCtaHref = await jPage.getAttribute('a[href^="/contact?service="]', 'href');
    await jPage.click('a[href="/work/waak"]');
    await jPage.waitForURL('**/work/waak', { timeout: 10000 });
    const nextWorkUrl = jPage.url();

    // Careers CTA -> /contact
    await jPage.goto(`${BASE_URL}/careers`, { waitUntil: 'load' });
    await jPage.waitForTimeout(300);
    await jPage.click('main a[href="/contact"]');
    await jPage.waitForURL('**/contact', { timeout: 10000 });
    const careersToContact = jPage.url().endsWith('/contact');

    await journeyCtx.close();

    const journeyPass =
      serviceCtaHref === '/contact?service=growth-performance' &&
      serviceCrossUrl.endsWith('/services/digital-data') &&
      cremevoraTagLinks >= 1 &&
      cremevoraCtaHref?.startsWith('/contact?service=') &&
      nextWorkUrl.endsWith('/work/waak') &&
      careersToContact;

    results.crossJourneys = {
      serviceCtaHref,
      serviceCrossUrl,
      cremevoraTagLinks,
      cremevoraCtaHref,
      nextWorkUrl,
      careersToContact,
      passed: journeyPass
    };
    log('Journeys', 'Services, Work & Careers Navigation', journeyPass, results.crossJourneys);

    // -------------------------------------------------------------------------
    // 5. AI SOLUTIONS PLANNING PREVIEW VALIDATION, RESET & QUERY HANDOFF
    // -------------------------------------------------------------------------
    console.log('\n--- 5. AI Solutions Planning Preview Validation & Reset ---');
    const aiCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const aiPage = await aiCtx.newPage();
    await aiPage.goto(`${BASE_URL}/ai-solutions`, { waitUntil: 'load' });
    await aiPage.waitForTimeout(700);

    // 5a. Empty / whitespace validation -> inline error + focus stays on #demo-context
    await aiPage.fill('#demo-context', '   ');
    await aiPage.click('button[type="submit"]');
    await aiPage.waitForSelector('#demo-context-error', { state: 'visible', timeout: 3000 });
    const emptyErrText = await aiPage.locator('#demo-context-error').innerText();
    const demoFocusInvalid = await aiPage.evaluate(() => ({
      ariaInvalid: document.getElementById('demo-context')?.getAttribute('aria-invalid'),
      activeId: document.activeElement?.id
    }));

    // 5b. Valid submission with capability Digital & Data
    await aiPage.selectOption('#demo-focus', 'Digital & Data');
    await aiPage.fill('#demo-context', 'Automated Funnel Launch');
    await aiPage.click('button:has-text("Preview Connected Plan")');
    await aiPage.waitForSelector('text=CONCEPTUAL PREVIEW', { timeout: 5000 });
    await aiPage.waitForTimeout(350);

    await aiPage.screenshot({ path: path.join(AFTER_DIR, 'ai-solutions-preview-desktop-1440x900.png'), fullPage: false });
    results.screenshotsCaptured.push('ai-solutions-preview-desktop-1440x900.png');

    const previewCtaHref = await aiPage.getAttribute('#planning-preview a[href^="/contact?service="]', 'href');
    const previewBody = (await aiPage.locator('#planning-preview').innerText()).toLowerCase();
    const previewNoFakeMetrics = !previewBody.includes('₹') && previewBody.includes('digital & data');

    // 5c. Reset restores defaults and clears result card
    await aiPage.click('#planning-preview button:has-text("Reset")');
    await aiPage.waitForTimeout(300);
    const afterReset = await aiPage.evaluate(() => ({
      business: document.getElementById('demo-business')?.value,
      focus: document.getElementById('demo-focus')?.value,
      context: document.getElementById('demo-context')?.value,
      emptyStateVisible: document.body.innerText.includes('Select Parameters to Preview')
    }));

    // 5d. Regenerate with Brand & Social and click Start a Conversation -> verifies /contact?service=brand-social
    await aiPage.selectOption('#demo-focus', 'Brand & Social');
    await aiPage.click('button:has-text("Preview Connected Plan")');
    await aiPage.waitForSelector('text=CONCEPTUAL PREVIEW', { timeout: 5000 });
    await aiPage.click('#planning-preview a[href="/contact?service=brand-social"]');
    await aiPage.waitForURL('**/contact?service=brand-social', { timeout: 10000 });
    const handoffSelectedService = await aiPage.inputValue('#lead-service');

    await aiCtx.close();

    const aiPreviewPass =
      emptyErrText.toLowerCase().includes('at least 2 characters') &&
      demoFocusInvalid.ariaInvalid === 'true' &&
      demoFocusInvalid.activeId === 'demo-context' &&
      previewCtaHref === '/contact?service=digital-data' &&
      previewNoFakeMetrics &&
      afterReset.focus === 'Growth & Performance' &&
      afterReset.context === 'Connected Campaign Launch' &&
      afterReset.emptyStateVisible &&
      handoffSelectedService === 'brand-social';

    results.aiSolutionsPreview = {
      emptyErrText,
      demoFocusInvalid,
      previewCtaHref,
      previewNoFakeMetrics,
      afterReset,
      handoffSelectedService,
      passed: aiPreviewPass
    };
    log('AI Preview', 'Validation, Generation, Reset & Service Handoff', aiPreviewPass, results.aiSolutionsPreview);

    // -------------------------------------------------------------------------
    // 6. CONTACT FORM CLIENT VALIDATION, FOCUS SHIFT, HONEST 503 & RESET
    // -------------------------------------------------------------------------
    console.log('\n--- 6. Contact Form Validation, Focus Shift & Honest 503 UX ---');
    const formCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const fPage = await formCtx.newPage();

    let contactApiCalls = 0;
    const contactStatuses = [];
    fPage.on('response', (res) => {
      if (res.url().includes('/api/contact')) {
        contactApiCalls++;
        contactStatuses.push(res.status());
      }
    });

    await fPage.goto(`${BASE_URL}/contact?service=content-production&category=fragrance-beauty`, { waitUntil: 'load' });
    await fPage.waitForTimeout(450);

    const prefilledService = await fPage.inputValue('#lead-service');
    const prefilledIndustry = await fPage.inputValue('#lead-industry');

    // 6a. Submit empty -> zero network requests, inline validation + focus shifts to #lead-name
    await fPage.click('button[type="submit"]');
    await fPage.waitForSelector('#error-lead-name', { state: 'visible', timeout: 3000 });
    const blankCheck = await fPage.evaluate(() => ({
      nameErr: !!document.getElementById('error-lead-name'),
      companyErr: !!document.getElementById('error-lead-company'),
      emailErr: !!document.getElementById('error-lead-email'),
      nameAriaInvalid: document.getElementById('lead-name')?.getAttribute('aria-invalid'),
      activeId: document.activeElement?.id
    }));

    await fPage.screenshot({ path: path.join(AFTER_DIR, 'contact-validation-desktop-1440x900.png'), fullPage: false });
    results.screenshotsCaptured.push('contact-validation-desktop-1440x900.png');

    // 6b. Fill required fields + invalid Website URL -> focus shifts to #lead-website
    await fPage.fill('#lead-name', 'Aarav Mehta');
    await fPage.fill('#lead-company', 'Neyko Verification Brand');
    await fPage.fill('#lead-email', 'aarav@neyko-test.example');
    await fPage.fill('#lead-website', 'not-a-valid-url');
    await fPage.click('button[type="submit"]');
    await fPage.waitForSelector('#error-lead-website', { state: 'visible', timeout: 3000 });
    const urlCheck = await fPage.evaluate(() => ({
      websiteErr: document.getElementById('error-lead-website')?.innerText,
      websiteAriaInvalid: document.getElementById('lead-website')?.getAttribute('aria-invalid'),
      activeId: document.activeElement?.id
    }));
    const apiCallsBeforeValidSubmit = contactApiCalls;

    // 6c. Fix Website -> valid submit -> hits /api/contact (503 DATABASE_UNAVAILABLE) -> honest banner keeping data
    await fPage.fill('#lead-website', 'https://neyko-test.example');
    await fPage.click('button[type="submit"]');
    await fPage.waitForSelector('text=Submission Temporarily Unavailable', { timeout: 6000 });
    await fPage.waitForTimeout(300);

    await fPage.screenshot({ path: path.join(AFTER_DIR, 'contact-503-honest-desktop-1440x900.png'), fullPage: false });
    results.screenshotsCaptured.push('contact-503-honest-desktop-1440x900.png');

    const unavailableState = await fPage.evaluate(() => ({
      noFakeSuccess: !document.body.innerText.includes('Inquiry Received'),
      hasRetryBtn: Array.from(document.querySelectorAll('button')).some((b) => b.innerText.toLowerCase().includes('retry submission')),
      hasClearBtn: Array.from(document.querySelectorAll('button')).some((b) => b.innerText.toLowerCase().includes('clear form')),
      retainedName: document.getElementById('lead-name')?.value,
      retainedCompany: document.getElementById('lead-company')?.value,
      retainedEmail: document.getElementById('lead-email')?.value
    }));

    // 6d. Click Retry Submission -> fires second request cleanly
    await fPage.click('button:has-text("Retry Submission")');
    await fPage.waitForTimeout(700);
    const apiCallsAfterRetry = contactApiCalls;

    // 6e. Click Clear Form -> restores empty inputs and clears alert banner
    await fPage.click('button:has-text("Clear Form")');
    await fPage.waitForTimeout(250);
    const clearedState = await fPage.evaluate(() => ({
      name: document.getElementById('lead-name')?.value,
      company: document.getElementById('lead-company')?.value,
      email: document.getElementById('lead-email')?.value,
      bannerVisible: document.body.innerText.includes('Submission Temporarily Unavailable')
    }));

    await formCtx.close();

    const contactPass =
      prefilledService === 'content-production' &&
      prefilledIndustry === 'fragrance-beauty' &&
      blankCheck.nameErr &&
      blankCheck.companyErr &&
      blankCheck.emailErr &&
      blankCheck.nameAriaInvalid === 'true' &&
      blankCheck.activeId === 'lead-name' &&
      urlCheck.websiteAriaInvalid === 'true' &&
      urlCheck.activeId === 'lead-website' &&
      apiCallsBeforeValidSubmit === 0 &&
      contactStatuses.includes(503) &&
      unavailableState.noFakeSuccess &&
      unavailableState.hasRetryBtn &&
      unavailableState.hasClearBtn &&
      unavailableState.retainedName === 'Aarav Mehta' &&
      unavailableState.retainedEmail === 'aarav@neyko-test.example' &&
      apiCallsAfterRetry === 2 &&
      clearedState.name === '' &&
      clearedState.email === '' &&
      !clearedState.bannerVisible;

    results.contactFormIntegrity = {
      prefilledService,
      prefilledIndustry,
      blankCheck,
      urlCheck,
      apiCallsBeforeValidSubmit,
      contactStatuses,
      unavailableState,
      apiCallsAfterRetry,
      clearedState,
      passed: contactPass
    };
    log('Contact Form', 'Client Validation, Focus Shift, Honest 503 & Clear', contactPass, results.contactFormIntegrity);

    // -------------------------------------------------------------------------
    // 7. PREFERS-REDUCED-MOTION & WEBGL GRACEFUL FALLBACK
    // -------------------------------------------------------------------------
    console.log('\n--- 7. Reduced Motion & WebGL Fallback Safety ---');
    const rmCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const rmPage = await rmCtx.newPage();
    const rmErrors = [];
    rmPage.on('console', (m) => { if (m.type() === 'error') rmErrors.push(m.text()); });
    rmPage.on('pageerror', (e) => rmErrors.push(e.message));
    await rmPage.goto(`${BASE_URL}/`, { waitUntil: 'load' });
    await rmPage.waitForTimeout(500);
    const rmHeroVisible = await rmPage.evaluate(() => {
      const h1 = document.querySelector('h1');
      if (!h1) return false;
      const st = window.getComputedStyle(h1);
      return parseFloat(st.opacity) > 0.9 && h1.getBoundingClientRect().height > 20;
    });
    await rmCtx.close();

    const rmPass = rmErrors.length === 0 && rmHeroVisible;
    results.reducedMotion = { errors: rmErrors.length, heroVisible: rmHeroVisible, passed: rmPass };
    log('Reduced Motion', 'prefers-reduced-motion hero visibility & 0 errors', rmPass, results.reducedMotion);

    // Emulate WebGL unavailable -> WebGLFallbackBoundary renders calm static fallback with 0 uncaught errors
    const noGlCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const noGlPage = await noGlCtx.newPage();
    await noGlPage.addInitScript(() => {
      const origGetContext = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (type, ...args) {
        if (typeof type === 'string' && type.toLowerCase().includes('webgl')) {
          return null;
        }
        return origGetContext.apply(this, [type, ...args]);
      };
    });
    const noGlErrors = [];
    noGlPage.on('pageerror', (e) => noGlErrors.push(e.message));
    await noGlPage.goto(`${BASE_URL}/ai-solutions`, { waitUntil: 'load' });
    await noGlPage.waitForTimeout(600);
    const noGlCheck = await noGlPage.evaluate(() => ({
      hasHeading: !!document.querySelector('h1'),
      canvasCount: document.querySelectorAll('canvas').length,
      hasFallbackAriaLabel:
        !!document.querySelector('[aria-label="Planning Framework Visualizer"]') ||
        !!document.querySelector('[aria-label="Connected System Orbit"]'),
      canSubmitPreview: !!document.querySelector('button[type="submit"]')
    }));
    await noGlCtx.close();

    const glFallbackPass =
      noGlErrors.length === 0 &&
      noGlCheck.hasHeading &&
      noGlCheck.canvasCount === 0 &&
      noGlCheck.hasFallbackAriaLabel &&
      noGlCheck.canSubmitPreview;
    results.webglFallback = { uncaughtErrors: noGlErrors.length, ...noGlCheck, passed: glFallbackPass };
    log('WebGL Fallback', 'Graceful Static Mode without uncaught crashes', glFallbackPass, results.webglFallback);

    // Final Aggregation
    const matrixOk = results.responsiveMatrix.failedChecks === 0 && results.responsiveMatrix.totalChecks === 80;
    results.allPassed =
      matrixOk &&
      results.navigationAndDrawer.passed &&
      results.homeInteractions.passed &&
      results.crossJourneys.passed &&
      results.aiSolutionsPreview.passed &&
      results.contactFormIntegrity.passed &&
      results.reducedMotion.passed &&
      results.webglFallback.passed;

    fs.writeFileSync(RESULTS_PATH, JSON.stringify(results, null, 2));
    console.log(`\n=== PHASE 8.6.4 FINAL VERIFICATION: ${results.allPassed ? 'ALL PASSED' : 'ISSUES FOUND'} ===`);
    return results.allPassed;
  } finally {
    await browser.close();
  }
}

runVerification()
  .then((ok) => process.exit(ok ? 0 : 1))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
