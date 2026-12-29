/* 마이스픽 서비스 워커 — 오프라인 모드(페이지 파일 캐시). 리치봉봉과 같은 방식.
 *
 * 웹페이지 그대로지만, 한 번 열어 본 화면 파일을 기기에 저장해 둬서
 * 인터넷이 없을 때도 앱이 열린다. 학습 콘텐츠·진도는 앱이 기기
 * 저장소(localStorage)로 다루고, 여기서는 화면 파일만 맡는다.
 *
 * - 화면 이동(HTML): 네트워크 먼저, 실패하면 저장해 둔 화면으로 연다.
 * - 해시가 붙은 빌드 파일(assets/): 저장본 먼저 — 파일명이 바뀌면 새 파일이라 낡을 일이 없다.
 * - 그 밖의 같은 주소 파일(아이콘 등): 네트워크 먼저, 실패하면 저장본.
 * - 서버(Supabase 등 다른 주소) 요청은 건드리지 않는다.
 */

const CACHE = 'es-shell-v1';
const CORE = ['./', './index.html', './manifest.webmanifest', './favicon.svg', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      await Promise.allSettled(CORE.map((url) => cache.add(url)));
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((key) => key.startsWith('es-shell-') && key !== CACHE).map((key) => caches.delete(key)),
      );
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  /* 프리텐다드 글꼴(CDN)만 다른 주소여도 저장본 먼저 — 오프라인에서도 같은 글꼴로 뜬다 */
  if (url.origin !== self.location.origin) {
    if (url.hostname === 'cdn.jsdelivr.net' && url.pathname.includes('pretendard')) {
      event.respondWith(
        (async () => {
          const cache = await caches.open(CACHE);
          const saved = await cache.match(request);
          if (saved) return saved;
          const response = await fetch(request);
          if (response.ok || response.type === 'opaque') cache.put(request, response.clone());
          return response;
        })(),
      );
    }
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE);
        try {
          const response = await fetch(request);
          if (response.ok) cache.put('./index.html', response.clone());
          return response;
        } catch (error) {
          const saved = (await cache.match('./index.html')) || (await cache.match('./'));
          if (saved) return saved;
          throw error;
        }
      })(),
    );
    return;
  }

  if (url.pathname.includes('/assets/')) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE);
        const saved = await cache.match(request);
        if (saved) return saved;
        const response = await fetch(request);
        if (response.ok) cache.put(request, response.clone());
        return response;
      })(),
    );
    return;
  }

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(request);
        if (response.ok && !url.pathname.endsWith('changelog.json')) {
          cache.put(request, response.clone());
        }
        return response;
      } catch (error) {
        const saved = await cache.match(request);
        if (saved) return saved;
        throw error;
      }
    })(),
  );
});
