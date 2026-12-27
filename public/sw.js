/* What was opened once opens again without a network. src/offline.ts puts more in, and takes out what a new version left behind. */
const STORE = "hl";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (e) => {
  const { request } = e;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin || request.headers.has("range")) return;
  if (request.mode === "navigate" && /^\/(en\/?)?$/.test(url.pathname)) e.respondWith(page(e, url.pathname === "/" ? "/" : "/en/"));
  else if (url.pathname.startsWith("/assets/")) e.respondWith(asset(request));
  else if (/^\/[\w-]+\.(svg|png|webmanifest)$/.test(url.pathname)) e.respondWith(icon(request));
});

/** The page itself always comes from the network, unless the network is gone or does not answer. */
async function page(e, home) {
  const store = await caches.open(STORE);
  const kept = await store.match(home);
  const net = fetch(e.request).then((res) => {
    if (!res.ok) return kept ?? res;
    const copy = res.clone();
    e.waitUntil(store.put(home, copy));
    return res;
  });
  if (!kept) return net;
  return Promise.race([net.catch(() => kept), new Promise((r) => setTimeout(() => r(kept.clone()), 4000))]);
}

/** A file whose name changes with its content never grows old. */
async function asset(request) {
  const store = await caches.open(STORE);
  const kept = await store.match(request.url, { ignoreVary: true });
  if (kept) return kept;
  const res = await fetch(request);
  if (res.status === 200 && res.type === "basic") await store.put(request.url, res.clone()).catch(() => undefined);
  return res;
}

async function icon(request) {
  const store = await caches.open(STORE);
  try {
    const res = await fetch(request);
    if (res.ok) await store.put(request.url, res.clone()).catch(() => undefined);
    return res;
  } catch (err) {
    const kept = await store.match(request.url);
    if (kept) return kept;
    throw err;
  }
}
