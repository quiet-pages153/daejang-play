// ???????쟿???袁⑹뒠 ??뺥돩?????묽. 甕곕뗄???/daejang-play/ ??됥걹筌?(??삘뀲 ?源녿퓠 ?怨밸샨 ??곸벉).
// ?紐낃숲???믪눘?, ??꾨┛筌?筌띾뜆?筌띾맩?앮에?獄쏆룇? ?遺얇늺??癰귣똻肉?餓Β?? 筌?Ŋ????已?? daejang-play- 嚥≪뮆彛???뽰삂.
const CACHE = 'daejang-play-v16';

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
