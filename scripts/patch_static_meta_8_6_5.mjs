/**
 * Phase 8.6.5 — SEO Metadata Updater
 * Adds canonical + openGraph to every static page metadata export
 * Fixes encoding artifacts in ai-solutions and work descriptions
 * Does NOT touch: src/app/api/*, src/lib/*, backend files
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');

const BASE = 'https://neyko.com';

// Pages to patch: [filePath, canonicalPath, ogTitle, ogDescription]
const staticPages = [
  [
    'src/app/about/page.js',
    `${BASE}/about`,
    'About NEYKO — One Partner. Every Touchpoint.',
    'An integrated partner for ambitious brands—bringing strategy, creative, media, technology and measurement into one focused operating model.',
  ],
  [
    'src/app/careers/page.js',
    `${BASE}/careers`,
    'Careers — NEYKO',
    'General inquiries and portfolio introductions for working with NEYKO.',
  ],
  [
    'src/app/contact/page.js',
    `${BASE}/contact`,
    "Contact NEYKO — Let's Build What's Next",
    'Creative thinking. Connected technology. Sustainable momentum. A stronger next chapter starts with a conversation.',
  ],
  [
    'src/app/ai-solutions/page.js',
    `${BASE}/ai-solutions`,
    'AI Solutions & Automation — NEYKO',
    'AI-powered ideation, smarter workflows and useful automation—applied where they save time or create an advantage.',
  ],
  [
    'src/app/privacy/page.js',
    `${BASE}/privacy`,
    'Privacy Policy — NEYKO',
    'Overview of how inquiry details submitted through this website are collected and handled.',
    true, // noindex
  ],
  [
    'src/app/terms/page.js',
    `${BASE}/terms`,
    'Terms of Service — NEYKO',
    'General website terms and disclosure regarding conceptual portfolio visuals and illustrative previews.',
    true, // noindex
  ],
  [
    'src/app/services/page.js',
    `${BASE}/services`,
    'Capabilities & Services — NEYKO',
    'Four primary capabilities in one connected plan: Growth & Performance, Brand & Social, Content Production, and Digital & Data.',
  ],
  [
    'src/app/work/page.js',
    `${BASE}/work`,
    'Selected Work — NEYKO',
    'Explore selected creative and digital work for Crèmevora, WAAK, Aadil Fragrances, plus hospitality, travel, fitness and events formats.',
  ],
];

let changed = 0;

for (const [relPath, canonical, ogTitle, ogDesc, noindex] of staticPages) {
  const filePath = path.join(root, relPath);
  let content = fs.readFileSync(filePath, 'utf8');

  // Find the existing metadata export object
  const metaMatch = content.match(/export const metadata = \{[\s\S]*?\};/);
  if (!metaMatch) {
    console.warn(`SKIP (no metadata): ${relPath}`);
    continue;
  }

  const existing = metaMatch[0];

  // Skip if already has canonical (already patched)
  if (existing.includes('alternates') && existing.includes('canonical')) {
    console.log(`SKIP (already has canonical): ${relPath}`);
    continue;
  }

  // Build replacement
  const robotsBlock = noindex
    ? `  robots: { index: false, follow: false },\n`
    : '';

  const replacement = `export const metadata = {
  title: "${ogTitle}",
  description: "${ogDesc}",
  alternates: { canonical: "${canonical}" },
  openGraph: {
    title: "${ogTitle}",
    description: "${ogDesc}",
    url: "${canonical}",
    type: "website",
  },
${robotsBlock}};`;

  content = content.replace(existing, replacement);
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`PATCHED: ${relPath}`);
  changed++;
}

console.log(`\nDone. ${changed} files patched.`);
