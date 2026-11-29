// ????뚮젅???꾩슜 ?쒕퉬???뚯빱. 踰붿쐞??/daejang-play/ ?덉そ留?(?ㅻⅨ ?깆뿉 ?곹뼢 ?놁쓬).
// ?명꽣??癒쇱?, ?딄린硫?留덉?留됱쑝濡?諛쏆? ?붾㈃??蹂댁뿬 以?? 罹먯떆 ?대쫫? daejang-play- 濡쒕쭔 ?쒖옉.
const CACHE = 'daejang-play-v3';

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(['./', 'apps.js', 'logo.png', 'favicon.png', 'manifest.webmanifest']);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(n => n.startsWith('daejang-play-') && n !== CACHE).map(n => caches.delete(n)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    try {
      const res = await fetch(req);
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
      }
      return res;
    } catch (e) {
      const hit = await caches.match(req, { ignoreSearch: true });
      return hit || (req.mode === 'navigate' ? caches.match(self.registration.scope) : Response.error());
    }
  })());
});
