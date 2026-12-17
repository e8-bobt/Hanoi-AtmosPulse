// Hanoi AtmosPulse — service worker (eleventh8)
// Đổi VERSION mỗi lần cập nhật index.html để máy người dùng tải bản mới.
const VERSION = 'v10';
const SHELL = 'atmospulse-shell-' + VERSION;
const RUNTIME = 'atmospulse-runtime-' + VERSION;

const SHELL_FILES = [
  './', './index.html', './manifest.json',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png',
  './icons/apple-touch-icon.png', './icons/favicon-32.png', './icons/favicon-64.png'
];
// Dữ liệu Open-Meteo luôn lấy từ mạng (thời tiết/không khí cũ là vô nghĩa) — service worker không can thiệp.
const DATA_HOSTS = ['api.open-meteo.com', 'air-quality-api.open-meteo.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(SHELL_FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('atmospulse-') && ![SHELL, RUNTIME].includes(k)).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', e => { if (e.data === 'SKIP_WAITING') self.skipWaiting(); });

const cacheable = r => r && (r.ok || r.type === 'opaque');

// Thư viện/phông CDN và file cùng nguồn: dùng bản lưu ngay, cập nhật ngầm
async function staleWhileRevalidate(req) {
  const cache = await caches.open(RUNTIME);
  const hit = await cache.match(req);
  const fetching = fetch(req).then(res => { if (cacheable(res)) cache.put(req, res.clone()); return res; }).catch(() => null);
  return hit || (await fetching) || Response.error();
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (!/^https?:$/.test(url.protocol)) return;

  if (DATA_HOSTS.includes(url.hostname)) return;
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(res => { if (res.ok) caches.open(SHELL).then(c => c.put('./index.html', res.clone())); return res; })
        .catch(() => caches.match('./index.html').then(r => r || caches.match('./')))
    );
    return;
  }
  e.respondWith(staleWhileRevalidate(req));
});
