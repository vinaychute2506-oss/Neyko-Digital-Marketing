// tests/verify_phase_8_6_3.mjs
// Comprehensive Verification Suite for Phase 8.6.3: Official Content Integration & IA Refinement
import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

const BASE_URL = 'http://localhost:3001';
const AFTER_DIR = path.resolve('evidence_8_6/phase_8_6_3/screenshots/after');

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

const REDIRECT_CASES = [
  { from: '/insights', to: '/about' },
  { from: '/insights/how-ai-changes-marketing', to: '/about' },
  { from: '/services/ai-marketing', to: '/services/growth-performance' },
  { from: '/services/performance-marketing', to: '/services/growth-performance' },
  { from: '/services/social-media-marketing', to: '/services/brand-social' },
  { from: '/services/branding', to: '/services/brand-social' },
  { from: '/services/ai-content-production', to: '/services/content-production' },
  { from: '/services/web-development', to: '/services/digital-data' },
  { from: '/services/marketing-automation', to: '/ai-solutions' },
  { from: '/work/quantum-retail', to: '/work' },
  { from: '/work/aurora-hospitality', to: '/work' },
  { from: '/work/helix-education', to: '/work' }
];

const FORBIDDEN_PATTERNS = [
  'quantum retail',
  'aurora resorts',
  'helix academy',
  'elena rostova',
  'marcus vane',
  'sarah chen',
  'nexora',
  'lumina',
  'vyora',
  'zentic',
  'pivora',
  'novella',
  'kolkata // new delhi',
  'within 24 hours',
  '100+ brands',
  '200+ successful',
  '50+ brands scaled',
  'dynamic scoring nodes',
  'isolated database sectors',
  '0.4ms avg'
];

async function runVerification() {
  const browser = await chromium.launch({ headless: true });
  const results = {
    timestamp: new Date().toISOString(),
    routes: [],
    redirects: [],
    dynamic404: [],
    internalLinksChecked: 0,
    internalLinkFailures: [],
    responsiveChecks: [],
    interactiveChecks: {},
    contentAudit: { forbiddenMatches: [] },
    allPassed: false
  };

  const log = (cat, name, pass, info) => {
    console.log(`[${pass ? 'PASS' : 'FAIL'}] [${cat}] ${name}${info ? ' -> ' + JSON.stringify(info) : ''}`);
  };

  console.log('=== PHASE 8.6.3 FULL VERIFICATION SUITE ===\n');

  // 1. REDIRECT VERIFICATION (Single-hop 308 -> 200)
  console.log('--- 1. Permanent Redirects Check ---');
  for (const rc of REDIRECT_CASES) {
    const res = await fetch(`${BASE_URL}${rc.from}`, { redirect: 'manual' });
    const location = res.headers.get('location');
    const finalRes = await fetch(`${BASE_URL}${rc.from}`, { redirect: 'follow' });
    const isSingleHop = (res.status === 308 || res.status === 301) &&
      location === rc.to &&
      finalRes.status === 200;

    results.redirects.push({
      from: rc.from,
      expectedTo: rc.to,
      status: res.status,
      location,
      finalStatus: finalRes.status,
      passed: isSingleHop
    });
    log('Redirect', rc.from, isSingleHop, { status: res.status, location, finalStatus: finalRes.status });
  }

  // 2. GENUINE DYNAMIC 404 CHECK
  console.log('\n--- 2. Genuine Dynamic 404 Integrity ---');
  for (const invalidPath of ['/services/nonexistent-capability', '/work/nonexistent-project']) {
    const res = await fetch(`${BASE_URL}${invalidPath}`);
    const passed = res.status === 404;
    results.dynamic404.push({ path: invalidPath, status: res.status, passed });
    log('404 Integrity', invalidPath, passed, { status: res.status });
  }

  // 3. ALL RETAINED ROUTES, INTERNAL LINKS, CONTENT AUDIT & DESKTOP SCREENSHOTS
  console.log('\n--- 3. Retained Routes, Content Audit & Desktop Captures ---');
  const collectedLinks = new Set();
  const desktopCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });

  for (const routePath of RETAINED_ROUTES) {
    const page = await desktopCtx.newPage();
    await page.addInitScript(() => sessionStorage.setItem('neyko_intro_seen', 'true'));
    const errs = [];
    page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
    page.on('pageerror', (e) => errs.push(`[UNCAUGHT] ${e.message}`));

    const resp = await page.goto(`${BASE_URL}${routePath}`, { waitUntil: 'load', timeout: 15000 });
    await page.waitForTimeout(800);
    const status = resp.status();

    const bodyText = (await page.evaluate(() => document.body.innerText)).toLowerCase();
    for (const pat of FORBIDDEN_PATTERNS) {
      if (bodyText.includes(pat)) {
        results.contentAudit.forbiddenMatches.push({ route: routePath, pattern: pat });
      }
    }

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    const hrefs = await page.evaluate(() =>
      Array.from(document.querySelectorAll('a[href^="/"]')).map((a) => a.getAttribute('href').split('#')[0])
    );
    hrefs.forEach((h) => { if (h) collectedLinks.add(h); });

    const passed = status === 200 && errs.length === 0 && !overflow;
    results.routes.push({ route: routePath, status, errorsCount: errs.length, errors: errs, overflow, passed });
    log('Route', routePath, passed, { status, errors: errs.length, overflow });

    // Capture key desktop screenshots
    if (['/', '/about', '/services', '/services/growth-performance', '/work', '/work/cremevora', '/ai-solutions', '/contact'].includes(routePath)) {
      const safeName = routePath === '/' ? 'home' : routePath.slice(1).replace(/\//g, '-');
      await page.screenshot({
        path: path.join(AFTER_DIR, `${safeName}-desktop-1440x900.png`),
        fullPage: routePath === '/' ? true : false
      });
    }

    await page.close();
  }
  await desktopCtx.close();

  // 4. INTERNAL LINKS INTEGRITY CHECK
  console.log('\n--- 4. Internal Links Crawl ---');
  for (const href of collectedLinks) {
    const res = await fetch(`${BASE_URL}${href}`);
    results.internalLinksChecked++;
    if (res.status !== 200) {
      results.internalLinkFailures.push({ href, status: res.status });
    }
  }
  log('Links', `Checked ${results.internalLinksChecked} unique internal links`, results.internalLinkFailures.length === 0, results.internalLinkFailures);

  // 5. RESPONSIVE CHECKS (TABLET 768x1024 & MOBILE 375x812)
  console.log('\n--- 5. Responsive Checks (Tablet & Mobile) ---');
  for (const vp of [
    { name: 'tablet', width: 768, height: 1024 },
    { name: 'mobile', width: 375, height: 812 }
  ]) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
    for (const r of ['/', '/about', '/services', '/work', '/ai-solutions', '/contact']) {
      const page = await ctx.newPage();
      await page.addInitScript(() => sessionStorage.setItem('neyko_intro_seen', 'true'));
      await page.goto(`${BASE_URL}${r}`, { waitUntil: 'load', timeout: 15000 });
      await page.waitForTimeout(500);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      const pass = !overflow;
      results.responsiveChecks.push({ viewport: vp.name, route: r, overflow, passed: pass });
      log('Responsive', `${vp.name} ${r}`, pass, { overflow });

      if (vp.name === 'mobile' && (r === '/' || r === '/services' || r === '/work')) {
        const safeName = r === '/' ? 'home' : r.slice(1);
        await page.screenshot({ path: path.join(AFTER_DIR, `${safeName}-mobile-375x812.png`), fullPage: false });
      }
      if (vp.name === 'tablet' && r === '/') {
        await page.screenshot({ path: path.join(AFTER_DIR, `home-tablet-768x1024.png`), fullPage: false });
      }
      await page.close();
    }
    await ctx.close();
  }

  // 6. INTERACTIVE FEATURES VERIFICATION (Navbar, AiSolutions Preview, Contact Form Enum Mapping)
  console.log('\n--- 6. Interactive Features & API Schema Compatibility ---');
  const intCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const intPage = await intCtx.newPage();
  await intPage.addInitScript(() => sessionStorage.setItem('neyko_intro_seen', 'true'));

  // 6a. Navbar & Footer audit
  await intPage.goto(`${BASE_URL}/`, { waitUntil: 'load' });
  await intPage.waitForTimeout(600);
  const navAndFooterAudit = await intPage.evaluate(() => {
    const navLinksText = Array.from(document.querySelectorAll('header nav a')).map((a) => a.innerText.trim());
    const footerText = document.querySelector('footer')?.innerText || '';
    const hasInsightsNav = navLinksText.some((t) => t.toLowerCase().includes('insight'));
    const hasInstagramHandle = footerText.includes('@neyko.creative');
    const instagramLink = Array.from(document.querySelectorAll('footer a')).some((a) => a.href.includes('instagram'));
    const sectionCount = document.querySelectorAll('main > div > section').length;
    return { navLinksText, hasInsightsNav, hasInstagramHandle, instagramLink, sectionCount };
  });
  const iaPass = !navAndFooterAudit.hasInsightsNav && navAndFooterAudit.hasInstagramHandle && !navAndFooterAudit.instagramLink && navAndFooterAudit.sectionCount === 11;
  results.interactiveChecks.ia = { ...navAndFooterAudit, passed: iaPass };
  log('IA Audit', 'Nav, Footer & 11-Section Home Structure', iaPass, navAndFooterAudit);

  // 6b. AI Solutions runtime & InteractiveDemo Planning Preview
  const aiRequests = [];
  intPage.on('request', (req) => aiRequests.push(req.url()));
  const aiStart = Date.now();
  await intPage.goto(`${BASE_URL}/ai-solutions`, { waitUntil: 'load' });
  const aiLoadMs = Date.now() - aiStart;
  await intPage.waitForTimeout(1000);
  const canvasMounted = await intPage.evaluate(() => !!document.querySelector('canvas'));
  const hasGeistFont = aiRequests.some((u) => u.includes('geist-regular.ttf'));

  await intPage.click('button:has-text("Preview Connected Plan")');
  await intPage.waitForSelector('text=CONCEPTUAL PREVIEW', { timeout: 5000 });
  const previewText = await intPage.locator('#planning-preview').innerText();
  const previewClean = previewText.toLowerCase().includes('five-stage execution sequence') && !previewText.includes('₹');
  results.interactiveChecks.aiSolutions = { aiLoadMs, canvasMounted, hasGeistFont, previewClean, passed: aiLoadMs < 3500 && canvasMounted && hasGeistFont && previewClean };
  log('AI Solutions', 'Canvas, Font & Illustrative Preview', results.interactiveChecks.aiSolutions.passed, results.interactiveChecks.aiSolutions);

  // 6c. Contact Form neutral label -> unmodified Zod backend enum check
  let contactApiStatus = 0;
  intPage.on('response', (res) => {
    if (res.url().includes('/api/contact')) contactApiStatus = res.status();
  });
  await intPage.goto(`${BASE_URL}/contact?category=travel-hospitality`, { waitUntil: 'load' });
  await intPage.waitForTimeout(400);
  await intPage.fill('#lead-name', 'Test Reviewer');
  await intPage.fill('#lead-company', 'Crèmevora Test');
  await intPage.fill('#lead-email', 'reviewer@example.com');
  await intPage.click('button[type="submit"]');
  await intPage.waitForTimeout(1000);
  // Expect 503 (DB unconfigured in paused mode) or 200 (mock mode), NEVER 400 validation failure
  const contactMappingPass = contactApiStatus === 503 || contactApiStatus === 200;
  results.interactiveChecks.contactMapping = { contactApiStatus, passed: contactMappingPass };
  log('Contact Mapping', 'Neutral labels validate against Zod backend enum', contactMappingPass, { contactApiStatus });

  await intCtx.close();
  await browser.close();

  const routesOk = results.routes.every((r) => r.passed);
  const redirectsOk = results.redirects.every((r) => r.passed);
  const d404Ok = results.dynamic404.every((r) => r.passed);
  const linksOk = results.internalLinkFailures.length === 0;
  const respOk = results.responsiveChecks.every((r) => r.passed);
  const forbiddenOk = results.contentAudit.forbiddenMatches.length === 0;
  const intOk = iaPass && results.interactiveChecks.aiSolutions.passed && contactMappingPass;

  results.allPassed = routesOk && redirectsOk && d404Ok && linksOk && respOk && forbiddenOk && intOk;
  fs.writeFileSync('evidence_8_6/phase_8_6_3/verification_results.json', JSON.stringify(results, null, 2));

  console.log(`\n=== PHASE 8.6.3 FINAL VERIFICATION: ${results.allPassed ? 'ALL PASSED' : 'ISSUES FOUND'} ===`);
  return results.allPassed;
}

runVerification().then((ok) => process.exit(ok ? 0 : 1)).catch((e) => {
  console.error(e);
  process.exit(1);
});
