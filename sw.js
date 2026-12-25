// عامل الخدمة: يحفظ سابر في الجهاز ليعمل دون إنترنت
const CACHE = "saber-v28";
const SHELL = ["./", "index.html", "config.js", "saber-logo.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable.png", "apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.hostname.endsWith("google.com") || url.hostname.endsWith("googleusercontent.com")) return; // طلبات جدول المعلم لا تُخزَّن
  if (url.hostname.includes("fonts.g")) { // الخطوط: من الذاكرة أولًا
    e.respondWith(caches.open(CACHE).then(c => c.match(req).then(hit => hit || fetch(req).then(r => { c.put(req, r.clone()); return r; }))));
    return;
  }
  if (url.origin !== location.origin) return;
  // ملفات سابر: من الشبكة أولًا ليصل التحديث، ومن الذاكرة إذا انقطع الإنترنت
  e.respondWith(new Promise(resolve => {
    let done = false;
    const fromCache = () => caches.match(req, { ignoreSearch: true }).then(hit => hit || caches.match("index.html"));
    const timer = setTimeout(() => { if (!done) { done = true; fromCache().then(resolve); } }, 4000);
    fetch(req).then(r => {
      if (r && r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      if (!done) { done = true; clearTimeout(timer); resolve(r); }
    }).catch(() => { if (!done) { done = true; clearTimeout(timer); fromCache().then(resolve); } });
  }));
});
