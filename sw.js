// Service worker mínimo: permite instalar la app en la pantalla de inicio.
// No guarda nada en caché, así siempre se ve la última versión.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* el navegador responde normal */ });
