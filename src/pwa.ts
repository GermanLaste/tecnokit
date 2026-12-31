// La aplicación aporta el menú y el cuadro de diálogo accesible.
declare function menu(open: boolean): void;
declare function show(title: string, html: string): void;

interface SolicitudInstalacion extends Event {
  prompt(): Promise<{outcome:"accepted" | "dismissed"}>;
}
type EstadoCopia = "pendiente" | "lista" | "error" | "actualizacion";

(() => {
  const boton = document.querySelector<HTMLButtonElement>("#pwaOpen");
  const aviso = document.querySelector<HTMLElement>("#pwaStatus");
  if (!boton || !aviso) return;
  function conexion() {
    if (aviso) aviso.hidden = navigator.onLine;
  }
  window.addEventListener("offline", conexion);
  window.addEventListener("online", conexion);
  conexion();

  // En una PC ajena evitamos instalar o preparar una nueva copia.
  if (new URLSearchParams(location.search).has("cliente")) return;

  const independiente = matchMedia("(display-mode: standalone)");
  const textos: Record<EstadoCopia,string> = {
    pendiente:"Preparando las guías y herramientas para usarlas sin conexión…",
    lista:"Listo para usar sin conexión. Podés cerrar y volver a abrir TecnoKit.",
    error:"No se pudo preparar la copia sin conexión. Comprobá Internet y el espacio disponible y volvé a abrir la página.",
    actualizacion:"Hay una actualización lista. Copiá tus notas y cerrá todas las ventanas de TecnoKit para aplicarla."
  };
  let estado: EstadoCopia = "pendiente";
  let solicitud: SolicitudInstalacion | undefined;
  let instalada = independiente.matches;

  function actualizar() {
    if (!boton) return;
    boton.hidden = false;
    boton.textContent = instalada ? "Uso sin conexión" : "Instalar TecnoKit";
    const estadoVisible = document.querySelector("#pwaCopy");
    if (estadoVisible) estadoVisible.textContent = textos[estado];
    const instalar = document.querySelector<HTMLButtonElement>("#pwaInstall");
    const ayuda = document.querySelector<HTMLElement>("#pwaHelp");
    if (instalar) instalar.hidden = !solicitud || instalada;
    if (ayuda) ayuda.hidden = !!solicitud || instalada;
  }
  function cambiar(valor: EstadoCopia) {
    estado = valor;
    actualizar();
  }

  boton.onclick = () => {
    menu(false);
    show(instalada ? "TecnoKit sin conexión" : "Instalar TecnoKit",`
      <p id="pwaCopy" role="status"></p>
      <button class="btn primary" id="pwaInstall" hidden>Instalar en este equipo</button>
      <p id="pwaHelp" hidden>En Chrome o Edge, buscá la opción de instalar en el menú del navegador. En iPhone o iPad, usá Compartir y elegí Agregar a inicio.</p>
      <h3>Qué funciona sin Internet</h3>
      <p>El buscador, las guías, las fichas, los scripts y las pruebas locales. Las descargas externas, las mediciones de red y el foro necesitan conexión.</p>
      <small>La copia incluye solo archivos públicos. Las notas de revisión se borran al recargar o cerrar.</small>`);
    const instalar = document.querySelector<HTMLButtonElement>("#pwaInstall")!;
    instalar.onclick = async () => {
      if (!solicitud) return;
      const actual = solicitud;
      solicitud = undefined;
      instalar.disabled = true;
      try {
        const respuesta = await actual.prompt();
        if (respuesta.outcome === "accepted") instalada = true;
      } catch {
        // Si el navegador cancela la instalación, queda disponible la ayuda manual.
      } finally {
        instalar.disabled = false;
        actualizar();
      }
    };
    actualizar();
  };

  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    solicitud = event as SolicitudInstalacion;
    actualizar();
  });
  window.addEventListener("appinstalled", () => {
    instalada = true;
    solicitud = undefined;
    actualizar();
  });

  if (!("serviceWorker" in navigator) || !window.isSecureContext) {
    cambiar("error");
    return;
  }
  actualizar();
  navigator.serviceWorker.register("/sw.js", {updateViaCache:"none"}).then(registro => {
    const observar = () => {
      const tarea = registro.installing;
      if (!tarea) return;
      tarea.addEventListener("statechange", () => {
        if (tarea.state === "redundant" && !registro.active) cambiar("error");
        if (tarea.state === "installed" && registro.active) cambiar("actualizacion");
        if (tarea.state === "activated") cambiar("lista");
      });
    };
    registro.addEventListener("updatefound", observar);
    observar();
    if (registro.waiting && registro.active) cambiar("actualizacion");
    else if (registro.active) cambiar("lista");
    else if (!registro.installing && !registro.waiting) cambiar("error");
    navigator.serviceWorker.ready.then(() => {
      if (estado !== "actualizacion") cambiar("lista");
    });
  }).catch(() => cambiar("error"));
})();
