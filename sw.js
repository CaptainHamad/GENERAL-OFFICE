const CACHE_NAME = 'mattex-group-v1';

self.addEventListener('install', event => {
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);

  // Usihifadhi taarifa za Supabase au maombi ya nje.
  if (
    request.method !== 'GET' ||
    url.origin !== self.location.origin ||
    url.pathname.includes('/rest/v1/') ||
    url.pathname.includes('/auth/')
  ) {
    return;
  }
});
