/* Lets cwalk open without a connection. The network is always tried first, so a new
   version shows up at once; map tiles and other sites are never cached here. */
const CACHE = 'cwalk-shell-1';
const SHELL = ['./', 'vendor/leaflet-1.9.4.js', 'vendor/leaflet-1.9.4.css', 'manifest.webmanifest', 'icon-192.png'];
const shellUrls = () => SHELL.map(p => new URL(p, self.registration.scope).href);

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('cwalk-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  url.search = ''; url.hash = '';
  if (url.href.endsWith('/index.html')) url.pathname = url.pathname.slice(0, -10);
  if (!shellUrls().includes(url.href)) return;
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(url.href, copy))); }
    return res;
  }).catch(() => caches.match(url.href).then(hit => hit || Response.error())));
});
