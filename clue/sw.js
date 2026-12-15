// CLUE – Offline-Modus. Bei jeder neuen Version hochzählen.
const CACHE = 'clue-v1.5';
const COVER = 'clue-cover';
const DATEIEN = ['./', 'retro.css?v=1.5', 'retro.js?v=1.5', 'style.css?v=1.5', 'app.js?v=1.5', 'zelda.js?v=1.5', 'mehr.js?v=1.5', 'raetsel.js?v=1.5', 'cheats.js?v=1.5', 'quelle.js?v=1.5', 'uebersetzen.js?v=1.5', 'manifest.webmanifest', 'icon-192.png',
  'fonts/barlow-latin-500-normal.woff2', 'fonts/barlow-latin-700-normal.woff2', 'fonts/barlow-condensed-latin-700-normal.woff2', 'fonts/barlow-condensed-latin-800-normal.woff2', 'fonts/dm-mono-latin-400-normal.woff2', '../covers.json'];
const FREMD = ['app', 'auth', 'firestore'].map(n => 'https://www.gstatic.com/firebasejs/10.12.2/firebase-' + n + '-compat.js');
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  await Promise.all(DATEIEN.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {})));
  await Promise.all(FREMD.map(u => fetch(new Request(u, { mode: 'no-cors' })).then(r => c.put(u, r)).catch(() => {})));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (/^clue-v/.test(k) && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.pathname.endsWith('.mp4')) return; // Video lädt in Teilstücken, das übernimmt der Browser
  if (u.origin === location.origin && u.pathname.endsWith('/index.html') && !u.pathname.includes('/clue/')) return; // COLLECT selbst nicht anfassen
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(x => { if (x.ok) { const k = x.clone(); caches.open(CACHE).then(c => c.put('./', k)); } return x; }).catch(async () => (await caches.open(CACHE)).match('./')));
  } else if (u.hostname === 'bergamot.s3.amazonaws.com') { // Sprachmodell nur einmal laden
    e.respondWith((async () => { const c = await caches.open('clue-sprache'), da = await c.match(u.href); if (da) return da; const x = await fetch(r); if (x.ok) c.put(u.href, x.clone()); return x; })());
  } else if (u.hostname === 'images.weserv.nl') {
    e.respondWith((async () => {
      const c = await caches.open(COVER), da = await c.match(r); if (da) return da;
      const x = await fetch(r); if (x.ok || x.type === 'opaque') c.put(r, x.clone()); return x;
    })().catch(() => Response.error()));
  } else if (u.origin === location.origin || u.hostname === 'www.gstatic.com') {
    e.respondWith((async () => {
      const c = await caches.open(CACHE), da = await c.match(r);
      const netz = fetch(r).then(x => { if (x.ok || x.type === 'opaque') c.put(r, x.clone()); return x; });
      if (da) { netz.catch(() => {}); return da; } return netz;
    })());
  }
});
