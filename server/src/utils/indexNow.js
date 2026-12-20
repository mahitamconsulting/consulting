const SITE_HOST = 'mahitamconsulting.in';
const SITE_URL = `https://${SITE_HOST}`;

/**
 * Notifies IndexNow-participating search engines (Bing, Yandex, DuckDuckGo/Yahoo via Bing)
 * whenever a car listing is created, approved, updated, or removed.
 * Requires INDEXNOW_KEY env var and a matching /<INDEXNOW_KEY>.txt file on the domain.
 * Note: Google Search does not use IndexNow and restricts its Indexing API to JobPosting/BroadcastEvent;
 * Google discovers new/updated cars via /sitemap-cars.xml and internal links on /buy.
 */
async function notifyIndexNow(slug) {
  const key = (process.env.INDEXNOW_KEY || '').trim();
  if (!key || !slug || typeof fetch !== 'function') return;

  const urlList = [
    `${SITE_URL}/cars/${slug}`,
    `${SITE_URL}/buy`,
    `${SITE_URL}/sitemap-cars.xml`,
  ];

  try {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: SITE_HOST,
        key,
        keyLocation: `${SITE_URL}/${key}.txt`,
        urlList,
      }),
    });
    if (!res.ok) {
      console.warn(`IndexNow notification returned HTTP ${res.status} for slug "${slug}"`);
    }
  } catch (err) {
    console.warn('IndexNow notification failed (non-blocking):', err.message);
  }
}

module.exports = { notifyIndexNow };
