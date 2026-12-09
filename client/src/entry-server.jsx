import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppShell } from './App.jsx';
import { resolveSeoForPath, buildStructuredDataGraph } from './utils/seo';
import { GUIDES } from './data/guides';

export function getPrerenderRoutes() {
  const staticRoutes = [
    '/',
    '/buy',
    '/sell',
    '/used-car-consultation',
    '/car-comparison',
    '/vehicle-inspection',
    '/how-it-works',
    '/about',
    '/guides',
    '/contact',
  ];

  const guideRoutes = GUIDES.map((g) => `/guides/${g.slug}`);
  return [...staticRoutes, ...guideRoutes];
}

export function renderRoute(url) {
  const appHtml = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <AppShell />
      </StaticRouter>
    </StrictMode>
  );

  const seo = resolveSeoForPath(url);
  const graph = buildStructuredDataGraph(seo);

  return {
    appHtml,
    seo,
    graph,
  };
}
