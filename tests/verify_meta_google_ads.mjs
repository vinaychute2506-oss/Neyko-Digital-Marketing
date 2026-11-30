import fs from 'fs';
import path from 'path';
import assert from 'assert';
import { chromium } from 'playwright';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const BASE_URL = process.env.BASE_URL || 'http://localhost:3001';

async function run() {
  const outDir = path.join(root, 'evidence_10/phase_10_2/screenshots');
  fs.mkdirSync(outDir, { recursive: true });

  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  // 1. Default load -> Meta Ads active
  const res = await page.goto(`${BASE_URL}/services/growth-performance`, { waitUntil: 'networkidle' });
  assert.strictEqual(res.status(), 200);

  const metaChecks = await page.evaluate(() => {
    const text = document.body.innerText;
    const metaTab = document.getElementById('meta-ads');
    const googleTab = document.getElementById('google-ads');
    const panel = document.getElementById('panel-meta-ads');
    return {
      hasTablist: Boolean(document.querySelector('[role="tablist"]')),
      metaSelected: metaTab?.getAttribute('aria-selected'),
      googleSelected: googleTab?.getAttribute('aria-selected'),
      hasMetaPanel: Boolean(panel && panel.getAttribute('role') === 'tabpanel'),
      hasMetaTerms: text.includes('Ad Manager and Business Suite') && text.includes('Offers & unit economics') && text.includes('Planned vs. achieved'),
      contactLinks: document.querySelectorAll('a[href="/contact?service=growth-performance"]').length,
      overflow: document.documentElement.scrollWidth > window.innerWidth,
    };
  });

  assert(metaChecks.hasTablist && metaChecks.metaSelected === 'true' && metaChecks.googleSelected === 'false', 'Meta tab not selected by default');
  assert(metaChecks.hasMetaPanel && metaChecks.hasMetaTerms, 'Missing Meta Ads panel or terms');
  assert(metaChecks.contactLinks >= 2, 'Expected Contact CTAs');
  assert(!metaChecks.overflow, 'Desktop overflow on Meta Ads tab');

  await page.locator('#meta-ads').scrollIntoViewIfNeeded();
  await page.focus('#meta-ads');
  await page.waitForTimeout(250);
  const scrollBefore = await page.evaluate(() => window.scrollY);
  await page.screenshot({ path: path.join(outDir, 'meta-ads-tab-desktop.png') });

  // 2. Keyboard ArrowRight switches to Google Ads without resetting scroll
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(300);
  const scrollAfter = await page.evaluate(() => window.scrollY);

  const googleChecks = await page.evaluate(() => {
    const text = document.body.innerText;
    const googleTab = document.getElementById('google-ads');
    const panel = document.getElementById('panel-google-ads');
    return {
      googleSelected: googleTab?.getAttribute('aria-selected'),
      focusedId: document.activeElement?.id,
      hasGooglePanel: Boolean(panel && panel.getAttribute('role') === 'tabpanel'),
      hasGoogleTerms: text.includes('GA4, Google tag / GTM and landing pages') && text.includes('Keyword Planner') && text.includes('Performance Max / Display / Video / Demand Gen') && text.includes('Search term review'),
      urlHash: window.location.hash,
    };
  });

  assert(googleChecks.googleSelected === 'true' && googleChecks.focusedId === 'google-ads', 'Keyboard ArrowRight failed to focus Google Ads tab');
  assert(googleChecks.hasGooglePanel && googleChecks.hasGoogleTerms, 'Missing Google Ads panel or terms');
  assert(Math.abs(scrollAfter - scrollBefore) < 50, `Scroll jumped unexpectedly: before=${scrollBefore}, after=${scrollAfter}`);
  await page.screenshot({ path: path.join(outDir, 'google-ads-tab-desktop.png') });

  // 3. Browser Back returns to Meta Ads tab
  await page.goBack();
  await page.waitForTimeout(300);
  const backSelected = await page.getAttribute('#meta-ads', 'aria-selected');
  assert.strictEqual(backSelected, 'true', 'Browser back did not restore Meta Ads tab');

  // 4. Direct URL load with #google-ads activates Google Ads tab
  await page.goto(`${BASE_URL}/services/growth-performance#google-ads`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  const directGoogleSelected = await page.getAttribute('#google-ads', 'aria-selected');
  assert.strictEqual(directGoogleSelected, 'true', 'Direct #google-ads load did not select Google Ads tab');

  await browser.close();
  console.log('META_GOOGLE_ADS_VERIFY: PASS', { metaChecks, googleChecks, backSelected, directGoogleSelected });
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
