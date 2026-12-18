/* Service Worker: ビルド後のファイルを端末内に保存し、オフラインでも開けるようにする。
   画面（index.html）は毎回新しいものを取りに行き、通信できない時だけ保存分を使う。
   通信先は同じフォルダのファイルだけで、外部サーバーへは接続しない。 */
const CACHE_PREFIX = "zegapain-haru-checker-";
const CACHE_NAME = CACHE_PREFIX + "v36";
const PRECACHE = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg"];
/** この版までの画面は自分で読み直せないため、ここから読み直させる */
const LAST_OLD_VERSION = 29;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE.map((u) => new Request(u, { cache: "reload" }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const old = (await caches.keys()).filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME);
      await Promise.all(old.map((k) => caches.delete(k)));
      await self.clients.claim();
      if (old.some((k) => Number(k.slice(CACHE_PREFIX.length + 1)) <= LAST_OLD_VERSION)) {
        const pages = await self.clients.matchAll({ type: "window" });
        // 読み直しの完了は待たない（待つと切り替えが終わらない）
        pages.forEach((c) => c.navigate(c.url).catch(() => undefined));
      }
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const isPage = req.mode === "navigate" || url.pathname.endsWith("/") || url.pathname.endsWith("/index.html");
  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      if (isPage) {
        try {
          const res = await fetch(url.href, { cache: "no-store" });
          if (res.ok) await cache.put("./index.html", res.clone());
          return res;
        } catch {
          return (await cache.match("./index.html")) || Response.error();
        }
      }
      const cached = await cache.match(req);
      const network = fetch(req)
        .then((res) => {
          if (res && res.ok) cache.put(req, res.clone());
          return res;
        })
        .catch(() => cached || Response.error());
      return cached || network;
    }),
  );
});