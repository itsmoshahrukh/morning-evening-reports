// Offline cache for the installed app. The page and the report engine always come from the network when online, so updates apply at once.
const CACHE = 'reports-8e209390d96c';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png', 'py/pyodide.js', 'py/pyodide.asm.js', 'py/pyodide.asm.wasm', 'py/pyodide-lock.json', 'py/python_stdlib.b64.txt', 'lib/et_xmlfile.b64.txt', 'lib/openpyxl.b64.txt', 'lib/xlrd.b64.txt', 'lib/app.b64.txt', 'lib/chart.umd.js', 'lib/jspdf.umd.min.js', 'lib/pdfminer.b64.txt', 'lib/charset_normalizer.b64.txt', 'lib/fonts/bricolage-grotesque-latin-600-normal.woff2', 'lib/fonts/bricolage-grotesque-latin-700-normal.woff2', 'lib/fonts/bricolage-grotesque-latin-800-normal.woff2', 'lib/fonts/geist-sans-latin-400-normal.woff2', 'lib/fonts/geist-sans-latin-500-normal.woff2', 'lib/fonts/geist-sans-latin-600-normal.woff2'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // the page itself (opened, or fetched by the page's own update check): network first, saved copy when offline
  const path = new URL(req.url).pathname;
  if (req.mode === 'navigate' || path.endsWith('/index.html') || path.endsWith('/')) {
    if (req.mode !== 'navigate') {
      e.respondWith(fetch(req, { cache: 'no-store' }).catch(() => caches.match('index.html')));
      return;
    }
    e.respondWith(fetch(req, { cache: 'no-cache' }).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put('index.html', copy)); return r; })
      .catch(() => caches.match('index.html')));
    return;
  }
  // the report engine changes with every update: always ask the network first, so a new version is used at once
  if (new URL(req.url).pathname.endsWith('/lib/app.b64.txt')) {
    e.respondWith(fetch(req, { cache: 'no-cache' }).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put('lib/app.b64.txt', copy)); return r; })
      .catch(() => caches.match('lib/app.b64.txt')));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req)));
});
