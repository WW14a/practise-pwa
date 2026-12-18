const CACHE_NAME = "my-pwa-v3";
const PUBLIC_CACHE = "public-api-v1";
const IMAGE_CACHE = "image-cache-v1";

const APP_FILES = ["/", "/index.html", "/offline.html", "/manifest.json"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      await Promise.allSettled(
        APP_FILES.map(async (file) => {
          const response = await fetch(file, { cache: "reload" });
          if (!response.ok) throw new Error(`Failed to cache ${file}`);
          await cache.put(file, response);
        }),
      );

      try {
        const response = await fetch("/precache.json");

        if (response.ok) {
          const files = await response.json();
          await Promise.allSettled(files.map((file) => cache.add(file)));
        }
      } catch (error) {}
    })(),
  );

  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const cacheNames = await caches.keys();

      await Promise.all(
        cacheNames.map((cacheName) => {
          if (![CACHE_NAME, PUBLIC_CACHE, IMAGE_CACHE].includes(cacheName)) {
            return caches.delete(cacheName);
          }
        }),
      );

      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== "GET") return;

  if (
    url.origin === "https://dummyjson.com" &&
    url.pathname.startsWith("/products")
  ) {
    const strategy = url.searchParams.get("_strategy");

    const upstreamUrl = new URL(url);
    upstreamUrl.searchParams.delete("_strategy");

    const upstreamRequest = new Request(upstreamUrl, request);
    const cacheKey = new Request(request.url);

    const fetchAndCache = async () => {
      const response = await fetch(upstreamRequest);

      if (response.ok) {
        const cache = await caches.open(PUBLIC_CACHE);
        await cache.put(cacheKey, response.clone());
      }

      return response;
    };

    if (strategy === "cache-first") {
      event.respondWith(cacheFirst(cacheKey, fetchAndCache, PUBLIC_CACHE));
    } else if (strategy === "network-only") {
      event.respondWith(networkOnly(upstreamRequest));
    } else if (strategy === "network-first") {
      event.respondWith(networkFirst(cacheKey, fetchAndCache, PUBLIC_CACHE));
    } else {
      event.respondWith(
        staleWhileRevalidate(cacheKey, fetchAndCache, PUBLIC_CACHE),
      );
    }

    return;
  }

  if (url.origin !== self.location.origin && request.destination === "image") {
    const isHeaderImage = url.pathname.includes("header");

    if (isHeaderImage) {
      event.respondWith(cacheFirst(request, () => fetch(request), IMAGE_CACHE));
    } else {
      event.respondWith(
        networkFirst(request, () => fetch(request), IMAGE_CACHE),
      );
    }

    return;
  }

  if (url.origin !== self.location.origin) return;

  if (url.pathname.startsWith("/images/header/")) {
    event.respondWith(cacheFirst(request, () => fetch(request), IMAGE_CACHE));
    return;
  }

  if (url.pathname.startsWith("/images/products/")) {
    event.respondWith(networkFirst(request, () => fetch(request), IMAGE_CACHE));
    return;
  }

  if (
    url.pathname.startsWith("/assets/") ||
    ["script", "style", "font"].includes(request.destination)
  ) {
    event.respondWith(cacheFirst(request, () => fetch(request), CACHE_NAME));
    return;
  }

  if (request.destination === "image") {
    event.respondWith(cacheFirst(request, () => fetch(request), IMAGE_CACHE));
    return;
  }

  if (url.pathname.startsWith("/cache-first/")) {
    event.respondWith(cacheFirst(request, () => fetch(request), PUBLIC_CACHE));
    return;
  }

  if (url.pathname.startsWith("/network-only/")) {
    event.respondWith(networkOnly(request));
    return;
  }

  if (url.pathname.startsWith("/api/products")) {
    event.respondWith(
      networkFirst(request, () => fetch(request), PUBLIC_CACHE),
    );
    return;
  }

  if (url.pathname.startsWith("/api/categories")) {
    event.respondWith(
      staleWhileRevalidate(request, () => fetch(request), PUBLIC_CACHE),
    );
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        const cachedPage =
          (await cache.match(request)) ||
          (await cache.match("/index.html")) ||
          (await cache.match("/"));

        if (cachedPage) return cachedPage;

        try {
          return await fetch(request);
        } catch (error) {
          return (await cache.match("/offline.html")) || offlineResponse();
        }
      })(),
    );
  }
});

async function cacheFirst(
  request,
  fetchRequest = () => fetch(request),
  cacheName = PUBLIC_CACHE,
) {
  const cache = await caches.open(cacheName);
  const cachedResponse = await cache.match(request);

  if (cachedResponse) return cachedResponse;

  try {
    const response = await fetchRequest();

    if (response.ok || response.type === "opaque") {
      await cache.put(request, response.clone());
    }

    return response;
  } catch (error) {
    return offlineResponse();
  }
}

async function networkFirst(
  request,
  fetchRequest = () => fetch(request),
  cacheName = PUBLIC_CACHE,
) {
  const cache = await caches.open(cacheName);

  try {
    const response = await fetchRequest();

    if (response.ok || response.type === "opaque") {
      await cache.put(request, response.clone());
    }

    return response;
  } catch (error) {
    const cachedResponse = await cache.match(request);
    return cachedResponse || offlineResponse();
  }
}

async function networkOnly(request) {
  try {
    return await fetch(request);
  } catch (error) {
    return offlineResponse();
  }
}

async function staleWhileRevalidate(
  request,
  fetchRequest = () => fetch(request),
  cacheName = PUBLIC_CACHE,
) {
  const cache = await caches.open(cacheName);
  const cachedResponse = await cache.match(request);

  const networkResponse = fetchRequest().then(async (response) => {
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
    return offlineResponse();
  }
}

function offlineResponse() {
  return new Response(
    JSON.stringify({
      message: "Offline. No cached data.",
    }),
    {
      status: 503,
      headers: {
        "Content-Type": "application/json",
      },
    },
  );
}
