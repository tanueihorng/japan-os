// Offline shell for the GitHub Pages app (B-09). Network first, so a new release shows as soon as the phone has
// signal; the cached copy is used only when the network fails or takes longer than 4 s. Trip data is not cached
// here: the app keeps the last snapshot itself, and the Apps Script feed and Tomo always go to the network.
const CACHE = "japan-os-shell-v1";
const ART = ["./assets/place-castle.webp", "./assets/place-chureito.webp", "./assets/place-coaster.webp", "./assets/place-enoden.webp", "./assets/place-kaminarimon.webp", "./assets/place-kinkakuji.webp", "./assets/place-matcha.webp", "./assets/place-palace.webp", "./assets/place-porttower.webp", "./assets/place-shibuya.webp", "./assets/place-takoyaki.webp", "./assets/place-todaiji.webp", "./assets/place-tokyotower.webp", "./assets/place-torii.webp", "./assets/place-yasaka.webp", "./assets/ticket-beijing.webp", "./assets/ticket-bus.webp", "./assets/ticket-hotel.webp", "./assets/ticket-lodge.webp", "./assets/ticket-plane.webp", "./assets/ticket-plane330.webp", "./assets/ticket-ryokan.webp", "./assets/ticket-tower.webp", "./assets/ticket-train.webp"]; // ticket, hotel and place pictures, filled in by build_webapp.py
// The page itself and the map library: the first visit loads them before this worker exists, so fetch them on install.
const PAGE = ["./", "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css", "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"];
const STATIC_HOSTS = ["unpkg.com", "fonts.googleapis.com", "fonts.gstatic.com", "upload.wikimedia.org"];

self.addEventListener("install", event => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then(cache => Promise.allSettled([...PAGE, ...ART].map(file => cache.add(file)))));
});
self.addEventListener("activate", event => event.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith("japan-os-shell-") && key !== CACHE).map(key => caches.delete(key))))
    .then(() => self.clients.claim()),
));

function fromNetwork(request, key) {
  return fetch(request).then(response => {
    if (response.ok || response.type === "opaque") {
      const copy = response.clone();
      caches.open(CACHE).then(cache => cache.put(key, copy)).catch(() => {});
    }
    return response;
  });
}

self.addEventListener("fetch", event => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  const shell = url.origin === self.location.origin;
  if (!shell && !STATIC_HOSTS.includes(url.hostname)) return;
  url.hash = "";
  if (shell && request.mode === "navigate") url.search = "";
  const key = url.href;
  if (!shell || url.pathname.includes("/assets/")) {
    // Libraries, fonts and pictures: cached copy first, refreshed in the background.
    event.respondWith(caches.match(key).then(hit => {
      const update = fromNetwork(request, key).catch(() => hit);
      return hit || update;
    }));
    return;
  }
  event.respondWith(new Promise(resolve => {
    let done = false;
    const fallback = () => caches.match(key).then(hit => { if (hit && !done) { done = true; resolve(hit); } });
    const timer = setTimeout(fallback, 4000);
    fromNetwork(request, key).then(response => { clearTimeout(timer); if (!done) { done = true; resolve(response); } })
      .catch(() => { clearTimeout(timer); caches.match(key).then(hit => { if (!done) { done = true; resolve(hit || Response.error()); } }); });
  }));
});

self.addEventListener("push", event => {
  let notice;
  try { notice = event.data?.json(); } catch {}
  const date = /^20\d\d-\d\d-\d\d$/.test(notice?.date) ? notice.date : "latest";
  event.waitUntil(self.registration.showNotification("Japan OS", {
    body: notice?.alert ? `Muse found something that could affect your trip.${notice.brief ? " Your morning brief is ready too." : ""}` : "Your morning brief is ready.",
    icon: "./apple-touch-icon.png",
    tag: notice?.alert ? "trip-alert-" + Date.now() : "morning-brief-" + date,
    data: { url: new URL("./#intel", self.registration.scope).href },
  }));
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const url = new URL("./#intel", self.registration.scope).href;
  event.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(async clients => {
    const opened = clients.find(client => client.url.startsWith(self.registration.scope));
    if (opened) {
      const navigated = await opened.navigate(url).catch(() => null);
      if (navigated) return navigated.focus();
    }
    return self.clients.openWindow(url);
  }));
});
