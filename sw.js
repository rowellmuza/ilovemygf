self.addEventListener("install", e => {
  e.waitUntil(
    caches.open("apology-store").then(cache => {
      return cache.addAll([
        "/apology.html",
        "/manifest.json",
        "/sw.js",
        "/apology/asd.jfif", 
        "/icon-192.png",
        "/icon-512.png"
      ]);
    })
  );
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(response => response || fetch(e.request))
  );
});
