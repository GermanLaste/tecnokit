// Ficha: identificador, título, descripción, fuente, plataformas, búsqueda, descarga y aviso opcionales.
// Las descargas tienen un enlace de respaldo a la página del editor.
const catalogoES = (() => {
  const archivos=typeof module==="undefined"?descargas:require("./descargas");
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
    software: ["Programas", "blocks", "violet"],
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
    ["win11", "Windows 11", "La herramienta de Microsoft permite crear un USB o guardar una ISO de Windows 11.", "www.microsoft.com/es-es/software-download/windows11", W, "formatear instalar reinstalar sistema operativo media creation tool usb bootear 64 bits"],
    ["archive", "Internet Archive", "Buscá sistemas operativos antiguos, imágenes ISO y software histórico.", "archive.org/search?query=mediatype%3Asoftware%20AND%20%28title%3A%22operating%20system%22%20OR%20subject%3A%22operating%20systems%22%29", A, "retro windows 7 xp 98 vista win95 dos os iso viejos archivo legacy abandonware", "", "Archivo comunitario. Revisá origen, licencia y suma de verificación de cada imagen. Para equipos de clientes, priorizá la imagen del fabricante."],
    ["win10", "Windows 10", "Creá un USB o una ISO de Windows 10 con la herramienta de Microsoft. El soporte estándar terminó.", "www.microsoft.com/es-es/software-download/windows10", W, "iso windows 10 media creation tool usb legacy", "", "El soporte estándar de Windows 10 terminó. Comprobá la edición y la cobertura de seguridad antes de destinarlo a uso diario."],
    ["ubuntu", "Ubuntu Desktop", "Imagen de escritorio para instalar Linux o probar el hardware desde un USB.", "ubuntu.com/download/desktop", L, "iso live lts probar sin instalar rescate linux"],
    ["mint", "Linux Mint", "Elegí Cinnamon, MATE o Xfce para renovar una notebook con pocos recursos.", "linuxmint.com/download.php", L, "iso pc vieja lenta liviano ligero linux"],
    ["macos", "Instaladores de macOS", "Conseguí versiones compatibles desde Apple para reinstalar una Mac.", "support.apple.com/es-es/102662", M, "macbook os x imac recovery apple dmg"],
    ["debian", "Debian", "Imágenes de instalación para servidores, escritorios y equipos de laboratorio.", "www.debian.org/distrib/index.es.html", L, "netinst linux iso estable"],
    ["fedora", "Fedora Workstation", "Descargá la imagen de Fedora para probar compatibilidad en hardware reciente.", "fedoraproject.org/workstation/download", L, "linux iso live"],
    ["chromeos", "ChromeOS Flex", "Consultá los equipos certificados y cómo preparar un instalador de prueba.", "support.google.com/chromeosflex/answer/11552529?hl=es", A, "chromebook pc antigua vieja google chrome os boot usb"],
    ["freedos", "FreeDOS", "Entorno DOS libre para software antiguo y utilidades de fabricantes.", "www.freedos.org/download/", B, "retro msdos legacy iso"],
    ["eval", "Windows Server", "ISO de evaluación de Windows Server 2025 para laboratorios y pruebas de servidor.", "www.microsoft.com/es-es/evalcenter/evaluate-windows-server-2025", W, "iso server 2025 datacenter"],
    ["archive-soft", "Archivo de software", "Explorá colecciones preservadas de utilidades, CD-ROM y sistemas clásicos.", "archive.org/details/software", A, "internet archive retro drivers antiguos windows 95 98 dos software viejo", "", "Los aportes de terceros varían en procedencia y permisos. Comprobá ambos antes de usar un archivo."],
    ["winarm", "Windows 11 ARM", "ISO de Microsoft para PC con procesador ARM de 64 bits.", "www.microsoft.com/es-es/software-download/windows11arm64", W, "snapdragon arm64 surface"],
    ["eval-ltsc","Windows 11 LTSC · Evaluación","ISO oficial para probar Windows 11 Enterprise LTSC 2024 en un laboratorio. Español de España, 64 bits.","www.microsoft.com/es-es/evalcenter/download-windows-11-enterprise",W,"windows enterprise ltsc lsr ltcs evaluar testeo prueba 24h2 2024 microsoft x64","go.microsoft.com/fwlink/?linkid=2289211&clcid=0x40A&culture=es-es&country=es","Es una copia de evaluación. Para instalar en producción, usá el medio que corresponda a la licencia del equipo."],
    ["zorin","Zorin OS Core","Escritorio Linux con una disposición familiar para quien viene de Windows. Elegí Core para la edición gratuita.","zorin.com/os/download/",L,"linux escritorio iso migrar"],
    ["linuxlite","Linux Lite","Distribución de escritorio liviana. Probá primero el sonido, la red y el video desde el USB.","www.linuxliteos.com/download.php",L,"linux ligera pc vieja poca ram iso live xfce"],
    ["opensuse","openSUSE","Elegí Leap para una versión estable o Tumbleweed para actualizaciones continuas.","www.opensuse.org/",L,"linux leap tumbleweed iso"],
    ["ubuntu-server","Ubuntu Server LTS","Sistema Linux sin escritorio para montar un servidor de archivos o un laboratorio en una máquina virtual.","ubuntu.com/download/server",L,"servidor linux iso lts 26.04 laboratorio vm"],
  ]);

  // Cada variante apunta a su propia ficha de procedencia y al archivo de esa ficha.
  function agregarLtsc(version,year,build,mx,es) {
    const title=`Windows ${version} Enterprise LTSC ${year}`;
    const variants=[mx,es].map(([locale,region,suffix,size])=>{
      const key=`${locale}_windows_${version}_enterprise_ltsc_${year}_x64_dvd_${suffix}`;
      return {os:W,format:"ISO x64",label:`Español (${region}) · ${size} GB`,url:"https://archive.org/details/"+key,
        direct:`https://archive.org/download/${key}/${key}.iso`};
    });
    recursos.push({id:"ltsc"+version,title,cat:"sistemas",os:W,variants,
      desc:`ISO de ${build} para 64 bits. Copia comunitaria de Internet Archive. Verificá su integridad y tu licencia antes de usarla.`,
      tags:`windows enterprise ltsc lsr ltcs ltsc${year} win${version} español es mx mexico españa es es x64 64 bits internet archive descargar iso ${build}`,
      url:variants[0].url,direct:variants[0].direct,
      note:"Seleccioná el idioma del medio. Contrastá el archivo con una referencia de confianza del titular de la licencia. Para una PC de cliente, priorizá el medio de la organización. TecnoKit solo verificó que el enlace respondiera."});
  }
  agregarLtsc(10,2021,"21H2",["es-mx","México","f6aaf384","4,77"],["es-es","España","51d721ea","4,91"]);
  agregarLtsc(11,2024,"24H2",["es-mx","México","3310c094","5,02"],["es-es","España","77392d61","5,13"]);

  grupo("usb", [
    ["rufus", "Rufus", "Creá un USB booteable a partir de una imagen ISO de Windows o Linux.", "rufus.ie/es/", W, "pendrive bootear formatear usb arranque gpt mbr uefi instalar sistema operativo", "github.com/pbatard/rufus/releases/download/v4.16/rufus-4.16p.exe", "Elegí la arquitectura de la PC que prepara el pendrive. Al grabar se borra el USB seleccionado. Confirmá unidad y capacidad."],
    ["ventoy", "Ventoy", "Arrancá varias imágenes ISO desde un solo pendrive multiboot.", "www.ventoy.net/en/download.html", P, "usb booteable multiple arranque bootear", "github.com/ventoy/Ventoy/releases/download/v1.1.19/ventoy-1.1.19-windows.zip", "Elegí el sistema desde el que vas a preparar el USB. La primera instalación puede borrar el contenido del pendrive."],
    ["hiren", "Hiren’s BootCD PE", "Entorno de rescate con utilidades de diagnóstico y recuperación de datos.", "www.hirensbootcd.org/download/", B, "windows pe live iso hirens boot cd no arranca rescate", "www.hirensbootcd.org/files/HBCD_PE_x64_v2.0.3.iso", "Imagen ISO de gran tamaño para equipos x64. Compará el hash con el publicado por el proyecto."],
    ["etcher", "balenaEtcher", "Grabá imágenes de sistema en pendrives o tarjetas SD y verificá la escritura.", "etcher.balena.io/", A, "linux mac iso usb flash img sd"],
    ["systemrescue", "SystemRescue", "Sistema Linux en vivo para rescatar archivos y revisar particiones sin iniciar Windows.", "www.system-rescue.org/Download/", B, "linux usb no inicia iso reparar rescate live"],
    ["macusb", "USB de macOS", "Guía de Apple para crear un instalador de arranque en una unidad externa.", "support.apple.com/es-es/101578", M, "macbook bootear booteable createinstallmedia"],
    ["media", "Medios de Windows", "Prepará un USB de instalación o recuperación con la guía de Microsoft.", w+"deployment/install-upgrade/create-installation-media-for-windows", W, "instalar formatear reinstalar usb bootear media creation tool"],
    ["supergrub", "Super Grub2 Disk", "Localizá sistemas instalados cuando falla el menú de arranque. Elegí una imagen para USB o CD.", "www.supergrubdisk.org/category/download/supergrub2diskdownload/super-grub2-disk-stable/", B, "dual boot no arranca grub linux uefi", "", "Para USB, extraé la imagen IMG del ZIP y grabala en un pendrive vacío. La imagen clásica es una alternativa si falla la edición principal."],
  ]);

  grupo("diagnostico", [
    ["usbtree","USB Device Tree Viewer","Mirá a qué puerto quedó conectado un dispositivo y a qué velocidad negoció el enlace.","www.uwe-sieber.de/usbtreeview_e.html",W,"usb lento pendrive cable hub puerto usb 2 3 usbtreeview velocidad superspeed","","Probá la misma unidad primero en el hub y después directo en la PC. Si cambia de High-Speed a SuperSpeed, repetí con otro cable. La velocidad del enlace no mide la escritura real."],
    ["batteryinfo","BatteryInfoView","Leé la capacidad de diseño y la carga completa de la batería de una notebook sin instalar nada.","www.nirsoft.net/utils/battery_information_view.html",W,"bateria carga desgaste capacidad portatil notebook nirsoft mwh","","Con la misma batería, compará Designed Capacity y Full Charged Capacity. Si falta un dato, el equipo puede no informarlo. Evitá compartir el número de serie."],
    ["latencymon","LatencyMon · Home","Investigá chasquidos o cortes de audio en Windows. Edición doméstica. Para uso profesional consultá la licencia.","www.resplendence.com/latencymon",W,"audio sonido chasquidos latencia drivers dpc interrupciones saltos","","Repetí la reproducción que falla y compará con un período sin cortes. Un pico de latencia por sí solo no demuestra que un controlador esté dañado. Consultá la edición profesional para el taller."],
    ["fastfetch","Fastfetch","Identificá sistema, CPU, memoria y gráfica desde la terminal al recibir una máquina.","github.com/fastfetch-cli/fastfetch",A,"inventario informe hardware modelo pc consola especificaciones linux","","Abrí una terminal en la carpeta del programa y ejecutá fastfetch. Revisá el resultado antes de compartirlo. Puede contener el usuario y el nombre del equipo."],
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
    ["hptest", "HP Hardware Diagnostics", "Diagnóstico de HP para componentes, batería, almacenamiento y memoria.", "support.hp.com/us-en/help/hp-pc-hardware-diagnostics", W, "uefi hp test bateria notebook ram","","Este paquete es para equipos HP compatibles con Windows. Confirmá el modelo en HP. Para probar antes del arranque, buscá la edición UEFI en el sitio."],
  ]);

  grupo("datos", [
    ["testdisk", "TestDisk", "Localizá particiones perdidas y revisá tablas de partición dañadas.", "www.cgsecurity.org/wiki/TestDisk_Download", A, "recuperar archivos disco raw particion borrada", "www.cgsecurity.org/testdisk-7.2.win64.zip", "El paquete también incluye PhotoRec. Trabajá sobre una copia y recuperá en otro disco."],
    ["photorec", "PhotoRec", "Recupera fotos y documentos borrados de una SD o disco. Busca el contenido aunque se haya perdido la carpeta.", "www.cgsecurity.org/wiki/PhotoRec_ES", A, "fotorrec fotorec photorec qphotorec borrado formateado datos recuperar archivos pendrive tarjeta sd", "www.cgsecurity.org/testdisk-7.2.win64.zip", "En Windows, el ZIP de TestDisk incluye PhotoRec y la interfaz gráfica QPhotoRec. Trabajá sobre una imagen y guardá los resultados en otro disco. Es posible que no recuperes nombres ni carpetas."],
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
    ["safety", "Microsoft Safety Scanner", "Escaneo puntual para detectar y eliminar malware en Windows.", "learn.microsoft.com/es-es/defender-endpoint/safety-scanner-download", W, "virus troyano antivirus msert", "go.microsoft.com/fwlink/?LinkId=212732", "Elegí la arquitectura de Windows. Usá una copia reciente y revisá el resultado del análisis."],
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
    ["naps2","NAPS2","Escaneá a PDF y probá si una multifunción responde fuera del programa del fabricante.","www.naps2.com/download",A,"escaner escaner scanner impresora pdf ocr twain wia multifuncion","","Usá una hoja de prueba sin datos personales. Si el escáner aparece en Windows, compará perfiles WIA y TWAIN cuando ambos estén disponibles. Confirmá la vista previa antes de guardar."],
    ["brave","Brave","Navegador recomendado para uso diario. Bloquea anuncios y rastreadores de forma integrada.","brave.com/es/download/",A,"browser instalar brave navegador recomendado internet privacidad publicidad anti anuncios chrome","github.com/brave/brave-browser/releases/latest/download/BraveBrowserStandaloneSetup.exe","Probá las páginas habituales del cliente. Si alguna falla, revisá las protecciones solo para ese sitio."],
    ["ublock","uBlock Origin","Extensión de Firefox que bloquea anuncios y rastreadores. Se instala desde la tienda de Mozilla.","addons.mozilla.org/es-ES/firefox/addon/ublock-origin/",A,"bloqueador ublock origin publicidad anti anuncios adblock firefox navegador extension","", "Abrí el enlace con Firefox y comprobá que el autor sea Raymond Hill. Para Chrome, buscá uBlock Origin Lite."],
    ["ublock-lite","uBlock Origin Lite","Extensión de Raymond Hill para bloquear anuncios en Chrome. Tiene controles distintos de la versión de Firefox.","chromewebstore.google.com/detail/ublock-origin-lite/ddkjiahejlhfcafbddmgiahcphecmpfh",A,"ublock origin lite chromium chrome anti anuncios publicidad adblock navegador extension"],
    ["qbittorrent","qBittorrent","Cliente de torrents para descargar archivos compartidos por pares, como una ISO de Linux.","www.qbittorrent.org/download",A,"torrent bittorrent qbitorrent magnet descargas p2p","downloads.sourceforge.net/project/qbittorrent/qbittorrent-win32/qbittorrent-5.3.2/qbittorrent_5.3.2_x64_setup.exe","Usalo con material autorizado. Confirmá carpeta y límites de subida con el titular. El programa puede seguir compartiendo después de completar la descarga."],
    ["sumatra","SumatraPDF","Lector liviano para abrir PDF, manuales y libros EPUB en equipos con pocos recursos.","www.sumatrapdfreader.org/download-free-pdf-viewer",W,"sumatra pdf lector adobe reader documentos oficina abrir","www.sumatrapdfreader.org/dl/rel/3.6.1/SumatraPDF-3.6.1-64-install.exe"],
    ["ninite", "Ninite", "Elegí varias aplicaciones para instalarlas juntas en un equipo recién preparado.", "ninite.com/", W, "instalar programas basicos post formateo chrome office desatendido", "", "Consultá las condiciones de uso profesional antes de utilizarlo en equipos de clientes."],
    ["7zip", "7-Zip", "Creá ZIP y 7z. Extraé archivos RAR o abrí una ISO para copiar un archivo sin montarla.", "www.7-zip.org/download.html", W, "descomprimir winrar abrir zip", "github.com/ip7z/7zip/releases/download/26.07/7z2607-x64.exe"],
    ["sysinternals", "Sysinternals Suite", "Paquete de utilidades de Microsoft para investigar problemas de Windows.", sys+"sysinternals-suite/", W, "diagnostico portable tecnicos procesos kit herramientas", zip+"SysinternalsSuite.zip"],
    ["office", "Microsoft 365 y Office", "Instalá o reinstalá Word, Excel y otras apps desde la cuenta del titular.", ms+"office/lifecycle/officeinstall/download-install-or-reinstall-microsoft-365-or-office-2024-on-a-pc-or-mac", "Windows macOS", "office instalar reinstalar 365 outlook"],
    ["libreoffice", "LibreOffice", "Suite de oficina para trabajar con documentos, planillas y presentaciones.", "es.libreoffice.org/descarga/", A, "office word excel alternativa libre ofimatica"],
    ["vlc", "VLC", "Reproductor de video y audio compatible con múltiples formatos.", "www.videolan.org/vlc/index.es.html", A, "codec peliculas avi mp4 mkv"],
    ["everything", "Everything", "Localizá archivos y carpetas por nombre en unidades de Windows.", "www.voidtools.com/downloads/", W, "buscar archivo perdido carpeta"],
    ["power", "PowerToys", "Utilidades para organizar ventanas, renombrar archivos y extraer texto.", "learn.microsoft.com/es-es/windows/powertoys/", W, "microsoft utilidades ocr"],
    ["firefox", "Mozilla Firefox", "Instaladores completos por sistema, arquitectura e idioma.", "www.mozilla.org/es-AR/firefox/all/", A, "navegador offline internet"],
    ["vc", "Visual C++ Redistributable", "Reponé bibliotecas de ejecución de Microsoft que faltan en aplicaciones.", "learn.microsoft.com/es-es/cpp/windows/latest-supported-vc-redist", W, "dll faltante vcruntime140 msvcp140 vc redist error", "aka.ms/vs/17/release/vc_redist.x64.exe", "Elegí la arquitectura que necesita la aplicación. Un programa de 32 bits puede necesitar x86 incluso en Windows de 64 bits."],
    ["dotnet", ".NET 10 Runtime", "Ejecutá aplicaciones que piden .NET 10. En Windows incluye Desktop Runtime. Para otra edición, abrí Ver versiones.", "dotnet.microsoft.com/es-es/download/dotnet", A, "framework runtime falta dll desktop", "", "Revisá el nombre y la versión que indica el error. Las aplicaciones que piden .NET Framework, ASP.NET Core o una versión anterior pueden necesitar otra descarga."],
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
    fastfetch:["fastfetch-cli/fastfetch","MIT"],
    naps2:["cyanfish/naps2","GPL 2+"],
    brave:["brave/brave-browser","MPL 2.0"],
    ublock:["gorhill/uBlock","GPL 3"],
    "ublock-lite":["uBlockOrigin/uBOL-home","GPL 3"],
    qbittorrent:["qbittorrent/qBittorrent","GPL 2 / GPL 3"],
    firefox:["mozilla-firefox/firefox","MPL 2.0"],
    libreoffice:["LibreOffice/core","MPL 2.0"],
    vlc:["videolan/vlc","GPL 2 / LGPL 2.1"],
    etcher:["balena-io/etcher","Apache 2.0"],
    git:["git/git","GPL 2"],
    node:["nodejs/node","MIT"],
    dotnet:["dotnet/runtime","MIT"],
    notepad:["notepad-plus-plus/notepad-plus-plus","GPL 3 con excepciones"],
    "7zip":["ip7z/7zip","LGPL / BSD / unRAR"],
    sumatra:["sumatrapdfreader/sumatrapdf","(A)GPL 3"],
    power:["microsoft/PowerToys","MIT"],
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
    "Buscador de duplicados con interfaz gráfica. Compará dos carpetas de fotos antes de borrar copias repetidas.","czk czkawka fotos repetidas similares espacio liberar duplicados",
    "Compará por contenido y revisá las rutas. Dos fotos parecidas pueden ser ediciones distintas. Conservá el respaldo fuera de la búsqueda.");
  proyecto("datos","restic","restic","restic/restic","BSD de 2 cláusulas",A,
    "Programa de copias de seguridad por consola. Permite volver a la versión de un archivo anterior a un cambio.","backup respaldo instantanea terminal recuperar restick",
    "Probá restaurar una carpeta con el titular antes de depender de esa copia. Acordá quién custodia la contraseña del repositorio.");
  proyecto("datos","dust","dust","bootandy/dust","Apache 2.0",A,
    "Muestra en la terminal qué carpetas ocupan más espacio. Sirve para ubicar qué llenó el disco sin abrir cada carpeta.","dusk carpetas uso disco directorios espacio consola du",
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
  grupo("drivers",[
    ["sdio","Snappy Driver Installer Origin","Instalá el driver de red sin conexión después de formatear. Prepará los paquetes en el taller.","www.glenn.delahoy.com/snappy-driver-installer-origin/",W,
      "sdio falta wifi drivers sin internet ethernet lan notebook offline drivers sin conexion formateo","","El ZIP trae solo el programa. El torrent incluye los paquetes y puede ocupar decenas de GB. Priorizá el fabricante y evitá actualizar en bloque lo que ya funciona."],
    ["ddu","Display Driver Uninstaller","Limpiá restos de un driver de video cuando falla la desinstalación normal de NVIDIA, AMD o Intel.","www.wagnardsoft.com/display-driver-uninstaller-ddu",W,
      "ddu cambio placa video gpu pantalla negra driver grafico radeon geforce","","Dejá listo el controlador correcto y un punto de restauración. Seguí las indicaciones de Wagnardsoft para usar el modo seguro. Evitá la limpieza como rutina."],
  ]);
  grupo("usb",[
    ["unattend","Schneegans · Autounattend","Generá desde la web un XML para repetir idioma, teclado y otras opciones al instalar Windows.","schneegans.de/windows/unattend-generator/",W,
      "autounattend.xml instalación desatendida automatizar instalar windows 11 pendrive formatear varias pc oobe","","Dejá manual la elección del disco. No ingreses claves ni contraseñas del cliente. Revisá el XML y probalo en una máquina virtual antes de llevarlo al taller."],
    ["h2testw","H2testw","Comprobá si un pendrive o una microSD guarda y devuelve la capacidad que promete.","www.heise.de/download/product/h2testw-50539",W,
      "memoria falsa sd trucha adulterada usb pierde archivos capacidad real verificar tarjeta corrupta","","La prueba escribe en la unidad. Usá solo un medio vacío y prescindible, después de recuperar los datos. Si hay errores, repetí con otro lector."],
  ]);
  grupo("datos",[
    ["fabs","Fab’s AutoBackup 7 Pro","Migrá datos y configuraciones de varios perfiles de Windows desde otro disco. Herramienta paga.","store.fpnet.fr/en/software/12-fab-s-autobackup-pro.html",W,
      "fabs pasar todo a otra pc nueva usuario migrar perfiles correo favoritos datos backup reinstalar","","Requiere licencia. Pedí permiso para cada perfil y confirmá qué datos están solo en la nube. Los programas se reinstalan aparte."],
    ["disk2vhd","Disk2vhd","Convertí una instalación física de Windows en un disco virtual para probar una aplicación antigua.",sys+"disk2vhd",W,
      "p2v virtualizar pc vieja sistema heredado programa viejo hyper-v vhd vhdx migrar maquina virtual","","Usalo en discos sanos. No admite volúmenes con BitLocker activo. La copia contiene datos del cliente. Verificá la licencia y si el programa depende de hardware físico."],
  ]);
  grupo("diagnostico",[
    ["usblog","USBLogView","Descubrí qué dispositivo se desconecta cuando Windows hace el sonido de USB sin motivo aparente.","www.nirsoft.net/utils/usb_log_view.html",W,
      "usb se desconecta solo ruido sonido intermitente conecta mouse teclado puerto falso contacto nirsoft","","Registra los cambios mientras está abierto. Quitá los números de serie antes de compartir el registro."],
  ]);
  grupo("redes",[
    ["pinginfo","PingInfoView","Compará el ping al router y a Internet al mismo tiempo para ubicar cortes intermitentes.","www.nirsoft.net/utils/multiple_ping_tool.html",W,
      "ping simultaneo varios destinos router internet se corta red puerta enlace nirsoft","","Elegí destinos autorizados que respondan a ping. Algunos equipos limitan las respuestas. Confirmá la caída con la aplicación afectada."],
  ]);
  proyecto("drivers","rapr","Driver Store Explorer","lostindark/DriverStoreExplorer","GPL 2",W,
    "Identificá y exportá los drivers de terceros antes de reinstalar Windows.","rapr driverstoreexplorer respaldo guardar controladores drivers viejos incompatibles copia antes de formatear inf",
    "Exportá los paquetes completos. El CSV solo enumera controladores. Un paquete sin dispositivo asociado todavía puede ser necesario.");
  proyecto("diagnostico","why11","WhyNotWin11","rcmaehl/WhyNotWin11","LGPL 3",W,
    "Identificá qué requisito de Windows 11 falla en una PC, desde el TPM hasta el procesador.","compatibilidad requisitos no compatible windows 11 tpm 2.0 secure boot arranque seguro",
    "Confirmá el resultado con el fabricante. Antes de tocar el firmware, comprobá que el titular tenga acceso a la recuperación de BitLocker.");
  proyecto("software","uniget","UniGetUI","Devolutions/UniGetUI","MIT",W,
    "Guardá una selección de programas para reinstalarlos juntos en la siguiente PC.","wingetui paquete lote instalar varios programas juntos despues formateo software bundle aplicaciones",
    "Un paquete de instalación no guarda datos personales ni licencias. Revisá el origen y las condiciones de cada aplicación.");
  proyecto("reparacion","winutil","WinUtil · Chris Titus Tech","ChrisTitusTech/winutil","MIT",W,
    "Reutilizá una selección de instalaciones y ajustes de Windows desde una interfaz de PowerShell.","ctt chris titus utility script instalar programas configuracion ajustes post formateo",
    "Script externo con privilegios de administrador. Leé el PS1 antes de usarlo. Evitá aplicar perfiles completos o desactivar protecciones en una PC de cliente.");
  fuentes.sdio=["https://sourceforge.net/p/snappy-driver-installer-origin/code/HEAD/tree/","GPL 3 / CC BY"];
  // Los hilos aportan el contexto del caso. Las descargas apuntan siempre al editor.
  const reddit=(foro,id)=>"https://www.reddit.com/r/"+foro+"/comments/"+id+"/";
  const technibble="https://www.technibble.com/forums/threads/";
  const casosTaller={
    sdio:["La notebook quedó sin Wi-Fi ni Ethernet","Antes de salir, cargá los paquetes de red en el USB. En la PC sin conexión, comprobá el modelo del adaptador e instalá solo el controlador que falta. Probá la red después de reiniciar.","wifi",technibble+"snappy-driver-installer-origin.75093/page-2"],
    unattend:["Tres equipos con el mismo teclado","Guardá la distribución latinoamericana y la región en autounattend.xml. Dejá las cuentas y las particiones para cada equipo. Poné el archivo en la raíz del USB de instalación.","instalar",reddit("sysadmin","1qr7c78")],
    usblog:["Suena el USB cada cinco minutos","Dejá el registro abierto hasta oír el sonido. Buscá la hora y el dispositivo que se desconectó. Probalo sin el hub y después con otro cable, cambiando una sola cosa por vez.",null,reddit("ArgamingConsultas","1fw3j78")],
    rapr:["Windows señala un controlador incompatible","Ubicá el archivo INF y compará proveedor, versión y dispositivo. Exportá el paquete antes de buscar un reemplazo. No borres todos los controladores que aparezcan en desuso.",null,reddit("WindowsHelp","1k7m6q7")],
    uniget:["Siempre instalás las mismas ocho aplicaciones","Exportá una selección de aplicaciones del taller. En otra PC importá esa lista, quitá lo que el cliente no pidió y revisá qué paquetes no se encontraron.","instalar",reddit("WindowsLTSC","1gajtc0")],
    fabs:["La PC vieja no arranca, pero el disco se lee","Si la unidad está sana, conectala como secundaria. Elegí los perfiles autorizados y verificá con el cliente una carpeta y sus marcadores en destino antes de retirar el disco.","migrar",technibble+"fabs-autobackup-6-pro-a-must-have-tool-for-techs.63933/"],
    winutil:["Querés repetir una puesta a punto","En una PC de prueba elegí las aplicaciones y exportá la configuración. Antes de reutilizarla, revisá el JSON y dejá fuera los cambios de servicios y seguridad que no necesites.","instalar",reddit("buildapc","1qrmfa0")],
    ddu:["Pantalla negra después de actualizar video","Si la imagen vuelve con el controlador básico y reinstalar normalmente no ayudó, evaluá DDU. Volvé a probar el equipo con una versión estable del fabricante antes de cambiar la placa.","pantalla",reddit("AMDHelp","1tdb9id")],
    pinginfo:["La llamada se corta y el test de velocidad da bien","Registrá a la vez la puerta de enlace y un destino externo. Si ambos fallan, probá por cable. Si solo falla el externo, repetí contra otro destino antes de responsabilizar al proveedor.","wifi",reddit("sysadmin","13rc46b")],
    disk2vhd:["El sistema de gestión vive en una PC vieja","Guardá en otro disco los volúmenes de arranque y de Windows. Probá una copia en una máquina virtual aislada y verificá el programa con el titular antes de retirar la PC.","migrar",reddit("sysadmin","1urpstl")],
    h2testw:["Las fotos se corrompen al llenar la microSD","En una tarjeta ya vacía, elegí todo el espacio disponible y la prueba de escritura y verificación. Si el error se repite desde la misma capacidad en dos lectores, desconfiá de la tarjeta.","datos",reddit("DataHoarder","1wwf7xd")],
    why11:["Windows dice que la PC no es compatible","Anotá el requisito concreto que falla. Un TPM desactivado y un procesador fuera de la lista requieren decisiones distintas. Verificá el modelo antes de cotizar una actualización.","instalar",reddit("sysadmin","o74qej")],
  };
  const ejemplos={
    photorec:["La tarjeta pide formatear","Si el cliente borró fotos y ya tenés una imagen de la tarjeta, PhotoRec intenta reconocer los archivos por su contenido. Para explorar una partición perdida y conservar las carpetas, probá primero TestDisk sobre la copia.","datos"],
    czkawka:["Dos copias del mismo álbum","Después de migrar dos respaldos a un SSD, agregá ambas carpetas en la búsqueda de duplicados. Compará el contenido y mostrá los resultados al titular antes de borrar nada.","migrar"],
    restic:["Un documento fue sobrescrito","Si ya había copias hechas con restic, elegí la instantánea anterior y restaurá el documento en otra carpeta. Sin un respaldo previo, consultá la guía de recuperación de archivos.","datos"],
    dust:["El disco se llena de nuevo","Si después de liberar espacio vuelve a llenarse, ejecutá dust en la carpeta del usuario. El gráfico de texto permite ver si crecen los respaldos o las descargas. Si preferís una interfaz gráfica, usá WinDirStat.","pc-lenta"],
    gsmart:["Un disco tarda en abrir carpetas","Consultá el historial de errores y el estado informado por la unidad. Un resultado favorable por sí solo no descarta una avería.","pc-lenta"],
    librehardware:["Una notebook pierde velocidad","Dejá los sensores visibles mientras repetís la tarea habitual. Anotá si sube la temperatura y baja la frecuencia con la misma carga.","calor"],
    iperf:["La red local también puede ser el problema","Con dos equipos autorizados, compará la transferencia entre ellos con la velocidad de Internet. Si la primera también cae, investigá primero el tramo local.","wifi"],
    f3:["Una tarjeta de 128 GB pierde archivos al llenarse","Con un medio vacío y prescindible, F3 escribe y vuelve a leer datos. Eso ayuda a distinguir una capacidad falsa de un error de copia aislado.","datos"],
  };
  const scripts=typeof module==="undefined"?scriptsWindows:require("./scripts");
  recursos.push(...scripts);
  for (const item of recursos) {
    archivos.completar(item);
    const caso=casosTaller[item.id];
    if (caso) {
      item.example=caso.slice(0,3);
      item.debate=caso[3];
      item.tags+=" atajos de taller "+caso[0];
    }
    if (ejemplos[item.id]) item.example=ejemplos[item.id];
    if (!Object.hasOwn(fuentes,item.id)) continue;
    const [repo,license]=fuentes[item.id];
    item.code=repo.startsWith("https://")?repo:"https://github.com/"+repo;
    item.license=license;
    item.tags+=" codigo abierto open source "+license;
  }
  // Las colecciones cruzan categorías sin duplicar favoritos. El SO del archivo
  // directo puede ser más específico que la compatibilidad general del programa.
  const familias={
    sistemas:{
      windows:["Windows","ltsc10 ltsc11 win11 win10 winarm eval-ltsc eval"],
      linux:["Linux","ubuntu mint debian fedora zorin linuxlite opensuse ubuntu-server systemrescue rescuezilla gparted clonezilla"],
      macos:["macOS","macos macusb macrecovery"],
      testeo:["Testeo y rescate","hiren systemrescue memtestplus memtest rescuezilla gparted clonezilla supergrub ubuntu eval-ltsc eval"],
      otros:["Otros sistemas","chromeos freedos"],
      archivo:["Internet Archive","ltsc10 ltsc11 archive archive-soft"],
    },
    software:{
      basicos:["Después de instalar","brave ublock ublock-lite firefox qbittorrent 7zip sumatra libreoffice vlc localsend everything ninite"],
      internet:["Internet","brave firefox ublock ublock-lite qbittorrent localsend syncthing"],
      oficina:["Oficina y multimedia","sumatra libreoffice office vlc sharex naps2"],
      archivos:["Archivos","7zip everything localsend syncthing czkawka restic dust"],
      tecnico:["Utilidades técnicas","sysinternals power sharex uninstall vc dotnet ninite"],
    },
  };
  for(const family of Object.values(familias)) {
    for (const entry of Object.values(family)) entry[1]=entry[1].split(" ");
  }
  familias.recursos={
    taller:["Atajos de taller",Object.keys(casosTaller)],
    scripts:["Scripts",scripts.map(r=>r.id)],
  };
  for (const r of recursos) {
    if (familias.sistemas.testeo[1].includes(r.id)) r.tags+=" usb testeo rescate sistemas operativos";
    if (familias.software.basicos[1].includes(r.id)) r.tags+=" programas basicos post formateo";
  }
  const idsDirectos=recursos.filter(r=>r.direct).map(r=>r.id);
  const sistemas=Object.values(familias.sistemas).flatMap(([,ids])=>ids);
  const programas=Object.values(familias.software).flatMap(([,ids])=>ids);
  familias.descargas={
    iso:["Sistemas y testeo",[...new Set(sistemas)].filter(id=>idsDirectos.includes(id))],
    apps:["Programas",[...new Set(programas)].filter(id=>idsDirectos.includes(id))],
    taller:["Taller",idsDirectos.filter(id=>!sistemas.includes(id)&&!programas.includes(id))],
  };
  function coleccion(page,filtro="") {
    if (page==="recursos" && !filtro) return null;
    const opciones=familias[page];
    if (!opciones) return null;
    if (Object.hasOwn(opciones,filtro)) return opciones[filtro][1];
    return [...new Set([...Object.values(opciones).flatMap(([,ids])=>ids),
      ...recursos.filter(r=>r.cat===page).map(r=>r.id)])];
  }
  // El catálogo agrupa por tarea. Inicio usa una selección corta de estos mismos recursos.
  const tareas = [
    {title:"Revisar el equipo", tip:"Identificá los componentes y comprobá cómo están el disco, los sensores y los puertos.",
      ids:["crystal","librehardware","cpuz","usbtree","batteryinfo","fastfetch"]},
    {title:"Atajos de taller", tip:"Abrí una ficha para ver un caso práctico y la conversación que lo inspiró.",
      ids:familias.recursos.taller[1].slice(0,6),coleccion:"taller"},
    {title:"Scripts de PowerShell", tip:"Revisá el código, los permisos y el resultado esperado antes de copiarlo.",
      ids:familias.recursos.scripts[1]},
    {title:"Investigar lentitud y bloqueos", tip:"Compará el equipo en reposo y mientras ocurre la falla.", guide:"pc-lenta",
      ids:["memtestplus","gsmart","procmon","windirstat","processexplorer","rammap"]},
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
  return { categorias, lista:recursos, grupos, familias, coleccion };
})();
if (typeof module !== "undefined") module.exports = catalogoES;
