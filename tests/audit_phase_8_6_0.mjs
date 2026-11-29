// tests/audit_phase_8_6_0.mjs
// Comprehensive read-only audit runner for Phase 8.6.0
import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

const BASE_URL = 'http://localhost:3001';
const SCREENSHOT_DIR = path.resolve('evidence_8_6/screenshots');

if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

const VIEWPORTS = [
  { name: 'small-mobile', width: 320, height: 720 },
  { name: 'standard-mobile', width: 375, height: 812 },
  { name: 'large-mobile', width: 430, height: 932 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'laptop', width: 1366, height: 768 },
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'large-desktop', width: 1920, height: 1080 }
];

const ROUTES = [
  { path: '/', name: 'home' },
  { path: '/about', name: 'about' },
  { path: '/services', name: 'services' },
  { path: '/services/ai-marketing', name: 'services-ai-marketing' },
  { path: '/work', name: 'work' },
  { path: '/work/quantum-retail', name: 'work-quantum-retail' },
  { path: '/ai-solutions', name: 'ai-solutions' },
  { path: '/contact', name: 'contact' },
  { path: '/insights', name: 'insights' },
  { path: '/insights/how-ai-changes-marketing', name: 'insights-how-ai-changes-marketing' },
  { path: '/careers', name: 'careers' },
  { path: '/privacy', name: 'privacy' },
  { path: '/terms', name: 'terms' }
];

async function runAudit() {
  const browser = await chromium.launch({ headless: true });
  const report = {
    timestamp: new Date().toISOString(),
    routesAudited: [],
    viewportFindings: [],
    seoAudit: [],
    headingAudit: [],
    consoleErrorsByRoute: {},
    overflowByRouteViewport: {},
    interactionTests: {},
    summary: {
      totalRoutes: ROUTES.length,
      totalViewports: VIEWPORTS.length,
      totalChecks: ROUTES.length * VIEWPORTS.length,
      passedChecks: 0,
      failedChecks: 0
    }
  };

  console.log(`Starting Phase 8.6.0 comprehensive audit across ${ROUTES.length} routes and ${VIEWPORTS.length} viewports...`);

  // Helper to create page with intro loader bypassed for testing
  const createAuditedPage = async (context) => {
    const page = await context.newPage();
    await page.addInitScript(() => {
      sessionStorage.setItem('neyko_intro_seen', 'true');
    });
    return page;
  };

  // 1. Audit each route at desktop (1440x900) for SEO, content, headings, and console errors
  const desktopContext = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36'
  });

  for (const route of ROUTES) {
    const page = await createAuditedPage(desktopContext);
    const routeErrors = [];
    const routeWarnings = [];
    const failedRequests = [];

    page.on('console', msg => {
      const type = msg.type();
      const text = msg.text();
      if (type === 'error') {
        routeErrors.push(text);
      } else if (type === 'warning') {
        routeWarnings.push(text);
      }
    });

    page.on('pageerror', err => {
      routeErrors.push(`[UNCAUGHT] ${err.message}`);
    });

    page.on('requestfailed', req => {
      failedRequests.push(`${req.url()} (${req.failure()?.errorText || 'failed'})`);
    });

    const url = `${BASE_URL}${route.path}`;
    const startTime = Date.now();
    let response = null;
    let status = 0;
    let loadError = null;

    try {
      response = await page.goto(url, { waitUntil: 'networkidle', timeout: 15000 });
      status = response ? response.status() : 0;
    } catch (e) {
      loadError = e.message;
      status = 500;
    }
    const loadDurationMs = Date.now() - startTime;

    // Evaluate SEO & Metadata
    const seoData = await page.evaluate(() => {
      const getMeta = (name, prop) => {
        const el = document.querySelector(`meta[name="${name}"], meta[property="${prop}"]`);
        return el ? el.getAttribute('content') : null;
      };
      const canonicalEl = document.querySelector('link[rel="canonical"]');
      return {
        title: document.title,
        description: getMeta('description'),
        canonical: canonicalEl ? canonicalEl.getAttribute('href') : null,
        ogTitle: getMeta(null, 'og:title'),
        ogDescription: getMeta(null, 'og:description'),
        ogImage: getMeta(null, 'og:image'),
        ogUrl: getMeta(null, 'og:url'),
        robots: getMeta('robots')
      };
    });

    // Evaluate Headings
    const headingData = await page.evaluate(() => {
      const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6')).map(h => ({
        tag: h.tagName.toLowerCase(),
        text: h.innerText.trim().slice(0, 80)
      }));
      const h1Count = headings.filter(h => h.tag === 'h1').length;
      return { total: headings.length, h1Count, headings };
    });

    // Evaluate Images
    const imageData = await page.evaluate(() => {
      const images = Array.from(document.querySelectorAll('img')).map(img => ({
        src: img.src,
        alt: img.getAttribute('alt'),
        hasAlt: img.hasAttribute('alt') && img.getAttribute('alt').trim().length > 0,
        naturalWidth: img.naturalWidth,
        naturalHeight: img.naturalHeight
      }));
      return {
        total: images.length,
        missingAlt: images.filter(i => !i.hasAlt).length,
        broken: images.filter(i => i.naturalWidth === 0).length
      };
    });

    // Evaluate Links
    const linkData = await page.evaluate(() => {
      const links = Array.from(document.querySelectorAll('a')).map(a => ({
        href: a.getAttribute('href'),
        text: a.innerText.trim(),
        isExternal: (a.getAttribute('href') || '').startsWith('http'),
        hasRel: a.getAttribute('rel')?.includes('noopener')
      }));
      return {
        total: links.length,
        emptyHref: links.filter(l => !l.href || l.href === '#').length,
        externalMissingRel: links.filter(l => l.isExternal && !l.hasRel).length
      };
    });

    // Take Desktop Screenshot
    const screenshotPath = path.join(SCREENSHOT_DIR, `${route.name}-desktop-1440x900.png`);
    await page.screenshot({ path: screenshotPath, fullPage: true });

    report.routesAudited.push({
      route: route.path,
      name: route.name,
      status,
      loadDurationMs,
      loadError,
      errors: routeErrors,
      warnings: routeWarnings,
      failedRequests,
      seo: seoData,
      headings: headingData,
      images: imageData,
      links: linkData
    });

    report.consoleErrorsByRoute[route.path] = routeErrors;
    await page.close();
  }
  await desktopContext.close();

  // 2. Responsive Audit across all 7 viewports
  console.log('Auditing responsive layout and horizontal overflow across all viewports...');
  for (const vp of VIEWPORTS) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height }
    });

    for (const route of ROUTES) {
      const page = await createAuditedPage(context);
      try {
        await page.goto(`${BASE_URL}${route.path}`, { waitUntil: 'load', timeout: 10000 });
        await page.waitForTimeout(300);

        const overflowInfo = await page.evaluate(() => {
          const scrollWidth = document.documentElement.scrollWidth;
          const clientWidth = document.documentElement.clientWidth;
          const bodyScrollWidth = document.body.scrollWidth;
          const hasOverflow = scrollWidth > clientWidth || bodyScrollWidth > clientWidth;
          
          let offendingElements = [];
          if (hasOverflow) {
            const allElements = Array.from(document.querySelectorAll('*'));
            for (const el of allElements) {
              const rect = el.getBoundingClientRect();
              if (rect.right > clientWidth + 1) {
                offendingElements.push({
                  tag: el.tagName.toLowerCase(),
                  id: el.id || null,
                  className: (el.className || '').toString().slice(0, 100),
                  right: Math.round(rect.right),
                  clientWidth
                });
                if (offendingElements.length >= 5) break;
              }
            }
          }
          return { hasOverflow, scrollWidth, clientWidth, offendingElements };
        });

        if (vp.name === 'standard-mobile' || vp.name === 'tablet' || (vp.name === 'small-mobile' && overflowInfo.hasOverflow)) {
          const ssPath = path.join(SCREENSHOT_DIR, `${route.name}-${vp.name}-${vp.width}x${vp.height}.png`);
          await page.screenshot({ path: ssPath, fullPage: true });
        }

        const key = `${route.path}@${vp.name}`;
        report.overflowByRouteViewport[key] = overflowInfo;

        if (overflowInfo.hasOverflow) {
          report.viewportFindings.push({
            route: route.path,
            viewport: vp.name,
            dimensions: `${vp.width}x${vp.height}`,
            issue: 'Horizontal overflow detected',
            scrollWidth: overflowInfo.scrollWidth,
            clientWidth: overflowInfo.clientWidth,
            offendingElements: overflowInfo.offendingElements
          });
          report.summary.failedChecks++;
        } else {
          report.summary.passedChecks++;
        }
      } catch (err) {
        report.viewportFindings.push({
          route: route.path,
          viewport: vp.name,
          error: err.message
        });
        report.summary.failedChecks++;
      }
      await page.close();
    }
    await context.close();
  }

  // 3. User Journey & Interaction Audits
  console.log('Auditing interactive user journeys (Navigation, Drawer, Contact Form, Strategy Simulator)...');
  const journeyContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const journeyPage = await createAuditedPage(journeyContext);

  // Test 3.1: Header & Navigation
  await journeyPage.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
  const navLinks = await journeyPage.evaluate(() => {
    return Array.from(document.querySelectorAll('header nav a, header a')).map(a => ({
      text: a.innerText.trim(),
      href: a.getAttribute('href')
    }));
  });
  report.interactionTests.headerNav = { navLinksCount: navLinks.length, links: navLinks };

  // Test 3.2: Mobile Navigation Drawer (Tested at 375x812)
  const mobileContext = await browser.newContext({ viewport: { width: 375, height: 812 } });
  const mobilePage = await createAuditedPage(mobileContext);
  await mobilePage.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
  await mobilePage.waitForTimeout(500);

  const toggleBtn = mobilePage.locator('button[aria-label="Toggle navigation menu"]');
  let drawerAudit = { menuButtonFound: false, opened: false, initialFocusedElement: null, closedOnEscape: false };

  if (await toggleBtn.isVisible()) {
    drawerAudit.menuButtonFound = true;
    await toggleBtn.click();
    await mobilePage.waitForTimeout(400);

    const drawer = mobilePage.locator('#mobile-navigation-drawer');
    drawerAudit.opened = await drawer.isVisible();

    // Capture screenshot of open drawer
    await mobilePage.screenshot({ path: path.join(SCREENSHOT_DIR, 'drawer-open-375x812.png') });

    // Focus inspection
    drawerAudit.initialFocusedElement = await mobilePage.evaluate(() => {
      const active = document.activeElement;
      return active ? `${active.tagName.toLowerCase()}#${active.id || ''}.${active.className || ''} [${active.innerText?.trim() || ''}]` : null;
    });

    // Escape handling
    await mobilePage.keyboard.press('Escape');
    await mobilePage.waitForTimeout(400);
    drawerAudit.closedOnEscape = !(await drawer.isVisible());
  }
  report.interactionTests.mobileDrawer = drawerAudit;
  await mobilePage.close();
  await mobileContext.close();

  // Test 3.3: Contact Form validation & honeypot inspection
  await journeyPage.goto(`${BASE_URL}/contact`, { waitUntil: 'networkidle' });
  const formAudit = await journeyPage.evaluate(() => {
    const form = document.querySelector('form');
    if (!form) return { hasForm: false };
    const inputs = Array.from(form.querySelectorAll('input, select, textarea')).map(i => ({
      name: i.name,
      type: i.type,
      required: i.required,
      id: i.id,
      hasLabel: !!document.querySelector(`label[for="${i.id}"]`) || !!i.closest('label')
    }));
    const honeypot = form.querySelector('[name="_hp_company"]');
    return {
      hasForm: true,
      inputs,
      hasHoneypot: !!honeypot,
      honeypotHidden: honeypot ? (window.getComputedStyle(honeypot.parentElement || honeypot).display === 'none' || honeypot.tabIndex === -1) : false
    };
  });
  report.interactionTests.contactForm = formAudit;

  // Test 3.4: Strategy Simulator (InteractiveDemo)
  await journeyPage.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
  const demoAudit = await journeyPage.evaluate(() => {
    const sliders = Array.from(document.querySelectorAll('input[type="range"]')).map(s => ({
      id: s.id,
      name: s.name,
      min: s.min,
      max: s.max,
      value: s.value
    }));
    const buttons = Array.from(document.querySelectorAll('button')).map(b => b.innerText.trim());
    return {
      hasSliders: sliders.length > 0,
      sliderCount: sliders.length,
      sliders,
      buttonsFound: buttons.filter(b => b.toLowerCase().includes('strategy') || b.toLowerCase().includes('generate') || b.toLowerCase().includes('calculate') || b.toLowerCase().includes('reset'))
    };
  });
  report.interactionTests.strategyDemo = demoAudit;

  await journeyPage.close();
  await journeyContext.close();
  await browser.close();

  // Write full audit data to JSON
  fs.writeFileSync('evidence_8_6/audit_raw_data.json', JSON.stringify(report, null, 2));
  console.log('Phase 8.6.0 automated audit complete! Output saved to evidence_8_6/audit_raw_data.json');
}

runAudit().catch(err => {
  console.error('Audit script failed:', err);
  process.exit(1);
});
