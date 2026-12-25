// เก็บไฟล์ของตู้ไว้ในเครื่อง iPad เพื่อให้เปิดได้แม้อินเทอร์เน็ตหลุด
// แก้ไฟล์ใดๆ แล้วให้เปลี่ยนเลขเวอร์ชันนี้ เครื่องจะโหลดชุดใหม่เอง
const CACHE = "samui-kiosk-v5";
const FILES = [
  "./",
  "index.html",
  "data.js",
  "qrcode.js",
  "manifest.webmanifest",
  "icon-180.png",
  "icon-192.png",
  "icon-512.png",
  "fonts/fonts.css",
  "fonts/prompt-400-latin.woff2",
  "fonts/prompt-400-thai.woff2",
  "fonts/prompt-500-latin.woff2",
  "fonts/prompt-500-thai.woff2",
  "fonts/prompt-600-latin.woff2",
  "fonts/prompt-600-thai.woff2",
  "fonts/prompt-700-latin.woff2",
  "fonts/prompt-700-thai.woff2",
  "bot/arm-l.webp",
  "bot/arm-r.webp",
  "bot/body.webp",
  "bot/head.webp",
  "bot/hat.webp",
  "bot/eyes-open.webp",
  "bot/eyes-closed.webp",
  "bot/eyes-happy.webp",
  "bot/mouth-smile.webp",
  "bot/mouth-line.webp",
  "bot/mouth-open.webp",
  "img/bg-home.jpg",
  "img/bg-inner.jpg",
  "img/cat-waterfall.jpg",
  "img/cat-sea.jpg",
  "img/cat-temple.jpg",
  "img/cat-island.jpg",
  "img/cat-view.jpg",
  "img/cat-act.jpg",
  "img/a1.jpg",
  "img/a2.jpg",
  "img/a3.jpg",
  "img/a4.jpg",
  "img/a5.jpg",
  "img/a6.jpg",
  "img/map-terrain.webp",
  "img/p01.jpg",
  "img/p02.jpg",
  "img/p03.jpg",
  "img/p04.jpg",
  "img/p05.jpg",
  "img/p06.jpg",
  "img/p07.jpg",
  "img/p08.jpg",
  "img/p09.jpg",
  "img/p10.jpg",
  "img/p11.jpg",
  "img/p12.jpg",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// ใช้ของในเครื่องก่อน แล้วแอบโหลดของใหม่มาเก็บไว้ใช้ครั้งหน้า
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async (cache) => {
    const cached = await cache.match(req, { ignoreSearch: true });
    const fresh = fetch(req).then((res) => { if (res.ok) cache.put(req, res.clone()); return res; }).catch(() => null);
    if (cached) { e.waitUntil(fresh); return cached; }
    const res = await fresh;
    return res || (req.mode === "navigate" ? cache.match("index.html") : Response.error());
  }));
});
