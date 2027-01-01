// ════════════════════════════════════════════
// tabdiltarikh.ir — Service Worker v4.1 (R44)
// + Googlebot guard: crawlers must NEVER be served from a SW cache.
// ════════════════════════════════════════════

const CACHE_VERSION = 'tt-cache-reset-20261229-v58';
const STATIC_CACHE = `${CACHE_VERSION}-static`;
const RUNTIME_CACHE = `${CACHE_VERSION}-runtime`;

const PRECACHE_URLS = [
  '/fasele-do-tarikh/',
  '/taghvim-1406/',
  '/widget-tarikh/',
  '/',
  '/index.html',
  '/widget.js',
  '/manifest.json',
  '/og-image.jpg',
  '/favicon.ico',
  '/favicon-48x48.webp',
  '/favicon-192x192.webp',
  '/favicon-512x512.webp',
  '/favicon-512x512-maskable.webp',
  '/opensearch.xml',
  '/robots.txt',
  '/sitemap.xml'
];

// ── INSTALL: precache حیاتی ──
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(STATIC_CACHE)
      .then(cache =>
        Promise.all(
          PRECACHE_URLS.map(url =>
            cache.add(url).catch(err => {
              console.warn('Precache failed for:', url, err.message);
            })
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

// ── ACTIVATE: پاکسازی کش‌های قدیمی ──
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys =>
        Promise.all(
          keys
            .filter(key => !key.startsWith(CACHE_VERSION))
            .map(key => {
              console.log('Deleting old cache:', key);
              return caches.delete(key);
            })
        )
      )
      .then(() => self.clients.claim())
  );
});

// ── FETCH: استراتژی کش هوشمند ──
self.addEventListener('fetch', e => {
  const { request } = e;

  // فقط GET را کش کن
  if (request.method !== 'GET') return;

  // رد درخواست‌های cross-origin (مثل تحلیلی)
  const url = new URL(request.url);
  if (url.origin !== location.origin) return;
  // ── R44: هرگز ربات خزنده را از کش سرو نکن ──
  const ua = request.headers.get('user-agent') || self.navigator?.userAgent || '';
  if (/Googlebot|Google-InspectionTool|bingbot|YandexBot|DuckDuckBot|GPTBot|ClaudeBot|PerplexityBot|AdsBot/i.test(ua)) {
    return; // fall through to the network, untouched
  }



  // ── HTML: Network-first (همیشه آخرین نسخه) ──
  if (request.mode === 'navigate' || request.destination === 'document') {
    e.respondWith(
      fetch(request)
        .then(res => {
          const clone = res.clone();
          caches.open(RUNTIME_CACHE).then(c => c.put(request, clone));
          return res;
        })
        .catch(() => caches.match(request).then(r => r || caches.match('/index.html')))
    );
    return;
  }

  // ── sw.js: همیشه از شبکه (همیشه به‌روز) ──
  if (url.pathname === '/sw.js') {
    e.respondWith(fetch(request));
    return;
  }

  // ── manifest.json و sitemap.xml: کوتاه مدت ──
  if (url.pathname === '/manifest.json' || url.pathname === '/sitemap.xml' || url.pathname === '/robots.txt' || url.pathname === '/assets/mgh-eco-ads.js' || url.pathname === '/widget.js') {
    e.respondWith(
      fetch(request).then(res => {
        const clone = res.clone();
        caches.open(RUNTIME_CACHE).then(c => c.put(request, clone));
        return res;
      }).catch(() => caches.match(request))
    );
    return;
  }

  // ── سایر منابع: Cache-first (سریع) ──
  e.respondWith(
    caches.match(request).then(cached => {
      if (cached) {
        // به‌روزرسانی در پس‌زمینه (stale-while-revalidate)
        fetch(request).then(res => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(RUNTIME_CACHE).then(c => c.put(request, clone));
          }
        }).catch(() => {});
        return cached;
      }
      // در کش نبود — از شبکه
      return fetch(request).then(res => {
        if (!res || res.status !== 200 || res.type !== 'basic') return res;
        const clone = res.clone();
        caches.open(RUNTIME_CACHE).then(c => c.put(request, clone));
        return res;
      }).catch(() => {
        // Fallback برای تصاویر
        if (request.destination === 'image') {
          return caches.match('/favicon-192x192.webp');
        }
      });
    })
  );
});

// ── MESSAGE: امکان به‌روزرسانی فوری ──
self.addEventListener('message', e => {
  if (e.data && e.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  if (e.data && e.data.type === 'CLEAR_CACHE') {
    caches.keys().then(keys =>
      Promise.all(keys.map(k => caches.delete(k)))
    ).then(() => {
      e.ports[0].postMessage({ success: true });
    });
  }
});
