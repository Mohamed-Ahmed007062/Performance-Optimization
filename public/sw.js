/**
 * Service Worker — Cache-First Strategy
 *
 * Performance Optimization: Offline Caching
 * - Static assets (JS, CSS, images, fonts) → Cache First
 * - Navigation requests → Network First with cache fallback
 * - API requests → Network Only
 *
 * The SW intercepts fetch requests and serves cached versions
 * when available, dramatically reducing load times on repeat visits.
 */

const CACHE_NAME = "nexaflow-v1";
const STATIC_CACHE = "nexaflow-static-v1";
const IMAGE_CACHE = "nexaflow-images-v1";

// Assets to pre-cache on SW install
const PRECACHE_URLS = ["/", "/about", "/portfolio", "/contact"];

// ── Install Event ──────────────────────────────────────────────
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => {
        console.log("[SW] Pre-caching app shell");
        return cache.addAll(PRECACHE_URLS);
      })
      .then(() => self.skipWaiting())
  );
});

// ── Activate Event ─────────────────────────────────────────────
// Clean up old caches when a new SW version activates
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames
            .filter(
              (name) =>
                name !== CACHE_NAME &&
                name !== STATIC_CACHE &&
                name !== IMAGE_CACHE
            )
            .map((name) => {
              console.log("[SW] Removing old cache:", name);
              return caches.delete(name);
            })
        );
      })
      .then(() => self.clients.claim())
  );
});

// ── Fetch Event ────────────────────────────────────────────────
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET requests
  if (request.method !== "GET") return;

  // Skip external requests
  if (url.origin !== location.origin) return;

  // ── Strategy: Cache First for Static Assets ──────────────────
  if (isStaticAsset(url.pathname)) {
    event.respondWith(
      caches.open(STATIC_CACHE).then((cache) => {
        return cache.match(request).then((cached) => {
          if (cached) return cached;

          return fetch(request).then((response) => {
            if (response.ok) {
              cache.put(request, response.clone());
            }
            return response;
          });
        });
      })
    );
    return;
  }

  // ── Strategy: Cache First for Images ─────────────────────────
  if (isImageRequest(url.pathname)) {
    event.respondWith(
      caches.open(IMAGE_CACHE).then((cache) => {
        return cache.match(request).then((cached) => {
          if (cached) return cached;

          return fetch(request).then((response) => {
            if (response.ok) {
              cache.put(request, response.clone());
            }
            return response;
          });
        });
      })
    );
    return;
  }

  // ── Strategy: Network First for Navigation ───────────────────
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(request, clone);
          });
          return response;
        })
        .catch(() => {
          return caches.match(request).then((cached) => {
            return cached || caches.match("/");
          });
        })
    );
    return;
  }
});

// ── Helper Functions ───────────────────────────────────────────
function isStaticAsset(pathname) {
  return /\.(js|css|woff2?|ttf|eot)$/i.test(pathname) ||
    pathname.startsWith("/_next/static/");
}

function isImageRequest(pathname) {
  return /\.(png|jpe?g|gif|svg|webp|avif|ico)$/i.test(pathname) ||
    pathname.startsWith("/_next/image");
}
