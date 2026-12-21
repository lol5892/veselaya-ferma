"use strict";

const scope = new URL(self.registration.scope);
const cachePrefix = `zveroknizhka:${scope.href}:`;
const cacheName = cachePrefix + "5f05b3a43b57f61d";
const files = [
  "animals.js",
  "animal-details.js",
  "app.js",
  "audio-credits.html",
  "icons/farm-180.png",
  "icons/farm-192.png",
  "icons/farm-512.png",
  "index.html",
  "manifest.webmanifest",
  "map-art.js",
  "media/bee-low.png",
  "media/bee-mid.png",
  "media/bee.mp3",
  "media/bee.png",
  "media/book-edges.webp",
  "media/book-paper-dark.webp",
  "media/book-paper.webp",
  "media/cat.mp3",
  "media/cat.png",
  "media/chapter-cover.jpg",
  "media/cow.mp3",
  "media/cow.png",
  "media/dog.mp3",
  "media/dog.png",
  "media/donkey.mp3",
  "media/donkey.png",
  "media/duck.mp3",
  "media/duck.png",
  "media/goat.mp3",
  "media/goat.png",
  "media/goose.mp3",
  "media/goose.png",
  "media/horse.png",
  "media/horse.wav",
  "media/panorama-map.webp",
  "media/pig.mp3",
  "media/pig.png",
  "media/rabbit.mp3",
  "media/rabbit.png",
  "media/rooster.mp3",
  "media/rooster.png",
  "media/sheep.mp3",
  "media/sheep.png",
  "media/swan.mp3",
  "media/swan.png",
  "media/tap/bee-low.png",
  "media/tap/bee-mid.png",
  "media/tap/bee.png",
  "media/tap/cat.png",
  "media/tap/cow.png",
  "media/tap/dog.png",
  "media/tap/donkey.png",
  "media/tap/duck.png",
  "media/tap/goat.png",
  "media/tap/goose.png",
  "media/tap/horse.png",
  "media/tap/pig.png",
  "media/tap/rabbit.png",
  "media/tap/rooster.png",
  "media/tap/sheep.png",
  "media/tap/swan.png",
  "media/tap/turkey.png",
  "media/turkey.mp3",
  "media/turkey.png",
  "pwa.js",
  "media/hen.png",
  "media/hen-white.png",
  "media/chick.png",
  "media/chick-left.png",
  "media/chick-right.png",
  "media/quail.png",
  "media/guineafowl.png",
  "media/tap/hen.png",
  "media/tap/hen-white.png",
  "media/tap/chick.png",
  "media/tap/chick-left.png",
  "media/tap/chick-right.png",
  "media/tap/quail.png",
  "media/tap/guineafowl.png",
  "media/hen.mp3",
  "media/chick.mp3",
  "media/quail.mp3",
  "media/guineafowl.mp3",
  "media/cards/hen.webp",
  "media/cards/chick.webp",
  "media/cards/quail.webp",
  "media/cards/guineafowl.webp",
  "style.css"
];
const cardArtURLs = new Set([
  "media/cards/hen.webp",
  "media/cards/chick.webp",
  "media/cards/quail.webp",
  "media/cards/guineafowl.webp",

  "media/cards/bee.webp",
  "media/cards/cat.webp",
  "media/cards/cow.webp",
  "media/cards/dog.webp",
  "media/cards/donkey.webp",
  "media/cards/duck.webp",
  "media/cards/goat.webp",
  "media/cards/goose.webp",
  "media/cards/horse.webp",
  "media/cards/pig.webp",
  "media/cards/rabbit.webp",
  "media/cards/rooster.webp",
  "media/cards/sheep.webp",
  "media/cards/swan.webp",
  "media/cards/turkey.webp"
].map(path => new URL(path, scope).href));
const assetURLs = new Set(files.map(path => new URL(path, scope).href));
const index = new URL("index.html", scope).href;
const audioCredits = new URL("audio-credits.html", scope).href;

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    try {
      // Only known, local public-to-this-app files. Do not follow login redirects.
      for (let offset = 0; offset < files.length; offset += 6) {
        await Promise.all(files.slice(offset, offset + 6).map(async path => {
          const url = new URL(path, scope).href;
          const response = await fetch(url, { cache: "reload", mode: "same-origin", redirect: "error" });
          const type = response.headers.get("Content-Type") || "";
          const html = /^text\/html\b/i.test(type);
          if (response.status !== 200 || html !== (url === index || url === audioCredits)) {
            throw new Error(`Unexpected offline asset: ${path}`);
          }
          if (url === index && !(await response.clone().text()).includes('data-farm-shell="automatic"')) {
            throw new Error("Offline shell is not the farm");
          }
          await cache.put(url, response);
        }));
      }
    } catch (error) {
      await caches.delete(cacheName);
      throw error;
    }
    // Activate after the complete shell is safe offline. This also upgrades
    // older installed clients that only know the manual update flow.
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(cachePrefix) && name !== cacheName)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("message", event => {
  if (event.data?.type === "FARM_SHELL") event.ports[0]?.postMessage({ shell: "automatic" });
});

async function audioRange(cached, header, type) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header);
  const bytes = await cached.arrayBuffer();
  const total = bytes.byteLength;
  const suffix = match && !match[1];
  const start = suffix ? Math.max(0, total - Number(match[2])) : Number(match?.[1]);
  const end = suffix || !match?.[2] ? total - 1 : Math.min(total - 1, Number(match[2]));
  const headers = {
    "Content-Type": type,
    "Accept-Ranges": "bytes"
  };
  if (!match || !Number.isSafeInteger(start) || start >= total || end < start) {
    return new Response(null, { status: 416, headers: { ...headers, "Content-Range": `bytes */${total}` } });
  }
  headers["Content-Range"] = `bytes ${start}-${end}/${total}`;
  headers["Content-Length"] = String(end - start + 1);
  return new Response(bytes.slice(start, end + 1), { status: 206, headers });
}

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || request.headers.has("Authorization")) return;

  const start = request.mode === "navigate" && (request.url === scope.href || request.url === index);
  const cardArt = cardArtURLs.has(request.url);
  if (!start && !cardArt && !assetURLs.has(request.url)) return;
  const url = start ? index : request.url;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(url);
    if (!cached) {
      if (!cardArt) return fetch(request);
      const response = await fetch(request);
      if (response.status === 200 && !response.redirected &&
          /^image\/webp\b/i.test(response.headers.get("Content-Type") || "")) {
        event.waitUntil(cache.put(url, response.clone()).catch(() => {}));
      }
      return response;
    }
    const range = request.headers.get("Range");
    if (!range) return cached;
    if (url.endsWith(".mp3")) return audioRange(cached, range, "audio/mpeg");
    if (url.endsWith(".wav")) return audioRange(cached, range, "audio/wav");
    return cached;
  })());
});

