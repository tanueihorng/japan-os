// Offline shell for the GitHub Pages app (B-09). Opens from the cached page at once and fetches the latest page in
// the background; when a new release arrives the app switches to it the next time it is out of sight (app.js).
// Trip data is not cached here: the app keeps the last snapshot itself, and the Apps Script feed and Tomo always go
// to the network.
const CACHE = "japan-os-shell-v1";
const ART = ["./assets/city/arashiyama.svg", "./assets/city/asakusa.svg", "./assets/city/beijing.svg", "./assets/city/dotonbori.svg", "./assets/city/folio-case.svg", "./assets/city/folio-lake-day.svg", "./assets/city/folio-lake-night.svg", "./assets/city/folio-rail-day.svg", "./assets/city/folio-rail-night.svg", "./assets/city/fujiyoshida.svg", "./assets/city/hakone.svg", "./assets/city/higashiyama.svg", "./assets/city/kamakura.svg", "./assets/city/kawaguchiko.svg", "./assets/city/kobe.svg", "./assets/city/kyoto.svg", "./assets/city/mutianyu.svg", "./assets/city/nara.svg", "./assets/city/osaka.svg", "./assets/city/saiko.svg", "./assets/city/shanghai.svg", "./assets/city/shibuya.svg", "./assets/city/singapore.svg", "./assets/city/tokyo.svg", "./assets/city/uji.svg", "./assets/city/universal-city.svg", "./assets/fuji-viewer.js", "./assets/metro/beijing.json", "./assets/metro/kobe.json", "./assets/metro/kyoto.json", "./assets/metro/osaka.json", "./assets/metro/shanghai.json", "./assets/metro/tokyo.json", "./assets/place-castle.webp", "./assets/place-chureito.webp", "./assets/place-coaster.webp", "./assets/place-enoden.webp", "./assets/place-kaminarimon.webp", "./assets/place-kinkakuji.webp", "./assets/place-matcha.webp", "./assets/place-palace.webp", "./assets/place-porttower.webp", "./assets/place-shibuya.webp", "./assets/place-takoyaki.webp", "./assets/place-todaiji.webp", "./assets/place-tokyotower.webp", "./assets/place-torii.webp", "./assets/place-yasaka.webp", "./assets/reference-akihabara.webp", "./assets/reference-ameyoko.webp", "./assets/reference-bamboo-grove.webp", "./assets/reference-byodo-in.webp", "./assets/reference-chion-in.webp", "./assets/reference-chureito-pagoda.webp", "./assets/reference-den-den-town.webp", "./assets/reference-departure-air-china.webp", "./assets/reference-departure-bund.webp", "./assets/reference-departure-changi-sunset.webp", "./assets/reference-departure-jewel.webp", "./assets/reference-departure-wing.webp", "./assets/reference-dotonbori-neon.webp", "./assets/reference-dotonbori.webp", "./assets/reference-forbidden-city.webp", "./assets/reference-fushimi-inari.webp", "./assets/reference-gion.webp", "./assets/reference-godzilla-head.webp", "./assets/reference-great-buddha.webp", "./assets/reference-hakone-fuji.webp", "./assets/reference-hakone-shrine.webp", "./assets/reference-hakone-torii.webp", "./assets/reference-hasedera.webp", "./assets/reference-honcho-street.webp", "./assets/reference-hozenji-yokocho.webp", "./assets/reference-iyashi-no-sato-nenba.webp", "./assets/reference-jurassic-park.webp", "./assets/reference-kaiyukan.webp", "./assets/reference-kamakura-komachi.webp", "./assets/reference-kamakura-seaside-crossing.webp", "./assets/reference-kasuga-taisha.webp", "./assets/reference-kawaguchi-asama-shrine.webp", "./assets/reference-kinkaku-ji.webp", "./assets/reference-kiyomizu-dera.webp", "./assets/reference-kodai-ji.webp", "./assets/reference-kuromon-market.webp", "./assets/reference-lake-ashi.webp", "./assets/reference-maiko-park.webp", "./assets/reference-marunouchi.webp", "./assets/reference-maruyama-park.webp", "./assets/reference-matcha-street.webp", "./assets/reference-meiji-jingu.webp", "./assets/reference-miyashita-park.webp", "./assets/reference-more-camera.webp", "./assets/reference-more-compass.webp", "./assets/reference-more-folder.webp", "./assets/reference-more-journal.webp", "./assets/reference-more-weather.webp", "./assets/reference-mutianyu-great-wall.webp", "./assets/reference-nakamise-dori.webp", "./assets/reference-namba-yasaka-shrine.webp", "./assets/reference-nankinmachi.webp", "./assets/reference-nara-park.webp", "./assets/reference-ninenzaka.webp", "./assets/reference-oishi-park.webp", "./assets/reference-omoide-yokocho.webp", "./assets/reference-omotesando.webp", "./assets/reference-osaka-castle.webp", "./assets/reference-owakudani.webp", "./assets/reference-packing.webp", "./assets/reference-pontocho.webp", "./assets/reference-port-tower.webp", "./assets/reference-qianmen.webp", "./assets/reference-sannenzaka.webp", "./assets/reference-sensoji.webp", "./assets/reference-shibuya-crossing.webp", "./assets/reference-shibuya-sky.webp", "./assets/reference-shinsaibashi.webp", "./assets/reference-shinsekai.webp", "./assets/reference-shitennoji.webp", "./assets/reference-steakland.webp", "./assets/reference-studio-shop.webp", "./assets/reference-super-nintendo-world.webp", "./assets/reference-takeshita-dori.webp", "./assets/reference-teamlab-planets.webp", "./assets/reference-tenryu-ji.webp", "./assets/reference-tiananmen-square.webp", "./assets/reference-todai-ji.webp", "./assets/reference-togetsukyo-bridge.webp", "./assets/reference-toji.webp", "./assets/reference-tokyo-afterglow.webp", "./assets/reference-tokyo-tower-night.webp", "./assets/reference-tsurugaoka-hachimangu.webp", "./assets/reference-ubuyagasaki.webp", "./assets/reference-ueno-bentendo.webp", "./assets/reference-umeda-sky-building.webp", "./assets/reference-umie-mosaic.webp", "./assets/reference-universal-citywalk-osaka.webp", "./assets/reference-usj-main-gate.webp", "./assets/reference-wizarding-world-of-harry-potter.webp", "./assets/reference-x100vi.webp", "./assets/reference-xt5.webp", "./assets/reference-yasaka-pagoda.webp", "./assets/reference-yasaka-shrine.webp", "./assets/reference-zojoji-main-hall.webp", "./assets/ticket-beijing.webp", "./assets/ticket-bus.webp", "./assets/ticket-car-rental.webp", "./assets/ticket-car-shuttle.webp", "./assets/ticket-fujikyu.webp", "./assets/ticket-hotel.webp", "./assets/ticket-lodge.webp", "./assets/ticket-plane-sky.webp", "./assets/ticket-plane.webp", "./assets/ticket-plane330.webp", "./assets/ticket-ryokan.webp", "./assets/ticket-stay-beijing.webp", "./assets/ticket-stay-hakone.webp", "./assets/ticket-stay-kawaguchiko.webp", "./assets/ticket-stay-kyoto.webp", "./assets/ticket-stay-osaka.webp", "./assets/ticket-stay-shanghai.webp", "./assets/ticket-stay-tokyo.webp", "./assets/ticket-tower.webp", "./assets/ticket-train.webp"]; // ticket, hotel and place pictures and the metro maps (assets/metro/*.json), filled in by build_webapp.py
// The pictures keep their file names between releases, so they live in a cache named after their content: a release
// that changes a picture gets a new cache, and the pictures are not downloaded again on every view.
const ART_CACHE = "japan-os-art-8c6e199923"; // content hash filled in by build_webapp.py
// Each Studio scene is self-contained. Keep only opened scenes, with independent
// keys so changing one does not redownload all the others or the entire trip artwork.
const STUDIO_HASHES = {"gacha": "4c5222af0d81dcf2", "postcards": "a29767a2997b7a29", "desk": "fc80f64c6d34d5de", "reel": "0a0727faa4d2b076"}; // filled in by build_webapp.py
const sceneCaches = new Map(Object.entries(STUDIO_HASHES).map(([scene, hash]) => [
  new URL(`./assets/studio/${scene}.html`, self.registration.scope).href,
  `japan-os-studio-${scene}-${hash}`,
]));
const sceneNames = new Set(sceneCaches.values());
// The page itself and the map library: the first visit loads them before this worker exists, so fetch them on install.
const PAGE = ["./", "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css", "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"];
// commons.wikimedia.org: Photo spots pictures (Special:FilePath, a fixed file at a fixed width).
// img.plazapremiumlounge.com: the lounge photos (linked from the Passes tab, never copied into this public site).
const STATIC_HOSTS = ["unpkg.com", "fonts.googleapis.com", "fonts.gstatic.com", "upload.wikimedia.org", "commons.wikimedia.org", "img.plazapremiumlounge.com"];
// Only the font stylesheet can change at the same address; everything else from these hosts is versioned or fixed.
const REFRESHED_HOSTS = ["fonts.googleapis.com"];

self.addEventListener("install", event => {
  self.skipWaiting();
  event.waitUntil(Promise.all([
    caches.open(CACHE).then(cache => Promise.allSettled(PAGE.map(file => cache.add(file)))),
    // Pictures cached by the older worker (v1.26.1 and before) sit in the shell cache: move them over once instead of
    // downloading them again. After that the shell cache holds no pictures, so a changed picture is never reused.
    Promise.all([caches.open(ART_CACHE), caches.open(CACHE)]).then(([art, shell]) => Promise.allSettled(ART.map(async file => {
      const key = new URL(file, self.location).href;
      const old = await shell.match(key);
      if (old) await shell.delete(key);
      if (await art.match(key)) return;
      return old ? art.put(key, old) : art.add(new Request(key, {priority: "low"}));
    }))),
  ]));
});
self.addEventListener("activate", event => event.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(key => (key.startsWith("japan-os-shell-") && key !== CACHE) ||
    (key.startsWith("japan-os-art-") && key !== ART_CACHE) ||
    (key.startsWith("japan-os-studio-") && !sceneNames.has(key))).map(key => caches.delete(key))))
    // Discard only the old scene entries formerly stored with the artwork.
    .then(() => caches.open(ART_CACHE))
    .then(art => Promise.allSettled([...sceneCaches.keys()].map(key => art.delete(key))))
    .then(() => self.clients.claim()),
));

function fromNetwork(request, key, name = CACHE) {
  return fetch(request).then(response => {
    if (response.ok || response.type === "opaque") {
      const copy = response.clone();
      caches.open(name).then(cache => cache.put(key, copy)).catch(() => {});
    }
    return response;
  });
}

// Each open checks for a new release. The page is about 240 KB over the network, so first ask for version.txt (a few
// bytes: the page's SHA-256, written by build_webapp.py) and fetch the page only when it differs from the copy here.
// That keeps the phone's connection free for the trip data and pictures when the app opens.
async function pageChanged(key) {
  try {
    if (!self.crypto?.subtle) return true;
    const version = new URL("version.txt", key); version.searchParams.set("fresh", Date.now());
    const [answer, kept] = await Promise.all([fetch(version.href, { cache: "no-store", credentials: "same-origin" }),
      caches.open(CACHE).then(cache => cache.match(key))]);
    if (!answer.ok || !kept) return true;
    const wanted = (await answer.text()).trim();
    const hash = [...new Uint8Array(await self.crypto.subtle.digest("SHA-256", await kept.arrayBuffer()))]
      .map(byte => byte.toString(16).padStart(2, "0")).join("").slice(0, 16);
    return !/^[0-9a-f]{16}$/.test(wanted) || wanted !== hash;
  } catch { return true; }
}

// Fetch the page in the background; if it changed, keep it and tell the open app that a new release is ready.
async function refreshPage(key, manual) {
  // GitHub Pages' CDN keeps a page up to 10 minutes; a unique query asks it for the newest copy. Stored under the plain key.
  const latest = new URL(key); latest.searchParams.set("fresh", Date.now());
  const response = await fetch(latest.href, { cache: "no-store", credentials: "same-origin" });
  if (!response.ok) return;
  const cache = await caches.open(CACHE);
  const [fresh, old] = await Promise.all([response.clone().text(), cache.match(key).then(hit => hit ? hit.text() : "")]);
  const update = { type: "japan-os-updated" };
  if (fresh === old) {
    // A new worker or another window may already have cached the release. The window that
    // explicitly asked to update can still be displaying old HTML, so notify only that window.
    const available = manual?.client && fresh.match(/window\.__APP_VERSION__ = "(\d+\.\d+\.\d+)";/)?.[1];
    // Older app pages do not send version. One explicit refresh upgrades those pages too.
    if (available && available !== manual.version) manual.client.postMessage(update);
    return;
  }
  await cache.put(key, response);
  for (const client of await self.clients.matchAll({ type: "window" })) client.postMessage(update);
}

// The app's "Get latest" button: look for a new release now instead of waiting for the next open.
self.addEventListener("message", event => {
  if (event.data?.type === "japan-os-check") {
    const { source: client, data: { version } } = event;
    event.waitUntil(refreshPage(self.registration.scope, { client, version }).catch(() => {}));
  }
});

self.addEventListener("fetch", event => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  const shell = url.origin === self.location.origin;
  if (!shell && !STATIC_HOSTS.includes(url.hostname)) return;
  url.hash = "";
  if (shell && request.mode === "navigate") url.search = "";
  const key = url.href;
  // Locked ticket files (assets/vault): the app keeps them in its own cache, so they aren't stored twice.
  if (shell && url.pathname.includes("/assets/vault/")) return;
  const sceneCache = shell && request.mode === "navigate" && sceneCaches.get(key);
  if (sceneCache) {
    // The original navigation URL (including the city) stays intact; the same
    // document serves every city. Don't let an older browser-cached HTML file
    // populate a fresh revision. Keep the worker alive while saving the copy,
    // but never block the first render on the disk write.
    const opened = (async () => {
      const cache = await caches.open(sceneCache).catch(() => null);
      const hit = await cache?.match(key).catch(() => null);
      if (hit) return { response: hit };
      const response = await fetch(request, { cache: "reload", priority: "high" });
      const saved = response.ok && cache ? cache.put(key, response.clone()).catch(() => {}) : null;
      return { response, saved };
    })();
    event.waitUntil(opened.then(result => result.saved).catch(() => {}));
    event.respondWith(opened.then(result => result.response).catch(() =>
      new Response('<!doctype html><html lang="en"><meta name="viewport" content="width=device-width"><title>Souvenir not saved yet</title><style>body{margin:3rem 1.5rem;font:16px system-ui;color:#24303e;background:#faf5ed}h1{font:600 1.3rem system-ui}</style><h1>Souvenir not saved yet</h1><p>Open this scene with a connection once. After that, you can revisit it offline.</p></html>',
        { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } })));
    return;
  }
  if (shell && url.pathname.includes("/assets/")) {
    event.respondWith(caches.open(ART_CACHE).then(cache => cache.match(key)).then(hit => hit || fromNetwork(request, key, ART_CACHE)));
    return;
  }
  if (!shell) {
    // Libraries, fonts and photos: cached copy first; only the font stylesheet is refreshed in the background.
    event.respondWith(caches.match(key).then(hit => {
      if (!hit) return fromNetwork(request, key);
      if (REFRESHED_HOSTS.includes(url.hostname)) event.waitUntil(fromNetwork(request, key).catch(() => {}));
      return hit;
    }));
    return;
  }
  if (request.mode === "navigate") {
    event.respondWith(caches.match(key).then(hit => {
      if (!hit) return fromNetwork(request, key).catch(() => Response.error());
      event.waitUntil(pageChanged(key).then(changed => changed && refreshPage(key)).catch(() => {}));
      return hit;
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
  const list = notice?.checklist;
  if (list && Array.isArray(list.items)) {
    // Checklist reminder before the trip: what's left, most important first.
    const items = list.items.slice(0, 3).map((item, i) => `${i + 1}. ${String(item).slice(0, 90)}`);
    const more = list.count > items.length ? `\n+ ${list.count - items.length} more` : "";
    event.waitUntil(self.registration.showNotification(`Checklist · ${list.count} left before the trip`, {
      body: items.join("\n") + more, icon: "./apple-touch-icon.png", tag: "checklist",
      data: { url: new URL("./#tasks", self.registration.scope).href },
    }));
    return;
  }
  const text = value => String(value ?? "").slice(0, 200);
  const nudge = notice?.nudge;
  if (nudge && nudge.title) {
    // A trip nudge from the sheet: leave now, tomorrow, tax-free, spending pace. Tap opens the right screen.
    const hash = /^#[\w/%.-]{1,80}$/.test(nudge.url) ? nudge.url : "#intel";
    // "update-…" = a new release is live (send.mjs RELEASE): tapping it fetches the new page first, so it opens updated.
    const update = /^update-/.test(String(nudge.id));
    event.waitUntil(self.registration.showNotification(text(nudge.title), {
      body: text(nudge.body), icon: "./apple-touch-icon.png", tag: "nudge-" + String(nudge.id || Date.now()).slice(0, 60),
      data: { url: new URL("./" + hash, self.registration.scope).href, update },
    }));
    return;
  }
  // No "Japan OS" in titles: iOS already shows "from Japan OS" under every one.
  const head = notice?.headline?.title ? notice.headline : null;
  event.waitUntil(self.registration.showNotification(head ? (notice?.alert ? "Heads up · " : "Muse · ") + text(head.title) : notice?.alert ? "Heads up" : "Morning brief", {
    body: head ? text(head.body) || (notice?.alert ? "Tap for what Muse suggests." : "Tap for today's brief.")
      : notice?.alert ? `Muse found something that could affect your trip.${notice.brief ? " Your morning brief is ready too." : ""}` : "Your morning brief is ready.",
    icon: "./apple-touch-icon.png",
    tag: notice?.alert ? "trip-alert-" + Date.now() : "morning-brief-" + date,
    data: { url: new URL("./#intel", self.registration.scope).href },
  }));
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const url = event.notification.data?.url || new URL("./#intel", self.registration.scope).href;
  // A release notice: put the new page in the cache before opening, so the app opens on the new version.
  // Waits at most 3 s, so a slow network never stops the tap from opening the app (it then updates on the next hide).
  let timer;
  const ready = event.notification.data?.update ? Promise.race([refreshPage(self.registration.scope).catch(() => {}),
    new Promise(resolve => { timer = setTimeout(resolve, 3000); })]).finally(() => clearTimeout(timer)) : Promise.resolve();
  event.waitUntil(ready.then(() => self.clients.matchAll({ type: "window", includeUncontrolled: true })).then(async clients => {
    const opened = clients.find(client => client.url.startsWith(self.registration.scope));
    if (opened) {
      const navigated = await opened.navigate(url).catch(() => null);
      if (navigated) return navigated.focus();
    }
    return self.clients.openWindow(url);
  }));
});
