const CACHE_NAME = 'b13ltv-painel-v1';
const urlsToCache = [
  './painel-B13LTV.html',
  './icon-192.png',
  './icon-512.png',
  './manifest.json'
];

// Instalação do Service Worker
self.addEventListener('install', (event) => {
  console.log('Service Worker instalando...');
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Cache aberto');
        return cache.addAll(urlsToCache);
      })
      .then(() => {
        console.log('✅ Todos os arquivos foram cacheados!');
      })
      .catch((error) => {
        console.error('❌ Erro ao cachear arquivos:', error);
      })
  );
  self.skipWaiting();
});

// Ativação do Service Worker
self.addEventListener('activate', (event) => {
  console.log('Service Worker ativado');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('🗑️ Removendo cache antigo:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  return self.clients.claim();
});

// Interceptar requisições
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Se encontrou no cache, retorna
        if (response) {
          return response;
        }
        // Senão, busca da rede
        return fetch(event.request);
      })
      .catch(() => {
        // Se falhar, retorna página offline (opcional)
        console.log('❌ Falha ao buscar:', event.request.url);
      })
  );
});
