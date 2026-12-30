// Vistas complementarias de la biblioteca. Se montan al entrar a cada sección.
function enlaceUtilidad(u) {
  return `<a class="shortcut" href="#probar/${u.id}">${icon(u.icon)}${u.title}</a>`;
}
function mostrarUtilidad(u) {
  const bateria=u.id==="bateria";
  const intro=`<p>${u.desc}</p>`;
  if (u.id==="pantalla") {
    show(u.title,intro+`<p>Usá el brillo habitual. Tocá el fondo para cambiar de color. Después del gris se cierra. Podés salir con Esc. En PC, F11 permite ocultar las barras del navegador.</p>
      <button class="btn primary" id="startPanel">Mostrar fondos</button>
      <button hidden id="colorPanel" aria-label="Siguiente color"></button>`);
    const panel=$("#colorPanel");
    const colores=["#fff","#000","#f00","#0f0","#00f","#808080"];
    let pos=0;
    $("#startPanel").onclick=()=>{
      pos=0;
      panel.hidden=false;
      modal.classList.add("testing");
      panel.style.background=colores[pos];
      panel.focus();
    };
    panel.onclick=()=>{
      if (++pos<colores.length) panel.style.background=colores[pos];
      else {
        panel.hidden=true;
        modal.classList.remove("testing");
        $("#startPanel").focus();
      }
    };
  } else if (u.id==="mouse") {
    show(u.title,intro+`<p>Hacé clics aislados y lentos dentro del recuadro. Si el contador salta de a dos, repetí en otro puerto o con otro mouse antes de atribuir la falla al botón.</p>
      <div id="mousePad">Probá aquí los botones y la rueda</div>
      <output id="mouseStats" aria-live="polite"></output><button class="btn" id="resetMouse">Poner en cero</button>`);
    const zone=$("#mousePad");
    const counts=[0,0,0], last=[null,null,null];
    function report(detail) {
      $("#mouseStats").textContent="Izquierdo "+counts[0]+" · Central "+counts[1]+" · Derecho "+counts[2]+"\n"+detail;
    }
    zone.oncontextmenu=e=>e.preventDefault();
    zone.onmousedown=e=>{
      const n=e.button;
      if (n>2) return;
      e.preventDefault();
      counts[n]++;
      report(last[n]===null?"Primera pulsación de este botón":"Intervalo del mismo botón · "+Math.round(e.timeStamp-last[n])+" ms");
      last[n]=e.timeStamp;
    };
    zone.addEventListener("wheel",e=>{
      if (e.ctrlKey || !e.deltaY) return;
      e.preventDefault();
      report(e.deltaY<0?"Desplazamiento hacia arriba ↑":"Desplazamiento hacia abajo ↓");
    },{passive:false});
    $("#resetMouse").onclick=()=>{counts.fill(0);last.fill(null);report("Sin pulsaciones");};
    report("Sin pulsaciones");
  } else {
    show(u.title,intro+`<form id="calc">
      <small>${bateria?"Usá Design Capacity y Full Charge Capacity de la misma batería, sin puntos de miles. En Windows podés generar el informe con powercfg /batteryreport.":"Usá GB decimales y una velocidad sostenida. Un megabyte equivale a ocho megabits."}</small>
      <div class="pair"><label>${bateria?"Diseño (mWh)":"Tamaño (GB)"}<input name="a" required maxlength="14" inputmode="decimal" placeholder="${bateria?"50000":"120"}"></label>
        <label>${bateria?"Carga completa (mWh)":"Velocidad"}<input name="b" required maxlength="14" inputmode="decimal" placeholder="${bateria?"38000":"80"}"></label></div>
      ${bateria?"":'<label>Unidad de velocidad<select name="unit"><option value="MB">MB/s · megabytes por segundo</option><option value="Mbps">Mbps · megabits por segundo</option></select></label>'}
      <button class="btn primary">Calcular</button><output id="value" aria-live="polite"></output>
      <small>${bateria?"Es una relación de capacidades. La autonomía real también depende de la carga de trabajo.":"La duración real puede variar por archivos pequeños, caché y otras tareas."}</small></form>`);
    const form=$("#calc");
    form.oninput=()=>$("#value").textContent="";
    form.onsubmit=e=>{
      e.preventDefault();
      const {a,b,unit}=Object.fromEntries(new FormData(form));
      $("#value").textContent=taller.calcular(u.id,a,b,unit);
    };
  }
}
// Las mediciones se transcriben a mano. No intercambiamos datos con los tests externos.
let muestrasRed={};
function panelRed() {
  return `<details id="compare">
    <summary>Comparar cable y Wi-Fi</summary>
    <p>Repetí cada prueba con el mismo servidor y ajustes. Ingresá pares de valores. Podés dejar filas vacías.</p>
    <div class="row">${external(get("meter"),false,"Ping y jitter","btn")}${external(get("packetloss"),false,"Pérdida de paquetes","btn")}</div>
    <form id="samples" autocomplete="off">
      <span></span><b>Cable</b><b>Wi-Fi</b>
      ${taller.metricas.map(([name,unit],i)=>`<span>${name} (${unit})</span>${["cable","wifi"].map(tipo=>
        `<input inputmode="decimal" maxlength="10" name="${tipo}${i}" aria-label="${name} en ${tipo==="wifi"?"Wi-Fi":"cable"} (${unit})" value="${escapeHTML(muestrasRed[tipo+i])}">`
      ).join("")}`).join("")}
    </form>
    <output id="difference" aria-live="polite"></output>
    <small>El jitter indica cuánto varía la latencia. Si solo empeora por Wi-Fi, compará cerca del router y en el puesto habitual. Repetí antes de atribuir la causa.</small>
  </details>`;
}
function activarComparacion() {
  const samples=$("#samples");
  samples.onsubmit=e=>e.preventDefault();
  samples.oninput=()=>{
    muestrasRed=Object.fromEntries(new FormData(samples));
    const {error,texto}=taller.compararRed(muestrasRed);
    $("#difference").textContent=error||texto;
  };
  samples.oninput();
}
function truco(t) {
  const r=get(t.source);
  return `<article class="tip">
    <header><span class="fallback teal">${icon(t.icon)}</span><h3>${escapeHTML(t.title)}</h3></header>
    <p>${escapeHTML(t.desc)}</p><p><b>Cómo interpretarlo</b> · ${escapeHTML(t.lectura)}</p>
    <div class="row"><a href="#guia/${t.guide}" class="text-btn">Ver guía ${icon("arrow-right")}</a>
    ${external(r,false,escapeHTML(r.title))}</div>
    <small>${escapeHTML(t.credit||"TecnoKit")}</small></article>`;
}
let foroDisponible=false;
function propuesta() {
  const web=foroDisponible && comunidad.urls.web;
  show("Proponer un aporte",`<form id="proposal">
    <small>${web?"Revisá el borrador antes de abrir GitHub. Necesitás cuenta para publicar.":"Podés copiar tu borrador local. Para publicar, consultá primero si el foro está abierto."} Omití datos de clientes, claves, números de serie y enlaces privados.</small>
    <label>Tipo<select name="tipo">${comunidad.tipos.map(t=>`<option>${t}</option>`).join("")}</select></label>
    <label>Título<input required maxlength="80" name="titulo" placeholder="Ej. Probar un pendrive de capacidad dudosa"></label>
    <label>Fuente original<input type="url" name="fuente" required maxlength="300" placeholder="https://…"></label>
    <label>Qué falla resuelve y cómo lo probaste<textarea name="uso" required maxlength="700" rows="4" placeholder="Equipo, síntoma, prueba, resultado y cuándo conviene frenar"></textarea></label>
    <label>Crédito opcional<input name="credito" maxlength="80" placeholder="Tu alias o el autor original"></label>
    <span role="alert" class="danger" id="error"></span><button class="btn primary">Preparar borrador</button>
    <div id="draft" hidden><textarea readonly aria-label="Borrador del aporte" rows="7"></textarea>
    <div class="row"><button type="button" class="btn" id="copyDraft">${icon("copy")} Copiar propuesta</button>
    ${web?'<a class="btn primary" target="_blank" rel="noopener noreferrer" id="sendDraft">Revisar en GitHub</a>':""}</div>
    <small>${web?"Al abrir GitHub, el borrador viaja en la URL. Confirmá la publicación allí.":"Nada se envió. Copialo antes de cerrar esta ventana."}</small></div>
  </form>`);
  const form=$("#proposal"),draft=$("#draft");
  form.oninput=()=>{
    draft.hidden=true;
    $("#error").textContent="";
    form.elements.fuente.required=form.elements.tipo.value==="Recurso";
  };
  form.onsubmit=e=>{
    e.preventDefault();
    try {
      const data=comunidad.preparar(Object.fromEntries(new FormData(form)));
      const str=data.title+"\n\n"+data.body;
      $("#draft textarea").value=str;
      $("#copyDraft").onclick=e=>copyLink(str,e.currentTarget);
      if (web) $("#sendDraft").href=comunidad.enlaceNuevo(web,data);
      draft.hidden=false;
      $("#draft textarea").focus();
    } catch(err) { $("#error").textContent=err.message; }
  };
}
function foro() {
  const urls=comunidad.urls;
  return `<section class="tip forum">
    <h3>Compartí lo que te funcionó</h3>
    <p>Recomendá una herramienta, explicá un caso resuelto o corregí una guía. Indicá la fuente y cómo querés aparecer en los créditos. Revisamos cada aporte antes de incorporarlo a la biblioteca.</p>
    <div class="row"><button class="btn primary" data-do="propose">${icon("plus")} Proponer un aporte</button>
      <a class="btn" href="#trucos">Ver trucos de taller</a></div></section>
    <section class="tip forum"><h3>Conversaciones</h3>
    ${!urls?"<p>El foro todavía está cerrado. Podés copiar una propuesta sin enviarla. Los recursos que guardás en tu navegador siguen siendo personales.</p>":
      `<p>Consultá los últimos temas públicos de GitHub. Pueden contener recomendaciones sin verificar. Para votar con 👍 o comentar, abrí el tema con tu cuenta.</p>
        <div class="row"><button class="btn" data-do="loadTopics">Consultar foro</button>
        <a class="text-btn" id="visitForum" ${foroDisponible?"":"hidden"} href="${urls.web}" target="_blank" rel="noopener noreferrer">Ver en GitHub ${icon("arrow-up-right")}</a>
        <select hidden id="orderTopics" aria-label="Ordenar conversaciones"><option value="new">Más recientes</option><option value="votes">Más votados</option><option value="comments">Más comentados</option></select></div>
        <div id="topics" role="status"></div>`}</section>`;
}
async function cargarTemas(btn) {
  const urls=comunidad.urls, target=$("#topics"), order=$("#orderTopics");
  if (!urls || !target) return;
  btn.disabled=true;
  const link=$("#visitForum");
  link.hidden=order.hidden=true;
  foroDisponible=false;
  target.textContent="Consultando GitHub…";
  try {
    const result=await fetch(urls.api,{credentials:"omit",signal:AbortSignal.timeout(9000)});
    if (result.status===404 || result.status===410) {
      target.textContent="El foro todavía no está abierto al público. Podés preparar y copiar un aporte sin enviarlo.";
      return;
    }
    if (!result.ok) throw Error();
    const rows=await result.json();
    const render=()=>target.innerHTML=comunidad.temas(rows,order.value).map(t=>
      `<a class="topic" href="${urls.web}/${t.number}" target="_blank" rel="noopener noreferrer">
      <strong>${escapeHTML(t.title)}</strong><small>${escapeHTML(t.author)} · ${t.closed?"Cerrado":"Abierto"} · ${t.votes} votos · ${t.comments} comentarios</small></a>`
    ).join("")||"Todavía no hay temas. Podés proponer el primero.";
    render();
    foroDisponible=true;
    link.hidden=order.hidden=false;
    order.onchange=render;
    btn.textContent="Actualizar";
  } catch {
    order.onchange=null;
    target.textContent="No pudimos leer los temas. Reintentá con conexión más tarde. Podés preparar tu borrador sin conexión.";
  } finally { btn.disabled=false; }
}
