// Сначала сеть, без сети — сохранённая копия: в классе приложение открывается и без интернета.
const N = "fizlab-2"; self.addEventListener("install", () => self.skipWaiting()); self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => { if (e.request.method != "GET") return; e.respondWith(fetch(e.request).then(r => { if (r.ok || r.type == "opaque") { const c = r.clone(); caches.open(N).then(x => x.put(e.request, c)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }))); });
