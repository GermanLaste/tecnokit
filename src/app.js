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
const sections = {
  inicio:["Recursos por tarea","layout-grid"], guias:["Guías por falla","route"],
  pruebas:["Sin instalar","activity"], trucos:["Trucos de taller","wrench"],
  comunidad:["Comunidad","share-2"], favoritos:["Favoritos","bookmark"], recientes:["Recientes","history"],
};
const state = {favorites:[], recent:[], custom:[], view:"grid", dark:false};
let page = "inicio", limit = 24, timeout, activeGuide, memoryOnly = false;
const checks = new Map();
const decisionesTomadas = new Map();
let soloAbierto=false;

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
    const amount = id==="guias"?guias.length:id==="favoritos"?state.favorites.length:id==="trucos"?taller.trucos.length:0;
    const count = amount ? `<small>${amount}</small>` : "";
    return `<a href="#${id}" ${id===page?'aria-current="page"':""}>${icon(symbol)}${label}${count}</a>`;
  }
  $("#mainNav").innerHTML = Object.entries(sections).map(([id,info])=>link(id,info)).join("");
  $("#categories").innerHTML = Object.entries(categorias).map(([id,info])=>link(id,info)).join("");
}

const png = ["rufus","cpuz","hiren","ventoy","7zip","testdisk"];
const brands = {
  archive:"internetarchive","archive-soft":"internetarchive",mas:"github",mint:"linuxmint",chromeos:"googlechrome",
  macos:"apple",appletest:"apple",macusb:"apple",macboot:"apple",macrecovery:"apple",
  adw:"malwarebytes",fast:"",libreoffice:"libreoffice",vlc:"vlcmediaplayer",notepad:"notepadplusplus",
  node:"nodedotjs",ddrescue:"gnu",ifixmac:"ifixit",swollen:"ifixit",cloudflare:"cloudflare",
};
const windows = new Set(["win11","win10","winarm","eval","media","startup","update","reinstall","winre","activate","catalog"]);
const mark = (body, cls="") => `<svg aria-hidden="true" viewBox="0 0 40 40" class="art ${cls}">${body}</svg>`;
function logo(item) {
  const id = item.id;
  let body;
  if (png.includes(id)) {
    body = `<img class="pic-${id}" alt="" src="assets/marcas/${id}.png">`;
  } else if (windows.has(id)) {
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
    body = `<span class="fallback ${categorias[item.cat][2]}">${icon(item.custom?"link-2":categorias[item.cat][1])}</span>`;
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
  const url = direct?r.direct:r.url;
  const action = label || (direct?"Descargar":"Abrir sitio");
  return `<a class="${cls}" href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer" data-track="${r.id}" title="${escapeHTML(action+" · "+url)}" aria-label="${escapeHTML(action+" · "+r.title)}">${action}${icon(direct?"download":"arrow-up-right")}</a>`;
}
function card(item) {
  const {id,title,desc,url} = item;
  return `<article class="card" data-card="${id}">
    <div class="card-head">${logo(item)}<h3><button class="title" data-do="details" data-id="${id}">${escapeHTML(title)}</button>
    ${item.code?`<a class="license" href="${item.code}" target="_blank" rel="noopener noreferrer" aria-label="Código de ${escapeHTML(title)} · ${item.license}">${icon("code-xml")}${item.license}</a>`:""}</h3></div>
    ${bookmark(item)}<p>${escapeHTML(desc || new URL(url).hostname)}</p>
    <div class="card-foot">${badge(item)}${external(item,!!item.direct)}</div>
  </article>`;
}
function guideCard(g) {
  return `<a class="guide" href="#guia/${g.id}"><span class="fallback blue">${icon(g.icon)}</span><span><strong>${g.title}</strong><small>${g.steps.length} pasos</small></span>${icon("chevron-right")}</a>`;
}

const red = [
  ["meter","Ping y jitter","Meter.net","activity","blue"],
  ["packetloss","Pérdida de paquetes","Packet Loss Test","wifi","teal"],
  ["cloudflare","Latencia bajo carga","Cloudflare · hasta 200 MB","gauge","violet"],
];
function pruebasRed(entries) {
  if (!entries.length) return "";
  return `<section class="network"><div class="section-head"><h2>Pruebas de red</h2>
    <a class="text-btn" href="#guia/wifi">Guía de conexión ${icon("arrow-right")}</a></div>
    <div class="quick-row">${entries.map(([id,title,host,symbol,color])=>`<a class="quick" href="${get(id).url}" target="_blank" rel="noopener noreferrer" data-track="${id}">
      <span class="fallback ${color}">${icon(symbol)}</span><span>${title}<small>${host}</small></span>${icon("arrow-up-right")}</a>`).join("")}</div></section>`;
}
function portada() {
  const grupos=state.custom.length?[{title:"Mis recursos",ids:state.custom.map(r=>r.id)},...catalogo.grupos]:catalogo.grupos;
  let disponibles=limit,html="";
  for (const group of grupos) {
    if (disponibles<=0) break;
    const ids=group.ids.slice(0,disponibles);
    disponibles-=ids.length;
    html+=`<div class="group"><div class="section-head"><h3>${group.title}</h3>
      ${group.guide?`<a class="text-btn" href="#guia/${group.guide}">Ver guía ${icon("arrow-right")}</a>`:""}</div>
      ${group.tip?`<p>${group.tip}</p>`:""}</div>${ids.map(id=>card(get(id))).join("")}`;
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
  $("#shortcuts").innerHTML=inicio||pruebas?pruebasRed(tests):"";
  search.placeholder=page==="trucos"?"Buscar un truco de taller…":pruebas?"Buscar pruebas o calculadoras…":guidesPage?"Buscar una falla…":"Buscar herramientas, fallas o categorías…";
  $(".hero .search").hidden=page==="comunidad";
  $(".actions").hidden=["comunidad","trucos","pruebas"].includes(page);
  $("kbd").hidden = !!search.value;
  $('[data-do="clear"]').hidden = !search.value;
  $("#filters").hidden = $("#openCode").hidden = !soloRecursos;
  $("#openCode").setAttribute("aria-pressed",soloAbierto);
  $("#filterNumber").textContent = filters || "";
  if (!soloRecursos) filtersOpen(false);
  for (const view of ["grid","list"]) {
    $(`[data-do="${view}"]`).setAttribute("aria-pressed",state.view===view);
  }
  const guides = buscar(guias,query);
  const source = page==="favoritos"?state.favorites.map(get):page==="recientes"?state.recent.map(get):[...state.custom,...lista];
  const pool = source.filter(r=>r && (!soloAbierto||r.code) && (!categorias[page]||r.cat===page) && (!os||r.os.includes(os))
    && (!type|| (type==="direct"?r.direct:type==="personal"?r.custom:!r.direct)));
  let items = buscar(pool, query,categorias);
  const suggest = page==="inicio" && query.length>=3 && guides.length>0 && !filters && !soloAbierto &&
    (/\s/.test(query) || !items.length || /^(wifi|virus|bsod|lenta?|lento|ransomware|impresora|calor)$/i.test(query));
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
  $("#heading").textContent = page==="inicio"&&!inicio?"Resultados":pruebas?"Herramientas locales":(sections[page]||categorias[page])[0];
  $("#count").hidden=page==="comunidad"||(!count && !!extras.length);
  $("#count").textContent = count;
  $("#context").innerHTML = suggest ? `<a class="suggestion" href="#guia/${guides[0].id}">${icon("route")}<span>Guía por falla · <b>${guides[0].title}</b></span>${icon("arrow-right")}</a>` :
    page==="recientes" && state.recent.length ? '<button class="text-btn clear-recent" data-do="clearRecent">Borrar historial</button>':"";
  const target = $("#results");
  if (extras.length) $("#context").insertAdjacentHTML("beforeend",`<div class="row related">${extras.join("")}</div>`);
  target.className = state.view + (guidesPage?" guides":"");
  if (page==="comunidad") {
    target.className="grid special";
    target.innerHTML=foro();
  } else if (page==="trucos" || pruebas) {
    target.className="grid special";
    target.innerHTML=pruebas ? utilidades.map(u=>`<article class="tip">${enlaceUtilidad(u)}<p>${u.desc}</p></article>`).join("") : tips.map(truco).join("");
  } else if (guidesPage) target.innerHTML=guides.map(guideCard).join("");
  else target.innerHTML=inicio?portada():items.slice(0,limit).map(card).join("");
  if (page==="pruebas" && tests.length && !count) $(".toolbar").hidden=true;
  else $(".toolbar").hidden=false;
  if (!count && page!=="comunidad" && !extras.length && !(pruebas && tests.length)) {
    const message = query||filters||soloAbierto ? "Probá con otro término o quitá los filtros." :
      page==="favoritos" ? "Usá el marcador de cada recurso para tenerlo a mano acá." : "Los recursos que abras en este navegador van a aparecer acá.";
    target.innerHTML = `<div class="empty">${icon("search")}<h3>${query||filters||soloAbierto?"Sin coincidencias":page==="favoritos"?"Todavía no hay favoritos":"Sin actividad reciente"}</h3><p>${message}</p><button class="btn" data-do="reset">Ver todos los recursos</button></div>`;
  }
  $("#more").innerHTML = soloRecursos && count>limit?`<button class="btn" data-do="more">Mostrar más recursos ${icon("chevron-down")}</button>`:"";
}

function filtersOpen(open) {
  $("#filterBox").hidden=!open;
  $("#filters").setAttribute("aria-expanded",open);
}
function resetFilters() {
  soloAbierto=false;
  for (const select of $$("#filterBox select")) select.selectedIndex = 0;
  limit = 24;
}
function menu(open) {
  $("#sidebar").classList.toggle("open",open);
  $("#overlay").hidden = !open;
  $("#mobile [data-do=menu]").setAttribute("aria-expanded",open);
  $("#app").inert = $("#mobile").inert = open;
  if (open) $("#sidebar .brand").focus();
  else if (document.activeElement.closest("#sidebar") && matchMedia("(max-width: 820px)").matches) $('#mobile [data-do=menu]').focus();
}
function changePage(id) {
  page = id;
  menu(false);
  search.value = "";
  resetFilters();
  filtersOpen(false);
  navigation();
  results();
  window.scrollTo(0,0);
}
function route() {
  const hash = location.hash.slice(1);
  const guide = guias.find(g=>"guia/"+g.id === hash);
  const utility = taller.utilidades.find(u=>"probar/"+u.id === hash);
  if (modal.open) modal.close();
  activeGuide = null;
  if (utility) {
    if (!$("#results").hasChildNodes()) changePage("pruebas");
    mostrarUtilidad(utility);
  } else if (guide) {
    if (!$("#results").hasChildNodes()) changePage("guias");
    showGuide(guide);
  } else if (hash==="buscar") {
    if (!$("#results").hasChildNodes()) changePage("inicio");
    search.focus();
  }
  else changePage(Object.hasOwn(sections,hash)||Object.hasOwn(categorias,hash)?hash:"inicio");
}

function show(title,html,kind="") {
  modal.className=kind;
  modal.innerHTML=`<header><h2 id="dialogTitle">${title}</h2><button class="icon-btn" data-do="close" aria-label="Cerrar" autofocus>${icon("x")}</button></header>${html}`;
  if (!modal.open) modal.showModal();
  modal.scrollTop=0;
}
function closeModal() {
  modal.close();
  if (activeGuide || location.hash.startsWith("#probar/")) {
    activeGuide=null;
    history.replaceState(null,"","#"+page);
  }
}
function details(r) {
  const info = r.note || (r.cat==="drivers"?"Verificá modelo, revisión y sistema operativo antes de instalar.":"");
  const file = r.direct ? new URL(r.direct).pathname.split("/").pop() : "";
  show(logo(r)+escapeHTML(r.title),`
    <div class="tags">${badge(r)} <span>${r.os==="Windows Linux macOS"?"Windows · Linux · macOS":r.os}</span></div>
    <p>${escapeHTML(r.desc)}</p>
    ${r.id==="archive"?`<form id="archiveForm"><label>Buscar software en Internet Archive<input type="search" required maxlength="100" placeholder="Ej. Windows XP, MS-DOS, OS/2"></label>
      <button class="btn" type="submit">${icon("search")} Buscar en el archivo ${icon("arrow-up-right")}</button></form>`:""}
    ${info?`<div class="note">${icon("info")}<span>${escapeHTML(info)}</span></div>`:""}
    <div class="source"><small>${r.custom?"Recurso personal":"Fuente"}</small><span>${escapeHTML(new URL(r.url).hostname)}</span>
    ${r.code?`<small>Código abierto</small><a class="text-btn" href="${r.code}" target="_blank" rel="noopener noreferrer">${escapeHTML(r.code.split("/")[3])} · ${r.license} ${icon("arrow-up-right")}</a>`:""}
    ${r.credit?`<small>Aporte</small><span>${escapeHTML(r.credit)}</span>`:""}
    ${file?`<small>Descarga directa</small><span>${escapeHTML(file)}</span>`:""}</div>
    <div class="row">${external(r,false,"Abrir sitio","btn"+(!r.direct?" primary":""))}
    ${r.direct?external(r,true,"Descargar","btn primary"):""}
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

function showGuide(g) {
  activeGuide=g;
  if (!checks.has(g.id)) checks.set(g.id,new Set());
  const marked=checks.get(g.id);
  show(g.title,`<div class="progress"><progress max="${g.steps.length}" value="${marked.size}"></progress><span></span></div>
    <div class="diagnosis">
      <label>${escapeHTML(g.question)}<select id="answer"><option value="">Elegí lo que observaste…</option>
        ${g.choices.map(([label],i)=>`<option value="${i}">${escapeHTML(label)}</option>`).join("")}</select></label>
      <div id="nextStep" role="status"></div>
    </div>
    <div id="guideWork">${g.id==="wifi"?panelRed():""}<ol>${g.steps.map(([step,desc,...ids],i)=>`<li>
      <label><input type="checkbox" value="${i}" ${marked.has(i)?"checked":""}>${i+1}. ${step}</label>
      <p>${desc}</p><div class="row">${ids.map(id=>external(get(id),false,escapeHTML(get(id).title),"btn")).join("")}</div>
    </li>`).join("")}</ol></div>
    <small>El resumen incluye la respuesta y los pasos marcados. Se borran al recargar.${localFile?"":" El enlace solo comparte la guía."}</small>
    ${g.credit?`<small>Aporte de ${escapeHTML(g.credit)}</small>`:""}
    <div class="row end"><button class="text-btn" data-do="restart">Reiniciar</button>
    <button class="btn ${localFile?"primary":""}" data-do="summary">${icon("copy")} Copiar resumen</button>
    ${localFile?"":`<button class="btn primary" data-do="share">${icon("link-2")} Copiar enlace</button>`}</div>`, "steps");
  const update = () => {
    $("progress").value = marked.size;
    $(".progress span").textContent = marked.size===g.steps.length ? "Guía completa" : marked.size+" de "+g.steps.length+" pasos";
  };
  const top = document.createElement("div");
  top.className = "guide-head";
  top.append($("#modal header"),$(".progress"));
  modal.prepend(top);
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
      ${go?`<a class="text-btn" href="#guia/${go}">${guias.find(other=>other.id===go).title} ${icon("arrow-right")}</a>`:""}`:"";
  };
  answer.onchange();
  if (g.id==="wifi") activarComparacion();
  for (const box of $$('#modal input[type="checkbox"]')) box.onchange=()=>{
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
  const link=document.createElement("a");
  link.href=URL.createObjectURL(new Blob([JSON.stringify({custom,favorites},null,2)],{type:"application/json"}));
  link.download="tecnokit.json";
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
    let input=$("#manualCopy");
    if (!input) {
      input=document.createElement("textarea");
      input.id="manualCopy";
      input.readOnly=true;
      input.setAttribute("aria-label","Texto para copiar");
      modal.append(input);
    }
    input.value=value;
    input.select();
  }
}

const actions = {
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
  reset:()=>{location.hash="inicio";changePage("inicio");},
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
  },
  share:btn=>copyLink(location.origin+location.pathname+"#guia/"+activeGuide.id,btn),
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
  copy:(btn,r)=>copyLink(r.url,btn),
  settings:()=>{menu(false);settings();},
  clearRecent:()=>{
    state.recent=[];persist("Historial de TecnoKit borrado");
    results();if(modal.open) settings();
  },
  mine:()=>{closeModal(); history.replaceState(null,"","#inicio");changePage("inicio");$("#type").value="personal";filtersOpen(true);results();},
  export:exportData, import:()=>$("#inputFile").click(),
  about:()=>show("Fuentes y uso responsable",`
    <p>TecnoKit reúne ${lista.length} recursos y ${guias.length} guías. Hacé clic en una ficha para consultar el origen y las alternativas de descarga.</p>
    <p>«Descargar» apunta a un archivo. «Abrir sitio» te lleva a la fuente para consultar la guía o elegir la versión correcta. Los enlaces pueden cambiar. Si falla una descarga, abrí el sitio desde la ficha.</p>
    <p>Confirmá arquitectura, firma, licencia de uso profesional y autorización del titular. Hacé una copia antes de intervenir. Internet Archive incluye aportes comunitarios y MAS es un proyecto de terceros.</p>
    <p>Las marcas pertenecen a sus titulares. Tipografías Inter y Space Grotesk. Íconos de Lucide y Simple Icons.</p><a class="text-btn" href="assets/licencias/index.txt" target="_blank" rel="noopener">Créditos y licencias</a>`),
};
function setView(view) {state.view=view;persist();results();}
document.addEventListener("click",e=>{
  const action=e.target.closest("[data-do]");
  if (action) return actions[action.dataset.do](action,get(action.dataset.id));
  const link=e.target.closest("a");
  if (link) {
    if (link.dataset.track) {
      track(link.dataset.track);
      if (page==="recientes") setTimeout(results,0);
    } else if (link.hash && !e.ctrlKey && !e.metaKey) {
      if (modal.open) closeModal();
      if (link.hash===location.hash) route();
    }
    return;
  }
  const card=e.target.closest("[data-card]");
  if (card && !window.getSelection().toString()) details(get(card.dataset.card));
});
document.addEventListener("keydown",e=>{
  if (modal.open) return;
  if (e.key==="Escape") {
    if (!$("#overlay").hidden) menu(false);
    else if (document.activeElement===search && search.value) actions.clear();
    else filtersOpen(false);
  }
  if ((e.key.toLowerCase()==="k" && (e.ctrlKey||e.metaKey)) || (e.key==="/" && !e.ctrlKey && e.target!==search)) {
    e.preventDefault();menu(false);
    if (page==="comunidad") { history.replaceState(null,"","#inicio"); changePage("inicio"); }
    search.focus();search.select();
  }
});
modal.addEventListener("cancel",e=>{e.preventDefault();closeModal();});
modal.addEventListener("click",e=>{
  if(e.target!==modal)return;
  const b=modal.getBoundingClientRect();
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closeModal();
});
search.oninput=()=>{limit=24;results();};
for (const select of $$("#filterBox select")) select.onchange=()=>{limit=24;results();};
window.addEventListener("hashchange",route);
matchMedia("(max-width: 820px)").onchange=()=>menu(false);
for (const el of $$("[data-icon]")) el.outerHTML=icon(el.dataset.icon);
if (/Mac/.test(navigator.platform)) $("kbd").textContent="⌘ K";
if (clientMode) {
  $(".hero p").textContent="Modo cliente · Los cambios se borran al recargar o cerrar.";
  document.title="Modo cliente · TecnoKit";
}
theme();
route();
if (memoryOnly) notify("Almacenamiento no disponible. La biblioteca funciona en memoria.");
