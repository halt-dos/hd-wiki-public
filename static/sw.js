// The PWA plugin replaces this file in production builds. In the local dev
// server it replaces an offline worker left behind by a production preview.
const isLocalPreview = ['localhost', '127.0.0.1', '[::1]'].includes(
  self.location.hostname,
);

async function reloadPreview() {
  const clients = await self.clients.matchAll({type: 'window'});
  await self.registration.unregister();
  await Promise.allSettled(clients.map((client) => client.navigate(client.url)));
}

if (isLocalPreview) {
  self.addEventListener('install', (event) => {
    event.waitUntil(self.skipWaiting());
  });

  self.addEventListener('activate', (event) => {
    event.waitUntil(reloadPreview());
  });
}
