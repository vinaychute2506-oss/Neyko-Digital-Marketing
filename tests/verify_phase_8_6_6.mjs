import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { chromium } from 'playwright';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const BASE_URL = process.env.BASE_URL || 'http://localhost:3001';

const ROUTES = [
  '/',
  '/about',
  '/services',
  '/services/growth-performance',
  '/services/brand-social',
  '/services/content-production',
  '/services/digital-data',
  '/ai-solutions',
  '/work',
  '/work/cremevora',
  '/work/waak',
  '/work/aadil-fragrances',
  '/contact',
  '/careers',
  '/privacy',
  '/terms',
];

function walk(dir) {
  const results = [];
  for (const f of fs.readdirSync(dir)) {
    const full = path.join(dir, f);
    const rel = path.relative(root, full).replace(/\\/g, '/');
    const stat = fs.statSync(full);
    if (stat.isDirectory()) results.push(...walk(full));
    else {
      const hash = crypto.createHash('sha256').update(fs.readFileSync(full)).digest('hex');
      results.push({ file: rel, hash, size: stat.size });
    }
  }
  return results;
}

async function run() {
  const outDir = path.join(root, 'evidence_8_6/phase_8_6_6');
  fs.mkdirSync(outDir, { recursive: true });

  // 1. Download OG and Twitter images
  const ogRes = await fetch(`${BASE_URL}/opengraph-image`);
  const ogBuf = Buffer.from(await ogRes.arrayBuffer());
  fs.writeFileSync(path.join(outDir, 'opengraph-image.png'), ogBuf);

  const twRes = await fetch(`${BASE_URL}/twitter-image`);
  const twBuf = Buffer.from(await twRes.arrayBuffer());

  // 2. Network, console, structured data, and canonical domain audit via Playwright
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  const routeAudits = [];
  let totalConsoleErrors = 0;
  let totalPageErrors = 0;
  let totalFailedRequests = 0;
  let allJsonLdValid = true;
  let allCanonicalsUseNeykoCom = true;

  for (const route of ROUTES) {
    const consoleErrors = [];
    const pageErrors = [];
    const failedRequests = [];

    const onConsole = (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    };
    const onPageError = (err) => pageErrors.push(err.message);
    const onResponse = (res) => {
      if (res.status() >= 400) failedRequests.push({ url: res.url(), status: res.status() });
    };
    const onReqFailed = (req) => {
      const errText = req.failure()?.errorText || 'failed';
      // Ignore Next.js Link RSC prefetch cancellations when navigating away to the next route
      if (errText === 'net::ERR_ABORTED' && req.url().includes('_rsc=')) return;
      failedRequests.push({ url: req.url(), error: errText });
    };

    page.on('console', onConsole);
    page.on('pageerror', onPageError);
    page.on('response', onResponse);
    page.on('requestfailed', onReqFailed);

    const navRes = await page.goto(`${BASE_URL}${route}`, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.locator('h1').first().waitFor({ state: 'visible', timeout: 10000 });
    await page.waitForTimeout(500);

    const seoData = await page.evaluate(() => {
      const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href') || null;
      const scripts = [...document.querySelectorAll('script[type="application/ld+json"]')];
      const schemas = scripts.map((s) => JSON.parse(s.textContent));
      return { canonical, schemas };
    });

    page.off('console', onConsole);
    page.off('pageerror', onPageError);
    page.off('response', onResponse);
    page.off('requestfailed', onReqFailed);

    // Validate no fabricated Organization fields
    for (const s of seoData.schemas) {
      const serialized = JSON.stringify(s);
      if (s['@type'] === 'Organization') {
        if (s.telephone || s.address || (Array.isArray(s.sameAs) && s.sameAs.length > 0)) {
          allJsonLdValid = false;
        }
      }
      if (/example\.com|123-456|555-/i.test(serialized)) allJsonLdValid = false;
    }

    if (!seoData.canonical || !seoData.canonical.startsWith('https://neyko.com')) {
      allCanonicalsUseNeykoCom = false;
    }

    totalConsoleErrors += consoleErrors.length;
    totalPageErrors += pageErrors.length;
    totalFailedRequests += failedRequests.length;

    routeAudits.push({
      route,
      status: navRes?.status(),
      canonical: seoData.canonical,
      schemaTypes: seoData.schemas.map((s) => s['@type']),
      consoleErrors,
      pageErrors,
      failedRequests,
    });
    console.log(`AUDIT ${route} -> status=${navRes?.status()} consoleErr=${consoleErrors.length} netFail=${failedRequests.length} canonical=${seoData.canonical}`);
  }

  await browser.close();

  // 3. Public directory asset check
  const publicFiles = fs.readdirSync(path.join(root, 'public'));

  // 4. Frozen frontend baseline manifest
  const srcFiles = walk(path.join(root, 'src'));
  const nextCfgPath = path.join(root, 'next.config.mjs');
  const nextConfig = {
    file: 'next.config.mjs',
    hash: crypto.createHash('sha256').update(fs.readFileSync(nextCfgPath)).digest('hex'),
    size: fs.statSync(nextCfgPath).size,
  };
  const frozenFiles = [...srcFiles, nextConfig];
  const frozenManifest = {
    phase: '8.6.6',
    status: 'FROZEN_FRONTEND_BASELINE',
    timestamp: new Date().toISOString(),
    totalFiles: frozenFiles.length,
    backendFiles: frozenFiles.filter((f) => f.file.startsWith('src/app/api/') || f.file.startsWith('src/lib/')),
    files: frozenFiles,
  };
  fs.writeFileSync(path.join(outDir, 'frozen_frontend_manifest.json'), JSON.stringify(frozenManifest, null, 2));

  const summary = {
    timestamp: new Date().toISOString(),
    ogImage: { status: ogRes.status, bytes: ogBuf.byteLength, contentType: ogRes.headers.get('content-type') },
    twitterImage: { status: twRes.status, bytes: twBuf.byteLength, contentType: twRes.headers.get('content-type') },
    routesAudited: routeAudits.length,
    totalConsoleErrors,
    totalPageErrors,
    totalFailedRequests,
    allJsonLdValid,
    allCanonicalsUseNeykoCom,
    publicFiles,
    frozenFileCount: frozenFiles.length,
    routeAudits,
  };

  fs.writeFileSync(path.join(outDir, 'audit_results.json'), JSON.stringify(summary, null, 2));
  console.log('\n=== PHASE 8.6.6 AUDIT COMPLETE ===');
  console.log({
    routesAudited: summary.routesAudited,
    totalConsoleErrors,
    totalPageErrors,
    totalFailedRequests,
    allJsonLdValid,
    allCanonicalsUseNeykoCom,
    ogBytes: ogBuf.byteLength,
    twitterBytes: twBuf.byteLength,
    frozenFileCount: frozenFiles.length,
  });

  if (totalConsoleErrors > 0 || totalPageErrors > 0 || totalFailedRequests > 0 || !allJsonLdValid || !allCanonicalsUseNeykoCom) {
    process.exit(1);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
