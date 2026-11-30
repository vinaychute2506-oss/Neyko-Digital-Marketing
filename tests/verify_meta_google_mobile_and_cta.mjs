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
  const context = await browser.newContext({ viewport: { width: 375, height: 812 }, hasTouch: true });
  const page = await context.newPage();

  // 1. Direct load with #google-ads on mobile 375x812
  await page.goto(`${BASE_URL}/services/growth-performance#google-ads`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(350);

  const mobileOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  assert(!mobileOverflow, 'Horizontal overflow detected on 375x812 mobile');

  const googleSelected = await page.getAttribute('#google-ads', 'aria-selected');
  assert.strictEqual(googleSelected, 'true', 'Google Ads tab not active on #google-ads mobile load');

  const tabPos = await page.evaluate(() => {
    const el = document.getElementById('google-ads');
    return { elTop: el.getBoundingClientRect().top };
  });
  await page.screenshot({ path: path.join(outDir, 'google-ads-tab-mobile.png') });

  // Switch to Meta Ads tab on mobile
  await page.click('#meta-ads');
  await page.waitForTimeout(300);
  assert.strictEqual(await page.getAttribute('#meta-ads', 'aria-selected'), 'true');
  await page.screenshot({ path: path.join(outDir, 'meta-ads-tab-mobile.png') });

  // Switch back to Google Ads and test Contact CTA service preselection
  await page.click('#google-ads');
  await page.waitForTimeout(300);
  await page.click('#panel-google-ads a[href="/contact?service=growth-performance"]');
  await page.waitForURL('**/contact?service=growth-performance');
  await page.waitForSelector('#lead-service');

  const contactServiceState = await page.evaluate(() => {
    const sel = document.getElementById('lead-service');
    return {
      url: window.location.href,
      selectVal: sel ? sel.value : null,
      selectedText: sel && sel.selectedIndex >= 0 ? sel.options[sel.selectedIndex].text : null,
    };
  });

  console.log('Mobile & Contact CTA handoff:', { tabPos, contactServiceState });
  assert(contactServiceState.url.includes('service=growth-performance'));
  assert.strictEqual(contactServiceState.selectVal, 'growth-performance', 'Growth & Performance not pre-selected on Contact');

  await browser.close();
  console.log('MOBILE_AND_CTA_CHECK: PASS');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
