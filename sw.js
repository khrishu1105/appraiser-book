/* Service Worker — 讓估價師課本可離線複習。
   改版 notes.js / laws.js / index.html 後，把 CACHE 版本號 +1，手機下次連網開啟就會自動更新。 */
const CACHE = "appraiser-book-v174";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./notes.js",
  "./laws.js",
  "./gist.js",
  "./penalty.js",
  "./sections.js",
  "./stars.js",
  "./chapters.js",
  "./notelink.js",
  "./mindmap.js",
  "./mnemonic.js",
  "./hl.js",
  "./gz.js",
  "./merc.js",
  "./past.js",
  "./essay.js",
  "./defcards.js",
  "./drills.js",
  "./play.html",
  "./theory.js",
  "./plain.js",
  "./ekw.js",
  "./chq.js",
  "./icons/icon-192.png",
  "./icons/favicon-32.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

/* 網路優先，失敗才用快取 → 有網路拿最新、沒網路也能讀 */
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  // no-cache：每次都向伺服器確認是否有新版（避免 GitHub Pages 10 分鐘快取讓人看到舊內容）
  const sameOrigin = new URL(e.request.url).origin === self.location.origin;
  const req = sameOrigin ? new Request(e.request, { cache: "no-cache" }) : e.request;
  e.respondWith(
    fetch(req)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request).then((r) => r || caches.match("./index.html")))
  );
});
