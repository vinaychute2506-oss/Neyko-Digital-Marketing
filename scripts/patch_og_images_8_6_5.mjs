import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');

const files = [
  'src/app/about/page.js',
  'src/app/careers/page.js',
  'src/app/contact/page.js',
  'src/app/ai-solutions/page.js',
  'src/app/privacy/page.js',
  'src/app/terms/page.js',
  'src/app/services/page.js',
  'src/app/work/page.js',
];

for (const rel of files) {
  const full = path.join(root, rel);
  let c = fs.readFileSync(full, 'utf8');
  if (!c.includes('/opengraph-image')) {
    c = c.replace(
      /type:\s*"website",\r?\n\s*\},/,
      'type: "website",\n    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "NEYKO — A.I. Tech. Growth. Everything." }],\n  },'
    );
    fs.writeFileSync(full, c, 'utf8');
    console.log('UPDATED:', rel);
  }
}
