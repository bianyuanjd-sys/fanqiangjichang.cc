import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const outDir = path.resolve('local-preview');

fs.rmSync(outDir, { recursive: true, force: true });
fs.cpSync(distDir, outDir, { recursive: true });

function rewriteHtml(filePath) {
  const relDir = path.relative(outDir, path.dirname(filePath));
  const depth = relDir ? relDir.split(path.sep).filter(Boolean).length : 0;
  const prefix = depth === 0 ? './' : '../'.repeat(depth);

  let html = fs.readFileSync(filePath, 'utf8');

  // Inline /_astro/*.css so file:// double-click renders full styles cleanly
  html = html.replace(
    /<link\s+rel="stylesheet"\s+href="\/(_astro\/[^"]+\.css)"[^>]*>/g,
    (match, relCss) => {
      const cssPath = path.join(distDir, relCss);
      if (fs.existsSync(cssPath)) {
        return `<style>${fs.readFileSync(cssPath, 'utf8')}</style>`;
      }
      return match;
    }
  );

  // Inline /_astro/*.js modules so file:// avoids CORS module blocks
  html = html.replace(
    /<script\s+type="module"\s+src="\/(_astro\/[^"]+\.js)"><\/script>/g,
    (match, relJs) => {
      const jsPath = path.join(distDir, relJs);
      if (fs.existsSync(jsPath)) {
        return `<script>${fs.readFileSync(jsPath, 'utf8')}</script>`;
      }
      return match;
    }
  );

  // Rewrite static asset paths
  html = html.replace(
    /(src|href)="\/(images\/[^"]+|favicon\.svg|pagefind\/[^"]+)"/g,
    (_, attr, assetPath) => `${attr}="${prefix}${assetPath}"`
  );

  // Rewrite internal routes /foo/ -> ./foo/index.html
  html = html.replace(/href="\/([^"]*?)"/g, (full, target) => {
    if (
      target.startsWith('_astro/') ||
      target.startsWith('images/') ||
      target.startsWith('pagefind/') ||
      target === 'favicon.svg' ||
      target === 'rss.xml'
    ) {
      return `href="${prefix}${target}"`;
    }
    const [rawPath, hash] = target.split('#');
    const clean = rawPath.replace(/^\/+|\/+$/g, '');
    const dest = clean === '' ? `${prefix}index.html` : `${prefix}${clean}/index.html`;
    return `href="${dest}${hash ? `#${hash}` : ''}"`;
  });

  fs.writeFileSync(filePath, html, 'utf8');
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) rewriteHtml(full);
  }
}

walk(outDir);
console.log(`Generated double-clickable offline preview at: ${path.join(outDir, 'index.html')}`);
