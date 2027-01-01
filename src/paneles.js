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
    show(u.title,intro+`<p>${trad("Usá el brillo habitual. Tocá el fondo para cambiar de color. Después del gris se cierra. Podés salir con Esc. En PC, F11 permite ocultar las barras del navegador.","Use normal brightness. Tap the background to change colors. The test ends after gray. Press Esc to exit or F11 on a PC to hide browser bars.")}</p>
      <button class="btn primary" id="startPanel">${trad("Mostrar fondos","Show colors")}</button>
      <button hidden id="colorPanel" aria-label="${trad("Siguiente color","Next color")}"></button>`);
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
    show(u.title,intro+`<p>${trad("Hacé clics aislados y lentos dentro del recuadro. Si el contador salta de a dos, repetí en otro puerto o con otro mouse antes de atribuir la falla al botón.","Click slowly, once at a time, inside the box. If the count jumps by two, repeat on another port or with another mouse before blaming the button.")}</p>
      <div id="mousePad">${trad("Probá aquí los botones y la rueda","Test buttons and scrolling here")}</div>
      <output id="mouseStats" aria-live="polite"></output><button class="btn" id="resetMouse">${trad("Poner en cero","Reset counts")}</button>`);
    const zone=$("#mousePad");
    const counts=[0,0,0], last=[null,null,null];
    function report(detail) {
      $("#mouseStats").textContent=trad("Izquierdo ","Left ")+counts[0]+trad(" · Central "," · Middle ")+counts[1]+trad(" · Derecho "," · Right ")+counts[2]+"\n"+detail;
    }
    zone.oncontextmenu=e=>e.preventDefault();
    zone.onmousedown=e=>{
      const n=e.button;
      if (n>2) return;
      e.preventDefault();
      counts[n]++;
      report(last[n]===null?trad("Primera pulsación de este botón","First press of this button"):trad("Intervalo del mismo botón · ","Time since last press · ")+Math.round(e.timeStamp-last[n])+" ms");
      last[n]=e.timeStamp;
    };
    zone.addEventListener("wheel",e=>{
      if (e.ctrlKey || !e.deltaY) return;
      e.preventDefault();
      report(e.deltaY<0?trad("Desplazamiento hacia arriba ↑","Scrolling up ↑"):trad("Desplazamiento hacia abajo ↓","Scrolling down ↓"));
    },{passive:false});
    $("#resetMouse").onclick=()=>{counts.fill(0);last.fill(null);report(trad("Sin pulsaciones","No clicks"));};
    report(trad("Sin pulsaciones","No clicks"));
  } else {
    show(u.title,intro+`<form id="calc">
      <small>${bateria?trad("Usá Design Capacity y Full Charge Capacity de la misma batería, sin puntos de miles. En Windows podés generar el informe con powercfg /batteryreport.","Use Design Capacity and Full Charge Capacity from the same battery without thousands separators. On Windows, run powercfg /batteryreport to generate a report."):trad("Usá GB decimales y una velocidad sostenida. Un megabyte equivale a ocho megabits.","Use decimal GB and a sustained speed. One megabyte equals eight megabits.")}</small>
      <div class="pair"><label>${bateria?trad("Diseño (mWh)","Design (mWh)"):trad("Tamaño (GB)","Size (GB)")}<input name="a" required maxlength="14" inputmode="decimal" placeholder="${bateria?"50000":"120"}"></label>
        <label>${bateria?trad("Carga completa (mWh)","Full charge (mWh)"):trad("Velocidad","Speed")}<input name="b" required maxlength="14" inputmode="decimal" placeholder="${bateria?"38000":"80"}"></label></div>
      ${bateria?"":`<label>${trad("Unidad de velocidad","Speed unit")}<select name="unit"><option value="MB">${trad("MB/s · megabytes por segundo","MB/s · megabytes per second")}</option><option value="Mbps">${trad("Mbps · megabits por segundo","Mbps · megabits per second")}</option></select></label>`}
      <button class="btn primary">${trad("Calcular","Calculate")}</button><output id="value" aria-live="polite"></output>
      <small>${bateria?trad("Es una relación de capacidades. La autonomía real también depende de la carga de trabajo.","This is a capacity ratio. Actual runtime also depends on workload."):trad("La duración real puede variar por archivos pequeños, caché y otras tareas.","Small files, caching and other tasks can change the actual time.")}</small></form>`);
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
  const etiquetas={Backspace:"⌫",Enter:"↵",Semicolon:trad("Ñ",";"),Comma:",",Period:".",ShiftLeft:"⇧",ShiftRight:"⇧",
    ControlLeft:"Ctrl",ControlRight:"Ctrl",Space:trad("Espacio","Space"),AltLeft:"Alt",AltRight:trad("AltGr","Alt"),
    ArrowLeft:"←",ArrowUp:"↑",ArrowDown:"↓",ArrowRight:"→"};
  show(title,intro+`<div id="keyZone" tabindex="0" role="group" aria-label="${trad("Área de prueba del teclado","Keyboard testing area")}">
    ${filas.map(f=>`<div>${f.split(" ").map(k=>`<span data-key="${k}">${etiquetas[k]||k.replace(/^(Key|Digit)/,"")}</span>`).join("")}</div>`).join("")}
    </div><output id="keyResult" aria-live="polite"></output>
    <small>${trad("Distribución orientativa en español. El recuadro debe tener el foco. Tab y Esc permiten salir. El sistema puede reservar algunas teclas. No escribas contraseñas.","Approximate US layout. Keep the box focused. Tab or Esc exits. The system may reserve some keys. Never type passwords here.")}</small>
    <div class="row"><button class="btn" id="resetKeys">${trad("Reiniciar prueba","Reset test")}</button></div>`,"keyboard-test");
  const zona=$("#keyZone"), resultado=$("#keyResult");
  const teclas=new Map($$("[data-key]").map(n=>[n.dataset.key,n]));
  const vistas=new Set(), activas=new Set();
  function estado(){
    resultado.textContent=activas.size?
      [...activas].map(c=>teclas.get(c)?.textContent||c).join(" + "):
      vistas.size===1?trad("1 tecla detectada","1 key detected"):vistas.size?vistas.size+trad(" teclas distintas detectadas"," distinct keys detected"):trad("Presioná una tecla para comenzar","Press a key to start");
  }
  zona.onkeydown=e=>{
    if (["Tab","Escape"].includes(e.key) || e.metaKey || e.ctrlKey && !e.code.startsWith("Control")) return;
    if(!e.code||e.code==="Unidentified") {
      resultado.textContent=trad("Esta tecla no informa su posición física.","This key does not report its physical position.");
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
    resultado.textContent=trad("Tocá el recuadro para continuar","Tap the box to continue");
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
  show(title,intro+`<p>${trad("Empezá con el volumen bajo. Elegí el canal que querés escuchar.","Start at low volume. Choose a channel to hear the test tone.")}</p>
    <div class="row stereo"><button class="btn" data-pan="-1">${icon("arrow-left")} ${trad("Izquierdo","Left")}</button>
    <button class="btn" data-pan="1">${trad("Derecho","Right")} ${icon("arrow-right")}</button></div>
    <output id="audioResult" aria-live="polite">${trad("Listo para probar","Ready to test")}</output>
    <small>${trad("Si suenan ambos lados, comprobá que el audio mono esté desactivado y revisá la salida seleccionada.","If both sides play, make sure mono audio is off and check the selected output.")}</small>
    <a class="text-btn" href="${direccionFicha("guia","audio")}">${trad("Guía de audio","Audio guide")} ${icon("arrow-right")}</a>`);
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
      info.textContent=trad("Reproduciendo · ","Playing · ")+b.textContent.trim();
      tono.onended=()=>{
        info.textContent=trad("Último canal · ","Last channel · ")+b.textContent.trim();
        for(const btn of botones) btn.disabled=false;
      };
      tono.start(t);
      tono.stop(t+.65);
    } catch {
      info.textContent=trad("No se pudo reproducir el tono. Revisá la salida de audio y los permisos del navegador.","Unable to play the tone. Check audio output and browser permissions.");
      for(const btn of botones) btn.disabled=false;
    }
  };
}
// Las mediciones se transcriben a mano. No intercambiamos datos con los tests externos.
let muestrasRed={};
function panelRed() {
  return `<details id="compare">
    <summary>${trad("Comparar cable y Wi-Fi","Compare Ethernet and Wi-Fi")}</summary>
    <p>${trad("Repetí cada prueba con el mismo servidor y ajustes. Ingresá pares de valores. Podés dejar filas vacías.","Use the same server and settings for each test. Enter values in pairs. You can leave rows blank.")}</p>
    <div class="row">${external(get("meter"),false,trad("Ping y jitter","Ping and jitter"),"btn")}${external(get("packetloss"),false,trad("Pérdida de paquetes","Packet loss"),"btn")}</div>
    <form id="samples" autocomplete="off">
      <span></span><b>${trad("Cable","Ethernet")}</b><b>Wi-Fi</b>
      ${taller.metricas.map(([name,unit],i)=>`<span>${name} (${unit})</span>${["cable","wifi"].map(tipo=>
        `<input inputmode="decimal" maxlength="10" name="${tipo}${i}" aria-label="${name} ${trad("en","over")} ${tipo==="wifi"?"Wi-Fi":trad("cable","Ethernet")} (${unit})" value="${escapeHTML(muestrasRed[tipo+i])}">`
      ).join("")}`).join("")}
    </form>
    <output id="difference" aria-live="polite"></output>
    <small>${trad("El jitter indica cuánto varía la latencia. Si solo empeora por Wi-Fi, compará cerca del router y en el puesto habitual. Repetí antes de atribuir la causa.","Jitter measures how much latency varies. If only Wi-Fi gets worse, compare results near the router and at the usual desk. Repeat before drawing conclusions.")}</small>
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
    <p>${escapeHTML(t.desc)}</p><p><b>${trad("Cómo interpretarlo","How to interpret it")}</b> · ${escapeHTML(t.lectura)}</p>
    <div class="row"><a href="${direccionFicha("guia",t.guide)}" class="text-btn">${trad("Ver guía","View guide")} ${icon("arrow-right")}</a>
    ${external(r,false,escapeHTML(r.title))}</div>
    <small>${escapeHTML(t.credit||"TecnoKit")}</small></article>`;
}
let foroDisponible=false;
function propuesta() {
  const web=foroDisponible && comunidad.urls.web;
  show(trad("Proponer un aporte","Suggest a contribution"),`<form id="proposal">
    <small>${web?trad("Revisá el borrador antes de abrir GitHub. Necesitás cuenta para publicar.","Review the draft before opening GitHub. You need an account to post."):trad("Podés copiar tu borrador local. Para publicar, consultá primero si el foro está abierto.","You can copy your draft locally. To post it, check that the forum is open first.")} ${trad("Omití datos de clientes, claves, números de serie y enlaces privados.","Leave out client data, passwords, keys, serial numbers and private links.")}</small>
    <label>${trad("Tipo","Type")}<select name="tipo">${comunidad.tipos.map(t=>`<option>${t}</option>`).join("")}</select></label>
    <label>${trad("Título","Title")}<input required maxlength="80" name="titulo" placeholder="${trad("Ej. Probar un pendrive de capacidad dudosa","e.g. Testing a USB drive with suspicious capacity")}"></label>
    <label>${trad("Fuente original","Original source")}<input type="url" name="fuente" required maxlength="300" placeholder="https://…"></label>
    <label>${trad("Qué falla resuelve y cómo lo probaste","What it fixes and how you tested it")}<textarea name="uso" required maxlength="700" rows="4" placeholder="${trad("Equipo, síntoma, prueba, resultado y cuándo conviene frenar","Device, symptom, test, result and when to stop")}"></textarea></label>
    <label>${trad("Crédito opcional","Optional credit")}<input name="credito" maxlength="80" placeholder="${trad("Tu alias o el autor original","Your username or the original author")}"></label>
    <span role="alert" class="danger" id="error"></span><button class="btn primary">${trad("Preparar borrador","Prepare draft")}</button>
    <div id="draft" hidden><textarea readonly aria-label="${trad("Borrador del aporte","Contribution draft")}" rows="7"></textarea>
    <div class="row"><button type="button" class="btn" id="copyDraft">${icon("copy")} ${trad("Copiar propuesta","Copy proposal")}</button>
    ${web?`<a class="btn primary" target="_blank" rel="noopener noreferrer" id="sendDraft">${trad("Revisar en GitHub","Review on GitHub")}</a>`:""}</div>
    <small>${web?trad("Al abrir GitHub, el borrador viaja en la URL. Confirmá la publicación allí.","Opening GitHub includes the draft in the URL. Confirm publication there."):trad("Nada se envió. Copialo antes de cerrar esta ventana.","Nothing has been sent. Copy the draft before closing this window.")}</small></div>
  </form>`);
  const form=$("#proposal"),draft=$("#draft");
  form.oninput=()=>{
    draft.hidden=true;
    $("#error").textContent="";
    form.elements.fuente.required=form.elements.tipo.value===trad("Recurso","Resource");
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
    <h3>${trad("Compartí lo que te funcionó","Share what worked for you")}</h3>
    <p>${trad("Recomendá una herramienta, explicá un caso resuelto o corregí una guía. Indicá la fuente y cómo querés aparecer en los créditos. Revisamos cada aporte antes de incorporarlo a la biblioteca.","Recommend a tool, describe a solved case or correct a guide. Include the source and your preferred credit. We review every contribution before adding it to the library.")}</p>
    <div class="row"><button class="btn primary" data-do="propose">${icon("plus")} ${trad("Proponer un aporte","Suggest a contribution")}</button>
      <a class="btn" href="#trucos">${trad("Ver trucos de taller","View repair tips")}</a></div></section>
    <section class="tip forum"><h3>${trad("Conversaciones","Discussions")}</h3>
    ${!urls?`<p>${trad("El foro todavía está cerrado. Podés copiar una propuesta sin enviarla. Los recursos que guardás en tu navegador siguen siendo personales.","The forum is closed. You can copy a proposal without sending it. Resources saved in your browser stay personal.")}</p>`:
      `<p>${trad("Consultá los últimos temas públicos de GitHub. Pueden contener recomendaciones sin verificar. Para votar con 👍 o comentar, abrí el tema con tu cuenta.","Read recent public GitHub discussions. Recommendations may be unverified. Open a topic with your account to vote with 👍 or comment.")}</p>
        <div class="row"><button class="btn" data-do="loadTopics">${trad("Consultar foro","Check forum")}</button>
        <a class="text-btn" id="visitForum" ${foroDisponible?"":"hidden"} href="${urls.web}" target="_blank" rel="noopener noreferrer">${trad("Ver en GitHub","View on GitHub")} ${icon("arrow-up-right")}</a>
        <select hidden id="orderTopics" aria-label="${trad("Ordenar conversaciones","Sort discussions")}"><option value="new">${trad("Más recientes","Newest")}</option><option value="votes">${trad("Más votados","Most votes")}</option><option value="comments">${trad("Más comentados","Most comments")}</option></select></div>
        <div id="topics" role="status"></div>`}</section>`;
}
async function cargarTemas(btn) {
  const urls=comunidad.urls, target=$("#topics"), order=$("#orderTopics");
  if (!urls || !target) return;
  btn.disabled=true;
  const link=$("#visitForum");
  link.hidden=order.hidden=true;
  foroDisponible=false;
  target.textContent=trad("Consultando GitHub…","Checking GitHub…");
  try {
    const result=await fetch(urls.api,{credentials:"omit",signal:AbortSignal.timeout(9000)});
    if (result.status===404 || result.status===410) {
      target.textContent=trad("El foro todavía no está abierto al público. Podés preparar y copiar un aporte sin enviarlo.","The forum is not yet public. You can prepare and copy a contribution without sending it.");
      return;
    }
    if (!result.ok) throw Error();
    const rows=await result.json();
    const render=()=>target.innerHTML=comunidad.temas(rows,order.value).map(t=>
      `<a class="topic" href="${urls.web}/${t.number}" target="_blank" rel="noopener noreferrer">
      <strong>${escapeHTML(t.title)}</strong><small>${escapeHTML(t.author)} · ${t.closed?trad("Cerrado","Closed"):trad("Abierto","Open")} · ${t.votes} ${trad("votos ·","votes ·")} ${t.comments} ${trad("comentarios","comments")}</small></a>`
    ).join("")||trad("Todavía no hay temas. Podés proponer el primero.","No discussions yet. You can start the first one.");
    render();
    foroDisponible=true;
    link.hidden=order.hidden=false;
    order.onchange=render;
    btn.textContent=trad("Actualizar","Refresh");
  } catch {
    order.onchange=null;
    target.textContent=trad("No pudimos leer los temas. Reintentá con conexión más tarde. Podés preparar tu borrador sin conexión.","Unable to load discussions. Try again when connected. You can prepare a draft offline.");
  } finally { btn.disabled=false; }
}
