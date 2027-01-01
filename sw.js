// 엽떡스쿨 오프라인 캐시. 같은 도메인의 다른 앱 캐시는 유지한다.
const CACHE = "yd-school-v54";
const CACHE_PREFIX = "yd-school-v";
const QR_CACHE = "yd-school-lesson-qr";
// A saved copy is shown once the network has kept the page waiting this long.
const SLOW = 3000;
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
  // The address of these files changes whenever they do, so a saved copy is never out of date.
  const isVersioned = /\.(?:css|js|woff2)$/.test(url.pathname) && url.searchParams.has("v");

  const readSaved = async () => (isQR && await (await caches.open(QR_CACHE)).match(request))
    || await (await caches.open(CACHE)).match(request)
    || (request.mode === "navigate" && await (await caches.open(CACHE)).match(new URL("./index.html", SCOPE)))
    || undefined;
  const save = async response => {
    try {
      await (await caches.open(isQR ? QR_CACHE : CACHE)).put(request, response);
    } catch {
      // The online response is still usable if the cache is full.
    }
  };
  const load = async () => {
    const response = await fetch(request);
    if (response.ok) event.waitUntil(save(response.clone()));
    return response;
  };

  event.respondWith((async () => {
    if (isVersioned) {
      const saved = await readSaved();
      if (saved) return saved;
    }
    // Offline gives no response. A slow answer still arrives later and renews the saved copy.
    const online = load().catch(() => undefined);
    event.waitUntil(online);
    let timer;
    const late = new Promise(resolve => { timer = setTimeout(resolve, SLOW, "late"); });
    const first = await Promise.race([online, late]);
    clearTimeout(timer);
    if (first === "late") return await readSaved() || await online || Response.error();
    if (!first || first.status === 429 || first.status >= 500) return await readSaved() || first || Response.error();
    return first;
  })());
});
