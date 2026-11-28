// Cache hors connexion. Incrémente VERSION après chaque modification de l'appli.
const VERSION = 'muscu-v12';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png',
  './img/kickD-0.jpg',
  './img/kickD-1.jpg',
  './img/fire-0.jpg',
  './img/fire-1.jpg',
  './img/abdm-0.jpg',
  './img/abdm-1.jpg',
  './img/abdp-0.jpg',
  './img/abdp-1.jpg',
  './img/bridgeU-0.jpg',
  './img/bridgeU-1.jpg',
  './img/bulg-0.jpg',
  './img/bulg-1.jpg',
  './img/crunch-0.jpg',
  './img/crunch-1.jpg',
  './img/curl-0.jpg',
  './img/curl-1.jpg',
  './img/dcH-0.jpg',
  './img/dcH-1.jpg',
  './img/dev-0.jpg',
  './img/dev-1.jpg',
  './img/elev-0.jpg',
  './img/elev-1.jpg',
  './img/face-0.jpg',
  './img/face-1.jpg',
  './img/hammer-0.jpg',
  './img/hammer-1.jpg',
  './img/hip-0.jpg',
  './img/hip-1.jpg',
  './img/hyper-0.jpg',
  './img/hyper-1.jpg',
  './img/incl-0.jpg',
  './img/incl-1.jpg',
  './img/kick-0.jpg',
  './img/kick-1.jpg',
  './img/planche-0.jpg',
  './img/planche-1.jpg',
  './img/pull-0.jpg',
  './img/pull-1.jpg',
  './img/rdl-0.jpg',
  './img/rdl-1.jpg',
  './img/releve-0.jpg',
  './img/releve-1.jpg',
  './img/row-0.jpg',
  './img/row-1.jpg',
  './img/stepb-0.jpg',
  './img/stepb-1.jpg',
  './img/stepp-0.jpg',
  './img/stepp-1.jpg',
  './img/sumo-0.jpg',
  './img/sumo-1.jpg',
  './img/tirH-0.jpg',
  './img/tirH-1.jpg',
  './img/tirage-0.jpg',
  './img/tirage-1.jpg',
  './img/tri-0.jpg',
  './img/tri-1.jpg',
  './img/triOH-0.jpg',
  './img/triOH-1.jpg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Réseau d'abord quand c'est possible (pour recevoir les mises à jour), cache sinon.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match('./index.html')))
  );
});
