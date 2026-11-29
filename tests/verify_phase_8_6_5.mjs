import fs from 'fs';
import path from 'path';
import assert from 'assert';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const BASE_URL = process.env.BASE_URL || 'http://localhost:3001';
const PROD_ORIGIN = 'https://neyko.com';

const INDEXABLE_ROUTES = [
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
];

const NOINDEX_ROUTES = ['/privacy', '/terms'];

const REDIRECTS = [
  ['/insights', '/about'],
  ['/insights/some-article', '/about'],
  ['/services/ai-marketing', '/services/growth-performance'],
  ['/services/performance-marketing', '/services/growth-performance'],
  ['/services/social-media-marketing', '/services/brand-social'],
  ['/services/branding', '/services/brand-social'],
  ['/services/ai-content-production', '/services/content-production'],
  ['/services/web-development', '/services/digital-data'],
  ['/services/marketing-automation', '/ai-solutions'],
  ['/work/quantum-retail', '/work'],
  ['/work/aurora-hospitality', '/work'],
  ['/work/helix-education', '/work'],
];

function extractTag(html, regex) {
  const m = html.match(regex);
  return m ? m[1] : null;
}

function extractJsonLd(html) {
  const matches = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  return matches.map((m) => JSON.parse(m[1]));
}

async function run() {
  const results = {
    timestamp: new Date().toISOString(),
    baseUrl: BASE_URL,
    routes: [],
    robots: null,
    sitemap: null,
    manifest: null,
    ogImageCheck: null,
    securityHeaders: null,
    redirects: [],
    allPassed: true,
  };

  console.log(`\n=== Phase 8.6.5 SEO Verification (${BASE_URL}) ===\n`);

  // 1. Check all 16 routes
  const allRoutes = [...INDEXABLE_ROUTES, ...NOINDEX_ROUTES];
  const ogImagesSeen = new Set();

  for (const route of allRoutes) {
    const isNoindex = NOINDEX_ROUTES.includes(route);
    const expectedCanonical = route === '/' ? PROD_ORIGIN : `${PROD_ORIGIN}${route}`;
    const res = await fetch(`${BASE_URL}${route}`);
    const html = await res.text();

    const title = extractTag(html, /<title[^>]*>([^<]+)<\/title>/i);
    const description = extractTag(html, /<meta[^>]*name=["']description["'][^>]*content=["']([^"']+)["']/i)
      || extractTag(html, /<meta[^>]*content=["']([^"']+)["'][^>]*name=["']description["']/i);
    const canonical = extractTag(html, /<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i)
      || extractTag(html, /<link[^>]*href=["']([^"']+)["'][^>]*rel=["']canonical["']/i);
    const ogTitle = extractTag(html, /<meta[^>]*property=["']og:title["'][^>]*content=["']([^"']+)["']/i);
    const ogDesc = extractTag(html, /<meta[^>]*property=["']og:description["'][^>]*content=["']([^"']+)["']/i);
    const ogUrl = extractTag(html, /<meta[^>]*property=["']og:url["'][^>]*content=["']([^"']+)["']/i);
    const ogImage = extractTag(html, /<meta[^>]*property=["']og:image["'][^>]*content=["']([^"']+)["']/i);
    const twitterCard = extractTag(html, /<meta[^>]*name=["']twitter:card["'][^>]*content=["']([^"']+)["']/i);
    const twitterImage = extractTag(html, /<meta[^>]*name=["']twitter:image["'][^>]*content=["']([^"']+)["']/i);
    const robotsMeta = extractTag(html, /<meta[^>]*name=["']robots["'][^>]*content=["']([^"']+)["']/i);

    const schemas = extractJsonLd(html);
    const schemaTypes = schemas.map((s) => s['@type']);

    if (ogImage) ogImagesSeen.add(ogImage);

    const checks = {
      status200: res.status === 200,
      hasTitle: Boolean(title && title.length > 5),
      hasDescription: Boolean(description && description.length > 15),
      canonicalExact: canonical === expectedCanonical,
      hasOgTitle: Boolean(ogTitle),
      hasOgDesc: Boolean(ogDesc),
      hasOgUrl: ogUrl === expectedCanonical,
      hasOgImage: Boolean(ogImage),
      hasTwitterCard: twitterCard === 'summary_large_image',
      hasTwitterImage: Boolean(twitterImage),
      hasOrgSchema: schemaTypes.includes('Organization'),
      hasRouteSchema:
        route === '/' ? schemaTypes.includes('WebSite') :
        route.startsWith('/services/') ? schemaTypes.includes('Service') :
        route.startsWith('/work/') ? schemaTypes.includes('CreativeWork') :
        true,
      robotsCorrect: isNoindex
        ? Boolean(robotsMeta && robotsMeta.includes('noindex') && robotsMeta.includes('nofollow'))
        : !robotsMeta || !robotsMeta.includes('noindex'),
    };

    const routePassed = Object.values(checks).every(Boolean);
    if (!routePassed) results.allPassed = false;

    results.routes.push({
      route,
      status: res.status,
      title,
      canonical,
      ogImage,
      robotsMeta,
      schemaTypes,
      checks,
      passed: routePassed,
    });

    console.log(`${routePassed ? 'PASS' : 'FAIL'} ${route} | canonical=${canonical} | schemas=[${schemaTypes.join(',')}]`);
    if (!routePassed) console.log('  FAILED CHECKS:', Object.entries(checks).filter(([, v]) => !v).map(([k]) => k));
  }

  // 2. robots.txt
  const robotsRes = await fetch(`${BASE_URL}/robots.txt`);
  const robotsTxt = await robotsRes.text();
  const robotsPass =
    robotsRes.status === 200 &&
    robotsTxt.includes('User-Agent: *') &&
    robotsTxt.includes('Disallow: /api/') &&
    robotsTxt.includes(`Sitemap: ${PROD_ORIGIN}/sitemap.xml`);
  if (!robotsPass) results.allPassed = false;
  results.robots = { status: robotsRes.status, passed: robotsPass, body: robotsTxt.trim() };
  console.log(`\n${robotsPass ? 'PASS' : 'FAIL'} /robots.txt (HTTP ${robotsRes.status})`);

  // 3. sitemap.xml
  const sitemapRes = await fetch(`${BASE_URL}/sitemap.xml`);
  const sitemapXml = await sitemapRes.text();
  const missingFromSitemap = INDEXABLE_ROUTES.filter((r) => {
    const loc = r === '/' ? PROD_ORIGIN : `${PROD_ORIGIN}${r}`;
    return !sitemapXml.includes(`<loc>${loc}</loc>`);
  });
  const leakedNoindex = NOINDEX_ROUTES.filter((r) => sitemapXml.includes(`<loc>${PROD_ORIGIN}${r}</loc>`));
  const sitemapPass =
    sitemapRes.status === 200 &&
    sitemapXml.includes('<urlset') &&
    missingFromSitemap.length === 0 &&
    leakedNoindex.length === 0;
  if (!sitemapPass) results.allPassed = false;
  results.sitemap = {
    status: sitemapRes.status,
    urlCount: (sitemapXml.match(/<url>/g) || []).length,
    missingFromSitemap,
    leakedNoindex,
    passed: sitemapPass,
  };
  console.log(`${sitemapPass ? 'PASS' : 'FAIL'} /sitemap.xml (${results.sitemap.urlCount} URLs, missing=${missingFromSitemap.length}, leakedNoindex=${leakedNoindex.length})`);

  // 4. manifest.webmanifest
  const manifestRes = await fetch(`${BASE_URL}/manifest.webmanifest`);
  const manifestJson = await manifestRes.json();
  const manifestPass = manifestRes.status === 200 && manifestJson.short_name === 'NEYKO';
  if (!manifestPass) results.allPassed = false;
  results.manifest = { status: manifestRes.status, passed: manifestPass, name: manifestJson.name };
  console.log(`${manifestPass ? 'PASS' : 'FAIL'} /manifest.webmanifest (HTTP ${manifestRes.status})`);

  // 5. Verify generated OG image returns 200 PNG
  const ogUrls = [...ogImagesSeen];
  assert(ogUrls.length > 0, 'Expected at least one og:image URL');
  const firstOgPath = new URL(ogUrls[0]).pathname;
  const ogRes = await fetch(`${BASE_URL}${firstOgPath}`);
  const ogType = ogRes.headers.get('content-type');
  const ogBuf = await ogRes.arrayBuffer();
  const ogPass = ogRes.status === 200 && ogType?.includes('image/png') && ogBuf.byteLength > 5000;
  if (!ogPass) results.allPassed = false;
  results.ogImageCheck = { path: firstOgPath, status: ogRes.status, contentType: ogType, bytes: ogBuf.byteLength, passed: ogPass };
  console.log(`${ogPass ? 'PASS' : 'FAIL'} OG image ${firstOgPath} (${ogRes.status}, ${ogType}, ${ogBuf.byteLength} bytes)`);

  // 6. Security headers on /
  const secRes = await fetch(`${BASE_URL}/`);
  const hdrs = Object.fromEntries(secRes.headers.entries());
  const secChecks = {
    csp: Boolean(hdrs['content-security-policy']),
    xFrameOptions: hdrs['x-frame-options'] === 'DENY',
    xContentTypeOptions: hdrs['x-content-type-options'] === 'nosniff',
    referrerPolicy: hdrs['referrer-policy'] === 'strict-origin-when-cross-origin',
    permissionsPolicy: Boolean(hdrs['permissions-policy']),
    noPoweredBy: !hdrs['x-powered-by'],
  };
  const secPass = Object.values(secChecks).every(Boolean);
  if (!secPass) results.allPassed = false;
  results.securityHeaders = { checks: secChecks, passed: secPass };
  console.log(`${secPass ? 'PASS' : 'FAIL'} Security headers:`, secChecks);

  // 7. Redirects single-hop 308
  let redirectFailures = 0;
  for (const [src, dest] of REDIRECTS) {
    const r = await fetch(`${BASE_URL}${src}`, { redirect: 'manual' });
    const loc = r.headers.get('location');
    const ok = r.status === 308 && (loc === dest || loc === `${BASE_URL}${dest}`);
    if (!ok) {
      redirectFailures++;
      results.allPassed = false;
    }
    results.redirects.push({ src, dest, status: r.status, location: loc, passed: ok });
  }
  console.log(`${redirectFailures === 0 ? 'PASS' : 'FAIL'} Redirects: ${REDIRECTS.length - redirectFailures}/${REDIRECTS.length} single-hop 308`);

  fs.mkdirSync(path.join(root, 'evidence_8_6/phase_8_6_5'), { recursive: true });
  fs.writeFileSync(
    path.join(root, 'evidence_8_6/phase_8_6_5/verification_results.json'),
    JSON.stringify(results, null, 2)
  );

  console.log(`\n=== OVERALL PHASE 8.6.5 RESULT: ${results.allPassed ? 'ALL PASSED' : 'FAILED'} ===\n`);
  if (!results.allPassed) process.exit(1);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
