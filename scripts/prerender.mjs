import { createElement, StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { createServer } from 'vite';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const outputDirectory = join(process.cwd(), 'dist');
const vite = await createServer({
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true },
});

try {
  const [{ AppRoutes }, seo, employerData] = await Promise.all([
    vite.ssrLoadModule('/src/App.tsx'),
    vite.ssrLoadModule('/src/seo.ts'),
    vite.ssrLoadModule('/src/data/employers.ts'),
  ]);
  const template = await readFile(join(outputDirectory, 'index.html'), 'utf8');
  const basePath = vite.config.base === '/' ? '' : vite.config.base.replace(/\/$/, '');
  const assetFiles = await readdir(join(outputDirectory, 'assets')).catch(() => []);
  const latinFontFile = assetFiles.find(file => /^inter-latin-wght-normal.*\.woff2$/i.test(file));
  const routes = ['fr', 'en'].flatMap(lang => [
    { lang, pathname: `/${lang}/`, isHome: true },
    ...employerData.getEmployersList(lang).map(employer => ({
      lang,
      pathname: `/${lang}/experience/${employer.slug}/`,
      isHome: false,
    })),
  ]);

  for (const route of routes) {
    const location = `${basePath}${route.pathname}`;
    const markup = renderToString(
      createElement(
        StrictMode,
        null,
        createElement(
          StaticRouter,
          { location, basename: basePath || undefined },
          createElement(AppRoutes)
        )
      )
    );
    const employerSlug = route.pathname.match(/\/experience\/([^/]+)/)?.[1];
    const employer = employerSlug
      ? employerData.getEmployerBySlug(employerSlug, route.lang)
      : undefined;
    const metadata = seo.createSeoMetadata(route.lang, route.pathname, employer);
    const preloadTags = buildPreloadTags({ basePath, latinFontFile, isHome: route.isHome });
    const prerenderedHtml = renderPage(
      template,
      markup,
      metadata,
      route.lang,
      seo.renderSeoTags,
      preloadTags
    );
    const relativeDirectory = route.pathname.replace(/^\/|\/$/g, '');
    const pageDirectory = join(outputDirectory, relativeDirectory);

    await mkdir(pageDirectory, { recursive: true });
    await writeFile(join(pageDirectory, 'index.html'), prerenderedHtml, 'utf8');
  }
} finally {
  await vite.close();
}
function buildPreloadTags({ basePath, latinFontFile, isHome }) {
  const tags = [];
  if (latinFontFile) {
    // Always include crossorigin for font preloads (even same-origin); fonts already default to high priority
    tags.push(
      `<link rel="preload" href="${basePath}/assets/${latinFontFile}" as="font" type="font/woff2" crossorigin />`
    );
  }
  if (isHome) {
    // Elevate LCP hero avatar preload on home routes only
    tags.push(
      `<link rel="preload" href="${basePath}/avatar_long_hair.webp" as="image" type="image/webp" fetchpriority="high" />`
    );
  }
  return tags.join('\n    ');
}

function renderPage(template, markup, metadata, lang, renderSeoTags, preloadTags = '') {
  const cleanTemplate = template
    .replace(/<title\b[^>]*>[\s\S]*?<\/title>\s*/i, '')
    .replace(/<meta\s+name=["']description["'][^>]*>\s*/gi, '')
    .replace(/<meta\s+property=["']og:[^"']+["'][^>]*>\s*/gi, '')
    .replace(/<meta\s+name=["']twitter:[^"']+["'][^>]*>\s*/gi, '')
    .replace(/<link\s+rel=["'](?:canonical|alternate)["'][^>]*>\s*/gi, '')
    .replace(/<script\s+type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>\s*/gi, '')
    .replace(/<html\s+lang=["'][^"']*["']/, `<html lang="${lang}"`);
  const headAdditions = [preloadTags, renderSeoTags(metadata)].filter(Boolean).join('\n    ');
  const withMetadata = cleanTemplate.replace(
    '</head>',
    `    ${headAdditions}\n  </head>`
  );
  const withMarkup = withMetadata.replace(
    '<div id="root"></div>',
    `<div id="root" data-prerendered="true">${markup}</div>`
  );

  if (withMarkup === withMetadata) {
    throw new Error('Could not find the root element in the Vite HTML template.');
  }
  return withMarkup;
}
