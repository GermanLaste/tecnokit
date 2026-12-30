// Ficha: identificador, título, descripción, fuente, plataformas, búsqueda, descarga y aviso opcionales.
// Las descargas tienen un enlace de respaldo a la página del editor.
const catalogo = (() => {
  const categorias = {
    sistemas: ["Sistemas operativos", "monitor", "blue"],
    usb: ["Arranque y USB", "usb", "violet"],
    diagnostico: ["Diagnóstico", "activity", "teal"],
    datos: ["Discos y datos", "hard-drive", "orange"],
    drivers: ["Drivers y BIOS", "cpu", "indigo"],
    seguridad: ["Seguridad", "shield-check", "green"],
    redes: ["Redes", "wifi", "cyan"],
    licencias: ["Activación", "key-round", "amber"],
    reparacion: ["Reparación", "wrench", "rose"],
    hardware: ["Hardware", "memory-stick", "orange"],
    software: ["Software", "blocks", "violet"],
    desarrollo: ["Desarrollo", "code-xml", "teal"],
  };
  const ms = "support.microsoft.com/es-es/";
  const w = ms + "windows/";
  const sys = "learn.microsoft.com/es-es/sysinternals/downloads/";
  const zip = "download.sysinternals.com/files/";
  const W = "Windows", L = "Linux", M = "macOS", A = "Windows Linux macOS", P = "Windows Linux", B = "Arranque";
  const recursos = [];
  function grupo(cat, filas) {
    for (const [id, title, desc, page, os, tags = "", file = "", note = ""] of filas) {
      recursos.push({id, cat, title, desc, url: "https://" + page, os, tags,
        direct: file && "https://" + file, note});
    }
  }

  grupo("sistemas", [
    ["win11", "Windows 11", "Descargá la ISO oficial o creá un medio de instalación de Windows 11.", "www.microsoft.com/es-es/software-download/windows11", W, "formatear instalar reinstalar sistema operativo media creation tool usb bootear 64 bits"],
    ["archive", "Internet Archive", "Buscá sistemas operativos antiguos, imágenes ISO y software histórico.", "archive.org/search?query=mediatype%3Asoftware%20AND%20%28title%3A%22operating%20system%22%20OR%20subject%3A%22operating%20systems%22%29", A, "retro windows 7 xp 98 vista win95 dos os iso viejos archivo legacy abandonware", "", "Archivo comunitario. Revisá origen, licencia y suma de verificación de cada imagen. Para equipos de clientes, priorizá la imagen del fabricante."],
    ["win10", "Windows 10", "Buscá el medio original de Windows 10 para reinstalar equipos anteriores.", "www.microsoft.com/es-es/software-download/windows10", W, "iso windows 10 media creation tool usb legacy", "", "El soporte estándar de Windows 10 terminó. Comprobá la edición y la cobertura de seguridad antes de destinarlo a uso diario."],
    ["ubuntu", "Ubuntu Desktop", "Imagen de escritorio para instalar Linux o probar el hardware desde un USB.", "ubuntu.com/download/desktop", L, "iso live lts probar sin instalar rescate linux"],
    ["mint", "Linux Mint", "Elegí Cinnamon, MATE o Xfce para renovar una notebook con pocos recursos.", "linuxmint.com/download.php", L, "iso pc vieja lenta liviano ligero linux"],
    ["macos", "Instaladores de macOS", "Conseguí versiones compatibles desde Apple para reinstalar una Mac.", "support.apple.com/es-es/102662", M, "macbook os x imac recovery apple dmg"],
    ["debian", "Debian", "Imágenes de instalación para servidores, escritorios y equipos de laboratorio.", "www.debian.org/distrib/index.es.html", L, "netinst linux iso estable"],
    ["fedora", "Fedora Workstation", "Descargá la imagen de Fedora para probar compatibilidad en hardware reciente.", "fedoraproject.org/workstation/download", L, "linux iso live"],
    ["chromeos", "ChromeOS Flex", "Consultá los equipos certificados y cómo preparar un instalador de prueba.", "support.google.com/chromeosflex/answer/11552529?hl=es", A, "chromebook pc antigua vieja google chrome os boot usb"],
    ["freedos", "FreeDOS", "Entorno DOS libre para software antiguo y utilidades de fabricantes.", "www.freedos.org/download/", B, "retro msdos legacy iso"],
    ["eval", "Windows Server", "Medios de evaluación de Microsoft para laboratorios y pruebas de servidor.", "www.microsoft.com/es-es/evalcenter/evaluate-windows-server-2025", W, "iso server 2025 datacenter"],
    ["archive-soft", "Archivo de software", "Explorá colecciones preservadas de utilidades, CD-ROM y sistemas clásicos.", "archive.org/details/software", A, "internet archive retro drivers antiguos windows 95 98 dos software viejo", "", "Los aportes de terceros varían en procedencia y permisos. Comprobá ambos antes de usar un archivo."],
    ["winarm", "Windows 11 ARM", "ISO de Microsoft para PC con procesador ARM de 64 bits.", "www.microsoft.com/es-es/software-download/windows11arm64", W, "snapdragon arm64 surface"],
  ]);

  grupo("usb", [
    ["rufus", "Rufus", "Creá un USB booteable a partir de una imagen ISO de Windows o Linux.", "rufus.ie/es/", W, "pendrive bootear formatear usb arranque gpt mbr uefi instalar sistema operativo", "github.com/pbatard/rufus/releases/download/v4.16/rufus-4.16p.exe", "Versión portátil x64. Al grabar se borra el USB seleccionado. Confirmá unidad y capacidad."],
    ["ventoy", "Ventoy", "Arrancá varias imágenes ISO desde un solo pendrive multiboot.", "www.ventoy.net/en/download.html", P, "usb booteable multiple arranque bootear", "github.com/ventoy/Ventoy/releases/download/v1.1.19/ventoy-1.1.19-windows.zip", "ZIP para Windows. La primera instalación puede borrar el pendrive. También hay una edición para Linux en el sitio."],
    ["hiren", "Hiren’s BootCD PE", "Entorno de rescate con utilidades de diagnóstico y recuperación de datos.", "www.hirensbootcd.org/download/", B, "windows pe live iso hirens boot cd no arranca rescate", "www.hirensbootcd.org/files/HBCD_PE_x64_v2.0.3.iso", "Imagen ISO de gran tamaño para equipos x64. Compará el hash con el publicado por el proyecto."],
    ["etcher", "balenaEtcher", "Grabá imágenes de sistema en pendrives o tarjetas SD y verificá la escritura.", "etcher.balena.io/", A, "linux mac iso usb flash img sd"],
    ["systemrescue", "SystemRescue", "Sistema Linux en vivo para rescatar archivos y revisar particiones sin iniciar Windows.", "www.system-rescue.org/Download/", B, "linux usb no inicia iso reparar rescate live"],
    ["macusb", "USB de macOS", "Guía de Apple para crear un instalador de arranque en una unidad externa.", "support.apple.com/es-es/101578", M, "macbook bootear booteable createinstallmedia"],
    ["media", "Medios de Windows", "Prepará un USB de instalación o recuperación con la guía de Microsoft.", w+"deployment/install-upgrade/create-installation-media-for-windows", W, "instalar formatear reinstalar usb bootear media creation tool"],
    ["supergrub", "Super Grub2 Disk", "Localizá sistemas instalados cuando falla el menú de arranque de Linux.", "www.supergrubdisk.org/super-grub2-disk/", B, "dual boot no arranca grub linux uefi"],
  ]);

  grupo("diagnostico", [
    ["crystal", "CrystalDiskInfo", "Revisá la salud, la temperatura y los datos SMART de discos HDD y SSD.", "crystalmark.info/en/software/CrystalDiskInfo/", W, "smart lento disco rigido duro sectores dañados nvme sata m2"],
    ["cpuz", "CPU-Z", "Identificá el procesador, la placa madre y los módulos de memoria RAM.", "www.cpuid.com/softwares/cpu-z.html", W, "cpu z cpuz mother motherboard chipset ddr modelo", "download.cpuid.com/cpu-z/cpu-z_3.02.1-en.zip"],
    ["hwinfo", "HWiNFO", "Controlá sensores, voltajes y temperaturas de CPU y GPU en tiempo real.", "www.hwinfo.com/download/", W, "se apaga se calienta lento sobrecalienta ventilador throttling temperatura"],
    ["memtest", "MemTest86", "Probá la memoria RAM desde un pendrive para detectar errores intermitentes.", "www.memtest86.com/download.htm", B, "test ram cuelga reinicia pantallazo azul bsod uefi"],
    ["memtestplus", "Memtest86+", "Prueba de RAM de código abierto para equipos con BIOS o UEFI.", "memtest.org/", B, "test memoria ram legacy linux"],
    ["gpuz", "GPU-Z", "Leé el modelo, la memoria y los sensores de la placa de video.", "www.techpowerup.com/gpuz/", W, "gpu z nvidia radeon intel vram grafica"],
    ["bluescreen", "BlueScreenView", "Leé los minidumps de Windows y los controladores asociados a un pantallazo azul.", "www.nirsoft.net/utils/blue_screen_view.html", W, "bsod error critico reinicia pantalla azul volcado dump", "www.nirsoft.net/utils/bluescreenview-x64.zip"],
    ["occt", "OCCT", "Pruebas de estabilidad para aislar fallos de procesador, gráficos o memoria.", "www.ocbase.com/download", P, "stress estres cpu gpu fuente cuelga", "", "Revisá primero la refrigeración y la licencia para uso profesional. Interrumpí la prueba si la temperatura se vuelve anormal."],
    ["appletest", "Diagnóstico Apple", "Pasos para identificar fallas de hardware y leer códigos en una Mac.", "support.apple.com/es-es/102550", M, "macbook imac apple silicon intel test"],
    ["processexplorer", "Process Explorer", "Averiguá qué proceso consume recursos o mantiene abierto un archivo.", sys+"process-explorer/", W, "procesos sysinternals lento ram cpu bloqueado", zip+"ProcessExplorer.zip"],
    ["procmon", "Process Monitor", "Registrá actividad de archivos, procesos y registro para investigar errores.", sys+"procmon/", W, "sysinternals falla aplicacion permiso registro", zip+"ProcessMonitor.zip"],
    ["rammap", "RAMMap", "Desglosá el consumo de memoria física y caché de Windows.", sys+"rammap/", W, "ram memoria llena lenta sysinternals", zip+"RAMMap.zip"],
    ["eizo", "EIZO Monitor Test", "Probá píxeles muertos, uniformidad, color y contraste desde el navegador.", "www.eizo.be/monitor-test/", A, "pantalla monitor display manchas pixel"],
    ["speed", "CrystalDiskMark", "Medí la velocidad de lectura y escritura de un disco en buen estado.", "crystalmark.info/en/software/crystaldiskmark/", W, "benchmark nvme sata lento ssd disco", "", "La prueba escribe en la unidad. Evitala si hay datos por recuperar o indicios de falla."],
    ["hptest", "HP Hardware Diagnostics", "Diagnóstico de HP para componentes, batería, almacenamiento y memoria.", "support.hp.com/us-en/help/hp-pc-hardware-diagnostics", W, "uefi hp test bateria notebook ram"],
  ]);

  grupo("datos", [
    ["testdisk", "TestDisk", "Localizá particiones perdidas y revisá tablas de partición dañadas.", "www.cgsecurity.org/wiki/TestDisk_Download", A, "recuperar archivos disco raw particion borrada", "www.cgsecurity.org/testdisk-7.2.win64.zip", "ZIP para Windows x64 que incluye PhotoRec. Trabajá sobre una copia y recuperá en otro disco."],
    ["photorec", "PhotoRec", "Recuperá fotos y archivos por su contenido incluso si se perdió el directorio.", "www.cgsecurity.org/wiki/PhotoRec_ES", A, "borrado formateado datos recuperar archivos pendrive tarjeta sd", "", "Usá la descarga conjunta de TestDisk y PhotoRec. Guardá el resultado en otra unidad."],
    ["rescuezilla", "Rescuezilla", "Cloná un disco o restaurá una imagen con una interfaz gráfica desde USB.", "rescuezilla.com/download", B, "clonar migrar hdd a ssd disco backup copia seguridad iso"],
    ["clonezilla", "Clonezilla Live", "Creá y restaurá imágenes de discos o particiones para migrar equipos.", "clonezilla.org/downloads.php", B, "clonar migrar hdd a ssd copia seguridad imagen iso"],
    ["gparted", "GParted Live", "Inspeccioná y redimensioná particiones desde un entorno independiente.", "gparted.org/download.php", B, "disco particiones extender reducir linux ntfs gpt usb iso"],
    ["ddrescue", "GNU ddrescue", "Manual para crear una imagen de una unidad con errores de lectura.", "www.gnu.org/software/ddrescue/manual/ddrescue_manual.html", L, "clonar disco dañado sectores malos recuperar datos smart", "", "Si hay ruidos mecánicos, desconexiones o datos irremplazables, detené las pruebas y consultá un laboratorio."],
    ["wiztree", "WizTree", "Ubicá las carpetas y archivos que ocupan el espacio del disco.", "diskanalyzer.com/download", W, "disco lleno sin espacio lento liberar almacenamiento", "diskanalyzer.com/files/wiztree_4_35_portable.zip", "Revisá los términos de licencia para uso comercial."],
    ["windirstat", "WinDirStat", "Explorá un mapa del espacio ocupado por cada archivo o carpeta.", "windirstat.net/download.html", W, "disco lleno espacio liberar almacenamiento"],
    ["smart", "smartmontools", "Consultá registros SMART y diagnósticos de unidades desde la terminal.", "www.smartmontools.org/", A, "smartctl disco salud ssd hdd linux"],
    ["freefilesync", "FreeFileSync", "Compará carpetas y prepará copias de los archivos del usuario.", "freefilesync.org/download.php", A, "backup copia seguridad respaldo sincronizar migrar"],
    ["duplicati", "Duplicati", "Programá copias de seguridad cifradas y comprobá la restauración.", "duplicati.com/download", A, "backup copia seguridad nube archivos"],
    ["samsung", "Samsung Magician", "Consultá firmware, salud y herramientas de migración para SSD Samsung.", "semiconductor.samsung.com/consumer-storage/support/tools/", W, "nvme disco clonar smart migrar"],
    ["seatools", "SeaTools", "Diagnóstico del fabricante para unidades internas y externas de Seagate.", "www.seagate.com/support/downloads/seatools/", P, "smart comprobar hdd disco"],
  ]);

  grupo("drivers", [
    ["intel", "Intel Driver & Support", "Detectá actualizaciones de gráficos, Wi-Fi y Bluetooth para equipos Intel.", "www.intel.com/content/www/us/en/support/detect.html", W, "driver intel dsa wifi red controlador"],
    ["nvidia", "NVIDIA Drivers", "Seleccioná la familia de tu GPU y descargá el controlador compatible.", "www.nvidia.com/es-la/drivers/", P, "driver geforce gtx rtx grafica placa video"],
    ["amd", "AMD Drivers", "Controladores para Radeon, Ryzen y chipsets de placas AMD.", "www.amd.com/es/support/download/drivers.html", P, "driver gpu chipset placa video am4 am5"],
    ["catalog", "Microsoft Update Catalog", "Localizá drivers por ID de hardware y actualizaciones por número KB.", "www.catalog.update.microsoft.com/", W, "driver desconocido update controlador offline pci ven dev usb vid pid"],
    ["lenovo", "Lenovo PC Support", "Buscá BIOS, controladores y manuales por modelo o número de serie.", "pcsupport.lenovo.com/ar/es/", W, "driver notebook ideapad thinkpad legion wifi audio firmware"],
    ["dell", "Dell Support", "Encontrá drivers, manuales y diagnósticos por etiqueta de servicio.", "www.dell.com/support/home/es-ar", W, "bios notebook latitude inspiron service tag wifi audio firmware"],
    ["hp", "HP Drivers", "Controladores y firmware para notebooks, equipos de escritorio e impresoras HP.", "support.hp.com/ar-es/drivers", W, "bios compaq pavilion victus officejet impresora wifi audio"],
    ["asus", "ASUS Download Center", "Descargá utilidades, BIOS y drivers para notebooks y placas ASUS.", "www.asus.com/latin/support/download-center/", W, "rog tuf zenbook vivobook firmware wifi"],
    ["acer", "Acer Support", "Localizá el paquete correcto por modelo, serie o SNID del equipo.", "www.acer.com/ar-es/support/drivers-and-manuals", W, "driver bios notebook aspire nitro wifi"],
    ["gigabyte", "Gigabyte Support", "Ubicá BIOS y drivers según modelo y revisión de placa madre.", "www.gigabyte.com/Support", W, "motherboard aorus chipset firmware"],
    ["msi", "MSI Support", "Buscá BIOS, manuales y software para notebooks y motherboards MSI.", "www.msi.com/support", W, "mother firmware driver placa madre"],
    ["brother", "Brother Support", "Paquetes para impresión y escaneo, manuales y ayuda por modelo.", "support.brother.com/", A, "impresora escaner scanner driver no imprime"],
    ["epson", "Epson Argentina", "Drivers y manuales de impresoras, escáneres y equipos EcoTank.", "epson.com.ar/Soporte/sh/s", A, "impresora scanner driver no imprime"],
    ["rst", "Intel RST y VMD", "Qué revisar si el instalador de Windows no encuentra el SSD en equipos Intel.", "rog.asus.com/es/support/faq/1044458/", W, "no aparece disco instalar falta driver nvme no detecta unidad", "", "Guía de ASUS. Para otros fabricantes buscá el controlador del modelo exacto. No cambies el modo del controlador de un sistema instalado sin respaldo."],
    ["intelcenter", "Descargas de Intel", "Buscá manualmente drivers de red, gráficos y almacenamiento para uso sin conexión.", "www.intel.com/content/www/us/en/download-center/home.html", P, "wifi lan ethernet bluetooth rst red sin internet controlador"],
  ]);

  grupo("seguridad", [
    ["adw", "AdwCleaner", "Detectá adware, barras y programas no deseados en Windows.", "www.malwarebytes.com/adwcleaner", W, "malware publicidad virus ventanas navegador popups", "downloads.malwarebytes.com/file/adwcleaner"],
    ["safety", "Microsoft Safety Scanner", "Escaneo puntual para detectar y eliminar malware en Windows.", "learn.microsoft.com/es-es/defender-endpoint/safety-scanner-download", W, "virus troyano antivirus msert", "go.microsoft.com/fwlink/?LinkId=212732", "Descarga para x64. Usá una copia reciente y revisá el resultado del análisis."],
    ["bitlocker", "Recuperación de BitLocker", "Buscá la clave de recuperación con el titular de la cuenta Microsoft.", w+"security/encryption/find-your-bitlocker-recovery-key", W, "bit locker cifrado bloqueado pin clave disco pide 48 digitos no arranca", "", "La clave es privada. Pedile al titular que la ingrese y evitá guardarla en historiales o notas."],
    ["bitbackup", "Respaldo de BitLocker", "Verificá dónde queda la clave antes de modificar el hardware o el arranque.", w+"security/encryption/back-up-your-bitlocker-recovery-key", W, "tpm cifrado recuperar clave cambio bios"],
    ["defender", "Microsoft Defender", "Elegí el tipo de análisis y revisá el historial de protección de Windows.", w+"security/threat-malware-protection/virus-and-threat-protection-in-the-windows-security-app", W, "virus antivirus malware sin conexion offline seguridad"],
    ["eset", "ESET Online Scanner", "Segunda opinión para revisar un equipo con indicios de infección.", "www.eset.com/int/home/online-scanner/", W, "virus malware antivirus troyano"],
    ["virustotal", "VirusTotal", "Consultá la reputación de una URL o el hash de un archivo sospechoso.", "www.virustotal.com/gui/home/search", A, "virus malware verificar archivo sha256 link phishing", "", "Usá el hash. No envíes archivos de clientes, direcciones privadas ni enlaces con credenciales."],
    ["ransom", "No More Ransom", "Identificá la familia de ransomware y consultá herramientas de recuperación.", "www.nomoreransom.org/es/index.html", A, "secuestro archivos cifrados ransomware virus", "", "Aislá el equipo afectado y preservá una copia. Evitá compartir material confidencial."],
    ["updates", "Firmas de Defender", "Descargá las definiciones de seguridad para actualizar equipos sin conexión.", "www.microsoft.com/en-us/wdsi/defenderupdates", W, "sin internet offline antivirus virus"],
  ]);

  grupo("redes", [
    ["meter","Ping Test · Meter.net","Medí el tiempo de respuesta y cuánto varía entre muestras en el navegador.","www.meter.net/ping-test/",A,"pin test ping test ping alto latencia jitter lag internet wifi lento estabilidad cortes sin instalar","",
      "Usá Start ping test. Anotá servidor, ping y jitter en ms. Repetí por cable y por Wi-Fi contra el mismo servidor. Usa WebSockets y mide hasta el servidor de prueba. El ping de consola usa otro protocolo."],
    ["packetloss","Pérdida de paquetes · Packet Loss Test","Detectá paquetes perdidos o tardíos en una conexión con microcortes.","packetlosstest.com/",A,"perdida de paquetes microcortes se corta lag ping estabilidad internet videollamada jitter webrtc sin instalar","",
      "Elegí un servidor cercano y repetí con los mismos ajustes. Diferenciá paquetes perdidos de los que llegaron tarde. Si WebRTC está bloqueado, la prueba puede no iniciar."],
    ["wifi", "Reparar Wi-Fi", "Diagnóstico guiado para equipos que no ven la red o se conectan sin Internet.", w+"experience/connectivity-networking/fix-wi-fi-connection-issues-in-windows", W, "no conecta sin wifi internet se corta dns router adaptador no internet no wifi"],
    ["fast", "Fast.com", "Medí descarga, subida y latencia de la conexión desde el navegador.", "fast.com/es/", A, "velocidad speedtest internet lento ping"],
    ["cloudflare", "Cloudflare Speed Test", "Compará latencia, variación y pérdida. Puede usar hasta 200 MB al abrir.", "speed.cloudflare.com/", A, "speedtest red lenta internet wifi ping jitter latencia bajo carga bufferbloat estabilidad","",
      "Pedí permiso antes de abrirlo, sobre todo en redes medidas. Compará la latencia en reposo con la de subida y descarga. Si empeora al subir archivos, pausá la sincronización con autorización y repetí la llamada."],
    ["tcpview", "TCPView", "Identificá qué programas locales mantienen conexiones TCP o UDP.", sys+"tcpview/", W, "sysinternals internet proceso conexiones puertos", zip+"TCPView.zip"],
    ["ping", "Diagnóstico con ping", "Guía de Microsoft para comprobar conectividad y tiempos de respuesta.", "learn.microsoft.com/es-es/windows-server/administration/windows-commands/ping", W, "latencia internet red perdida paquetes cmd"],
    ["ipconfig", "Configuración de IP", "Revisá la IP, la puerta de enlace y los servidores DNS de Windows.", "learn.microsoft.com/es-es/windows-server/administration/windows-commands/ipconfig", W, "ipconfig dhcp router internet dns cmd"],
    ["rustdesk", "RustDesk", "Asistencia remota para una sesión de soporte acordada con el cliente.", "rustdesk.com/", A, "escritorio remoto acceso asistencia", "", "Usá una sesión autorizada y temporal. Cerrá la conexión al terminar."],
  ]);

  grupo("licencias", [
    ["mas", "Microsoft Activation Scripts", "Repositorio de MAS con documentación sobre activación de Windows y Office.", "github.com/massgravel/Microsoft-Activation-Scripts", W, "mass activation activador massgrave scripts mas win office", "", "Proyecto de terceros, independiente de Microsoft. No otorga licencias. Verificá los permisos del cliente y revisá cualquier script antes de usarlo."],
    ["activate", "Activar Windows", "Identificá la edición instalada y el tipo de licencia digital o clave de producto.", w+"activation/activate-windows", W, "activar licencia digital windows 10 11 activacion microsoft"],
    ["key", "Clave de producto", "Dónde buscar la clave original según cómo se haya adquirido Windows.", w+"activation/find-your-windows-product-key", W, "product key serial oem licencia windows activar"],
    ["reactivate", "Cambio de hardware", "Reactivá Windows con la licencia vinculada después de cambiar componentes.", w+"activation/reactivating-windows-after-a-hardware-change", W, "activar placa madre mother no activa licencia digital motherboard"],
    ["acterror", "Errores de activación", "Buscá un código de error de Windows y los pasos para resolverlo.", w+"activation/get-help-with-windows-activation-errors", W, "0xc004 0x803f7001 activar no activa windows licencia"],
    ["officeactivate", "Activación de Office", "Resolvé avisos de producto sin licencia y problemas de cuenta en Microsoft 365.", ms+"microsoft-365-activation-licensing/office-install/unlicensed-product-and-activation-errors-in-office", W, "activar excel word office 365 error licencia"],
  ]);

  grupo("reparacion", [
    ["startup", "Reparación de inicio", "Intentá reparar un Windows que no inicia desde el entorno de recuperación.", w+"experience/startup-boot/startup-repair", W, "no arranca no bootea no inicia bucle reparación automática winre boot bcd"],
    ["winre", "Recuperación de Windows", "Compará restauración, desinstalación de actualizaciones y reinstalación.", w+"experience/backup-recovery/recovery-options-in-windows", W, "no inicia no arranca reparar windows restablecer punto restauracion winre"],
    ["sfc", "DISM y SFC", "Comprobá y repará componentes y archivos de sistema dañados en Windows.", w+"experience/backup-recovery/using-system-file-checker-in-windows", W, "scannow cmd corrupto reparar windows dll errores"],
    ["bsod", "Pantallazos azules", "Guía para investigar códigos de detención y reinicios inesperados.", w+"experience/performance-optimization/troubleshooting-windows-unexpected-restarts-and-stop-code-errors", W, "pantalla azul bsod se reinicia no arranca stop code whea"],
    ["screen", "Pantalla negra", "Revisá salida de video, cables y controladores cuando la PC no da imagen.", w+"hardware/display-graphics/troubleshooting-blank-screens-in-windows", W, "pantalla negra sin señal no enciende monitor video negro cursor"],
    ["audio", "Problemas de audio", "Revisá la salida seleccionada y los controladores si no hay sonido.", w+"hardware/audio/fix-sound-or-audio-problems-in-windows", W, "parlantes auriculares sin sonido no se escucha driver sonido"],
    ["update", "Reparar Windows Update", "Pasos para solucionar errores de descarga e instalación de actualizaciones.", w+"deployment/updates-lifecycle/troubleshoot-problems-updating-windows", W, "update no actualiza parches error windows"],
    ["printer", "Problemas de impresión", "Revisá conexión, estado y controlador si Windows no detecta la impresora.", w+"hardware/printer/fix-printer-connection-and-printing-problems-in-windows", W, "impresora no imprime offline sin conexion"],
    ["queue", "Cola de impresión", "Resolvé trabajos atascados que impiden imprimir nuevos documentos.", w+"hardware/printer/fix-print-job-stuck-in-queue-errors-in-windows", W, "impresora no imprime spooler cola bloqueada"],
    ["autoruns", "Autoruns", "Revisá servicios y programas que se cargan al iniciar Windows.", sys+"autoruns/", W, "sysinternals inicio lento arranque se cuelga publicidad", zip+"Autoruns.zip"],
    ["reinstall", "Reinstalar Windows", "Elegí qué conservar y cómo reinstalar con un medio de instalación.", w+"deployment/install-upgrade/reinstall-windows-with-the-installation-media", W, "instalacion limpia formatear windows iso usb"],
    ["macrecovery", "Recuperación de macOS", "Reinstalá el sistema desde Recuperación en equipos Mac Intel o Apple Silicon.", "support.apple.com/es-es/102655", M, "macbook mac no arranca reinstalar formatear"],
    ["mbr", "MBR2GPT", "Requisitos para pasar un disco de sistema de MBR a GPT en Windows.", "learn.microsoft.com/es-es/windows/deployment/mbr-to-gpt", W, "uefi bios particion no instala win11 convertir disco", "", "Respaldá los datos y las claves de recuperación. Comprobá la compatibilidad UEFI antes de convertir."],
  ]);

  grupo("hardware", [
    ["nopower", "Sin alimentación", "Diferenciá una falla de alimentación de un problema de arranque en una PC o notebook Dell.", "www.dell.com/support/contents/es-es/article/product-support/self-support-knowledgebase/fix-common-issues/no-power", P, "no enciende pc no prende notebook luces cargador fuente muerto"],
    ["post", "Falla de POST", "Consultá el diagnóstico de Dell para equipos que encienden sin completar la autoprueba.", "www.dell.com/support/contents/es-es/article/product-support/self-support-knowledgebase/fix-common-issues/no-post", P, "no arranca pitidos beeps led luces parpadean sin imagen no enciende"],
    ["ifixit", "iFixit Notebooks", "Guías ilustradas de desarme y reemplazo de piezas por marca y modelo.", "www.ifixit.com/Device/PC_Laptop", A, "laptop notebook reparación manual abrir desarmar teclado cambiar pantalla bisagras bateria"],
    ["ifixmac", "iFixit Mac", "Identificá una Mac y consultá procedimientos de reparación por componente.", "www.ifixit.com/Device/Mac", M, "macbook abrir manual despiece teclado pantalla"],
    ["battery", "Salud de la batería", "Consultá la capacidad de diseño y carga actual de la batería en una notebook.", w+"experience/power-battery/caring-for-your-battery-in-windows", W, "bateria dura poco descarga rapido no carga powercfg battery report"],
    ["swollen", "Batería hinchada", "Precauciones de iFixit ante una carcasa deformada o una batería inflada.", "www.ifixit.com/Wiki/What_to_do_with_a_swollen_battery", A, "riesgo bateria notebook trackpad levantado", "", "Dejá de usar y cargar el equipo. No presiones ni perfores la batería. Derivá su manejo a personal capacitado."],
    ["kingston", "Buscador de Kingston", "Consultá memorias RAM y SSD compatibles con el modelo del equipo.", "www.kingston.com/es/configurator", A, "ampliar memoria ram upgrade ddr slot ssd compatible"],
    ["ark", "Intel Product Specs", "Verificá socket, tipo de memoria y gráficos integrados de procesadores Intel.", "www.intel.com/content/www/us/en/ark.html", A, "ark compatibilidad cpu especificaciones procesador"],
    ["pcpart", "PCPartPicker", "Comprobá la compatibilidad preliminar al armar o actualizar una PC.", "pcpartpicker.com/list/", A, "armar pc componentes fuente consumo watts socket mother"],
    ["macboot", "Arranque de Mac", "Combinaciones de teclas y opciones de inicio según el procesador.", "support.apple.com/es-es/102603", M, "macbook recovery tecla arranque modo seguro"],
  ]);

  grupo("software", [
    ["ninite", "Ninite", "Elegí varias aplicaciones para instalarlas juntas en un equipo recién preparado.", "ninite.com/", W, "instalar programas basicos post formateo chrome office desatendido", "", "Consultá las condiciones de uso profesional antes de utilizarlo en equipos de clientes."],
    ["7zip", "7-Zip", "Comprimí archivos y extraé paquetes ZIP, 7z, RAR e imágenes ISO.", "www.7-zip.org/download.html", W, "descomprimir winrar abrir zip", "github.com/ip7z/7zip/releases/download/26.07/7z2607-x64.exe"],
    ["sysinternals", "Sysinternals Suite", "Paquete de utilidades de Microsoft para investigar problemas de Windows.", sys+"sysinternals-suite/", W, "diagnostico portable tecnicos procesos kit herramientas", zip+"SysinternalsSuite.zip"],
    ["office", "Microsoft 365 y Office", "Instalá o reinstalá Word, Excel y otras apps desde la cuenta del titular.", ms+"office/lifecycle/officeinstall/download-install-or-reinstall-microsoft-365-or-office-2024-on-a-pc-or-mac", "Windows macOS", "office instalar reinstalar 365 outlook"],
    ["libreoffice", "LibreOffice", "Suite de oficina para trabajar con documentos, planillas y presentaciones.", "es.libreoffice.org/descarga/", A, "office word excel alternativa libre ofimatica"],
    ["vlc", "VLC", "Reproductor de video y audio compatible con múltiples formatos.", "www.videolan.org/vlc/index.es.html", A, "codec peliculas avi mp4 mkv"],
    ["everything", "Everything", "Localizá archivos y carpetas por nombre en unidades de Windows.", "www.voidtools.com/downloads/", W, "buscar archivo perdido carpeta"],
    ["power", "PowerToys", "Utilidades para organizar ventanas, renombrar archivos y extraer texto.", "learn.microsoft.com/es-es/windows/powertoys/", W, "microsoft utilidades ocr"],
    ["firefox", "Mozilla Firefox", "Instaladores completos por sistema, arquitectura e idioma.", "www.mozilla.org/es-AR/firefox/all/", A, "navegador offline internet"],
    ["vc", "Visual C++ Redistributable", "Reponé bibliotecas de ejecución de Microsoft que faltan en aplicaciones.", "learn.microsoft.com/es-es/cpp/windows/latest-supported-vc-redist", W, "dll faltante vcruntime140 msvcp140 vc redist error", "aka.ms/vs/17/release/vc_redist.x64.exe", "Instalador x64. En la página de Microsoft también están disponibles los de x86 y ARM64."],
    ["dotnet", ".NET Runtime", "Descargá el entorno requerido por la versión de la aplicación que falla.", "dotnet.microsoft.com/es-es/download/dotnet", A, "framework runtime falta dll desktop"],
    ["uninstall", "Bulk Crap Uninstaller", "Desinstalá aplicaciones por lotes y revisá restos de instalaciones anteriores.", "www.bcuninstaller.com/", W, "borrar programas bloatware limpieza"],
  ]);

  grupo("desarrollo", [
    ["vscode", "Visual Studio Code", "Editor para revisar scripts, registros y archivos de configuración.", "code.visualstudio.com/Download", A, "vscode programar editor logs"],
    ["git", "Git", "Control de versiones para mantener scripts y configuraciones del taller.", "git-scm.com/downloads", A, "github desarrollo git bash"],
    ["notepad", "Notepad++", "Abrí registros y editá archivos de texto con resaltado de sintaxis.", "notepad-plus-plus.org/downloads/", W, "logs editor codigo txt"],
    ["python", "Python", "Instaladores e intérpretes para automatizar tareas repetitivas.", "www.python.org/downloads/", A, "programar scripts pip"],
    ["node", "Node.js", "Entorno de JavaScript para ejecutar utilidades y proyectos web locales.", "nodejs.org/es/download", A, "npm javascript desarrollo web"],
    ["virtualbox", "VirtualBox", "Creá máquinas virtuales para probar sistemas y reproducir fallas.", "www.virtualbox.org/wiki/Downloads", A, "virtualizar iso vm laboratorio"],
  ]);

  // Cada referencia lleva al código del proyecto. Una ficha sin marca puede
  // corresponder a software que todavía no revisamos.
  const fuentes = {
    smart:["smartmontools/smartmontools","GPL 2"],
    memtestplus:["memtest86plus/memtest86plus","GPL 2"],
    rescuezilla:["rescuezilla/rescuezilla","GPL 3"],
    rufus:["pbatard/rufus","GPL 3"],
    ventoy:["ventoy/Ventoy","GPL 3"],
    windirstat:["windirstat/windirstat","GPL 3"],
    uninstall:["BCUninstaller/Bulk-Crap-Uninstaller","Apache 2.0"],
    testdisk:["cgsecurity/testdisk","GPL 2"],
    photorec:["cgsecurity/testdisk","GPL 2"],
  };
  function proyecto(cat,id,title,repo,license,os,desc,tags,note) {
    fuentes[id]=[repo,license];
    grupo(cat,[[id,title,desc,"github.com/"+repo,os,tags,"",note]]);
  }
  proyecto("diagnostico","librehardware","Libre Hardware Monitor","LibreHardwareMonitor/LibreHardwareMonitor","MPL 2.0",W,
    "Compará carga, frecuencia y temperatura cuando aparece la lentitud.","sensores calor cpu gpu ventilador voltaje",
    "Tomá una lectura en reposo y otra al abrir la misma aplicación. Un sensor sin lectura puede no estar soportado. Si el equipo se apaga, evitá exigirlo.");
  proyecto("datos","gsmart","GSmartControl","ashaduri/gsmartcontrol","GPL 3",A,
    "Leé el historial SMART y los errores del disco con interfaz gráfica.","ssd hdd disco smart salud usb",
    "Primero leé el registro. Algunos adaptadores USB ocultan SMART. Si hay cortes, ruidos o datos en riesgo, frená antes de iniciar una autoprueba.");
  proyecto("usb","f3","F3 · Fight Flash Fraud","AltraMayor/f3","GPL 3","Linux macOS",
    "Contrastá la capacidad anunciada de una SD o un pendrive con datos de prueba.","usb capacidad falsa tarjeta sd memoria archivos corruptos",
    "Usá solo medios vacíos que puedas borrar. F3 escribe datos y algunas funciones destruyen particiones. Si falla, repetí con otro lector antes de culpar a la tarjeta.");
  proyecto("datos","czkawka","Czkawka","qarmin/czkawka","MIT",A,
    "Detectá archivos duplicados entre carpetas después de una migración.","fotos repetidas similares espacio liberar duplicados",
    "Compará por contenido y revisá las rutas. Dos fotos parecidas pueden ser ediciones distintas. Conservá el respaldo fuera de la búsqueda.");
  proyecto("datos","restic","restic","restic/restic","BSD de 2 cláusulas",A,
    "Creá copias por versiones y restaurá archivos puntuales en otra carpeta.","backup respaldo instantanea terminal recuperar",
    "Probá restaurar una carpeta con el titular antes de depender de esa copia. Acordá quién custodia la contraseña del repositorio.");
  proyecto("datos","dust","dust","bootandy/dust","Apache 2.0",A,
    "Ubicá las ramas que más espacio ocupan desde una terminal.","carpetas uso disco directorios espacio consola du",
    "Compará los directorios que más crecieron con el destino de los respaldos. Una carpeta sin permisos de lectura puede quedar fuera del total.");
  proyecto("redes","iperf","iPerf3","esnet/iperf","Tipo BSD","Linux macOS",
    "Medí la red entre dos equipos sin depender de la velocidad de Internet.","lan wifi cable velocidad local ancho banda",
    "Usá dos equipos autorizados en la red local. Dejá un extremo por cable y repetí la medición desde el mismo lugar. Cerrá la prueba al terminar.");
  proyecto("redes","localsend","LocalSend","localsend/localsend","Apache 2.0",A,
    "Pasá archivos entre equipos de la misma red sin una cuenta en la nube.","transferir lan wifi compartir celular",
    "Confirmá el nombre del receptor con un archivo de prueba sin datos personales. En redes de invitados el aislamiento puede impedir la conexión.");
  proyecto("redes","syncthing","Syncthing","syncthing/syncthing","MPL 2.0",A,
    "Sincronizá carpetas entre los equipos del taller.","sincronizar transferir archivos red",
    "Probá con una carpeta descartable. Los borrados se pueden propagar. Mantené una copia independiente y quitá los vínculos temporales al entregar.");
  proyecto("software","sharex","ShareX","ShareX/ShareX","GPL 3",W,
    "Documentá un error intermitente con capturas de una zona de la pantalla.","recorte captura grabar evidencia error",
    "Con permiso del titular, elegí guardado local y desactivá la subida automática. Recortá datos privados antes de compartir la evidencia.");
  for (const item of recursos) {
    if (!Object.hasOwn(fuentes,item.id)) continue;
    const [repo,license]=fuentes[item.id];
    item.code="https://github.com/"+repo;
    item.license=license;
    item.tags+=" codigo abierto open source "+license;
  }
  // Los grupos solo ordenan la portada. Las categorías y los IDs se conservan.
  const tareas = [
    {title:"Detectar el cuello de botella", tip:"Medí en reposo y al abrir la aplicación que falla. Compará el mismo intervalo.", guide:"pc-lenta",
      ids:["crystal","librehardware","memtestplus","gsmart","procmon","windirstat"]},
    {title:"Rescatar datos y migrar discos", tip:"Identificá origen y destino por modelo y capacidad. Guardá la recuperación en otra unidad.", guide:"datos",
      ids:["ddrescue","rescuezilla","testdisk","photorec","restic","czkawka"]},
    {title:"Arrancar desde USB", tip:"Probá el medio en otra PC hasta ver el menú de inicio. Salí sin instalar.", guide:"instalar",
      ids:["rufus","ventoy","f3","win11","systemrescue","ubuntu"]},
    {title:"Aislar problemas de red", tip:"Compará cable y Wi-Fi contra el mismo equipo local antes de medir Internet.", guide:"wifi",
      ids:["iperf","localsend","syncthing","ipconfig","ping","cloudflare"]},
  ];
  const portada=tareas.flatMap(t=>t.ids);
  const otras = Object.keys(categorias).map(cat=>({title:categorias[cat][0],
    ids:recursos.filter(r=>r.cat===cat && !portada.includes(r.id)).map(r=>r.id)})).filter(t=>t.ids.length);
  const grupos=tareas.concat(otras);
  return { categorias, lista:recursos, grupos };
})();
if (typeof module !== "undefined") module.exports = catalogo;
