/* Rumbo al Saber · demo instalable. Guarda SOLO esta página y sus iconos; no descarga nada más. */
const C = 'ras-demo-N6.3';
const SHELL = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ras-demo-') && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url); if (u.origin !== location.origin || !u.pathname.startsWith(new URL('./', location).pathname)) return;
  if (r.mode === 'navigate') { e.respondWith(caches.match('./').then(x => x || fetch(r))); return; }
  e.respondWith(caches.match(r, {ignoreSearch: true}).then(x => x || fetch(r)));
});
