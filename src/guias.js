// La URL compartida contiene solo el identificador público de la guía.
const guias = [
  ["no-arranca", "Windows no arranca", "power", "inicio no inicia bucle reparación automática winre", [
    ["Comprobá si llega al logo", "Si no hay imagen ni señales de inicio, revisá primero la alimentación y la salida de video. Esta guía supone que el equipo pasa el encendido.", "screen"],
    ["Protegé los datos", "Confirmá que hay respaldo y que el titular tiene la clave si usa BitLocker. Si el disco hace ruidos o desaparece, frená las pruebas.", "bitlocker","ddrescue"],
    ["Probá Reparación de inicio", "Desde el entorno de recuperación elegí Solucionar problemas, Opciones avanzadas y Reparación de inicio. Si el entorno no carga, prepará un USB en otro equipo.", "startup","media"],
    ["Revisá el último cambio", "Si empezó después de una actualización, evaluá revertirla o usar un punto de restauración. Comprobá dos arranques normales antes de cerrar.", "winre"],
  ]],
  ["sin-energia","La PC no enciende","power","notebook no prende no arranca no enciende luces alimentación cargador fuente post pitidos",[
    ["Revisá el estado exterior", "Si hay líquido, olor a quemado o una batería deformada, no vuelvas a energizar el equipo. Derivá la revisión.", "swollen"],
    ["Distinguí falta de energía de falta de imagen", "Con el equipo desconectado, revisá cables y conectores externos. Usá el manual del modelo para comprobar la alimentación sin abrir la fuente. Las guías de Dell sirven para sus equipos.", "nopower","ifixit"],
    ["Registrá las señales", "Anotá luces, pitidos y si aparece el logo. Si hay actividad pero no hay imagen, revisá el diagnóstico de arranque del modelo y la salida de video.", "post","screen"],
  ]],
  ["pc-lenta","La PC está lenta","gauge","notebook cuelga tarda mucho inicio arranque lenta lento espacio disco lleno tilda congela",[
    ["Descartá una unidad en riesgo", "Revisá SMART y temperatura antes de exigirle trabajo al disco. Si hay alertas, priorizá una copia.", "crystal","smart"],
    ["Observá el equipo en reposo", "Identificá si hay saturación de CPU, RAM o disco y anotá qué proceso coincide con la demora.", "processexplorer","rammap"],
    ["Revisá espacio e inicio", "Ubicá archivos grandes y programas de arranque. Consultá antes de borrar datos o desactivar servicios.", "windirstat","autoruns"],
    ["Repetí la misma prueba", "Reiniciá y compará cuánto tarda en abrir la aplicación que motivó la consulta. Si la lentitud aumenta con el uso, revisá temperaturas.", "hwinfo"],
  ]],
  ["instalar","Instalar Windows desde USB","usb","pc nueva pendrive formatear reinstalar iso bootear windows 11 booteable",[
    ["Identificá la edición", "Confirmá la licencia, la arquitectura, el respaldo de datos y la disponibilidad de la clave de recuperación.", "activate","bitbackup"],
    ["Prepará el pendrive", "Conseguí la imagen oficial. Confirmá que el USB se puede borrar antes de grabarlo. Prepará el controlador de red del modelo.", "win11","rufus","media"],
    ["Iniciá desde el USB", "Verificá el disco de destino por modelo y capacidad. Si no aparece, buscá el controlador de almacenamiento del fabricante.", "reinstall","rst"],
    ["Probá el equipo", "Verificá actualizaciones, activación, red, sonido y dispositivos sin reconocer. Restaurá los datos y probá abrir una muestra.", "update","activate","catalog"],
  ]],
  ["datos","Recuperar archivos borrados","files","perdi fotos datos recuperar formatee sd pendrive disco raw",[
    ["Detené las escrituras", "No instales programas ni guardes resultados en la unidad afectada. Si hay ruido mecánico o cortes, derivá la recuperación.", "ddrescue"],
    ["Definí qué se perdió", "Acordá qué archivos importan y prepará otro disco con espacio para una imagen y los resultados. Trabajá sobre la copia.", "ddrescue"],
    ["Elegí según el daño", "Para particiones perdidas inspeccioná con TestDisk. Para contenido sin directorio usá PhotoRec. No modifiques la unidad original.", "testdisk","photorec"],
    ["Validá antes de entregar", "Abrí archivos de varios tipos con el cliente, revisá faltantes y acordá un respaldo.", "freefilesync"],
  ]],
  ["azul","Pantallazo azul o reinicios","monitor-x","bsod pantalla azul error de detención se reinicia cuelga",[
    ["Registrá el código de detención", "Anotá cuándo falla y qué cambió recientemente. Compará los últimos volcados antes de atribuir la falla a un driver.", "bsod","bluescreen"],
    ["Revisá sensores y disco", "Comprobá temperatura y estado de almacenamiento. Si hay indicios de falla, preservá los datos antes de continuar.", "hwinfo","crystal"],
    ["Descartá la RAM", "Con el equipo estable y frío, probá la memoria desde USB y registrá los errores.", "memtest","memtestplus"],
    ["Validá una corrección por vez", "Revisá el controlador del componente implicado y repetí el uso que disparaba el reinicio.", "catalog","sfc"],
  ]],
  ["wifi","Sin Wi-Fi o Internet","wifi-off","wifi red no conecta sin internet se corta dns lenta funciona",[
    ["Determiná el alcance", "Probá otro dispositivo en la misma red y la PC por cable si es posible. Verificá el modo avión y que el adaptador esté habilitado.", "wifi"],
    ["Revisá la configuración", "Comprobá dirección, puerta de enlace y DNS. Compará la llegada al router con la conexión externa.", "ipconfig","ping"],
    ["Identificá el adaptador", "Si falta el controlador, buscá el ID de hardware o descargá el paquete del fabricante desde otro equipo.", "catalog","intelcenter"],
    ["Verificá estabilidad", "Reconectá después de reiniciar. Probá navegación, latencia y velocidad en la ubicación habitual.", "cloudflare","fast"],
  ]],
  ["migrar","Migrar de HDD a SSD","hard-drive","clonar disco reemplazo pasar windows",[
    ["Verificá compatibilidad", "Identificá interfaz, formato y capacidad del destino. Revisá el estado del disco original. Un disco en falla requiere otra estrategia.", "kingston","crystal"],
    ["Asegurá el respaldo", "Guardá los datos importantes por separado y verificá el acceso a la clave si hay cifrado.", "freefilesync","bitbackup"],
    ["Cloná la unidad", "Comprobá origen y destino por modelo y capacidad. El destino se sobrescribe. Incluí las particiones de arranque.", "rescuezilla","clonezilla"],
    ["Probá el nuevo SSD", "Con el original desconectado y a resguardo, verificá arranque, archivos, activación y espacio disponible antes de dar por terminada la migración.", "activate","windirstat"],
  ]],
  ["malware","Virus o publicidad invasiva","shield-alert","virus malware adware popups navegador ransomware",[
    ["Limitá el alcance", "Desconectá de la red el equipo sospechoso. Si hay cifrado inesperado o archivos secuestrados, preservá evidencia y derivá el incidente.", "ransom"],
    ["Prepará el análisis", "Desde un equipo limpio obtené las herramientas actuales. No subas documentos privados a servicios de análisis.", "updates","safety"],
    ["Revisá las detecciones", "Ejecutá el análisis apropiado y revisá la cuarentena. Verificá también extensiones, publicidad y cambios del navegador.", "defender","adw"],
    ["Comprobá el resultado", "Reiniciá, repetí el análisis y revisá la persistencia de síntomas. Si hubo exposición de cuentas, pedí al titular que las proteja desde otro equipo limpio.", "eset"],
  ]],
  ["calor","La notebook se recalienta","thermometer","temperatura cpu se apaga sola calor ruido ventilador",[
    ["Inspeccioná el exterior", "Si la carcasa está levantada o la batería presenta deformación, suspendé el uso y la carga.", "swollen"],
    ["Observá sensores y procesos", "Compará temperaturas en reposo y durante el uso habitual con los límites del fabricante. Evitá las pruebas de estrés si ya se apaga.", "hwinfo","processexplorer","ark"],
    ["Revisá la ventilación", "Con el equipo apagado y desconectado, consultá el manual exacto para inspeccionar rejillas, disipador y ventilador.", "ifixit","ifixmac"],
    ["Repetí la medición", "Probá la tarea habitual y verificá que no reaparezcan apagados, ruidos o caídas de frecuencia.", "hwinfo"],
  ]],
  ["ssd","El instalador no ve el SSD","database","no aparece no detecta disco instalar windows nvme m2 controlador intel vmd rst",[
    ["Separá detección física y lógica", "Revisá si el firmware identifica la unidad. Si tampoco aparece allí, verificá formato y compatibilidad antes de buscar drivers.", "kingston","ifixit"],
    ["Confirmá el modelo", "Ubicá el paquete de almacenamiento del fabricante. En algunos equipos Intel hace falta cargar el controlador RST o VMD durante la instalación.", "rst","intelcenter"],
    ["Volvé al instalador", "Cargá el controlador correspondiente y verificá capacidad e identidad del disco. No alteres el modo del controlador de una instalación existente sin un plan de recuperación.", "reinstall"],
  ]],
  ["licencia","Windows no se activa","key-round","licencia activar windows cambio mother clave producto error",[
    ["Verificá edición y cuenta", "Comprobá si corresponde Home o Pro y si se usa una licencia digital o una clave. Pedí al titular que ingrese sus datos.", "activate","key"],
    ["Consultá el error exacto", "Revisá el código y la conectividad. Si se cambió la placa madre, seguí el procedimiento de reactivación.", "acterror","reactivate"],
    ["Confirmá el estado", "Validá la activación en Configuración. Si persiste el error, usá el soporte del emisor de la licencia con el comprobante de compra.", "activate"],
  ]],
  ["impresora","La impresora no imprime","printer","cola trabada sin conexión impresora error",[
    ["Aislá el problema", "Probá una hoja desde el propio equipo. Revisá papel, avisos, conexión y la impresora seleccionada en Windows.", "printer"],
    ["Revisá la cola", "Comprobá trabajos trabados o en pausa. Consultá al usuario antes de cancelar impresiones pendientes.", "queue"],
    ["Confirmá el controlador", "Verificá modelo y sistema, instalá el controlador correspondiente y probá una página desde la aplicación habitual.", "hp","epson","brother"],
  ]],
  ["pantalla","Enciende pero no da imagen","monitor","negro pantalla negra señal sin video imagen",[
    ["Separá monitor y equipo", "Revisá alimentación, entrada seleccionada y cable. Probá con otra pantalla y, en notebooks, con una salida externa.", "screen"],
    ["Identificá el momento de la falla", "Si hay logo y después se pierde el video, revisá el inicio de Windows y los últimos cambios del controlador.", "screen","winre"],
    ["Verificá el panel", "Si la salida externa funciona, consultá la guía del modelo y, cuando vuelva la imagen, probá uniformidad y píxeles.", "ifixit","eizo"],
  ]],
  ["bateria","La batería dura poco","battery-low","notebook bateria no carga descarga rapido",[
    ["Buscá señales de daño", "Si hay deformación de la carcasa, detené el uso y la carga. No presiones la batería.", "swollen"],
    ["Compará capacidades", "Identificá la capacidad de diseño y la de carga completa en el informe. Revisá el consumo de las aplicaciones.", "battery","processexplorer"],
    ["Confirmá el repuesto", "Usá el modelo exacto y la referencia del fabricante para evaluar un cambio. Consultá el procedimiento antes de abrir el equipo.", "ifixit","ifixmac"],
  ]],
  ["audio","No se escucha el audio","volume-x","sin sonido microfono auriculares parlantes",[
    ["Aislá la salida", "Confirmá el dispositivo predeterminado, el volumen de la aplicación y si el sonido se desvió a HDMI o Bluetooth.", "audio"],
    ["Contrastá con otro dispositivo", "Probá auriculares conocidos y revisá si Windows detecta el dispositivo integrado y sus controladores.", "audio","catalog"],
    ["Verificá con la aplicación original", "Reiniciá y probá la misma llamada o contenido con el usuario.", "audio"],
  ]],
  ["mac","Una Mac no inicia","laptop","apple macbook no arranca macos reinstalar",[
    ["Identificá la plataforma", "Distinguí procesador Intel de Apple Silicon y revisá las opciones de arranque correspondientes.", "macboot"],
    ["Consultá el diagnóstico", "Desconectá periféricos innecesarios, ejecutá Diagnóstico Apple y registrá el código de referencia.", "appletest"],
    ["Revisá Recuperación", "Verificá el respaldo y el acceso del titular antes de reinstalar. Evitá borrar la unidad si hay datos pendientes.", "macrecovery","macos"],
  ]],
].map(([id,title,icon,tags,steps]) => ({ id,title,icon,tags,steps }));
if (typeof module !== "undefined") module.exports = guias;
