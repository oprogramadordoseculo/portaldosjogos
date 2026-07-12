/* ══════════════════════════════════════════
   ArcadeZone — Service Worker v2
   Cache First para assets, Network First
   para páginas de jogos.
══════════════════════════════════════════ */

const CACHE_NAME = "arcadezone-v2";
const BASE = "/portaldosjogos";

// Shell do portal — o que fica sempre em cache
const SHELL_ASSETS = [
  BASE + "/",
  BASE + "/index.html",
  BASE + "/manifest.json",
  BASE + "/icons/icon-192.png",
  BASE + "/icons/icon-512.png"
];

/* ── Instalação ── */
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      cache.addAll(SHELL_ASSETS).catch(() => {})
    )
  );
  self.skipWaiting();
});

/* ── Ativação: limpa caches velhos ── */
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

/* ── Fetch ── */
self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);

  // Deixa AdSense e analytics passarem sem interceptar
  if (
    url.hostname.includes("googlesyndication") ||
    url.hostname.includes("googletagmanager") ||
    url.hostname.includes("google-analytics") ||
    url.hostname.includes("gstatic.com")
  ) return;

  // Assets estáticos: Cache First
  const dest = event.request.destination;
  if (dest === "style" || dest === "script" || dest === "font" || dest === "image") {
    event.respondWith(
      caches.match(event.request).then(cached => {
        if (cached) return cached;
        return fetch(event.request).then(res => {
          if (!res || res.status !== 200) return res;
          caches.open(CACHE_NAME).then(c => c.put(event.request, res.clone()));
          return res;
        }).catch(() => {});
      })
    );
    return;
  }

  // Páginas e jogos: Network First com fallback no cache
  event.respondWith(
    fetch(event.request)
      .then(res => {
        if (!res || res.status !== 200) return res;
        caches.open(CACHE_NAME).then(c => c.put(event.request, res.clone()));
        return res;
      })
      .catch(() => caches.match(event.request)
                  .then(cached => cached || caches.match(BASE + "/index.html")))
  );
});
