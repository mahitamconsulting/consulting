const isLocalhost =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

const defaultApiBase = isLocalhost
  ? '/api'
  : 'https://consulting-d0pm.onrender.com/api';

const rawApiUrl = (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '');
const API_BASE = rawApiUrl
  ? rawApiUrl.endsWith('/api')
    ? rawApiUrl
    : `${rawApiUrl}/api`
  : defaultApiBase;

const CACHE_PREFIX = 'mt_api_cache:';
const CACHE_TTL_MS = 3 * 60 * 1000;
const memoryCache = new Map();
let warmUpPromise = null;

function isCacheableCarPath(path) {
  return path === '/cars' || path.startsWith('/cars?') || path.startsWith('/cars/');
}

export function getCachedApi(path) {
  const now = Date.now();
  const mem = memoryCache.get(path);
  if (mem && now - mem.ts < CACHE_TTL_MS) {
    return mem.data;
  }

  if (typeof window === 'undefined' || !window.sessionStorage) return null;
  try {
    const raw = window.sessionStorage.getItem(`${CACHE_PREFIX}${path}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && now - parsed.ts < CACHE_TTL_MS) {
      memoryCache.set(path, parsed);
      return parsed.data;
    }
    window.sessionStorage.removeItem(`${CACHE_PREFIX}${path}`);
  } catch {
    // Ignore storage read errors
  }
  return null;
}

export function getCachedCarSummary(idOrSlug) {
  if (!idOrSlug) return null;
  const direct = getCachedApi(`/cars/${idOrSlug}`);
  if (direct?.car) return direct.car;

  for (const [key, entry] of memoryCache.entries()) {
    if ((key === '/cars' || key.startsWith('/cars?')) && entry?.data?.cars) {
      const found = entry.data.cars.find((c) => c._id === idOrSlug || c.slug === idOrSlug);
      if (found) return found;
    }
  }

  if (typeof window !== 'undefined' && window.sessionStorage) {
    try {
      const raw = window.sessionStorage.getItem(`${CACHE_PREFIX}/cars?`);
      if (raw) {
        const parsed = JSON.parse(raw);
        const found = parsed?.data?.cars?.find((c) => c._id === idOrSlug || c.slug === idOrSlug);
        if (found) return found;
      }
    } catch {
      // Ignore storage read errors
    }
  }
  return null;
}

function setCachedApi(path, data) {
  if (!isCacheableCarPath(path)) return;
  const entry = { ts: Date.now(), data };
  memoryCache.set(path, entry);

  if (typeof window === 'undefined' || !window.sessionStorage) return;
  try {
    window.sessionStorage.setItem(`${CACHE_PREFIX}${path}`, JSON.stringify(entry));
  } catch {
    // Ignore quota errors (e.g., large base64 galleries)
  }
}

export function invalidateCarCache() {
  for (const key of memoryCache.keys()) {
    if (isCacheableCarPath(key)) memoryCache.delete(key);
  }
  if (typeof window === 'undefined' || !window.sessionStorage) return;
  try {
    const keysToRemove = [];
    for (let i = 0; i < window.sessionStorage.length; i += 1) {
      const k = window.sessionStorage.key(i);
      if (k && k.startsWith(CACHE_PREFIX)) keysToRemove.push(k);
    }
    keysToRemove.forEach((k) => window.sessionStorage.removeItem(k));
  } catch {
    // Ignore storage errors
  }
}

async function fetchWithTimeout(url, options, timeoutMs) {
  if (typeof AbortController === 'undefined') {
    return fetch(url, options);
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function apiFetch(path, options = {}) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('autoconsult_token') : null;
  const method = (options.method || 'GET').toUpperCase();
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const isGet = method === 'GET';
  const maxAttempts = isGet ? 3 : 1;
  const timeoutMs = isGet ? 28000 : 45000;

  let lastError = null;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      const response = await fetchWithTimeout(
        `${API_BASE}${path}`,
        { ...options, headers },
        timeoutMs
      );

      if (isGet && [502, 503, 504].includes(response.status) && attempt < maxAttempts) {
        await wait(attempt * 1500);
        continue;
      }

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const error = new Error(data.message || 'Request failed');
        error.status = response.status;
        error.data = data;
        throw error;
      }

      if (isGet) {
        setCachedApi(path, data);
      } else {
        invalidateCarCache();
      }

      return data;
    } catch (err) {
      lastError = err;
      const isTransient = err?.name === 'AbortError' || err instanceof TypeError;
      if (isGet && isTransient && attempt < maxAttempts) {
        await wait(attempt * 1500);
        continue;
      }
      throw err;
    }
  }

  throw lastError || new Error('Request failed');
}

export function warmUpApi() {
  if (typeof window === 'undefined' || warmUpPromise) return warmUpPromise;

  warmUpPromise = (async () => {
    try {
      await fetchWithTimeout(`${API_BASE}/health`, { method: 'GET' }, 35000);
      if (!getCachedApi('/cars?')) {
        await apiFetch('/cars?');
      }
    } catch {
      // Ignore background warm-up errors; interactive pages handle retries/messages
    }
  })();

  return warmUpPromise;
}
