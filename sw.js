// Avval internet (yangilanish uchun), bo'lmasa saqlangan nusxa. Fayl ro'yxati o'zgarsa, raqamni oshiring
const C = 'uzel-daftar-8', IMG = 'uzel-daftar-img-1'; // img/ o'zgarsa, IMG raqamini shu yerda va index.html da oshiring
const FILES = ['./', 'axon.js', 'draw.js', 'data.js', 'umumiy.js', 'yangi.js', 'yangi2.js', 'yangi3.js', 'quiz.js', 'chizma.js', 'atlas1.js', 'atlas2.js', 'atlas3.js', 'atlas4.js', 'atlas5.js', 'atlas6.js', 'atlas7.js', 'atlas8.js', 'atlas9.js', 'nega.js', 'nega2.js', 'nega3.js', 'sabab.js', 'qidir.js', 'atlas.js', 'icon.png', 'manifest.webmanifest'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('uzel-daftar') && k !== C && k !== IMG).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  // rasmlarni index.html saqlaydi, saqlangan nusxa birinchi
  const img = e.request.url.includes('/img/'), saved = img ? caches.open(IMG).then(c => c.match(e.request)) : Promise.resolve();
  e.respondWith(saved.then(hit => hit || fetch(e.request).then(r => {
    if (r.ok && !img) { const copy = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(() => caches.open(C).then(c => c.match(e.request, { ignoreSearch: true })))));
});
