// Self-removing service worker.
// An earlier version of thepalmstory.com installed a Workbox service worker (sw.js) that
// cached old pages and images in visitors' browsers. This file replaces it: when a browser
// checks for an update it installs this one, which deletes every cache, unregisters itself
// and reloads open tabs so they get the current site. Keep this file in public/.
self.addEventListener('install', () => self.skipWaiting())

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(keys.map((key) => caches.delete(key)))
      await self.registration.unregister()
      const tabs = await self.clients.matchAll({ type: 'window' })
      tabs.forEach((tab) => tab.navigate(tab.url))
    })()
  )
})
