const CACHE_NAME = "my-pwa-v1";
const PUBLIC_CACHE = "public-api-v1";

const APP_FILES = ["/", "/index.html", "/offline.html", "/manifest.json"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_FILES)),
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (![CACHE_NAME, PUBLIC_CACHE].includes(cacheName)) {
            return caches.delete(cacheName);
          }
        }),
      );
    }),
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (
    request.method === "GET" &&
    url.origin === "https://dummyjson.com" &&
    url.pathname.startsWith("/products")
  ) {
    event.respondWith(staleWhileRevalidate(request));
    return;
  }

  if (request.method !== "GET" || url.origin !== self.location.origin) {
    return;
  }

  if (url.pathname.startsWith("/api/products")) {
    event.respondWith(networkFirst(request));
    return;
  }

  if (url.pathname.startsWith("/api/categories")) {
    event.respondWith(staleWhileRevalidate(request));
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).catch(async () => {
        return (
          (await caches.match(request)) || (await caches.match("/offline.html"))
        );
      }),
    );
  }
});

async function networkFirst(request) {
  const cache = await caches.open(PUBLIC_CACHE);
  try {
    const response = await fetch(request);
    if (response.ok) {
      await cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    const cachedResponse = await cache.match(request);

    if (cachedResponse) {
      return cachedResponse;
    }

    return new Response(
      JSON.stringify({ message: "Offline. No cached data." }),
      {
        status: 503,
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
  }
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(PUBLIC_CACHE);
  const cachedResponse = await cache.match(request);

  const networkResponse = fetch(request).then(async (response) => {
    if (response.ok) {
      await cache.put(request, response.clone());
    }

    return response;
  });

  if (cachedResponse) {
    networkResponse.catch(() => {});
    return cachedResponse;
  }

  try {
    return await networkResponse;
  } catch (error) {
    return new Response(
      JSON.stringify({ message: "Offline. No cached data." }),
      {
        status: 503,
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
  }
}
