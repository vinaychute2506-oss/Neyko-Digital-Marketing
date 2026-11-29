import fs from 'fs';
import path from 'path';
import assert from 'assert';
import { chromium } from 'playwright';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const BASE_URL = process.env.BASE_URL || 'http://localhost:3001';

async function run() {
  const outDir = path.join(root, 'evidence_8_6/meta_google_ads');
  fs.mkdirSync(outDir, { recursive: true });

  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  const res = await page.goto(`${BASE_URL}/services/growth-performance`, { waitUntil: 'networkidle' });
  assert.strictEqual(res.status(), 200);

  const checks = await page.evaluate(() => {
    const text = document.body.innerText;
    const metaSection = document.getElementById('meta-ads');
    const googleSection = document.getElementById('google-ads');
    const contactLinks = [...document.querySelectorAll('a[href="/contact?service=growth-performance"]')].length;
    return {
      hasMetaSection: Boolean(metaSection),
      hasGoogleSection: Boolean(googleSection),
      hasMetaTerms: text.includes('Ad Manager and Business Suite') && text.includes('Offers & unit economics') && text.includes('Planned vs. achieved'),
      hasGoogleTerms: text.includes('GA4, Google tag / GTM and landing pages') && text.includes('Keyword Planner') && text.includes('Performance Max / Display / Video / Demand Gen') && text.includes('Search term review'),
      contactLinks,
      overflow: document.documentElement.scrollWidth > window.innerWidth,
    };
  });

  console.log('Meta/Google Ads checks:', checks);
  assert(checks.hasMetaSection && checks.hasGoogleSection, 'Missing #meta-ads or #google-ads section');
  assert(checks.hasMetaTerms && checks.hasGoogleTerms, 'Missing key PDF terminology');
  assert(checks.contactLinks >= 3, 'Expected Contact CTAs on channel playbooks and bottom section');
  assert(!checks.overflow, 'Horizontal overflow detected on desktop');

  await page.locator('#meta-ads').scrollIntoViewIfNeeded();
  await page.screenshot({ path: path.join(outDir, 'meta-ads-desktop.png') });
  await page.locator('#google-ads').scrollIntoViewIfNeeded();
  await page.screenshot({ path: path.join(outDir, 'google-ads-desktop.png') });

  await browser.close();
  console.log('META_GOOGLE_ADS_VERIFY: PASS');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
