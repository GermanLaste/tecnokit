"use strict";
const {categorias, lista} = catalogo;
const {buscar, personal} = biblioteca;
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, ch =>
  ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[ch]);
const icon = name => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${pictos[name]}</svg>`;
const modal = $("#modal"), search = $("#buscar");
const storageKey = "tecnokit-v1";
const clientMode = new URLSearchParams(location.search).has("cliente");
const localFile = location.protocol === "file:";
const publicada = !localFile && !!document.body.dataset.titulo;
const tituloBiblioteca = document.body.dataset.titulo || document.title;
function direccionFicha(tipo,id) {
  if (!publicada) return "#"+tipo+"/"+id;
  const fichas=tipo==="guia"?guias:taller.utilidades;
  return fichas.find(f=>f.id===id).ruta+(clientMode?"?cliente":"");
}
function enlaceDerivacion(id) {
  const otra=guias.find(g=>g.id===id);
  return `<a class="text-btn" href="${direccionFicha("guia",id)}">${escapeHTML(otra.title)} ${icon("arrow-right")}</a>`;
}
function actualizarPagina(g) {
  const titulo = g ? (g.tituloWeb||g.title)+" · TecnoKit" : tituloBiblioteca;
  document.title = clientMode && !g ? "Modo cliente · TecnoKit" : titulo;
  if (!publicada) return;
  const ruta = g ? g.ruta : "/";
  const destino = ruta+location.search+(g?"":location.hash);
  if (location.pathname+location.search+location.hash!==destino) history.replaceState(null,"",destino);
  const url=new URL(ruta,$('link[rel="canonical"]').href).href;
  const descripcion=g ? g.caso||g.desc : document.body.dataset.descripcion;
  $('link[rel="canonical"]').href=url;
  $('meta[name="description"]').content=descripcion;
  $('meta[property="og:title"]').content=titulo;
  $('meta[property="og:description"]').content=descripcion;
  $('meta[property="og:url"]').content=url;
  $('meta[property="og:type"]').content=g?.steps?"article":"website";
  $('script[type="application/ld+json"]').textContent=JSON.stringify(datosPagina(g,url,descripcion));
}
const sections = {
  inicio:["Inicio","layout-grid"], recursos:["Catálogo","book-open"], descargas:["Descargas","download"], guias:["Guías por falla","route"],
  pruebas:["Pruebas sin instalar","activity"], trucos:["Trucos de taller","wrench"],
  comunidad:["Comunidad","share-2"], favoritos:["Favoritos","bookmark"], recientes:["Recientes","history"],
};
const state = {favorites:[], recent:[], custom:[], view:"grid", dark:false};
let page, limit = 24, timeout, activeGuide, memoryOnly = false;
const checks = new Map();
const decisionesTomadas = new Map();
let soloAbierto=false;
let subgrupo="", lecturaScroll=0;
const variantes=new Map();
const filtros=$$("#filterBox select");
function opcionesArchivo(r) {
  return descargas.disponibles(r,$("#os").value,activeGuide?"":search.value);
}
function enlacesDe(r) {
  const opciones=opcionesArchivo(r);
  const elegido=variantes.get(r.id);
  if (opciones.includes(elegido)) return elegido;
  const consulta=activeGuide?"":search.value;
  return descargas.preferida(opciones,consulta)||{url:r.url};
}

function unpack(data) {
  if (!Array.isArray(data.custom) || !Array.isArray(data.favorites)) throw Error();
  const custom = data.custom.map(item => personal(item,categorias));
  if (custom.includes(null) || new Set(custom.map(item=>item.id)).size !== custom.length) throw Error();
  const ids = new Set([...lista,...custom].map(r => r.id));
  const valid = arr => Array.isArray(arr) ? [...new Set(arr.filter(id => ids.has(id)))] : [];
  return {custom, favorites:valid(data.favorites), recent:valid(data.recent).slice(0,40)};
}
try {
  const data = !clientMode && JSON.parse(localStorage.getItem(storageKey));
  if (data) Object.assign(state, unpack(data), {dark:!!data.dark, view:data.view === "list" ? "list":"grid"});
} catch { memoryOnly = true; }

function notify(text) {
  clearTimeout(timeout);
  $("#notice").textContent = text;
  $("#notice").classList.add("visible");
  timeout = setTimeout(()=>$("#notice").classList.remove("visible"),3200);
}
function persist(message) {
  if (clientMode) {
    if (message) notify(message+" · Solo en esta sesión");
    return;
  }
  try { localStorage.setItem(storageKey, JSON.stringify(state)); memoryOnly = false; }
  catch { memoryOnly = true; }
  if (memoryOnly) notify("El navegador no permite guardar. Exportá tus cambios desde Ajustes.");
  else if (message) notify(message);
}
const get = id => state.custom.find(r=>r.id===id) || lista.find(r=>r.id===id);
function track(id) {
  state.recent = [id,...state.recent.filter(x=>x!==id)].slice(0,40);
  persist();
}
function theme() {
  document.documentElement.classList.toggle("dark",state.dark);
  const btn = $('[data-do="theme"]');
  btn.innerHTML = icon(state.dark ? "sun":"moon");
  btn.title = state.dark ? "Modo claro":"Modo oscuro";
  btn.setAttribute("aria-label",btn.title);
}
function navigation() {
  function link(id, [label, symbol]) {
    const amount = id==="descargas"?catalogo.coleccion(id).length:id==="guias"?guias.length:id==="favoritos"?state.favorites.length:id==="trucos"?taller.trucos.length:0;
    const count = amount ? `<small>${amount}</small>` : "";
    return `<a href="#${id}" ${id===(activeGuide?"guias":page)?'aria-current="page"':""}>${icon(symbol)}${label}${count}</a>`;
  }
  $("#mainNav").innerHTML = Object.entries(sections).map(([id,info])=>link(id,info)).join("");
  $("#categories").innerHTML = Object.entries(categorias).map(([id,info])=>link(id,info)).join("");
  for(const a of $$("#primaryNav a")) {
    if(a.hash==="#"+(activeGuide?"guias":page)) a.setAttribute("aria-current","page");
    else a.removeAttribute("aria-current");
  }
}

const png = ["rufus","cpuz","hiren","ventoy","7zip","testdisk"];
const brands = {
  archive:"internetarchive","archive-soft":"internetarchive",mas:"github",mint:"linuxmint",chromeos:"googlechrome",
  macos:"apple",appletest:"apple",macusb:"apple",macboot:"apple",macrecovery:"apple",
  adw:"malwarebytes",fast:"",libreoffice:"libreoffice",vlc:"vlcmediaplayer",notepad:"notepadplusplus",
  node:"nodedotjs",ddrescue:"gnu",ifixmac:"ifixit",swollen:"ifixit",cloudflare:"cloudflare",
  ltsc10:"internetarchive",ltsc11:"internetarchive","ubuntu-server":"ubuntu",
};
const windows = new Set(["win11","win10","winarm","eval","media","startup","update","reinstall","winre","activate","catalog"]);
const simbolos={
  sdio:["hard-drive-download","indigo"],unattend:["file-cog","blue"],usblog:["cable","teal"],
  rapr:["cpu","violet"],uniget:["blocks","orange"],fabs:["folder-heart","rose"],
  winutil:["terminal","indigo"],ddu:["monitor-x","rose"],pinginfo:["activity","cyan"],
  disk2vhd:["disc-3","blue"],h2testw:["usb","orange"],why11:["badge-check","teal"],
  usbtree:["usb","violet"],batteryinfo:["battery-low","teal"],latencymon:["activity","orange"],
  fastfetch:["terminal","indigo"],naps2:["printer","blue"],
  brave:["globe","orange"],ublock:["shield","rose"],"ublock-lite":["shield-check","rose"],
  qbittorrent:["download","blue"],sumatra:["file-text","amber"],localsend:["share-2","teal"],
  photorec:["archive-restore","indigo"],czkawka:["files","violet"],restic:["database","blue"],dust:["terminal","orange"],
  syncthing:["rotate-ccw","cyan"],sharex:["view","indigo"],power:["wrench","violet"],
};
const mark = (body, cls="") => `<svg aria-hidden="true" viewBox="0 0 40 40" class="art ${cls}">${body}</svg>`;
function logo(item) {
  const id = item.id;
  let body;
  if (png.includes(id)) {
    body = `<img class="pic-${id}" alt="" src="assets/marcas/${id}.png">`;
  } else if (windows.has(id)||id==="eval-ltsc"||id==="winarm") {
    body = mark('<path fill="#0786ef" d="M2 2h17v17H2zm19 0h17v17H21zM2 21h17v17H2zm19 0h17v17H21z"/>');
  } else if (id==="crystal" || id==="speed") {
    body = mark(`<rect x="2" y="1" width="36" height="38" rx="6" fill="${id==="crystal"?"#169bef":"#27a567"}"/><rect x="4" y="3" width="32" height="34" rx="5" fill="#fff" opacity=".2"/><circle cx="20" cy="18" r="12.8" fill="#e1f6ff"/><path d="m20 18-2-13q-8 1-10 9zm0 0 3 13q7-2 9-8Z" fill="#fff"/><circle cx="20" cy="18" r="4.5" fill="#2978bf"/><circle cx="20" cy="18" r="2" fill="white"/><path d="m10 34 11-11-7 13z" fill="#12386d"/><circle cx="12" cy="34" r="3" fill="#fff"/>`);
  } else if (id==="ninite") {
    body = mark('<path d="M1 7h10l18 18V7h10v26H29L11 15v18H1z" fill="#1597db"/><path d="M1 7h10v26H1z" fill="#ff9a21"/>');
  } else if (id==="hwinfo") {
    body = mark('<rect fill="#23334b" y="3" width="40" height="29" rx="5"/><rect fill="#69c6ff" x="3" y="6" width="34" height="23" rx="2"/><path fill="#2451a3" d="M3 20h34v9H3z"/><path fill="#273b53" d="M17 31h6v4h7v3H10v-3h7z"/><path stroke="white" stroke-width="2" fill="none" d="M5 19h8l4-9 6 14 3-8 2 3h7"/>');
  } else if (marcas[brands[id] || id]) {
    const [hex,path] = marcas[brands[id] || id];
    const color = ["000000","666666","111111","181717","555555"].includes(hex)?"var(--ink)":"#"+hex;
    body = `<svg class="art" aria-hidden="true" viewBox="0 0 24 24" fill="${color}">${path}</svg>`;
  } else {
    const [simbolo,color]=item.script?["terminal",categorias[item.cat][2]]:simbolos[id]||categorias[item.cat].slice(1);
    body = `<span class="fallback ${color}">${icon(item.custom?"link-2":simbolo)}</span>`;
  }
  return `<span class="logo">${body}</span>`;
}
function bookmark(item) {
  const saved = state.favorites.includes(item.id);
  const title = saved ? "Quitar de favoritos":"Guardar en favoritos";
  return `<button class="icon-btn bookmark" data-do="bookmark" data-id="${item.id}" title="${title}" aria-label="${title} · ${escapeHTML(item.title)}" aria-pressed="${saved}">${icon("bookmark")}</button>`;
}
function badge(item) {
  const [title,,color] = categorias[item.cat];
  return `<a class="badge ${color}" href="#${item.cat}">${title}</a>`;
}
function external(r, direct=false, label="", cls="go") {
  const archivo=enlacesDe(r);
  const url = direct?archivo.direct:archivo.url;
  const action = label || (direct?"Descargar":"Abrir sitio");
  const nombre=[action,r.title,direct?archivo.label:""].filter(Boolean).join(" · ");
  return `<a class="${cls}" href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer" data-track="${r.id}" title="${escapeHTML(action+" · "+url)}" aria-label="${escapeHTML(nombre)}">${action}${icon(direct?"download":"arrow-up-right")}</a>`;
}
function nombreFuente(r) {
  if (r.debate) return "Ver proyecto";
  if (r.url.startsWith("https://archive.org/")) return "Internet Archive";
  if (r.id==="win11"||r.id==="win10") return "Ir a Microsoft";
  return "Ver versiones";
}
function elegirArchivo(r) {
  const opciones=opcionesArchivo(r);
  if (opciones.length<2) return "";
  const actual=enlacesDe(r);
  return `<div class="variant"><select data-variant="${r.id}" aria-label="Versión de ${escapeHTML(r.title)}">
    ${opciones.map((v,i)=>`<option value="${i}" ${v===actual?"selected":""}>${escapeHTML(v.label)}</option>`).join("")}
  </select></div>`;
}
const destinos={
  unattend:"Generar XML",ddu:"Ver descargas",fabs:"Ver licencia",
  ublock:"Para Firefox","ublock-lite":"Para Chrome",winarm:"Elegir idioma",archive:"Explorar","archive-soft":"Explorar",
  macos:"Elegir versión",chromeos:"Ver requisitos",ninite:"Elegir apps",office:"Ir a Microsoft",
  hwinfo:"Ver versiones",gpuz:"Elegir servidor",occt:"Ver ediciones",memtest:"Ver versiones",
  intelcenter:"Buscar driver",catalog:"Buscar driver",kingston:"Elegir modelo",ark:"Buscar CPU",
  eizo:"Probar",meter:"Probar",packetloss:"Probar",fast:"Probar",cloudflare:"Probar",virustotal:"Analizar",
  mas:"Repositorio",f3:"Ver proyecto",iperf:"Ver proyecto",ddrescue:"Ver manual",pcpart:"Armar PC",
};
function accionExterna(r) {
  return destinos[r.id]||(r.custom?"Abrir sitio":r.cat==="drivers"&&r.id!=="rst"?"Elegir modelo":"Ver guía");
}
function accionArchivo(r) {
  const formato=enlacesDe(r).format;
  return formato?.startsWith("ISO ") && !formato.includes("ZIP")?"Descargar ISO":"Descargar";
}
function acceso(r) {
  if (r.script) return `<button class="go" data-do="details" data-id="${r.id}">Ver script ${icon("code-xml")}</button>`;
  if (enlacesDe(r).direct) return external(r,true,accionArchivo(r),"go download");
  return external(r,false,r.direct?"Otras versiones":accionExterna(r));
}
function card(item,{compacta=false,resumen}={}) {
  const {id,title,desc,url}=item;
  let fuente="",acciones="";
  if (!compacta) {
    const archivo=enlacesDe(item);
    const archivoSimple=archivo.direct && opcionesArchivo(item).length===1;
    const detalle=item.script?`<span class="file-type">PowerShell · ${item.permisos}</span>`:
      archivoSimple?`<span class="file-type">${escapeHTML(archivo.format)}</span>`:elegirArchivo(item);
    if (url.startsWith("https://archive.org/") && archivo.direct) fuente=external(item,false,"Internet Archive","text-btn");
    acciones=bookmark(item)+`<div class="card-foot">${detalle}${acceso(item)}</div>`;
  }
  return `<article class="card${compacta?" compact":""}" data-card="${id}">
    ${logo(item)}
    <div class="summary"><h3><button class="title" data-do="details" data-id="${id}">${escapeHTML(title)}</button></h3>
      <p>${escapeHTML(resumen||desc||new URL(url).hostname)}</p>${fuente}</div>
    ${acciones}
  </article>`;
}
function guideCard(g) {
  return `<a class="guide" href="${direccionFicha("guia",g.id)}"><span class="fallback blue">${icon(g.icon)}</span>
    <span><strong>${g.title}</strong><small>${escapeHTML(g.caso)}</small></span>${icon("chevron-right")}</a>`;
}
function filtrosDeSeccion() {
  const opciones=catalogo.familias[page];
  if (!opciones) return "";
  const items=[["",["Todos"]],...Object.entries(opciones)];
  const tabs=items.map(([id,[name]])=>`<a href="#${page}${id?"/"+id:""}" ${subgrupo===id?'aria-current="page"':""}>${name}</a>`);
  return `<div class="families" role="group" aria-label="Filtrar por grupo">${tabs.join("")}</div>`;
}

const red = [
  ["meter","Ping y jitter","Meter.net","activity","blue"],
  ["packetloss","Pérdida de paquetes","Packet Loss Test","wifi","teal"],
  ["cloudflare","Latencia bajo carga","Cloudflare · hasta 200 MB","gauge","violet"],
];
function accesosRed(entries) {
  return entries.map(([id,title,host,symbol,color])=>`<a class="quick" href="${get(id).url}" target="_blank" rel="noopener noreferrer" data-track="${id}">
      <span class="fallback ${color}">${icon(symbol)}</span><span>${title}<small>${host}</small></span>${icon("arrow-up-right")}</a>`).join("");
}
function pruebasRed(entries) {
  if (!entries.length) return "";
  return `<section class="network"><div class="section-head"><h2>Pruebas de red</h2>
    <a class="text-btn" href="${direccionFicha("guia","wifi")}">Guía de conexión ${icon("arrow-right")}</a></div>
    <div class="quick-row">${accesosRed(entries)}</div></section>`;
}
function catalogoPorTarea() {
  const compacta=state.view==="grid";
  const grupos=state.custom.length?[{title:"Mis recursos",ids:state.custom.map(r=>r.id)},...catalogo.grupos]:catalogo.grupos;
  let disponibles=limit,html="";
  for (const group of grupos) {
    if (disponibles<=0) break;
    const ids=group.ids.slice(0,disponibles);
    disponibles-=ids.length;
    html+=`<div class="group"><div class="section-head"><h3>${group.title}</h3>
      ${group.coleccion?`<a class="text-btn" href="#recursos/${group.coleccion}">Ver los ${catalogo.coleccion("recursos",group.coleccion).length} ${icon("arrow-right")}</a>`:""}
      ${group.guide?`<a class="text-btn" href="${direccionFicha("guia",group.guide)}">Ver guía ${icon("arrow-right")}</a>`:""}</div>
      ${group.tip?`<p>${group.tip}</p>`:""}</div>${ids.map(id=>card(get(id),{compacta})).join("")}`;
  }
  return html;
}
function results() {
  const query = search.value.trim();
  const guidesPage = page==="guias";
  const soloRecursos=!["guias","trucos","pruebas","comunidad"].includes(page);
  const buscarTodo=page==="inicio" && query;
  const {value:os}=$("#os"), {value:type}=$("#type"), {value:sort}=$("#sort");
  const filters = [os,type,sort].filter(Boolean).length;
  const inicio=page==="inicio" && !query && !filters && !soloAbierto;
  const pruebas=page==="pruebas";
  const utilidades=buscar(taller.utilidades,query);
  const tests=red.filter(([id,title])=>buscar([{...get(id),title:title+" "+get(id).title}],query).length);
  $("#library").classList.toggle("home",page==="inicio" && !revisando);
  $("#library").classList.toggle("landing",inicio && !revisando);
  $("#shortcuts").innerHTML=inicio?panelInicio():pruebas?pruebasRed(tests):"";
  refrescarRevision();
  $("#collections").innerHTML=filtrosDeSeccion();
  search.placeholder=({inicio:"Buscá una falla, prueba o programa…",sistemas:"Windows LTSC, Ubuntu, rescate…",descargas:"Buscar un instalador o una ISO…",software:"Brave, uBlock Origin, qBittorrent…",trucos:"Buscar un truco de taller…",pruebas:"Buscar pruebas o calculadoras…",guias:"Buscar una falla…"})[page]||"Buscar herramientas, fallas o categorías…";
  $(".hero .search").hidden=page==="comunidad";
  $("#catalogLink").hidden=!inicio||revisando;
  $(".actions").hidden=inicio||["comunidad","trucos","pruebas","guias"].includes(page);
  $("#type").closest("label").hidden=page==="descargas";
  $("#os").closest("label").hidden=page==="sistemas";
  $("kbd").hidden = !!search.value;
  $('[data-do="clear"]').hidden = !search.value;
  $("#filters").hidden = $("#openCode").hidden = !soloRecursos || subgrupo==="scripts";
  $("#openCode").setAttribute("aria-pressed",soloAbierto);
  $("#filterNumber").textContent = filters || "";
  if (!soloRecursos || inicio) filtersOpen(false);
  for (const view of ["grid","list"]) {
    $(`[data-do="${view}"]`).setAttribute("aria-pressed",state.view===view);
  }
  // La frecuencia de una falla no es una versión de software ni un código de error.
  const sintoma = query.replace(/\s+cada (?:\d+|unos?|unas?) (?:segundos?|minutos?|horas?)\b/gi,"");
  const guides = buscar(guias,sintoma);
  const collection=catalogo.coleccion(page,subgrupo);
  const source = collection?[...state.custom.filter(r=>r.cat===page && !subgrupo),...collection.map(get)]:
    page==="favoritos"?state.favorites.map(get):page==="recientes"?state.recent.map(get):[...state.custom,...lista];
  const pool = source.filter(r=>r && (!soloAbierto||r.code) && (collection||!categorias[page]||r.cat===page)
    && (!os||r.os.includes(os))
    && (page!=="descargas"||opcionesArchivo(r).length)
    && (!type|| (type==="direct"?opcionesArchivo(r).length:type==="personal"?r.custom:!opcionesArchivo(r).length)));
  let items = buscar(pool, query,categorias);
  const suggest = page==="inicio" && query.length>=3 && guides.length>0 && !filters && !soloAbierto &&
    (/\s/.test(query) || !items.length || /^(wi-?fi|raw|virus|bsod|lenta?|lento|ransomware|impresora|calor)$/i.test(query));
  if (suggest && !items.length) {
    const related = new Set(guides[0].steps.flatMap(s=>s.slice(2)));
    items = pool.filter(r=>related.has(r.id));
  }
  if (sort) items.sort((a,b)=>a.title.localeCompare(b.title,"es")*(sort==="az"?1:-1));
  const tips=buscar(taller.trucos,query);
  const extras=buscarTodo && !filters && !soloAbierto ? [
    ...utilidades.map(enlaceUtilidad),
    ...(tips.length?[`<button class="shortcut" data-do="tips">${icon("wrench")}Trucos de taller (${tips.length})</button>`]:[])
  ]:[];
  const count = guidesPage?guides.length:page==="trucos"?tips.length:pruebas?utilidades.length:items.length;
  $("#heading").textContent = inicio?"Herramientas de taller":page==="inicio"?"Resultados":pruebas?"Herramientas locales":(sections[page]||categorias[page])[0];
  $("#count").hidden=inicio||page==="comunidad"||(!count && !!extras.length);
  $("#count").textContent = count;
  $("#context").innerHTML = suggest ? `<a class="suggestion" href="${direccionFicha("guia",guides[0].id)}">${icon("route")}<span>Guía por falla · <b>${guides[0].title}</b></span>${icon("arrow-right")}</a>` :
    page==="recientes" && state.recent.length ? '<button class="text-btn clear-recent" data-do="clearRecent">Borrar historial</button>':"";
  const target = $("#results");
  if (extras.length) $("#context").insertAdjacentHTML("beforeend",`<div class="row related">${extras.join("")}</div>`);
  target.className = guidesPage?"guides":inicio?"grid essentials":state.view;
  if (page==="comunidad") {
    target.className="grid special";
    target.innerHTML=foro();
  } else if (page==="trucos" || pruebas) {
    target.className="grid special";
    target.innerHTML=pruebas ? utilidades.map(u=>`<article class="tip">${enlaceUtilidad(u)}<p>${u.desc}</p></article>`).join("") : tips.map(truco).join("");
  } else if (guidesPage) target.innerHTML=guides.map(guideCard).join("");
  else if (inicio) target.innerHTML=revisando?"":recursosInicio();
  else if (page==="recursos"&&!query&&!filters&&!soloAbierto) {
    if (!subgrupo) target.innerHTML=catalogoPorTarea();
    else {
      $("#context").innerHTML=`<p class="collection-tip">${subgrupo==="scripts"
        ?"Scripts de TecnoKit para Windows PowerShell 5.1. Abrí uno para leerlo, copiarlo o bajar el archivo PS1."
        :"Abrí una herramienta para ver un caso de taller, la fuente y el hilo de la comunidad."}</p>`;
      target.innerHTML=items.map(item=>card(item,{compacta:state.view==="grid"})).join("");
    }
  }
  else target.innerHTML=items.slice(0,limit).map(item=>card(item)).join("");
  $(".toolbar").hidden=inicio && revisando || page==="pruebas" && tests.length>0 && !count;
  if (!count && page!=="comunidad" && !extras.length && !(pruebas && tests.length)) {
    const message = query||filters||soloAbierto ? "Probá con otro término o quitá los filtros." :
      page==="favoritos" ? "Usá el marcador de cada recurso para tenerlo a mano acá." : "Los recursos que abras en este navegador van a aparecer acá.";
    const ampliar=query && (page!=="inicio"||filters||soloAbierto);
    target.innerHTML = `<div class="empty">${icon("search")}<h3>${query||filters||soloAbierto?"Sin coincidencias":page==="favoritos"?"Todavía no hay favoritos":"Sin actividad reciente"}</h3><p>${message}</p>
      ${ampliar?'<button class="btn" data-do="allSearch">Buscar en todo TecnoKit</button>':'<a class="btn" href="#recursos">Ver catálogo</a>'}</div>`;
  }
  $("#more").innerHTML = !inicio && soloRecursos && count>limit?`<button class="btn" data-do="more">Mostrar más recursos ${icon("chevron-down")}</button>`:"";
}

function filtersOpen(open) {
  $("#filterBox").hidden=!open;
  $("#filters").setAttribute("aria-expanded",open);
}
function resetFilters() {
  soloAbierto=false;
  for (const select of filtros) select.selectedIndex = 0;
  limit = 24;
}
function menu(open) {
  const trigger=$("#topbar [data-do=menu]");
  $("#sidebar").classList.toggle("open",open);
  $("#overlay").hidden = !open;
  trigger.setAttribute("aria-expanded",open);
  $("#app").inert = $("#topbar").inert = open;
  if (open) $("#sidebar .brand").focus();
  else if (document.activeElement.closest("#sidebar")) trigger.focus({preventScroll:true});
}
function changePage(id,sub="") {
  activeGuide=null;
  actualizarPagina();
  $("#reader").replaceChildren();
  $("#reader").hidden=true;
  $("#library").hidden=false;
  const mantenerSistema=page==="descargas" && id===page;
  const sistema=$("#os");
  const plataforma=mantenerSistema?sistema.value:"";
  if (id==="descargas") $("#facets").append(sistema.closest("label"));
  else $("#filterBox").prepend(sistema.closest("label"));
  page = id;
  subgrupo=sub;
  menu(false);
  search.value = "";
  resetFilters();
  sistema.value=plataforma;
  filtersOpen(false);
  navigation();
  results();
  window.scrollTo(0,0);
}
function route() {
  const hash = location.hash.slice(1);
  const guide = guias.find(g=>hash ? "guia/"+g.id===hash : publicada && location.pathname===g.ruta);
  const utility = taller.utilidades.find(u=>hash ? "probar/"+u.id===hash : publicada && location.pathname===u.ruta);
  if (modal.open) modal.close();
  const wasReading=!!activeGuide;
  if (!wasReading && guide) lecturaScroll=window.scrollY;
  $("#reader").hidden=!guide;
  $("#library").hidden=!!guide;
  if (!guide) $("#reader").replaceChildren();
  activeGuide = null;
  if (utility) {
    if (!page) changePage("pruebas");
    if (publicada) actualizarPagina(utility);
    mostrarUtilidad(utility);
    controlesDePrueba(utility.id);
    modal.insertAdjacentHTML("beforeend",`<details class="uso-prueba"><summary>Cómo interpretar la prueba</summary><p>${escapeHTML(utility.uso)}</p><p>${escapeHTML(utility.lectura)}</p></details>`);
  } else if (guide) {
    if (!page) changePage("guias");
    menu(false);
    showGuide(guide);
  } else if (hash==="buscar") {
    if (page==="comunidad"||!page||wasReading) changePage("inicio");
    search.focus();
  }
  else {
    const [id,sub]=hash.split("/");
    const dest=Object.hasOwn(sections,id)||Object.hasOwn(categorias,id)?id:"inicio";
    const filter=Object.hasOwn(catalogo.familias[dest]||{},sub)?sub:"";
    if (wasReading && dest===page && filter===subgrupo) {
      actualizarPagina();
      menu(false);navigation();results();window.scrollTo(0,lecturaScroll);
    } else changePage(dest,filter);
  }
}

function show(title,html,kind="") {
  modal.className=kind;
  modal.innerHTML=`<header><h2 id="dialogTitle">${title}</h2><button class="icon-btn" data-do="close" aria-label="Cerrar" autofocus>${icon("x")}</button></header>${html}`;
  if (!modal.open) modal.showModal();
  modal.scrollTop=0;
}
function closeModal() {
  modal.close();
  if (publicada && taller.utilidades.some(u=>u.ruta===location.pathname)) {
    history.replaceState(null,"","/"+location.search+"#"+page+(subgrupo?"/"+subgrupo:""));
    actualizarPagina();
  } else if (location.hash.startsWith("#probar/")) {
    history.replaceState(null,"","#"+page+(subgrupo?"/"+subgrupo:""));
  }
}
function detalleScript(r) {
  show(logo(r)+escapeHTML(r.title),`
    <div class="tags"><span class="badge blue">PowerShell</span> ${r.permisos} · ${r.efecto}</div>
    <p>${escapeHTML(r.desc)}</p>
    <pre tabindex="0" aria-label="Código del script"><code>${escapeHTML(r.script)}</code></pre>
    <div class="row"><button class="btn primary" data-do="copyScript" data-id="${r.id}">${icon("copy")} Copiar código</button>
      <button class="btn" data-do="saveScript" data-id="${r.id}">${icon("download")} Bajar .ps1</button>${bookmark(r)}</div>
    <small>Revisá el código antes de usarlo en Windows PowerShell. TecnoKit no lo ejecuta.</small>
    <p>${escapeHTML(r.lectura)}</p>
    ${r.id==="ps-bateria"?`<a class="text-btn" href="${direccionFicha("probar","bateria")}">Calcular salud de batería</a>`:""}
    ${external(r,false,"Documentación de Microsoft","text-btn")}
  `,"script-view");
}
function details(r) {
  if (r.script) return detalleScript(r);
  const guia=r.example?.[2] && guias.find(g=>g.id===r.example[2]);
  const foro=r.debate && (r.debate.includes("reddit.com/")?"r/"+r.debate.split("/")[4]:"Technibble");
  const info = r.note || (r.cat==="drivers"?"Verificá modelo, revisión y sistema operativo antes de instalar.":"");
  const archivo=enlacesDe(r);
  const file = archivo.direct ? new URL(archivo.direct).pathname.split("/").pop() : "";
  show(logo(r)+escapeHTML(r.title),`
    <div class="tags">${badge(r)} <span>${r.os==="Windows Linux macOS"?"Windows · Linux · macOS":r.os}</span></div>
    <p>${escapeHTML(r.desc)}</p>
    ${r.example?`<h3>${escapeHTML(r.example[0])}</h3><p>${escapeHTML(r.example[1])}</p>`:""}
    ${guia?`<a class="text-btn" href="${direccionFicha("guia",guia.id)}">${icon("book-open")}${guia.title}</a>`:""}
    ${elegirArchivo(r)}
    ${r.id==="archive"?`<form id="archiveForm"><label>Buscar software en Internet Archive<input type="search" required maxlength="100" placeholder="Ej. Windows XP, MS-DOS, OS/2"></label>
      <button class="btn" type="submit">${icon("search")} Buscar en el archivo ${icon("arrow-up-right")}</button></form>`:""}
    ${info?`<div class="note">${icon("info")}<span>${escapeHTML(info)}</span></div>`:""}
    <div class="source"><small>${r.custom?"Recurso personal":"Fuente"}</small><span>${escapeHTML(new URL(r.url).hostname)}</span>
    ${foro?`<small>Caso de taller</small><a class="text-btn" href="${r.debate}" target="_blank" rel="noopener noreferrer">${escapeHTML(foro)} ${icon("arrow-up-right")}</a>`:""}
    ${r.code?`<small>Código abierto</small><a class="text-btn" href="${r.code}" target="_blank" rel="noopener noreferrer">${r.code.startsWith("https://sourceforge.net/")?"SourceForge":escapeHTML(r.code.split("/")[3])} · ${r.license} ${icon("arrow-up-right")}</a>`:""}
    ${r.credit?`<small>Aporte</small><span>${escapeHTML(r.credit)}</span>`:""}
    ${archivo.direct?`<small>${archivo.format}</small><span>${escapeHTML(file&&file.includes(".")?file:new URL(archivo.direct).hostname)}</span>`:""}</div>
    <div class="row">${external(r,false,r.direct?nombreFuente(r):accionExterna(r),"btn"+(!archivo.direct?" primary":""))}
    ${archivo.direct?external(r,true,accionArchivo(r),"btn primary"):""}
    <button data-do="copy" data-id="${r.id}" class="icon-btn btn" aria-label="Copiar enlace al sitio" title="Copiar enlace al sitio">${icon("copy")}</button>${bookmark(r)}</div>
    ${r.custom?`<div class="row manage"><button data-do="edit" class="text-btn" data-id="${r.id}">Editar</button><button data-do="delete" data-id="${r.id}" class="danger text-btn">Eliminar</button></div>`:""}
  `);
  if (r.id==="archive") $("#archiveForm").onsubmit=e=>{
    e.preventDefault();
    const term=e.target.querySelector("input").value.trim();
    if (!term) return;
    const target=new URL(r.url);
    target.searchParams.set("query","mediatype:software AND ("+term+")");
    track(r.id);
    window.open(target.href,"_blank","noopener,noreferrer");
  };
}
function editor(r) {
  const options=(entries,current)=>entries.map(([value,label])=>`<option value="${value}" ${current===value?"selected":""}>${label}</option>`).join("");
  show(r?"Editar recurso":"Agregar recurso",`<form id="editor">
    <label>Nombre<input name="title" value="${escapeHTML(r?.title)}" required maxlength="80" placeholder="Nombre de la herramienta"></label>
    <label>Enlace<input type="url" required maxlength="2048" name="url" value="${escapeHTML(r?.url)}" placeholder="https://…"></label>
    <div class="pair"><label>Categoría<select name="cat">${options(Object.entries(categorias).map(([k,[v]])=>[k,v]), r?.cat || (categorias[page]?page:"software"))}</select></label>
    <label>Sistema<select name="os">${options([["Windows Linux macOS","Multiplataforma"],["Windows","Windows"],["Linux","Linux"],["macOS","macOS"],["Arranque","Arranque desde USB"]],r?.os)}</select></label></div>
    <label>Descripción opcional<textarea name="desc" maxlength="220" rows="3" placeholder="Cuándo te sirve y qué problema resuelve">${escapeHTML(r?.desc)}</textarea></label>
    <small>${clientMode?"Modo cliente. Se pierde al recargar o cerrar.":"Solo se guarda en este navegador. Podés exportar tus recursos desde Ajustes."}</small>
    ${r?"":'<a class="text-btn" href="#comunidad">Quiero recomendarlo a la comunidad →</a>'}
    <span class="danger" id="error" role="alert"></span>
    <div class="row end"><button type="button" class="btn" data-do="close">Cancelar</button><button class="btn primary">Guardar recurso</button></div>
  </form>`);
  $("#editor").onsubmit = e => {
    e.preventDefault();
    const item = personal({...Object.fromEntries(new FormData(e.target)),id:r?.id || "local-"+Date.now().toString(36)},categorias);
    if (!item) return $("#error").textContent = "Revisá el nombre y usá un enlace HTTP o HTTPS sin credenciales.";
    if (r) state.custom[state.custom.indexOf(r)] = item;
    else state.custom.unshift(item);
    closeModal();
    if (!r) {
      history.replaceState(null,"","#inicio");
      changePage("inicio");
    } else results();
    persist("Recurso guardado");
  };
}

function recursoDeGuia(r) {
  const archivo=enlacesDe(r);
  const formato=archivo.direct && opcionesArchivo(r).length===1?`<small>${escapeHTML(archivo.format)}</small>`:"";
  return `${logo(r)}<button class="title" data-do="details" data-id="${r.id}">${r.title}</button>
    ${formato}${elegirArchivo(r)}${acceso(r)}`;
}
function showGuide(g) {
  activeGuide=g;
  navigation();
  refrescarRevision();
  $("#reader").hidden=false;
  $("#library").hidden=true;
  actualizarPagina(g);
  if (!checks.has(g.id)) checks.set(g.id,new Set());
  const marked=checks.get(g.id);
  const volver=page+(subgrupo?"/"+subgrupo:"");
  const recursos=[...new Set(g.steps.flatMap(s=>s.slice(2)))].map(get);
  const related=taller.trucos.filter(t=>t.guide===g.id);
  $("#reader").innerHTML=`<div class="reader-bar">
    <a class="text-btn" href="#${volver}">${icon("arrow-left")}${page==="guias"?"Todas las guías":"Volver"}</a>
    ${localFile?"":`<button class="btn" data-do="share">${icon("link-2")} Copiar enlace</button>`}</div>
    <div class="reading"><article class="thread">
    <header><span class="byline">${icon(g.icon)} Guías por falla</span>
      <h1 tabindex="-1">${escapeHTML(g.title)}</h1>
      <p class="case">${escapeHTML(g.caso)}</p></header>
    <div class="reply">
      <div class="author"><img src="${escapeHTML($(".brand img").src)}" alt="">${escapeHTML(g.credit||"TecnoKit")}<span>Respuesta técnica</span></div>
      <p>${escapeHTML(g.explicacion)}</p>
      <p>${escapeHTML(g.criterio)}</p>
      <h2>${escapeHTML(g.question)}</h2>
      <div class="paths">${g.choices.map(([label,next,go,stop])=>`<section class="${stop?"stop":""}">
        <h3>${escapeHTML(label)}</h3><p>${escapeHTML(next)}</p>
        ${go?enlaceDerivacion(go):""}
      </section>`).join("")}</div>
      <h2>Cómo confirmar el resultado</h2><p>${escapeHTML(g.cierre)}</p>
      <a href="#comunidad" class="text-btn">${icon("share-2")} Aportar otra solución</a>
    </div>
    <section class="worklog"><h2>Registro de trabajo</h2>
    <div class="progress"><progress max="${g.steps.length}" value="${marked.size}"></progress><span></span></div>
    <div class="diagnosis">
      <label>${escapeHTML(g.question)}<select id="answer"><option value="">Elegí lo que observaste…</option>
        ${g.choices.map(([label],i)=>`<option value="${i}">${escapeHTML(label)}</option>`).join("")}</select></label>
      <div id="nextStep" role="status"></div>
    </div>
    <div id="guideWork">${g.id==="wifi"?panelRed():""}<ol>${g.steps.map(([step,desc,...ids],i)=>`<li>
      <label><input type="checkbox" value="${i}" ${marked.has(i)?"checked":""}>${i+1}. ${step}</label>
      <p>${desc}</p><div class="row">${ids.map(id=>get(id).direct?
        `<button class="btn" data-do="details" data-id="${id}">${escapeHTML(get(id).title)} ${icon("download")}</button>`:
        external(get(id),false,escapeHTML(get(id).title),"btn")).join("")}</div>
    </li>`).join("")}</ol></div>
    <small>El resumen incluye la respuesta y los pasos marcados. Se borran al recargar.${localFile?"":" El enlace solo comparte la guía."}</small>
    <div class="row end"><button class="text-btn" data-do="restart">Reiniciar</button>
    <button class="btn primary" data-do="summary">${icon("copy")} Copiar resumen</button></div></section>
    </article>
    <aside class="reading-aside">
      <div class="tool-list"><h2>Recursos de la guía</h2>${recursos.map(r=>`<div data-tool="${r.id}">${recursoDeGuia(r)}</div>`).join("")}</div>
      ${related.length?`<div class="tool-list"><h2>Truco de taller</h2><p>${escapeHTML(related[0].desc)}</p>
        <a href="#trucos" class="text-btn">Más trucos ${icon("arrow-right")}</a></div>`:""}
    </aside></div>`;
  window.scrollTo(0,0);
  $("#reader h1").focus({preventScroll:true});
  const update = () => {
    $("progress").value = marked.size;
    $(".progress span").textContent = marked.size===g.steps.length ? "Guía completa" : marked.size+" de "+g.steps.length+" pasos";
  };
  const answer=$("#answer");
  answer.value=decisionesTomadas.get(g.id)??"";
  answer.onchange=()=>{
    const choice=g.choices[answer.value];
    if (choice) decisionesTomadas.set(g.id,answer.value);
    else decisionesTomadas.delete(g.id);
    const [,next,go,stop]=choice||[];
    $("#guideWork").hidden=$(".progress").hidden=!!stop;
    $("#nextStep").className=stop?"stop":"";
    $("#nextStep").innerHTML=next?`<strong>${stop?"Detené la prueba":"Siguiente paso"}</strong>${escapeHTML(next)}
      ${go?enlaceDerivacion(go):""}`:"";
  };
  answer.onchange();
  if (g.id==="wifi") activarComparacion();
  for (const box of $$('#reader input[type="checkbox"]')) box.onchange=()=>{
    const i=Number(box.value);
    if (box.checked) marked.add(i);
    else marked.delete(i);
    update();
  };
  update();
}

function settings() {
  show("Ajustes",`
    <h3>Modo cliente</h3>
    <p>${clientMode?"Activo. Los cambios de esta sesión se pierden al recargar o cerrar.":"Abrí una sesión temporal que no lee tus favoritos ni guarda actividad en TecnoKit. El navegador conserva su propio historial y las descargas."}</p>
    ${clientMode?"":'<a class="btn" href="?cliente#inicio" target="_blank" rel="noopener">'+icon("shield-check")+' Abrir en modo cliente</a>'}
    <h3>Datos en este navegador</h3>
    <p>${state.custom.length} recursos propios · ${state.favorites.length} favoritos · ${state.recent.length} recientes</p>
    <div class="row"><button class="btn" data-do="mine">${icon("folder-open")} Mis recursos</button>
    <button class="btn" data-do="clearRecent" ${!state.recent.length?"disabled":""}>Borrar recientes</button></div>
    <h3>Copias de seguridad</h3>
    <p>Exportá tus favoritos y enlaces propios a un archivo JSON para llevarlos a otra computadora. Al importar se suman los nuevos sin borrar los actuales.</p>
    <div class="row"><button class="btn" data-do="export">${icon("download")} Exportar</button>
    <button class="btn" data-do="import">${icon("upload")} Importar</button><input hidden type="file" accept=".json" id="inputFile"></div>
    <small id="importStatus" role="status"></small>
    <button class="text-btn" data-do="about">Fuentes y uso responsable</button>`);
  $("#inputFile").onchange=async e=>{
    const file=e.target.files[0], status=$("#importStatus");
    if (!file) return;
    try {
      if (file.size>5000000) throw Error();
      const {custom,favorites}=unpack(JSON.parse(await file.text()));
      const unique = custom.filter(r=>!get(r.id));
      state.custom.unshift(...unique);
      state.favorites=[...new Set([...state.favorites,...favorites])];
      closeModal(); persist("Copia importada"); navigation(); results();
    } catch { status.textContent="Copia no válida. Elegí un JSON de TecnoKit de hasta 5 MB."; }
    e.target.value="";
  };
}
function exportData() {
  const {custom,favorites}=state;
  guardarArchivo("tecnokit.json",JSON.stringify({custom,favorites},null,2),"application/json");
}
function guardarArchivo(nombre,contenido,tipo) {
  const link=document.createElement("a");
  link.href=URL.createObjectURL(new Blob([contenido],{type:tipo}));
  link.download=nombre;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
}
async function copyLink(value,btn) {
  try {
    await navigator.clipboard.writeText(value);
    const old=btn.innerHTML;
    btn.innerHTML=icon("check")+(btn.dataset.do==="copy"?"":" Copiado");
    setTimeout(()=>btn.innerHTML=old,1600);
  } catch {
    const destino=modal.open?modal:activeGuide?$("#reader"):$("#review");
    let input=destino.querySelector("#manualCopy");
    if (!input) {
      $("#manualCopy")?.remove();
      input=document.createElement("textarea");
      input.id="manualCopy";
      input.readOnly=true;
      input.setAttribute("aria-label","Texto para copiar");
      destino.append(input);
    }
    input.value=value;
    input.select();
  }
}

const actions = {
  ...accionesInicio,
  copyScript:(btn,r)=>copyLink(r.script,btn),
  saveScript:(_,r)=>guardarArchivo("TecnoKit-"+r.id.slice(3)+".ps1","\uFEFF"+r.script.replaceAll("\n","\r\n"),"text/plain;charset=utf-8"),
  tips:()=>{
    const query=search.value;
    history.pushState(null,"","#trucos");
    changePage("trucos");
    search.value=query;results();
  },
  propose:propuesta, loadTopics:cargarTemas,
  openCode:()=>{soloAbierto=!soloAbierto;limit=24;results();},
  grid:()=>setView("grid"), list:()=>setView("list"),
  menu:()=>menu($("#overlay").hidden),
  theme:()=>{state.dark=!state.dark;theme();persist();},
  categories:btn=>{const el=$("#categories");el.hidden=!el.hidden;btn.setAttribute("aria-expanded",!el.hidden);},
  add:()=>{menu(false);editor();}, edit:(_,r)=>editor(r),
  delete:(_,r)=>{
    show("Eliminar recurso",`<p>Se quitará «${escapeHTML(r.title)}» de la biblioteca de este navegador.</p>
    <div class="row end"><button data-do="close" class="btn">Cancelar</button><button data-do="remove" data-id="${r.id}" class="btn danger">Eliminar recurso</button></div>`);
  },
  remove:(_,r)=>{
    if (!r?.custom) return;
    state.custom=state.custom.filter(v=>v.id!==r.id);
    for (const key of ["favorites","recent"]) state[key]=state[key].filter(id=>id!==r.id);
    closeModal();persist("Recurso eliminado");navigation();results();
  },
  filters:()=>filtersOpen($("#filterBox").hidden),
  resetFilters:()=>{resetFilters();results();},
  allSearch:()=>{
    const query=search.value;
    if (page!=="inicio") history.pushState(null,"","#inicio");
    changePage("inicio");
    search.value=query;
    results();
    search.focus();
  },
  clear:()=>{search.value="";limit=24;results();search.focus();},
  up:()=>window.scrollTo(0,0),
  more:()=>{const previous=limit;limit+=24;results();$$("#results .title")[previous]?.focus({preventScroll:true});},
  bookmark:(btn,r)=>{
    const saved=state.favorites.includes(r.id);
    if(saved) state.favorites=state.favorites.filter(x=>x!==r.id);
    else state.favorites.unshift(r.id);
    persist(saved?"Quitado de favoritos":"Guardado en favoritos");
    navigation();
    if (page==="favoritos") results();
    if ($(".landing")) $("#results").innerHTML=recursosInicio();
    for (const el of $$(`.bookmark[data-id="${r.id}"]`)) {
      const focus=el===document.activeElement;
      el.outerHTML=bookmark(r);
      if(focus) $(`${modal.open?"#modal":"#results"} .bookmark[data-id="${r.id}"]`)?.focus({preventScroll:true});
    }
  },
  details:(_,r)=>details(r), close:closeModal,
  restart:()=>{
    if (activeGuide.id==="wifi") muestrasRed={};
    checks.delete(activeGuide.id);
    decisionesTomadas.delete(activeGuide.id);
    showGuide(activeGuide);
    $(".worklog").scrollIntoView();
  },
  share:btn=>copyLink(publicada ? location.origin+activeGuide.ruta :
    location.origin+location.pathname+"#guia/"+activeGuide.id,btn),
  summary:btn=>{
    const {id,title,steps}=activeGuide;
    const choice=activeGuide.choices[decisionesTomadas.get(id)];
    const lines=steps.flatMap(([step],i)=>checks.get(id).has(i)?["[Hecho] "+step]:choice?.[3]?[]:["[Pendiente] "+step]);
    const datos=id==="wifi"?taller.compararRed(muestrasRed):{};
    if (datos.error) {
      $("#compare").open=true;
      $("#difference").scrollIntoView({block:"center"});
      return;
    }
    copyLink(["TecnoKit · "+title,...(choice?[activeGuide.question,choice[0],choice[1]]:[]),
      ...(datos.texto?[datos.texto]:[]),...lines].join("\n"),btn);
  },
  copy:(btn,r)=>copyLink(enlacesDe(r).url,btn),
  settings:()=>{menu(false);settings();},
  clearRecent:()=>{
    state.recent=[];persist("Historial de TecnoKit borrado");
    results();if(modal.open) settings();
  },
  mine:()=>{closeModal(); history.replaceState(null,"","#inicio");changePage("inicio");$("#type").value="personal";filtersOpen(true);results();},
  export:exportData, import:()=>$("#inputFile").click(),
  about:()=>show("Fuentes y uso responsable",`
    <a class="text-btn" href="${$(".creator a").href}" target="_blank" rel="noopener noreferrer">TecnoKit por German Laste · GitHub ${icon("arrow-up-right")}</a>
    <p>TecnoKit reúne ${lista.length} recursos y ${guias.length} guías. Hacé clic en una ficha para consultar el origen y las alternativas de descarga.</p>
    <p>«Descargar» apunta al archivo seleccionado. Revisá el sistema y el formato antes de bajarlo. Si el enlace falla, abrí la fuente desde la ficha para buscar otra versión.</p>
    <p>Confirmá arquitectura, firma, licencia de uso profesional y autorización del titular. Hacé una copia antes de intervenir. Internet Archive incluye aportes comunitarios y MAS es un proyecto de terceros.</p>
    <p>Las marcas pertenecen a sus titulares. Tipografías Inter y Space Grotesk. Íconos de Lucide y Simple Icons.</p><a class="text-btn" href="assets/licencias/index.txt" target="_blank" rel="noopener">Créditos y licencias</a>`),
};
function setView(view) {state.view=view;persist();results();}
document.addEventListener("change",e=>{
  const select=e.target.closest("[data-variant]");
  if (!select) return;
  const id=select.dataset.variant;
  variantes.set(id,opcionesArchivo(get(id))[Number(select.value)]);
  const inModal=modal.open;
  if(!activeGuide) results();
  const tool=$(`[data-tool="${id}"]`);
  if(tool) tool.innerHTML=recursoDeGuia(get(id));
  if(inModal) details(get(id));
  $(`${inModal?"#modal":activeGuide?"#reader":"#results"} [data-variant="${id}"]`)?.focus({preventScroll:true});
});
document.addEventListener("click",e=>{
  const action=e.target.closest("[data-do]");
  if (action) return actions[action.dataset.do](action,get(action.dataset.id));
  const link=e.target.closest("a");
  if (link) {
    if (publicada && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey && !link.target &&
        link.origin===location.origin && !link.hash && [...guias,...taller.utilidades].some(g=>g.ruta===link.pathname)) {
      e.preventDefault();
      history.pushState(null,"",link.pathname+location.search);
      route();
      return;
    }
    if (link.dataset.track) {
      track(link.dataset.track);
      if (page==="recientes") setTimeout(results,0);
    } else if (link.hash && !e.ctrlKey && !e.metaKey) {
      if (link.hash==="#inicio" && !link.closest(".reader-bar")) revisando=false;
      if (modal.open) closeModal();
      if (link.hash===location.hash) route();
    }
    return;
  }
  const card=e.target.closest("[data-card]");
  if (card && !e.target.closest("select,option") && !window.getSelection().toString()) details(get(card.dataset.card));
});
document.addEventListener("keydown",e=>{
  if (modal.open) return;
  if (e.key==="Escape") {
    if (!$("#overlay").hidden) menu(false);
    else if (activeGuide) $(".reader-bar a").click();
    else if (document.activeElement===search && search.value) actions.clear();
    else filtersOpen(false);
  }
  if ((e.key.toLowerCase()==="k" && (e.ctrlKey||e.metaKey)) || (e.key==="/" && !e.ctrlKey && !e.target.closest("input,textarea,select"))) {
    e.preventDefault();menu(false);revisando=false;
    if (page!=="inicio" || activeGuide) { history.pushState(null,"","#inicio"); changePage("inicio"); }
    else { resetFilters();results(); }
    search.focus();search.select();
  }
});
modal.addEventListener("cancel",e=>{e.preventDefault();closeModal();});
modal.addEventListener("click",e=>{
  if(e.target!==modal)return;
  const b=modal.getBoundingClientRect();
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closeModal();
});
search.oninput=()=>{limit=24;variantes.clear();results();};
search.onkeydown=e=>{
  if(e.key!=="Enter" || e.isComposing || !search.value.trim()) return;
  const primero=$("#context .suggestion, #context .shortcut, #results .title, #results .guide, #results .shortcut, #results [data-do=allSearch]");
  if (primero) {e.preventDefault();primero.click();}
};
for (const select of filtros) select.onchange=()=>{limit=24;results();};
window.addEventListener(publicada?"popstate":"hashchange",route);
matchMedia("(max-width: 820px)").onchange=()=>menu(false);
for (const el of $$("[data-icon]")) el.outerHTML=icon(el.dataset.icon);
$(".creator a").insertAdjacentHTML("afterbegin",`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${marcas.github[1]}</svg>`);
if (/Mac/.test(navigator.platform)) $("kbd").textContent="⌘ K";
if (clientMode) {
  document.body.classList.add("cliente");
  if (publicada) {
    for (const link of $$('#guideIndex a, .suggested a[href^="/"]')) link.search="?cliente";
  }
}
theme();
route();
if (memoryOnly) notify("Almacenamiento no disponible. La biblioteca funciona en memoria.");
