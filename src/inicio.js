// Acciones del taller. La revisión solo vive en memoria durante esta visita.
pictos.keyboard='<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M8 15h8"/>';
pictos.sound='<path d="M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q7 7 0 14"/>';
const destacados=()=>[
  ["rufus",trad("Creá un USB de instalación.","Create a bootable USB drive.")],
  ["crystal",trad("Consultá la salud de un HDD o SSD.","Check the health of an HDD or SSD.")],
  ["cpuz",trad("Identificá el procesador, la placa y la RAM.","Identify the CPU, motherboard and RAM.")],
  ["win11",trad("Prepará un USB o una ISO de Windows.","Prepare a Windows USB drive or ISO.")],
  ["hiren",trad("Arrancá desde USB para rescatar datos.","Boot from USB to recover data.")],
  ["7zip",trad("Creá ZIP y 7z, y extraé archivos RAR.","Create ZIP and 7z archives and extract RAR files.")],
];
const revision=new Map();
const controles=()=>[["teclado",trad("Teclado","Keyboard")],["pantalla",trad("Pantalla","Display")],["mouse","Mouse"],["sonido",trad("Sonido","Sound")],["bateria",trad("Batería","Battery")],["red","Internet"],["crystal",trad("Disco · SMART","Drive · SMART")]];
const estadosRevision=()=>({"":trad("Sin probar","Untested"),ok:trad("Bien","Pass"),issue:trad("Revisar","Check"),skip:trad("No aplica","N/A")});
let revisando=false, observacion="";

function recursosInicio() {
  const ids=new Set([...state.favorites,...state.custom.map(r=>r.id)]);
  const guardados=ids.size>0;
  const items=guardados?[...ids].slice(0,6).map(id=>[id]):destacados();
  $("#heading").textContent=guardados?trad("A mano","Quick access"):trad("Herramientas esenciales","Essential tools");
  return items.map(([id,resumen])=>card(get(id),{compacta:true,resumen})).join("");
}
function panelInicio() {
  if(!revisando) return "";
  return `<section id="review"><div class="section-head"><h2>${trad("Revisión de PC","PC checkup")}</h2>
      <button class="text-btn" data-do="toggleReview">${trad("Cerrar","Close")} ${icon("x")}</button></div>
    <div class="checks">${controles().map(([id,name])=>`<div>
      ${id==="crystal"?`<button data-do="details" data-id="crystal">${name}</button>`:
        `<a href="${id==="red"?direccionFicha("guia","wifi"):direccionFicha("probar",id)}">${name}</a>`}
      <select aria-label="${trad("Resultado de","Result for")} ${name}" data-check="${id}" class="${revision.get(id)||""}">
        ${Object.entries(estadosRevision()).map(([value,label])=>
          `<option value="${value}" ${revision.get(id)===value?"selected":""}>${label}</option>`).join("")}
      </select></div>`).join("")}
      <label for="reviewNote">${trad("Observaciones","Notes")}</label>
      <textarea id="reviewNote" rows="2" maxlength="350" autocomplete="off" placeholder="${trad("Anotá la falla sin datos del cliente","Describe the issue without client details")}">${escapeHTML(observacion)}</textarea>
      <div class="review-buttons"><button data-do="clearReview" class="text-btn">${trad("Limpiar","Clear")}</button>
      <button class="btn primary" data-do="copyReview">${icon("copy")} ${trad("Copiar resumen","Copy summary")}</button></div>
    </div><small>${trad("Solo en esta pestaña. Se borra al recargar.","Only in this tab. Reloading clears the checkup.")}</small></section>`;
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
    const lines=controles().map(([id,name])=>name+" · "+estadosRevision()[revision.get(id)||""]);
    if(observacion.trim()) lines.push(trad("Observaciones · ","Notes · ")+observacion.trim());
    copyLink([trad("TecnoKit · Revisión de PC","TecnoKit · PC checkup"),...lines].join("\n"),btn);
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
  modal.insertAdjacentHTML("beforeend",`<div class="mark-check"><small>${trad("Registrar en la revisión de PC","Record in the PC checkup")}</small>
    <div class="row">${["ok","issue","skip"].map(value=>`<button class="btn" data-do="markCheck" data-control="${id}" data-value="${value}">${estadosRevision()[value]}</button>`).join("")}</div></div>`);
}
function botonRevision() {
  const avance=revision.size?" · "+revision.size+"/"+controles().length:"";
  return icon("clipboard-list")+`<span>${trad("Revisar","Check")}<span class="equipo"> ${trad("equipo","PC")}</span>${avance}</span>`;
}
