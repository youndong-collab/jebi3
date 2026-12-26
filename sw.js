// 온라인이면 항상 최신 화면을 받고, 오프라인이면 저장해 둔 파일로 실행한다.
// CACHE와 FILES는 배포할 때 자동으로 채운다. 1편과 주소가 같으므로 저장 이름은 반드시 jebi3- 로 시작한다
const CACHE = 'jebi3-3f2a818f57';
const FILES = ['./', 'js/gl.js?v=9610f7446a', 'js/models.js?v=add67fcdbb', 'js/ships.js?v=3944454e96', 'js/audio.js?v=9e9e4a1928', 'js/weapons.js?v=52968e097d', 'js/stage.js?v=21dd67a7fc', 'js/valley.js?v=cf91f17388', 'js/market.js?v=bab7f4b296', 'js/marsh.js?v=20b2034f1c', 'js/coast.js?v=feb8d9a604', 'js/stageone.js?v=f3736aacb6', 'js/stagetwo.js?v=8b8897736f', 'js/stagethree.js?v=16d0b472c8', 'js/stagefour.js?v=f1dd68a887', 'js/cue.js?v=11643ec2ee', 'js/ending.js?v=9bf97ea9a5', 'js/dev.js?v=047214213e', 'js/game.js?v=c3d81b8da3', 'manifest.webmanifest', 'logo.webp', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
const fresh = r => fetch(r, { cache: 'no-cache' });
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => fresh(f).then(r => { if (!r.ok) throw Error(f); return c.put(f, r); })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('jebi3-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), page = e.request.mode === 'navigate';
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const key = page ? './' : e.request, saved = () => caches.open(CACHE).then(c => c.match(key));
  const load = () => fresh(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(key, copy))); }
    return r;
  });
  // 내용 표시(?v=)가 붙은 파일은 바뀌지 않으므로 저장해 둔 것을 먼저 쓴다
  if (u.searchParams.has('v')) e.respondWith(saved().then(m => m || load()));
  else e.respondWith(load().catch(() => saved().then(m => m || Response.error())));
});
