/* Offline copy of the CBRN app. build.js writes the version in, so each new app version means a new worker and an update offer. */
const VERSION = '20261205-0316Z-6cac8ed0';
const CACHE = 'cbrn-wr-' + VERSION;
const FILES = ['./', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
const BASE = new URL('./', self.registration.scope).pathname;
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.indexOf('cbrn-wr-') === 0 && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.indexOf(BASE) !== 0) return;
  const p = u.pathname.slice(BASE.length);
  if (p === 'version.json') { e.respondWith(fetch(r, { cache: 'no-store' }).catch(() => new Response(JSON.stringify({ version: VERSION, offline: true }), { headers: { 'Content-Type': 'application/json' } }))); return; }
  if (r.mode === 'navigate' || p === '' || p === 'index.html') { e.respondWith(caches.open(CACHE).then(c => c.match('./')).then(m => m || fetch(r))); return; }
  e.respondWith(caches.open(CACHE).then(c => c.match(r)).then(m => m || fetch(r)));
});
