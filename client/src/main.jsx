import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { normalizePathname } from './utils/seo';

const rootEl = document.getElementById('root');
const currentPath = normalizePathname(window.location.pathname);
const prerenderedPath = rootEl?.dataset?.prerenderedPath;

const tree = (
  <StrictMode>
    <App />
  </StrictMode>
);

if (rootEl && prerenderedPath && prerenderedPath === currentPath && rootEl.hasChildNodes()) {
  hydrateRoot(rootEl, tree);
} else {
  createRoot(rootEl).render(tree);
}
