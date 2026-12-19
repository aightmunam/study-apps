/* Offline cache. Online: network first (fresh files). Offline or slow: saved copy.
   Runs only over http(s), not from file://. Keep FILES in step with the files the page loads. */
const PREFIX = 'a1-study-';
const CACHE = PREFIX + 'v1';
const WAIT_MS = 4000; // after this, a slow network gives the saved copy
const FILES = ["./","a1.css","a1.js","apple-touch-icon.png","data.js","data/hoeren.js","data/lesen.js","data/phrases.js","data/schreiben.js","data/sprechen.js","data/words1.js","data/words2.js","icon.svg","index.html"];

self.addEventListener('install', e => {
  // One failed file must not stop the install, so add each file on its own.
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => c.add(f).catch(() => {}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  // Delete only this app's old caches. Other apps can share the origin (GitHub Pages).
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const saved = () => cache.match(req, { ignoreSearch: true })
      .then(r => r || (req.mode === 'navigate' ? cache.match('./') : undefined));
    const net = fetch(req).then(r => { if (r.ok) cache.put(req, r.clone()); return r; });
    net.catch(() => {}); // the timer can win; a late error must not go unhandled
    const slow = new Promise(res => setTimeout(res, WAIT_MS)).then(saved);
    try {
      const r = await Promise.race([net, slow.then(r => r || net)]);
      return r || await net;
    } catch (err) {
      return (await saved()) || Response.error();
    }
  })());
});
