// Acciones del taller. La revisión solo vive en memoria durante esta visita.
pictos.keyboard='<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M8 15h8"/>';
pictos.sound='<path d="M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q7 7 0 14"/>';
const destacados=[
  ["rufus","Creá un USB de instalación."],
  ["crystal","Consultá la salud de un HDD o SSD."],
  ["cpuz","Identificá el procesador, la placa y la RAM."],
  ["win11","Prepará un USB o una ISO de Windows."],
  ["hiren","Arrancá desde USB para rescatar datos."],
  ["7zip","Creá ZIP y 7z, y extraé archivos RAR."],
];
const revision=new Map();
const controles=[["teclado","Teclado"],["pantalla","Pantalla"],["mouse","Mouse"],["sonido","Sonido"],["bateria","Batería"],["red","Internet"],["crystal","Disco · SMART"]];
const estadosRevision={"":"Sin probar",ok:"Bien",issue:"Revisar",skip:"No aplica"};
let revisando=false, observacion="";

function recursosInicio() {
  const ids=new Set([...state.favorites,...state.custom.map(r=>r.id)]);
  const guardados=ids.size>0;
  const items=guardados?[...ids].slice(0,6).map(id=>[id]):destacados;
  $("#heading").textContent=guardados?"A mano":"Herramientas esenciales";
  return items.map(([id,resumen])=>card(get(id),{compacta:true,resumen})).join("");
}
function panelInicio() {
  if(!revisando) return "";
  return `<section id="review"><div class="section-head"><h2>Revisión de PC</h2>
      <button class="text-btn" data-do="toggleReview">Cerrar ${icon("x")}</button></div>
    <div class="checks">${controles.map(([id,name])=>`<div>
      ${id==="crystal"?`<button data-do="details" data-id="crystal">${name}</button>`:
        `<a href="${id==="red"?direccionFicha("guia","wifi"):direccionFicha("probar",id)}">${name}</a>`}
      <select aria-label="Resultado de ${name}" data-check="${id}" class="${revision.get(id)||""}">
        ${Object.entries(estadosRevision).map(([value,label])=>
          `<option value="${value}" ${revision.get(id)===value?"selected":""}>${label}</option>`).join("")}
      </select></div>`).join("")}
      <label for="reviewNote">Observaciones</label>
      <textarea id="reviewNote" rows="2" maxlength="350" autocomplete="off" placeholder="Anotá la falla sin datos del cliente">${escapeHTML(observacion)}</textarea>
      <div class="review-buttons"><button data-do="clearReview" class="text-btn">Limpiar</button>
      <button class="btn primary" data-do="copyReview">${icon("copy")} Copiar resumen</button></div>
    </div><small>Solo en esta pestaña. Se borra al recargar.</small></section>`;
}

function refrescarRevision() {
  const btn=$("#reviewButton");
  btn.setAttribute("aria-expanded",!!$("#review") && !activeGuide);
  btn.innerHTML=botonRevision();
}
const accionesInicio={
  markCheck:btn=>{
    registrarControl(btn.dataset.control,btn.dataset.value);
    closeModal();
  },
  toggleReview:()=>{
    revisando=!$("#review")||!!activeGuide;
    if(page!=="inicio"||activeGuide) history.pushState(null,"","#inicio");
    changePage("inicio");
    if(revisando) {
      $("#review select").focus({preventScroll:true});
      $("#review").scrollIntoView({block:"nearest"});
    } else $("#reviewButton").focus({preventScroll:true});
  },
  clearReview:()=>{revision.clear();observacion="";results();},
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
  refrescarRevision();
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
  const avance=revision.size?" · "+revision.size+"/"+controles.length:"";
  return icon("clipboard-list")+`<span>Revisar<span class="equipo"> equipo</span>${avance}</span>`;
}
