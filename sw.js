/* Ludo service worker. Generated into dist/sw.js at build time (version + file list injected). */
const VERSION = '1.4.0';
const CACHE = 'ludo-' + VERSION + '-0fb66a2c75';
const ASSETS = ["./","index.html","assets/index-D5IxMpjg.css","assets/index-DWD4j5wh.js","assets/phaser-Ck3V1fBj.js","audio/capture.wav","audio/click.wav","audio/dice.wav","audio/home.wav","audio/move.wav","audio/win.wav","favicon.svg","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","manifest.webmanifest"];

self.addEventListener('install', (e) => {
  // No skipWaiting here: the page offers "Update now" so a running game is never reloaded unexpectedly.
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('ludo-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('message', (e) => { if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting(); });

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin || url.pathname.includes('/socket.io') || url.pathname.includes('/api/')) return;

  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        return await Promise.race([fetch(req), new Promise((_, rej) => setTimeout(rej, 3500))]);
      } catch {
        return (await caches.match('./index.html')) || (await caches.match('./')) || Response.error();
      }
    })());
    return;
  }
  e.respondWith((async () => {
    const hit = await caches.match(req);
    if (hit) return hit;
    const res = await fetch(req);
    if (res.ok) (await caches.open(CACHE)).put(req, res.clone());
    return res;
  })());
});
