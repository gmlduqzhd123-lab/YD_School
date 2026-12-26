// 엽떡스쿨 오프라인 캐시. 같은 도메인의 다른 앱 캐시는 유지한다.
const CACHE = "yd-school-v48";
const CACHE_PREFIX = "yd-school-v";
const QR_CACHE = "yd-school-lesson-qr";
const SCOPE = new URL(self.registration.scope);
const CORE = ["./", "./manifest.webmanifest", "./ys-install.js?v=2", "./ys-qr.js?v=2", "./qr.svg", "./icons/icon-192.png", "./assets/shookshok-draw-slide.webp"];

self.addEventListener("install", event => event.waitUntil((async () => {
  const index = new URL("./index.html", SCOPE);
  const response = await fetch(index, { cache: "reload" });
  if (!response.ok) throw new Error("Could not cache index.html");
  const html = await response.clone().text();
  const scriptsAndStyles = [...html.matchAll(/(?:href|src)="(\.\/assets\/[^"/?]+\.(?:css|js)(?:\?[^"]*)?)"/g)]
    .map(([, path]) => path);
  const cache = await caches.open(CACHE);
  await cache.addAll([...new Set([...CORE, ...scriptsAndStyles])].map(path =>
    new Request(new URL(path, SCOPE), { cache: "reload" })));
  await cache.put(index, response);
  await self.skipWaiting();
})()));

self.addEventListener("activate", event => event.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE).map(key => caches.delete(key)));
  await self.clients.claim();
})()));

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== SCOPE.origin || !url.pathname.startsWith(SCOPE.pathname)
    || url.pathname.includes("/previews-hd/") || /\.mp[34]$/.test(url.pathname)) return;
  const isQR = /\/assets\/qr-[^/]+\.png$/.test(url.pathname);
  event.respondWith((async () => {
    let response;
    try {
      response = await fetch(request);
    } catch {
      // Offline: use the saved copy below.
    }
    if (!response || response.status === 429 || response.status >= 500) {
      const savedQR = isQR && await (await caches.open(QR_CACHE)).match(request);
      return savedQR || await caches.match(request)
        || (request.mode === "navigate" && await caches.match(new URL("./index.html", SCOPE)))
        || response || Response.error();
    }
    if (response.ok) {
      try {
        const target = await caches.open(isQR ? QR_CACHE : CACHE);
        await target.put(request, response.clone());
      } catch {
        // The online response is still usable if the cache is full.
      }
    }
    return response;
  })());
});
