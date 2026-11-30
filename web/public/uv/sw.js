// UV Service Worker - Minimal registration
// Full UV initialization happens in proxy client

self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

console.log('[UV] Service worker registered');
