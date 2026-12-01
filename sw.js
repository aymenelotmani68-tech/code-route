// Mode hors connexion : tous les fichiers de l'appli sont gardés sur le téléphone. Fichier généré par tools/build.py.
const CACHE = 'feu-vert-4d9f312ac3';
const FILES = ["./", "index.html", "manifest.webmanifest", "css/app.css", "data/content.json", "js/engine.js", "js/main.js", "js/media.js", "js/store.js", "js/ui.js", "js/views/cours.js", "js/views/examens.js", "js/views/home.js", "js/views/profil.js", "js/views/quiz.js", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('feu-vert-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => req.mode === 'navigate' ? caches.match('./') : Response.error())));
});
