// The build injects version and urls. Same-origin apps have separate cache namespaces.
const prefix = 'multipwa:' + self.registration.scope + ':'
const current = prefix + version

self.addEventListener('install', event => {
  event.waitUntil(caches.open(current).then(cache =>
    cache.addAll(urls.map(url => new Request(url, { cache: 'reload' })))))
})

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith(prefix) && key !== current).map(key => caches.delete(key))
  )))
})

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return
  event.respondWith(caches.open(current).then(async cache =>
    await cache.match(event.request, { ignoreSearch: true }) || fetch(event.request)))
})
