"use strict";

const scope = new URL(self.registration.scope);
const cachePrefix = `zveroknizhka:${scope.href}:`;
const cacheName = cachePrefix + "9b29bb59eb62e9e0";
const files = [
  "animals.js",
  "app.js",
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
  "media/horse.mp3",
  "media/horse.png",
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
  "style.css"
];
const assetURLs = new Set(files.map(path => new URL(path, scope).href));
const index = new URL("index.html", scope).href;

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
          if (response.status !== 200 || html !== (url === index)) {
            throw new Error(`Unexpected offline asset: ${path}`);
          }
          if (url === index && !(await response.clone().text()).includes('id="openFarm"')) {
            throw new Error("Offline shell is not the farm");
          }
          await cache.put(url, response);
        }));
      }
    } catch (error) {
      await caches.delete(cacheName);
      throw error;
    }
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
  if (event.data?.type === "INSTALL_UPDATE") event.waitUntil(self.skipWaiting());
});

async function audioRange(cached, header) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header);
  const bytes = await cached.arrayBuffer();
  const total = bytes.byteLength;
  const suffix = match && !match[1];
  const start = suffix ? Math.max(0, total - Number(match[2])) : Number(match?.[1]);
  const end = suffix || !match?.[2] ? total - 1 : Math.min(total - 1, Number(match[2]));
  const headers = {
    "Content-Type": "audio/mpeg",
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
  if (!start && !assetURLs.has(request.url)) return;
  const url = start ? index : request.url;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(url);
    if (!cached) return fetch(request);
    const range = request.headers.get("Range");
    return range && url.endsWith(".mp3") ? audioRange(cached, range) : cached;
  })());
});

