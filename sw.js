/* ══════════════════════════════════════════
   ArcadeZone — Service Worker
   Estratégia: Cache First para assets,
   Network First para páginas de jogos.
══════════════════════════════════════════ */

const CACHE_NAME = "arcadezone-v1";

// Arquivos do shell do portal (ficam sempre em cache)
const SHELL_ASSETS = [
  "/",
  "/index.html",
  "/manifest.json",
  "https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&family=Inter:wght@400;500;600&display=swap"
];

/* ── Instalação: pré-cache do shell ── */
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(SHELL_ASSETS).catch(err => {
        console.warn("[SW] Falha ao cachear alguns assets:", err);
      });
    })
  );
  self.skipWaiting();
});

/* ── Ativação: limpa caches antigos ── */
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

/* ── Fetch: Cache First para assets estáticos,
         Network First para o resto ── */
self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);

  // Ignora requisições de terceiros (AdSense, analytics)
  if (
    url.hostname.includes("googlesyndication") ||
    url.hostname.includes("googletagmanager") ||
    url.hostname.includes("google-analytics")
  ) {
    return; // deixa passar sem interceptar
  }

  // Assets estáticos: Cache First
  if (
    event.request.destination === "style" ||
    event.request.destination === "script" ||
    event.request.destination === "font" ||
    event.request.destination === "image"
  ) {
    event.respondWith(
      caches.match(event.request).then(cached => {
        if (cached) return cached;
        return fetch(event.request).then(response => {
          if (!response || response.status !== 200) return response;
          const clone = response.clone();
          caches.open(CACHE_NAME).then(c => c.put(event.request, clone));
          return response;
        });
      })
    );
    return;
  }

  // Páginas / jogos: Network First com fallback
  event.respondWith(
    fetch(event.request)
      .then(response => {
        if (!response || response.status !== 200) return response;
        const clone = response.clone();
        caches.open(CACHE_NAME).then(c => c.put(event.request, clone));
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
