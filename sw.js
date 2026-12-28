const NOMBRE_CACHE = "audios-v1";

self.addEventListener("fetch", (event) => {
    const url = new URL(event.request.url);

    // Debe coincidir con el nombre del MP3
    if (!url.pathname.endsWith(".m4a")) return;

    console.log("Pasamos la condición endswith");

    event.respondWith((async () => {
        const cache = await caches.open(NOMBRE_CACHE);
        const copia = await cache.match(event.request);

        if (copia) return copia;

        const respuesta = await fetch(event.request);

        if (respuesta.ok) {
            await cache.put(event.request, respuesta.clone());
        }

        return respuesta;
    })());
});
