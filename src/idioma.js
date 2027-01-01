// Sólo se enlazan textos fijos de la plantilla antes de crear las vistas dinámicas.
// Los nombres, notas y enlaces del usuario nunca pasan por el diccionario.
const idioma = (() => {
  const titulo="TecnoKit · Herramientas y guías para técnicos de PC";
  const descripcion="Biblioteca de recursos para técnicos de PC. Buscá por síntoma, descargá herramientas y seguí guías de diagnóstico paso a paso.";
  const base={
    [titulo]:"TecnoKit · PC repair tools and guides",
    [descripcion]:"A toolkit for PC technicians. Search by symptom, download tools and follow step-by-step troubleshooting guides.",
    "Saltar al buscador":"Skip to search", "Accesos principales":"Main navigation",
    "Catálogo":"Catalog", "Descargas":"Downloads", "Pruebas":"Tests", "Guías":"Guides",
    "Revisar equipo":"Check PC", "Cambiar tema":"Switch theme", "Abrir menú":"Open menu",
    "Biblioteca":"Library", "Cerrar menú":"Close menu", "Secciones":"Sections", "Categorías":"Categories",
    "Guardar recurso":"Save resource", "Ajustes":"Settings", "Búsqueda":"Search",
    "¿Qué necesitás":"What needs", "resolver?":"fixing?",
    "Modo cliente · Los cambios se borran al recargar o cerrar.":"Client mode · Changes are cleared when you reload or close this tab.",
    "Buscar recursos o fallas":"Search resources or issues", "Buscar herramientas, fallas o categorías…":"Search tools, issues or categories…",
    "Borrar búsqueda":"Clear search", "Búsquedas sugeridas":"Suggested searches", "Teclado":"Keyboard",
    "Todos los recursos":"All resources", "Ver catálogo":"View catalog", "Código abierto":"Open source",
    "Filtros":"Filters", "Vista de resultados":"Results view", "Vista de cuadrícula":"Grid view", "Vista de lista":"List view",
    "Sistema":"System", "Todos":"All", "Arranque desde USB":"Boot from USB", "Acceso":"Access",
    "Descarga directa":"Direct download", "Sitio web":"Website", "Mis recursos":"My resources",
    "Orden":"Sort", "Predeterminado":"Default", "Nombre de A a Z":"Name A to Z", "Nombre de Z a A":"Name Z to A",
    "Limpiar filtros":"Clear filters", "Guía técnica":"Technical guide", "Creado por":"Created by",
    "German Laste en GitHub":"German Laste on GitHub", "Fuentes y uso responsable":"Sources and responsible use",
    "Volver arriba ↑":"Back to top ↑",
    "Para usar el buscador y las pruebas interactivas, activá JavaScript en tu navegador.":"Enable JavaScript in your browser to search and use interactive tests.",
    "Instalar TecnoKit":"Install TecnoKit",
    "Sin conexión · Las descargas externas, las pruebas de red y el foro necesitan Internet.":"Offline · External downloads, network tests and the forum require internet access.",
    "Buscador y herramientas de diagnóstico de TecnoKit":"TecnoKit search and diagnostic tools"
  };
  const clave="tecnokit-lang";
  function detectar() {
    if (typeof document==="undefined") return false;
    const params=new URLSearchParams(location.search);
    const elegido=params.get("lang");
    if (["es","en"].includes(elegido)) return elegido==="en";
    if (document.documentElement.lang==="en") return true;
    if (!params.has("cliente")) {
      try {
        const guardado=localStorage.getItem(clave);
        if (guardado) return guardado==="en";
      } catch { /* La biblioteca también funciona sin almacenamiento. */ }
    }
    return /^en(-|$)/i.test(navigator.language);
  }
  return {en:detectar(),base,clave,titulo,descripcion};
})();
function trad(es,en) {return idioma.en?en:es;}

function enlazarPlantilla() {
  const pares=new Map();
  for (const par of Object.entries(idioma.base)) {
    pares.set(par[0],par);
    pares.set(par[1],par);
  }
  const campos=[];
  function enlazar(nodo,propiedad) {
    const texto=nodo[propiedad];
    const par=pares.get(texto.trim());
    if (par) campos.push(()=>nodo[propiedad]=texto.replace(texto.trim(),trad(...par)));
  }
  for (const el of document.body.querySelectorAll("*")) {
    if (el.closest("#reader, #guideIndex, script, noscript") && el.id!=="reader") continue;
    for (const attr of ["title","aria-label","placeholder"]) {
      const nodo=el.getAttributeNode(attr);
      if (nodo) enlazar(nodo,"value");
    }
    for (const nodo of el.childNodes) if (nodo.nodeType===Node.TEXT_NODE) enlazar(nodo,"data");
  }
  return ()=>campos.forEach(actualizar=>actualizar());
}

// El índice es el mismo en el HTML de lectura y en la aplicación.
function indicePublico(guias,utilidades,en,escapar) {
  const t=(es,ingles)=>en?ingles:es;
  const enlace=g=>`<a href="${g.ruta}">${escapar(g.tituloWeb||g.title)}</a>`;
  const principales=["no-arranca","ssd","datos"];
  const otras=guias.filter(g=>!principales.includes(g.id));
  return `<h2 id="guideIndexTitle">${t("Guías de diagnóstico de PC","PC troubleshooting guides")}</h2>
    <p>${t("TecnoKit reúne herramientas y pruebas para técnicos de PC. Buscá una falla, elegí la próxima prueba y copiá el resultado para la orden de trabajo.","Search by symptom, choose the next test and copy the results into your work order.")}</p>
    <div>${principales.map(id=>enlace(guias.find(g=>g.id===id))).join("")}</div>
    <details><summary>${t("Ver las otras "+otras.length+" guías","View the other "+otras.length+" guides")}</summary>
      <div>${otras.map(enlace).join("")}</div>
    </details>
    <h2>${t("Pruebas y calculadoras sin instalar programas","Browser tests and calculators")}</h2>
    <div id="testIndex">${utilidades.map(enlace).join("")}</div>`;
}
// Se aplica antes de insertar CSS, scripts y contenido en los dos empaquetadores.
function plantillaEn(base) {
  const traducir=s=>Object.hasOwn(idioma.base,s.trim())?s.replace(s.trim(),idioma.base[s.trim()]):s;
  return base.replace('<html lang="es-AR">','<html lang="en">')
    .replace('name="description" content="'+idioma.descripcion+'"','name="description" content="'+idioma.base[idioma.descripcion]+'"')
    .replace(/>([^<>]+)</g,(_,s)=>">"+traducir(s)+"<")
    .replace(/(aria-label|title|placeholder)="([^"]+)"/g,(_,k,v)=>k+'="'+traducir(v)+'"');
}
if (typeof module!=="undefined") module.exports={idioma,indicePublico,plantillaEn};
