// Vistas complementarias de la biblioteca. Se montan al entrar a cada sección.
function enlaceUtilidad(u) {
  const url=direccionFicha("probar",u.id);
  return `<a class="shortcut" href="${url}">${icon(u.icon)}${u.title}</a>`;
}
function mostrarUtilidad(u) {
  const bateria=u.id==="bateria";
  const intro=`<p>${u.desc}</p>`;
  if (u.id==="teclado") {
    probarTeclado(u.title,intro);
  } else if (u.id==="sonido") {
    probarSonido(u.title,intro);
  } else if (u.id==="pantalla") {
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
// La zona enfocada usa posiciones físicas. No se escucha el teclado fuera del recuadro.
function probarTeclado(title,intro) {
  const filas=[
    "Digit1 Digit2 Digit3 Digit4 Digit5 Digit6 Digit7 Digit8 Digit9 Digit0 Backspace",
    "KeyQ KeyW KeyE KeyR KeyT KeyY KeyU KeyI KeyO KeyP",
    "KeyA KeyS KeyD KeyF KeyG KeyH KeyJ KeyK KeyL Semicolon Enter",
    "ShiftLeft KeyZ KeyX KeyC KeyV KeyB KeyN KeyM Comma Period ShiftRight",
    "ControlLeft AltLeft Space AltRight ControlRight ArrowLeft ArrowUp ArrowDown ArrowRight"
  ];
  const etiquetas={Backspace:"⌫",Enter:"↵",Semicolon:"Ñ",Comma:",",Period:".",ShiftLeft:"⇧",ShiftRight:"⇧",
    ControlLeft:"Ctrl",ControlRight:"Ctrl",Space:"Espacio",AltLeft:"Alt",AltRight:"AltGr",
    ArrowLeft:"←",ArrowUp:"↑",ArrowDown:"↓",ArrowRight:"→"};
  show(title,intro+`<div id="keyZone" tabindex="0" role="group" aria-label="Área de prueba del teclado">
    ${filas.map(f=>`<div>${f.split(" ").map(k=>`<span data-key="${k}">${etiquetas[k]||k.replace(/^(Key|Digit)/,"")}</span>`).join("")}</div>`).join("")}
    </div><output id="keyResult" aria-live="polite"></output>
    <small>Distribución orientativa en español. El recuadro debe tener el foco. Tab y Esc permiten salir. El sistema puede reservar algunas teclas. No escribas contraseñas.</small>
    <div class="row"><button class="btn" id="resetKeys">Reiniciar prueba</button></div>`,"keyboard-test");
  const zona=$("#keyZone"), resultado=$("#keyResult");
  const teclas=new Map($$("[data-key]").map(n=>[n.dataset.key,n]));
  const vistas=new Set(), activas=new Set();
  function estado(){
    resultado.textContent=activas.size?
      [...activas].map(c=>teclas.get(c)?.textContent||c).join(" + "):
      vistas.size===1?"1 tecla detectada":vistas.size?vistas.size+" teclas distintas detectadas":"Presioná una tecla para comenzar";
  }
  zona.onkeydown=e=>{
    if (["Tab","Escape"].includes(e.key) || e.metaKey || e.ctrlKey && !e.code.startsWith("Control")) return;
    if(!e.code||e.code==="Unidentified") {
      resultado.textContent="Esta tecla no informa su posición física.";
      return;
    }
    e.preventDefault();
    if(e.repeat) return;
    activas.add(e.code);
    vistas.add(e.code);
    teclas.get(e.code)?.classList.add("seen","pressed");
    estado();
  };
  zona.onkeyup=e=>{
    activas.delete(e.code);
    teclas.get(e.code)?.classList.remove("pressed");
    estado();
  };
  zona.onblur=()=>{
    activas.clear();
    for(const n of teclas.values()) n.classList.remove("pressed");
    resultado.textContent="Tocá el recuadro para continuar";
  };
  zona.onfocus=estado;
  $("#resetKeys").onclick=()=>{
    vistas.clear();
    for(const n of teclas.values()) n.className="";
    zona.focus();
  };
  zona.focus();
}
function probarSonido(title,intro) {
  show(title,intro+`<p>Empezá con el volumen bajo. Elegí el canal que querés escuchar.</p>
    <div class="row stereo"><button class="btn" data-pan="-1">${icon("arrow-left")} Izquierdo</button>
    <button class="btn" data-pan="1">Derecho ${icon("arrow-right")}</button></div>
    <output id="audioResult" aria-live="polite">Listo para probar</output>
    <small>Si suenan ambos lados, comprobá que el audio mono esté desactivado y revisá la salida seleccionada.</small>
    <a class="text-btn" href="${direccionFicha("guia","audio")}">Guía de audio ${icon("arrow-right")}</a>`);
  const botones=$$(".stereo button"), info=$("#audioResult");
  let contexto;
  modal.addEventListener("close",()=>{contexto?.close();},{once:true});
  for (const b of botones) b.onclick=async()=>{
    for(const btn of botones) btn.disabled=true;
    try {
      contexto??=new AudioContext();
      await contexto.resume();
      if(!info.isConnected) return;
      const tono=contexto.createOscillator(), volumen=contexto.createGain(), canal=contexto.createStereoPanner();
      const t=contexto.currentTime;
      canal.pan.value=Number(b.dataset.pan);
      tono.frequency.value=440;
      volumen.gain.setValueAtTime(0,t);
      volumen.gain.linearRampToValueAtTime(.07,t+.04);
      volumen.gain.setValueAtTime(.07,t+.55);
      volumen.gain.linearRampToValueAtTime(0,t+.63);
      tono.connect(volumen).connect(canal).connect(contexto.destination);
      info.textContent="Reproduciendo · "+b.textContent.trim();
      tono.onended=()=>{
        info.textContent="Último canal · "+b.textContent.trim();
        for(const btn of botones) btn.disabled=false;
      };
      tono.start(t);
      tono.stop(t+.65);
    } catch {
      info.textContent="No se pudo reproducir el tono. Revisá la salida de audio y los permisos del navegador.";
      for(const btn of botones) btn.disabled=false;
    }
  };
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
    <div class="row"><a href="${direccionFicha("guia",t.guide)}" class="text-btn">Ver guía ${icon("arrow-right")}</a>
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
