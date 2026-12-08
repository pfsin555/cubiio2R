const scope = new URL(self.registration.scope);
const prefix = 'cubiio2-pwa:' + scope.href + ':';
const cacheName = prefix + '389baf1578400c75130254cbd63e6cd71e4ee8f7f46217abe82152939c26cfd3';
const shell = new URL('index.html', scope).href;
const assets = ['index.html', 'help/index.html', 'app.webmanifest', 'register.js', 'icon-192.png', 'icon-512.png']
  .map(path => new URL(path, scope).href);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName)
    .then(cache => cache.addAll(assets.map(url => new Request(url, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(names => Promise.all(
    names.filter(name => name.startsWith(prefix) && name !== cacheName)
      .map(name => caches.delete(name))
  )).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const path = url.origin + url.pathname;
  if (request.mode === 'navigate' && (path === scope.href || path === shell)) {
    event.respondWith(fetch(request).catch(async () => (await caches.open(cacheName)).match(shell)));
  } else if (assets.includes(path)) {
    event.respondWith(caches.open(cacheName).then(async cache => (await cache.match(path)) || fetch(request)));
  }
});
