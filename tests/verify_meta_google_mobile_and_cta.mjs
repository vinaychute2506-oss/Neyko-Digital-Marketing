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
  const context = await browser.newContext({ viewport: { width: 375, height: 812 }, hasTouch: true });
  const page = await context.newPage();

  await page.goto(`${BASE_URL}/services/growth-performance`, { waitUntil: 'networkidle' });

  // 1. Mobile overflow check
  const mobileOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  assert(!mobileOverflow, 'Horizontal overflow detected on 375x812 mobile');

  // 2. Test jump link #meta-ads lands below sticky navbar
  await page.click('a[href="#meta-ads"]');
  await page.waitForTimeout(300);
  const metaPos = await page.evaluate(() => {
    const nav = document.querySelector('header');
    const el = document.getElementById('meta-ads');
    return {
      navBottom: nav ? nav.getBoundingClientRect().bottom : 0,
      elTop: el.getBoundingClientRect().top,
    };
  });
  await page.screenshot({ path: path.join(outDir, 'meta-ads-mobile.png') });

  // 3. Test jump link #google-ads lands below sticky navbar
  await page.click('a[href="#google-ads"]');
  await page.waitForTimeout(300);
  const googlePos = await page.evaluate(() => {
    const nav = document.querySelector('header');
    const el = document.getElementById('google-ads');
    return {
      navBottom: nav ? nav.getBoundingClientRect().bottom : 0,
      elTop: el.getBoundingClientRect().top,
    };
  });
  await page.screenshot({ path: path.join(outDir, 'google-ads-mobile.png') });

  console.log('Mobile jump link positions:', { metaPos, googlePos });
  assert(metaPos.elTop >= metaPos.navBottom - 2, `#meta-ads overlapped navbar: elTop=${metaPos.elTop}, navBottom=${metaPos.navBottom}`);
  assert(googlePos.elTop >= googlePos.navBottom - 2, `#google-ads overlapped navbar: elTop=${googlePos.elTop}, navBottom=${googlePos.navBottom}`);

  // 4. Click "Enquire About Google Ads" CTA and verify /contact?service=growth-performance preserves service selection
  await page.click('#google-ads a[href="/contact?service=growth-performance"]');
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

  console.log('Contact CTA handoff:', contactServiceState);
  assert(contactServiceState.url.includes('service=growth-performance'));
  assert.strictEqual(contactServiceState.selectVal, 'growth-performance', 'Growth & Performance not pre-selected on Contact');

  await browser.close();
  console.log('MOBILE_AND_CTA_CHECK: PASS');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
