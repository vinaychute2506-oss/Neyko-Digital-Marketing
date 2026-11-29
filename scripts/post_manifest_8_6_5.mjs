import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');

function walk(dir) {
  const results = [];
  const list = fs.readdirSync(dir);
  for (const f of list) {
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

const pre = JSON.parse(fs.readFileSync(path.join(root, 'evidence_8_6/phase_8_6_5/pre_modification_manifest.json'), 'utf8'));
const preMap = new Map(pre.files.map((x) => [x.file, x.hash]));

const srcApp = walk(path.join(root, 'src/app'));
const srcData = walk(path.join(root, 'src/data'));
const srcSeo = walk(path.join(root, 'src/components/seo'));
const nextCfgPath = path.join(root, 'next.config.mjs');
const nextConfig = {
  file: 'next.config.mjs',
  hash: crypto.createHash('sha256').update(fs.readFileSync(nextCfgPath)).digest('hex'),
  size: fs.statSync(nextCfgPath).size,
};

const current = [...srcApp, ...srcData, ...srcSeo, nextConfig];
const changed = [];
const added = [];
const backendModified = [];

for (const item of current) {
  const prevHash = preMap.get(item.file);
  if (!prevHash) added.push(item.file);
  else if (prevHash !== item.hash) changed.push(item.file);
  if (item.file.startsWith('src/app/api/') && prevHash !== item.hash) {
    backendModified.push(item.file);
  }
}

const post = {
  timestamp: new Date().toISOString(),
  totalTracked: current.length,
  changedCount: changed.length,
  addedCount: added.length,
  backendModifiedCount: backendModified.length,
  changed,
  added,
  backendModified,
  files: current,
};

fs.writeFileSync(
  path.join(root, 'evidence_8_6/phase_8_6_5/post_modification_manifest.json'),
  JSON.stringify(post, null, 2)
);
console.log('Post-manifest written. Changed:', changed.length, 'Added:', added.length, 'Backend modified:', backendModified.length);
