import fs from 'node:fs';
import path from 'node:path';

function walk(dir, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, results);
    else if (full.endsWith('.html')) results.push(full);
  }
  return results;
}

const distDir = path.resolve('dist');
const pages = walk(distDir);

// 1. Internal Link Check
const broken = [];
for (const file of pages) {
  const html = fs.readFileSync(file, 'utf8');
  for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) {
    const raw = m[1];
    if (
      raw === '/' ||
      raw.startsWith('/_astro/') ||
      raw.startsWith('/images/') ||
      raw.startsWith('/pagefind/') ||
      raw === '/favicon.svg' ||
      raw === '/rss.xml'
    ) {
      continue;
    }
    const clean = raw.replace(/^\/+|\/+$/g, '');
    const asDir = path.join(distDir, clean, 'index.html');
    const asDirect = path.join(distDir, clean);
    if (!fs.existsSync(asDir) && !fs.existsSync(asDirect)) {
      broken.push(`${path.relative(distDir, file)} -> ${raw}`);
    }
  }
}

// 2. EdgeNova #1 Brand Order Check across all key pages
const keyPages = [
  'index.html',
  'recommend/index.html',
  'ranking/index.html',
  'ranking/stable/index.html',
  'ranking/cheap/index.html',
  'ranking/value/index.html',
  'ranking/monthly/index.html',
  'ranking/dedicated/index.html',
  'plans/index.html',
  'brands/index.html',
];

const orderResults = keyPages.map((kp) => {
  const html = fs.readFileSync(path.join(distDir, kp), 'utf8');
  const idxEdge = html.indexOf('边缘节点');
  const idxJly = html.indexOf('极连云');
  const pass = idxEdge !== -1 && (idxJly === -1 || idxEdge < idxJly);
  return { page: kp, pass };
});

// 3. Remnant Check
const remnants = [
  { name: '旧关键词(翻墙)', re: /翻墙/g },
  { name: '临时名(机场评测室)', re: /机场评测室/g },
  { name: '旧绿色主色', re: /#(144D3D|1f6e5c|165345|0e392d|fafdfb)/gi },
  { name: '边缘节点旧价¥98', re: /¥98/g },
];

console.log(`Audited HTML pages: ${pages.length}`);
console.log(`Broken internal links: ${broken.length === 0 ? 'PASS (0)' : broken.join(' | ')}`);
for (const r of orderResults) {
  console.log(`EdgeNova #1 [${r.page}]: ${r.pass ? 'PASS' : 'FAIL'}`);
}
for (const c of remnants) {
  const hits = pages.filter((f) => c.re.test(fs.readFileSync(f, 'utf8')));
  console.log(`${c.name}: ${hits.length === 0 ? 'PASS (0)' : `FAIL (${hits.length} pages)`}`);
}
