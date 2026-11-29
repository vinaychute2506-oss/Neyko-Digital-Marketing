// app/sitemap.js — Phase 8.6.5 SEO
// File convention: Next.js 16.x generates /sitemap.xml at build time
// See: docs/01-app/03-api-reference/03-file-conventions/01-metadata/sitemap.md
// Includes: all 10 canonical public routes + 4 service slugs + 3 work slugs

const BASE = "https://neyko.com";

// Static canonical routes — only indexable pages
const staticRoutes = [
  { url: BASE, priority: 1.0, changeFrequency: "monthly" },
  { url: `${BASE}/about`, priority: 0.8, changeFrequency: "monthly" },
  { url: `${BASE}/services`, priority: 0.9, changeFrequency: "monthly" },
  { url: `${BASE}/services/growth-performance`, priority: 0.8, changeFrequency: "monthly" },
  { url: `${BASE}/services/brand-social`, priority: 0.8, changeFrequency: "monthly" },
  { url: `${BASE}/services/content-production`, priority: 0.8, changeFrequency: "monthly" },
  { url: `${BASE}/services/digital-data`, priority: 0.8, changeFrequency: "monthly" },
  { url: `${BASE}/ai-solutions`, priority: 0.8, changeFrequency: "monthly" },
  { url: `${BASE}/work`, priority: 0.9, changeFrequency: "monthly" },
  { url: `${BASE}/work/cremevora`, priority: 0.7, changeFrequency: "monthly" },
  { url: `${BASE}/work/waak`, priority: 0.7, changeFrequency: "monthly" },
  { url: `${BASE}/work/aadil-fragrances`, priority: 0.7, changeFrequency: "monthly" },
  { url: `${BASE}/contact`, priority: 0.9, changeFrequency: "monthly" },
  { url: `${BASE}/careers`, priority: 0.6, changeFrequency: "monthly" },
  // /privacy and /terms deliberately excluded (noindex)
];

const BUILD_DATE = new Date("2026-11-25").toISOString();

export default function sitemap() {
  return staticRoutes.map((route) => ({
    url: route.url,
    lastModified: BUILD_DATE,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
