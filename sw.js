// Service worker: permite instalar la app en la pantalla de inicio y recibir notificaciones push (OneSignal).
// No guarda nada en caché, así siempre se ve la última versión.
importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js');
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* el navegador responde normal */ });
