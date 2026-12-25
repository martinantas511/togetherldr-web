// Notifications for the page on the home screen. Nothing is cached: the page always comes fresh.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

// The same message iOS 18.4+ shows by itself (declarative web push); older ones need it shown here.
self.addEventListener('push', function (e) {
  var n = {};
  try { n = e.data.json().notification || {}; } catch (err) {}
  e.waitUntil(self.registration.showNotification(n.title || 'Together', {
    body: n.body || '❤', lang: n.lang, tag: n.tag, icon: '/icon-512.png', data: { url: n.navigate || '/j/' }
  }));
});

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (all) {
    var open = all.filter(function (c) { return new URL(c.url).pathname.indexOf('/j/') === 0; })[0];
    return open ? open.focus() : self.clients.openWindow(new URL(e.notification.data.url).pathname);
  }));
});
