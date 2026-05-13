const cacheName = 'valung-v2'; // Change the version number when you update files!
const assets = [
  './',             // Cache the root
  'index.html',
  'style.css',
  'script.js',
  'manifest.json',
  'images/map.png',
  'images/cover.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(cacheName).then(cache => {
      console.log('Caching assets...');
      // Using a map to catch which specific file fails
      return Promise.all(
        assets.map(url => {
          return cache.add(url).catch(err => console.error('Failed to cache:', url, err));
        })
      );
    })
  );
});

// Clean up old caches so you don't see old "letters"
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(keys
        .filter(key => key !== cacheName)
        .map(key => caches.delete(key))
      );
    })
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});