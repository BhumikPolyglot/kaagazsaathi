const CACHE_VERSION = "kaagazsaathi-shell-v1";
const PRECACHE_URLS = [
  "/",
  "/index.html",
  "/manifest.webmanifest",
  "/logo.jpg",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/apple-touch-icon.png",
];

// Transient in-memory handoff for Android Web Share Target (never persisted to cache/disk).
const sharedFiles = new Map();
const SHARE_TTL_MS = 60_000;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => cache.addAll(PRECACHE_URLS)),
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_VERSION)
          .map((key) => caches.delete(key)),
      ),
    ),
  );
  self.clients.claim();
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "CLAIM_SHARED_FILE" && event.ports?.[0]) {
    const token = String(event.data.token || "");
    const entry = sharedFiles.get(token);
    sharedFiles.delete(token);
    event.ports[0].postMessage({ file: entry?.file || null });
  }
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Android Web Share Target POST -> store transient reference in SW memory only and redirect.
  if (request.method === "POST" && url.pathname === "/share-target") {
    event.respondWith(
      (async () => {
        try {
          const formData = await request.formData();
          const file = formData.get("document");
          if (file && typeof file === "object" && "arrayBuffer" in file) {
            const token =
              (self.crypto?.randomUUID?.() ||
                `${Date.now()}-${Math.random().toString(36).slice(2)}`);
            const expiresAt = Date.now() + SHARE_TTL_MS;
            sharedFiles.set(token, { file, expiresAt });
            for (const [k, v] of sharedFiles.entries()) {
              if (v.expiresAt < Date.now()) sharedFiles.delete(k);
            }
            return Response.redirect(
              `/?view=try&share=${encodeURIComponent(token)}`,
              303,
            );
          }
        } catch {
          // Fall back cleanly to opening the document reader.
        }
        return Response.redirect("/?view=try", 303);
      })(),
    );
    return;
  }

  // Strictly never cache API calls or cross-origin requests.
  if (
    request.method !== "GET" ||
    url.origin !== self.location.origin ||
    url.pathname.startsWith("/api/")
  ) {
    return;
  }

  // App shell navigations: network-first with cached HTML offline fallback.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const clone = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put("/", clone));
          }
          return response;
        })
        .catch(() => caches.match("/index.html")),
    );
    return;
  }

  // Same-origin static assets (JS, CSS, icons, logo): stale-while-revalidate.
  event.respondWith(
    caches.match(request).then((cached) => {
      const fetchPromise = fetch(request)
        .then((response) => {
          if (response.ok) {
            const clone = response.clone();
            caches
              .open(CACHE_VERSION)
              .then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(() => cached);
      return cached || fetchPromise;
    }),
  );
});
