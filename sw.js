// Mode hors connexion : tous les fichiers de l'appli sont gardés sur le téléphone. Fichier généré par tools/build.py.
const CACHE = 'feu-vert-eca9449b1c';
const FILES = ["./", "index.html", "manifest.webmanifest", "css/app.css", "js/app.js", "data/content.json", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png"];
self.addEventListener('install', e => {
  // cache: 'reload' : on récupère les fichiers à jour sur le serveur, jamais une ancienne copie du navigateur
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('feu-vert-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // On ne lit que le cache de cette version : jamais de mélange avec une version précédente
  e.respondWith(caches.open(CACHE).then(c => c.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
    if (res.ok) c.put(req, res.clone());
    return res;
  }).catch(() => req.mode === 'navigate' ? c.match('./') : Response.error()))));
});
