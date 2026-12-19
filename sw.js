const VERSION = "fathy-dark-2";
const ASSETS = ["./index.html","./manifest.webmanifest","./icon.svg","./icon-180.png","./icon-512.png","./assets/app.js","./assets/app.css","./assets/dark.css","./assets/Inter-var.woff2","./assets/InstrumentSerif-400.woff2","./assets/GT-America-Standard-Bold.woff2","./assets/GT-America-Standard-Medium.woff2","./assets/GT-America-Standard-Regular.woff2","./assets/SeasonMix-Medium.woff2","./assets/SeasonMix-Regular.woff2"];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(VERSION)
            .then((cache) => cache.addAll(ASSETS))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(keys.filter((key) => key !== VERSION).map((key) => caches.delete(key))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const request = event.request;
    if (request.method !== 'GET') return;
    const url = new URL(request.url);
    if (url.origin !== self.location.origin) return;
    event.respondWith((async () => {
        const cache = await caches.open(VERSION);
        if (request.mode === 'navigate') {
            try {
                const fresh = await fetch(request);
                if (fresh && fresh.ok) cache.put(request, fresh.clone());
                return fresh;
            } catch {
                const cached = await cache.match(request, { ignoreSearch: true });
                const shell = await cache.match('./index.html');
                return cached || shell || Response.error();
            }
        }
        const hit = await cache.match(request, { ignoreSearch: true });
        if (hit) return hit;
        try {
            const response = await fetch(request);
            if (response && response.ok) cache.put(request, response.clone());
            return response;
        } catch {
            const shell = await cache.match('./index.html');
            return shell || Response.error();
        }
    })());
});
