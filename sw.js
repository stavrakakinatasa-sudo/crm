// Το CRM φορτώνει πάντα ζωντανά δεδομένα. Ο service worker υπάρχει μόνο
// για να εγκαθίσταται σαν εφαρμογή και να δείχνει μήνυμα χωρίς internet.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', event => {
  if (event.request.mode !== 'navigate') return;

  event.respondWith(
    fetch(event.request).catch(() => new Response(
      '<!doctype html><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width, initial-scale=1">' +
      '<body style="margin:0;height:100vh;display:grid;place-items:center;' +
      'background:#050608;color:#e8eaed;font-family:system-ui;text-align:center;padding:16px">' +
      '<div>Δεν υπάρχει σύνδεση στο internet.<br><br>' +
      '<a href="./" style="color:#c6f432">Δοκιμάστε ξανά</a></div>',
      { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
    ))
  );
});
