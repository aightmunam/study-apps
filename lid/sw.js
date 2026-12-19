/* Offline cache. Online: network first (fresh files). Offline or slow: saved copy.
   Runs only over http(s), not from file://. Keep FILES in step with the files the page loads. */
const PREFIX = 'lid-study-';
const CACHE = PREFIX + 'v1';
const WAIT_MS = 4000; // after this, a slow network gives the saved copy
const FILES = ["./","apple-touch-icon.png","icon.svg","img/bb1.jpeg","img/bb8.jpeg","img/bw1.jpeg","img/bw8.jpeg","img/by1.jpeg","img/by8.jpeg","img/hb1.jpeg","img/hb8.jpeg","img/he1.jpeg","img/he8.jpeg","img/hh1.jpeg","img/hh8.jpeg","img/mv1.jpeg","img/mv8.jpeg","img/ni1.jpeg","img/ni8.jpeg","img/nw1.jpeg","img/nw8.jpeg","img/q148.197dc41c.png","img/q160.5e16bedb.png","img/q212.75bffc4d.png","img/q26.48d9065a.png","img/q279.1a549501.png","img/q287.838640b1.png","img/q29.31824d77.png","img/q35.e7713f5f.png","img/q56-q99.42b88c95.png","img/q62.28bca79d.png","img/qbl1.83065446.jpeg","img/qbl10.70634ae6.jpeg","img/rp1.jpeg","img/rp8.jpeg","img/sh1.jpeg","img/sh8.jpeg","img/sl1.jpeg","img/sl8.jpeg","img/sn1.jpeg","img/sn8.jpeg","img/st1.jpeg","img/st8.jpeg","img/th1.jpeg","img/th8.jpeg","index.html","questions-all.js","study.css","study.js","words.js"];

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
