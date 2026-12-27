const C = "abyssara-f9df196d";
const F = ["./", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-mask.png", "./muat/belida.jpg", "./muat/belida.mp4", "./muat/nusa.jpg", "./muat/nusa.mp4", "./muat/penjaga.jpg", "./muat/penjaga.mp4"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(C).then((c) => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== C).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
// ambil versi baru dulu, pakai simpanan kalau offline
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.status === 200) { const k = r.clone(); caches.open(C).then((c) => c.put(e.request, k)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match("./"))));
});
