// Las herramientas trabajan con los valores ingresados, sin leer archivos del equipo.
const tallerES = (() => {
  // Cada prueba tiene una dirección estable y una explicación que se puede leer sin JavaScript.
  const pruebas = {
    teclado:["test-teclado","Test de teclado online para PC y notebook",
      "Pulsá una tecla por vez y soltala. Después probá la combinación que falla. Mirá si la tecla queda marcada como activa tras soltarla.",
      "El navegador recibe la posición física de muchas teclas. La letra impresa puede cambiar con la distribución. Si una combinación no llega, comprobá si el sistema operativo la reserva antes de dar el teclado por dañado."],
    sonido:["test-sonido-estereo","Prueba de sonido estéreo izquierdo y derecho",
      "Empezá con volumen bajo. Elegí la salida que querés probar y escuchá cada canal por separado. Repetí la prueba con auriculares conocidos.",
      "Si ambos canales funcionan acá y falla una llamada, revisá la salida configurada en esa aplicación. Si el tono suena de ambos lados, comprobá el ajuste de audio mono del equipo."],
    pantalla:["test-pantalla-pixeles","Test de pantalla y píxeles muertos",
      "Usá el brillo habitual y recorré los fondos blanco, negro, rojo, verde, azul y gris. Buscá un punto que permanezca en la misma ubicación al cambiar de color.",
      "Un punto que aparece solo sobre un color puede corresponder a un subpíxel. Compará con otra imagen y descartá suciedad. La prueba visual permite registrar lo observado, sin determinar la cobertura de garantía."],
    mouse:["test-mouse-doble-clic","Test de mouse, doble clic y rueda",
      "Hacé diez clics individuales lentos en el área de prueba. Compará el total con el contador del botón izquierdo. Repetí con el derecho, el central y la rueda.",
      "Si aparecen más eventos que pulsaciones, repetí con otro puerto y otro mouse. Un intervalo breve por sí solo no confirma una falla. La rueda indica dirección, no la precisión del sensor."],
    bateria:["calcular-salud-bateria","Calculadora de salud de batería de notebook",
      "En el informe de Windows buscá Design Capacity y Full Charge Capacity de la misma batería. Ingresá ambos valores en mWh, sin separadores de miles. El cálculo se hace en tu navegador.",
      "Dividí la capacidad de carga completa por la de diseño y multiplicá por 100. Con 38 000 y 50 000 mWh da 76 %. Esa relación no indica la carga actual ni predice por sí sola cuántas horas durará."],
    copia:["calcular-tiempo-copia","Calculadora de tiempo de copia de archivos",
      "Ingresá el tamaño en GB decimales y la velocidad sostenida. Elegí MB/s si usás el dato del explorador de archivos o Mbps si partís de una tasa en megabits por segundo.",
      "A 80 MB/s, copiar 120 GB tarda unos 25 minutos. A 80 Mbps la misma cantidad tarda unas 3 h 20 min. Muchos archivos pequeños o una velocidad variable pueden alargar el proceso."]
  };
  const utilidades = [
    {id:"teclado",title:"Probar teclado",icon:"keyboard",tags:"teclas falla escribir keyboard test notebook pulsaciones no funciona responden",desc:"Comprobá qué teclas físicas reconoce el navegador y si responden juntas."},
    {id:"sonido",title:"Probar sonido",icon:"sound",tags:"audio parlantes sonido altavoces auriculares izquierdo derecho canales stereo estereo",desc:"Escuchá un tono corto de cada lado para comprobar los parlantes o auriculares."},
    {id:"pantalla",title:"Probar pantalla",icon:"monitor",tags:"monitor colores pixeles muertos manchas panel",desc:"Recorré seis fondos lisos para localizar puntos fijos y manchas."},
    {id:"mouse",title:"Probar mouse",icon:"mouse-pointer-click",tags:"raton botones clic doble click rueda scroll",desc:"Contá pulsaciones, revisá los intervalos y el sentido de la rueda."},
    {id:"bateria",title:"Salud de batería",icon:"battery-low",tags:"capacidad notebook desgaste informe powercfg",desc:"Compará capacidad de diseño y carga completa del informe de batería."},
    {id:"copia",title:"Tiempo de copia",icon:"clock-3",tags:"migracion clonar transferencia respaldo velocidad disco red",desc:"Estimá cuánto durará una transferencia según la velocidad observada."},
  ].map(u=>{
    const [slug,tituloWeb,uso,lectura]=pruebas[u.id];
    return {...u,ruta:"/"+slug+".html",tituloWeb,uso,lectura};
  });

  function numero(input) {
    const value=String(input).trim().replace(",",".");
    return /^\d+(\.\d+)?$/.test(value) && Number.isFinite(+value) && +value>0 ? +value : null;
  }
  function calcular(id,a,b,unit,en=false) {
    const x=numero(a), y=numero(b);
    if (!x || !y) return en?"Enter positive values without thousands separators.":"Usá valores positivos y sin separadores de miles.";
    if (id==="bateria") {
      const ratio=100*y/x;
      if (ratio>100) return en?"Above design capacity. Check the units and report before drawing conclusions.":"Supera el diseño. Revisá las unidades y el informe antes de sacar conclusiones.";
      return ratio.toLocaleString(en?"en-US":"es-AR",{maximumFractionDigits:1})+(en?"% of design capacity.":" % de capacidad respecto del diseño.");
    }
    const seconds=Math.ceil(x*1000*(unit==="Mbps"?8:1)/y);
    if (!Number.isSafeInteger(seconds) || seconds<=0) return en?"Check the size and speed.":"Revisá el tamaño y la velocidad.";
    return (en?"Estimated time · ":"Tiempo estimado · ")+Math.floor(seconds/3600)+" h "+Math.floor(seconds/60)%60+" min "+seconds%60+" s";
  }

  const metricas = [["Ping","ms"],["Jitter","ms"],["Pérdida","%"]];
  function compararRed(valores,en=false) {
    const lineas=[];
    const formato=n=>n.toLocaleString(en?"en-US":"es-AR",{maximumFractionDigits:3});
    for (const [i,[etiqueta,unidad]] of metricas.entries()) {
      const nombre=en && unidad==="%"?"Loss":etiqueta;
      const par=[valores["cable"+i],valores["wifi"+i]].map(s=>String(s??"").trim().replace(",","."));
      if (par.every(s=>!s)) continue;
      if (par.some(s=>!/^\d{1,6}(\.\d{1,3})?$/.test(s) || (unidad==="%" && +s>100))) {
        return {error:en?"Enter both "+nombre.toLowerCase()+" values with up to three decimal places. Loss must be between 0 and 100%.":"Completá ambos valores de "+nombre.toLowerCase()+" con hasta tres decimales. La pérdida va de 0 a 100 %."};
      }
      const [cable,wifi]=par.map(Number);
      const delta=Math.round((wifi-cable)*1000)/1000;
      const diferencia=!delta?(en?"no difference":"sin diferencia"):(delta>0?"+":"−")+formato(Math.abs(delta))+(unidad==="%"?(en?" percentage points":" puntos porcentuales"):" ms")+(en?" on Wi-Fi":" en Wi-Fi");
      lineas.push(`${nombre} · ${en?"Ethernet":"Cable"} ${formato(cable)} ${unidad} · Wi-Fi ${formato(wifi)} ${unidad} · ${diferencia}`);
    }
    return {texto:lineas.join("\n")};
  }

  // Material editorial de TecnoKit. Para aportes externos se puede agregar credit.
  const trucos=[
    ["adaptador","El adaptador USB puede ocultar SMART","hard-drive","disco salud carcasa sata nvme","Si no ves atributos, probá el adaptador con un disco sano de referencia. Si tampoco informa, cambiá el adaptador por uno compatible antes de interpretar el resultado.","Un informe vacío deja el estado sin determinar. Si el disco se desconecta o hace clics, detené la prueba.","gsmart","datos"],
    ["clonado","La prueba que delata una clonación incompleta","hard-drive","migrar ssd hdd arranque windows","Apagá y, si el modelo permite aislar el original de forma segura, arrancá solo con el SSD. Hacé dos arranques en frío antes de devolver la PC.","Si solo inicia con ambos discos, revisá las particiones de arranque y el orden UEFI. Conservá intacto el original.","rescuezilla","migrar"],
    ["lector","Antes de devolver la microSD, cambiá el lector","usb","pendrive falso capacidad fotos corruptas","Con una tarjeta vacía y descartable, compará escritura y lectura completas en dos lectores. Una copia de 100 MB no revela qué pasa al superar la capacidad real.","Si el error sigue al lector, repetí con uno conocido. Reservá las pruebas de escritura para medios que puedas perder.","f3","datos"],
    ["red","Sacá al proveedor de la prueba de Wi-Fi","wifi","internet lenta lan cable velocidad cortes","Dejá un equipo por cable al router y usalo como referencia local. Compará la notebook por cable y por Wi-Fi, primero cerca del router y luego en el lugar de uso.","Si solo cae en el escritorio, investigá el enlace inalámbrico allí. Una prueba de Internet mezcla más variables.","iperf","wifi"],
    ["calor","El promedio esconde la caída de frecuencia","thermometer","cpu temperatura notebook lenta","Tomá nota de frecuencia, carga y temperatura al abrir la tarea habitual. Compará con la misma tarea unos minutos después, sin sumar estrés.","Que baje la frecuencia con menos carga es normal. Si cae con carga sostenida, revisá también el perfil de energía y el cargador.","librehardware","calor"],
    ["impresion","La impresora volvió con otra IP","printer","cola impresora sin conexion dhcp","Imprimí la hoja de red desde el panel y compará su IP con el puerto TCP/IP de la cola. Confirmá el modelo y el nombre antes de modificar el puerto.","Si dejó de coincidir tras reiniciar el router, corregí la cola con autorización y pedí una reserva DHCP al administrador.","printer","impresora"],
    ["fondo","¿La raya sale en la captura?","monitor","pantalla panel video rayas imagen","Con permiso, capturá una zona sin datos personales y mirala en otra pantalla sana. Compará también con el menú propio del monitor.","Si la raya aparece en el menú sin señal, investigá el monitor. Si viaja con la captura, revisá la aplicación y el renderizado.","eizo","pantalla"],
    ["restaurar","Probá la vuelta del respaldo","files","archivos backup copia restaurar datos","Restaurá en una carpeta distinta un archivo reciente, uno antiguo y otro grande. Abrilos con la aplicación que va a usar el titular.","Si solo funcionan desde la unidad original, revisá accesos directos y archivos disponibles solo en la nube antes de formatear.","restic","migrar"],
    ["arranque","El pendrive que arranca en una sola máquina","usb","instalar windows boot uefi","Probá que el USB llegue al menú del instalador en otra PC compatible. Salí sin tocar particiones. En el equipo afectado probá un puerto directo, sin concentrador.","Si falla en ambos, revisá la imagen y el medio antes de cambiar el firmware del cliente.","rufus","instalar"],
    ["sonido","El monitor se quedó con el audio","volume-x","audio sin sonido hdmi dock","Compará el dispositivo de salida con y sin el dock. Si Windows reproduce la prueba pero la llamada sigue muda, revisá la salida elegida dentro de la app.","Reconectá el dock y repetí la llamada. Algunas aplicaciones fijan una salida distinta de la del sistema.","audio","audio"],
  ].map(([id,title,icon,tags,desc,lectura,source,guide,credit])=>({id,title,icon,tags,desc,lectura,source,guide,credit}));
  return {utilidades,trucos,calcular,metricas,compararRed};
})();
if (typeof module!=="undefined") module.exports = tallerES;
