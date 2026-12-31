// preparar-web.js agrega la versión y la lista cerrada de archivos públicos.
declare const VERSION: string;
declare const ARCHIVOS: readonly string[];
const worker = self as unknown as ServiceWorkerGlobalScope;
const prefijo = "tecnokit-publico-";
const cacheActual = prefijo + VERSION;
const rutas = new Set(ARCHIVOS);

worker.addEventListener("install", event => {
  // Una actualización incompleta no reemplaza la copia anterior.
  event.waitUntil((async () => {
    const cache = await caches.open(cacheActual);
    await cache.addAll(ARCHIVOS.map(ruta => new Request(ruta, {cache:"reload", credentials:"omit"})));
  })());
});

worker.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const viejas = (await caches.keys()).filter(k => k.startsWith(prefijo) && k !== cacheActual);
    await Promise.all(viejas.map(k => caches.delete(k)));
    await worker.clients.claim();
  })());
});

worker.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || request.headers.has("range")) return;
  const url = new URL(request.url);
  if (url.origin !== worker.location.origin) return;
  const ruta = url.pathname === "/index.html" ? "/" : url.pathname;
  // La sesión ?cliente usa el mismo HTML público. Nunca guardamos consultas.
  if (!rutas.has(ruta) || (url.search && request.mode !== "navigate")) return;
  event.respondWith((async () => {
    const copia = await caches.match(ruta, {cacheName:cacheActual});
    return copia ?? fetch(request);
  })());
});
