// Acciones del taller. La revisión solo vive en memoria durante esta visita.
pictos.keyboard='<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M8 15h8"/>';
pictos.sound='<path d="M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q7 7 0 14"/>';
const pruebasInicio=[
  ["teclado","Teclado","Teclas y combinaciones","blue"],
  ["pantalla","Pantalla","Píxeles y manchas","violet"],
  ["mouse","Mouse","Botones y rueda","teal"],
  ["sonido","Sonido","Izquierda y derecha","orange"],
  ["bateria","Batería","Capacidad actual","green"],
];
const fallasInicio=["no-arranca","pc-lenta","wifi","pantalla","ssd","datos"];
const revision=new Map();
const controles=[...pruebasInicio.map(([id,label])=>[id,label]),["red","Internet"],["crystal","Disco · SMART"]];
const estadosRevision={"":"Sin probar",ok:"Bien",issue:"Revisar",skip:"No aplica"};
let revisando=false, observacion="";

function accesosGuardados() {
  const ids=[...new Set([...state.favorites,...state.custom.map(r=>r.id)])];
  if (!ids.length) return "";
  return `<div class="pins"><strong>${icon("bookmark")}A mano</strong>
    ${ids.slice(0,5).map(id=>{
      const r=get(id);
      const body=logo(r)+`<span>${escapeHTML(r.title)}</span>`;
      return r.direct?`<button data-do="details" data-id="${id}">${body}${icon("download")}</button>`:
        `<a href="${escapeHTML(r.url)}" data-track="${id}" target="_blank" rel="noopener noreferrer">${body}${icon("arrow-up-right")}</a>`;
    }).join("")}</div>`;
}
function portada() {
  const locales=pruebasInicio.map(([id,title,detail,color])=>{
    const u=taller.utilidades.find(item=>item.id===id);
    return `<a class="quick" href="#probar/${id}"><span class="fallback ${color}">${icon(u.icon)}</span>
      <span>${title}<small>${detail}</small></span></a>`;
  }).join("");
  return `<div class="launch" role="navigation" aria-label="Accesos rápidos">
      <a href="#descargas">${icon("download")}Descargas</a>
      <a href="#sistemas/windows">${icon("monitor")}Windows</a>
      <a href="#sistemas/linux">${icon("terminal")}Linux</a>
      <a href="#sistemas/testeo">${icon("usb")}Testeo y rescate</a>
      <a href="#drivers">${icon("cpu")}Drivers</a>
      <a href="#software/basicos">${icon("blocks")}Programas básicos</a>
      <button class="text-btn" data-do="toggleReview" aria-controls="review" aria-pressed="${revisando}">${botonRevision()}</button>
    </div>
    <div id="pins">${accesosGuardados()}</div>
    <div class="desk">
      <section class="network" aria-label="Pruebas rápidas">
        <div class="section-head"><h2>Pruebas rápidas</h2>
          <a class="text-btn" href="#pruebas">Ver todas ${icon("arrow-right")}</a></div>
        <div class="quick-row">${locales}${accesosRed(red)}</div>
      </section>
      <section id="review">${panelInicio()}</section>
    </div>`;
}

function panelInicio() {
  if(!revisando) return `<div class="section-head"><h2>Guías por falla</h2>
      <a class="text-btn" href="#guias">Ver todas ${icon("arrow-right")}</a></div>
    <div class="cases">${fallasInicio.map(id=>{
      const g=guias.find(item=>item.id===id);
      return `<a href="#guia/${id}">${icon(g.icon)}<span>${escapeHTML(g.title)}</span>${icon("chevron-right")}</a>`;
    }).join("")}</div>`;
  return `<div class="section-head"><h2>Revisión de PC</h2>
      <button class="text-btn" data-do="toggleReview">${icon("arrow-left")} Ver guías</button></div>
    <div class="checks">${controles.map(([id,name])=>`<div>
      ${id==="crystal"?`<button data-do="details" data-id="crystal">${name}</button>`:
        `<a href="${id==="red"?"#guia/wifi":"#probar/"+id}">${name}</a>`}
      <select aria-label="Resultado de ${name}" data-check="${id}" class="${revision.get(id)||""}">
        ${Object.entries(estadosRevision).map(([value,label])=>
          `<option value="${value}" ${revision.get(id)===value?"selected":""}>${label}</option>`).join("")}
      </select></div>`).join("")}
      <label for="reviewNote">Observaciones</label>
      <textarea id="reviewNote" rows="2" maxlength="350" autocomplete="off" placeholder="Anotá la falla sin datos del cliente">${escapeHTML(observacion)}</textarea>
      <div class="review-buttons"><button data-do="clearReview" class="text-btn">Limpiar</button>
      <button class="btn primary" data-do="copyReview">${icon("copy")} Copiar resumen</button></div>
    </div><small>Solo en esta pestaña. Se borra al recargar.</small>`;
}

function refrescarRevision() {
  $("#review").innerHTML=panelInicio();
  const btn=$(".launch [data-do=toggleReview]");
  btn.setAttribute("aria-pressed",revisando);
  btn.innerHTML=botonRevision();
}
const accionesInicio={
  markCheck:btn=>{
    registrarControl(btn.dataset.control,btn.dataset.value);
    closeModal();
  },
  toggleReview:()=>{
    revisando=!revisando;
    refrescarRevision();
    if(revisando) {
      $("#review select").focus({preventScroll:true});
      $("#review").scrollIntoView({block:"nearest"});
    } else $(".launch [data-do=toggleReview]").focus({preventScroll:true});
  },
  clearReview:()=>{revision.clear();observacion="";refrescarRevision();},
  copyReview:btn=>{
    const lines=controles.map(([id,name])=>name+" · "+estadosRevision[revision.get(id)||""]);
    if(observacion.trim()) lines.push("Observaciones · "+observacion.trim());
    copyLink(["TecnoKit · Revisión de PC",...lines].join("\n"),btn);
  }
};
document.addEventListener("input",e=>{
  if(e.target.id!=="reviewNote") return;
  observacion=e.target.value;
  $("#review #manualCopy")?.remove();
});
function registrarControl(id,value) {
  const select=$(`#review [data-check="${id}"]`);
  if(!select) return;
  if(value) revision.set(id,value);
  else revision.delete(id);
  select.value=value;
  select.className=value;
  $("#review #manualCopy")?.remove();
  $(".launch [data-do=toggleReview]").innerHTML=botonRevision();
}
document.addEventListener("change",e=>{
  if(e.target.dataset.check) registrarControl(e.target.dataset.check,e.target.value);
});
function controlesDePrueba(id) {
  if (!revisando || !$(`#review [data-check="${id}"]`)) return;
  modal.insertAdjacentHTML("beforeend",`<div class="mark-check"><small>Registrar en la revisión de PC</small>
    <div class="row">${["ok","issue","skip"].map(value=>`<button class="btn" data-do="markCheck" data-control="${id}" data-value="${value}">${estadosRevision[value]}</button>`).join("")}</div></div>`);
}
function botonRevision() {
  return icon("clipboard-list")+"Revisar equipo"+(revision.size?" · "+revision.size+"/"+controles.length:"");
}
