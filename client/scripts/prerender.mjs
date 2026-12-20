import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientRoot = path.resolve(__dirname, '..');
const distDir = path.join(clientRoot, 'dist');
const ssrDir = path.join(clientRoot, 'dist-ssr');

function escapeHtmlAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function replaceTag(html, regex, replacement) {
  if (!regex.test(html)) {
    throw new Error(`Expected pattern not found in dist/index.html: ${regex}`);
  }
  return html.replace(regex, replacement);
}

async function run() {
  const templatePath = path.join(distDir, 'index.html');
  const template = fs.readFileSync(templatePath, 'utf-8');

  // Create clean SPA fallback without Homepage's canonical/HTML for dynamic routes like /cars/:slug
  const spaFallbackHtml = template.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>\s*/i,
    ''
  );
  fs.writeFileSync(path.join(distDir, 'spa.html'), spaFallbackHtml, 'utf-8');
  console.log('Generated clean SPA fallback: spa.html');

  const ssrEntryUrl = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;
  const { getPrerenderRoutes, renderRoute } = await import(ssrEntryUrl);

  const routes = getPrerenderRoutes();

  for (const route of routes) {
    const { appHtml, seo, graph } = renderRoute(route);

    let pageHtml = template;
    pageHtml = replaceTag(pageHtml, /<title>[\s\S]*?<\/title>/, `<title>${escapeHtmlText(seo.title)}</title>`);
    pageHtml = replaceTag(
      pageHtml,
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`
    );
    pageHtml = replaceTag(
      pageHtml,
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/,
      `<meta name="robots" content="${escapeHtmlAttr(seo.robots)}" />`
    );
    pageHtml = replaceTag(
      pageHtml,
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${escapeHtmlAttr(seo.canonical)}" />`
    );
    pageHtml = replaceTag(
      pageHtml,
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${escapeHtmlAttr(seo.title)}" />`
    );
    pageHtml = replaceTag(
      pageHtml,
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${escapeHtmlAttr(seo.description)}" />`
    );
    pageHtml = replaceTag(
      pageHtml,
      /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:type" content="${escapeHtmlAttr(seo.ogType || 'website')}" />`
    );
    pageHtml = replaceTag(
      pageHtml,
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${escapeHtmlAttr(seo.canonical)}" />`
    );
    pageHtml = replaceTag(
      pageHtml,
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${escapeHtmlAttr(seo.title)}" />`
    );
    pageHtml = replaceTag(
      pageHtml,
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${escapeHtmlAttr(seo.description)}" />`
    );

    const ldJsonTag =
      graph.length > 0
        ? `<script id="mt-dynamic-ldjson" type="application/ld+json">${JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': graph,
          })}</script>`
        : '';

    pageHtml = pageHtml.replace('</head>', `  ${ldJsonTag}\n  </head>`);
    pageHtml = replaceTag(
      pageHtml,
      /<div id="root"><\/div>/,
      `<div id="root" data-prerendered-path="${escapeHtmlAttr(route)}">${appHtml}</div>`
    );

    const outPath =
      route === '/'
        ? templatePath
        : path.join(distDir, route.replace(/^\//, ''), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, pageHtml, 'utf-8');
    console.log(`Prerendered: ${route} -> ${path.relative(distDir, outPath)}`);
  }

  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(`Prerendered ${routes.length} routes successfully.`);
}

run().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
