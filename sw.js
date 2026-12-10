const CACHE_NAME = "tempo-parou-cache-v1";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./imagens/tela-inicial.webp",
  "./imagens/selecao-nivel.webp",
  "./imagens/narrativa-1.webp",
  "./imagens/narrativa-2.webp",
  "./imagens/narrativa-3.webp",
  "./imagens/narrativa-4.webp",
  "./imagens/acerto.webp",
  "./imagens/erro.webp",
  "./imagens/tempo-esgotado.webp",
  "./imagens/pista-liberada.webp",
  "./imagens/pista-bloqueada.webp",
  "./imagens/desafio-final.webp",
  "./imagens/vitoria-final.webp",
  "./imagens/derrota-final.webp",
  "./imagens/icone-192.png",
  "./imagens/icone-512.png",
  "./imagens/icone-maskable.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return (
        cached ||
        fetch(event.request)
          .then((response) => {
            if (response && response.status === 200 && response.type === "basic") {
              const copy = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
            }
            return response;
          })
          .catch(() => cached)
      );
    })
  );
});