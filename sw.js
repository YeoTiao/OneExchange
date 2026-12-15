// Offline support: keep a copy of the app so it opens without a connection.
const CACHE = "mantou-v65";
const SHELL = ["./", "index.html", "lib.js", "app.js", "config.js", "manifest.webmanifest", "icons/app-icon.svg", "icons/mark-gradient.svg", "privacy.html", "icons/icon-192.png", "icons/icon-apple-180.png", "data/world-50m.json", "vendor/topojson-client.min.js", "icons/icon-512.png", "icons/icon-maskable-512.png", "fonts/Outfit-latin-variable.woff2", "fonts/OFL.txt"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.clients.matchAll({type: "window"})).then(cs => cs.forEach(c => c.postMessage({type: "update-ready"})))); });
// The app asks for the swap when you tap Refresh; until then the old version keeps running
self.addEventListener("message", e => { if (e.data && e.data.type === "skip-waiting") self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET") return;
  const url = new URL(req.url);
  const cacheable = url.origin === location.origin || /fonts\.(googleapis|gstatic)\.com$|www\.gstatic\.com$/.test(url.hostname);
  if (!cacheable) return;
  // Network first for the app itself so updates arrive; cache as fallback.
  e.respondWith(fetch(req).then(res => { if (res.ok || res.type === "opaque") { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; })
    .catch(() => caches.match(req).then(r => r || (req.mode === "navigate" ? caches.match("index.html") : Response.error()))));
});
// Tapping a notification opens (or focuses) the app.
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type: "window", includeUncontrolled: true}).then(cs => cs.length ? cs[0].focus() : self.clients.openWindow("./")));
});
