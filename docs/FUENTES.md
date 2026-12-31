# Selección y control de enlaces

El [catálogo](../src/catalogo.js) contiene la fuente de cada ficha. Las [opciones de descarga](../src/descargas.js) indican qué archivo se ofrece para cada sistema, edición o arquitectura. Hay 51 fichas con más de una opción. El selector restringe los archivos al sistema elegido. Cuando falta una variante, la ficha del programa permite consultar al editor.

## Atajos de taller y atribución

Los hilos sirven para identificar problemas que aparecieron en equipos reales. Las fichas resumen un uso posible y enlazan la conversación original. Para las funciones, las licencias y las descargas se consultó al editor de cada programa.

| Caso y conversación | Proyecto o documentación |
| --- | --- |
| [Preparar drivers de red sin conexión · Technibble](https://www.technibble.com/forums/threads/snappy-driver-installer-origin.75093/page-2) | [Snappy Driver Installer Origin](https://www.glenn.delahoy.com/snappy-driver-installer-origin/) y [código del proyecto](https://sourceforge.net/p/snappy-driver-installer-origin/code/HEAD/tree/). El archivo torrent requiere un cliente y puede transferir decenas de GB. |
| [Repetir instalaciones de Windows · r/sysadmin](https://www.reddit.com/r/sysadmin/comments/1qr7c78/) | [Generador de archivos de respuesta de Christoph Schneegans](https://schneegans.de/windows/unattend-generator/). Revisá las opciones de particionado antes de usar el XML. |
| [Sonido de USB intermitente · r/ArgamingConsultas](https://www.reddit.com/r/ArgamingConsultas/comments/1fw3j78/) | [USBLogView de Nir Sofer](https://www.nirsoft.net/utils/usb_log_view.html). |
| [Controlador incompatible · r/WindowsHelp](https://www.reddit.com/r/WindowsHelp/comments/1k7m6q7/) | [Driver Store Explorer](https://github.com/lostindark/DriverStoreExplorer). El CSV y el respaldo de paquetes son operaciones distintas. |
| [Reinstalar una selección de programas · r/WindowsLTSC](https://www.reddit.com/r/WindowsLTSC/comments/1gajtc0/) | [UniGetUI](https://github.com/Devolutions/UniGetUI) y [listas de paquetes](https://devolutions.net/blog/unigetui-update-all-your-windows-software-in-one-place/). |
| [Migración de perfiles desde un disco secundario · Technibble](https://www.technibble.com/forums/threads/fabs-autobackup-6-pro-a-must-have-tool-for-techs.63933/) | El caso se refiere a una edición anterior. La ficha enlaza [Fab’s AutoBackup 7 Pro](https://store.fpnet.fr/en/software/12-fab-s-autobackup-pro.html), de pago. |
| [Preparar una PC nueva · r/buildapc](https://www.reddit.com/r/buildapc/comments/1qrmfa0/) | [WinUtil de Chris Titus Tech](https://github.com/ChrisTitusTech/winutil). El PS1 es externo y se ofrece para revisión. |
| [Pantalla negra al actualizar video · r/AMDHelp](https://www.reddit.com/r/AMDHelp/comments/1tdb9id/) | [DDU de Wagnardsoft](https://www.wagnardsoft.com/display-driver-uninstaller-ddu). La descarga se elige en la página del autor. |
| [Comparar el router y el acceso a Internet · r/sysadmin](https://www.reddit.com/r/sysadmin/comments/13rc46b/) | [PingInfoView de Nir Sofer](https://www.nirsoft.net/utils/multiple_ping_tool.html). |
| [Virtualizar una instalación antigua · r/sysadmin](https://www.reddit.com/r/sysadmin/comments/1urpstl/) | [Disk2vhd de Sysinternals](https://learn.microsoft.com/en-us/sysinternals/downloads/disk2vhd). La conversión no garantiza que la máquina virtual arranque. |
| [Capacidad falsa de una microSD · r/DataHoarder](https://www.reddit.com/r/DataHoarder/comments/1wwf7xd/) | [H2testw de Harald Bögeholz](https://www.heise.de/download/product/h2testw-50539). Reservá la prueba para unidades vacías. |
| [Requisitos de Windows 11 · r/sysadmin](https://www.reddit.com/r/sysadmin/comments/o74qej/) | [WhyNotWin11](https://github.com/rcmaehl/WhyNotWin11). |

Los [seis scripts locales](../src/scripts.js) son de TecnoKit. Cada ficha enlaza la referencia de Microsoft. Se verificó la sintaxis en Windows PowerShell 5.1 y PowerShell 7 y se simularon las cuatro consultas de lectura. El informe de batería y la exportación de drivers requieren una prueba en un equipo autorizado. El navegador no ejecuta los scripts.

## Archivos y procedencia

- [Windows 10](https://www.microsoft.com/es-es/software-download/windows10) y [Windows 11](https://www.microsoft.com/es-es/software-download/windows11) ofrecen la herramienta de Microsoft para preparar medios. La [evaluación de Enterprise](https://www.microsoft.com/es-es/evalcenter/download-windows-11-enterprise) es una ISO aparte.
- La búsqueda «Windows Enterprise LSR» encuentra las ediciones [LTSC](https://learn.microsoft.com/es-es/windows/whats-new/ltsc/overview). Internet Archive aloja copias comunitarias de Windows 10 Enterprise LTSC 2021 en [español de México](https://archive.org/details/es-mx_windows_10_enterprise_ltsc_2021_x64_dvd_f6aaf384) y [español de España](https://archive.org/details/es-es_windows_10_enterprise_ltsc_2021_x64_dvd_51d721ea), y de Windows 11 Enterprise LTSC 2024 en [español de México](https://archive.org/details/es-mx_windows_11_enterprise_ltsc_2024_x64_dvd_3310c094) y [español de España](https://archive.org/details/es-es_windows_11_enterprise_ltsc_2024_x64_dvd_77392d61). Para un cliente, priorizá el medio de su organización y cotejá la integridad con una referencia independiente de confianza.
- Entre los proyectos con distintas ediciones están [Linux Mint](https://linuxmint.com/download.php), [Super Grub2 Disk](https://www.supergrubdisk.org/category/download/supergrub2diskdownload/super-grub2-disk-stable/), [Brave](https://github.com/brave/brave-browser/releases), [qBittorrent](https://www.qbittorrent.org/download) y [.NET 10](https://dotnet.microsoft.com/es-es/download/dotnet/10.0). El instalador de [Intel](https://www.intel.com/content/www/us/en/support/detect.html) es el asistente de detección. [HP](https://ftp.hp.com/pub/softpaq/sp174501-175000/sp174968.html) detalla los equipos compatibles con su diagnóstico de Windows.
- Las extensiones de Raymond Hill se instalan desde sus tiendas. [uBlock Origin para Firefox](https://addons.mozilla.org/es-ES/firefox/addon/ublock-origin/) y [uBlock Origin Lite para Chrome](https://chromewebstore.google.com/detail/ublock-origin-lite/ddkjiahejlhfcafbddmgiahcphecmpfh) tienen fichas separadas. Para software con varias licencias, revisá los términos de cada componente, por ejemplo los de [7-Zip](https://www.7-zip.org/license.txt), [Firefox](https://www.mozilla.org/en-US/foundation/licensing/) y [LibreOffice](https://www.libreoffice.org/licenses/).

## Criterios de selección

- **Instalación y activación.** Se priorizaron la [ISO de Microsoft](https://www.microsoft.com/es-es/software-download/windows11), las [opciones de recuperación](https://support.microsoft.com/es-es/windows/experience/backup-recovery/recovery-options-in-windows), la [reactivación tras un cambio de hardware](https://support.microsoft.com/es-es/windows/activation/reactivating-windows-after-a-hardware-change) y la [recuperación de BitLocker](https://support.microsoft.com/es-es/windows/security/encryption/find-your-bitlocker-recovery-key). [MAS](https://github.com/massgravel/Microsoft-Activation-Scripts) se identifica como un proyecto independiente y se enlaza a su repositorio. No se integran comandos de activación.
- **Archivo y sistemas anteriores.** La búsqueda en [Internet Archive](https://archive.org/details/software) se limita a la colección de software. El origen, la licencia y la integridad dependen de cada archivo. Para Windows 10 conviene revisar la [situación de soporte de Microsoft](https://support.microsoft.com/es-es/windows/deployment/updates-lifecycle/windows-10-support-has-ended-on-october-14-2025).
- **Arranque y rescate.** Las alternativas cubren un medio de instalación con [Rufus](https://rufus.ie/es/), varias imágenes con [Ventoy](https://www.ventoy.net/en/download.html) y un entorno de rescate con [Hiren’s BootCD PE](https://www.hirensbootcd.org/download/).
- **Hardware y datos.** Se diferenciaron la consulta de estado con [CrystalDiskInfo](https://crystalmark.info/en/software/CrystalDiskInfo/), las pruebas de memoria con [MemTest86](https://www.memtest86.com/download.htm), la copia de una unidad con errores según el [manual de GNU ddrescue](https://www.gnu.org/software/ddrescue/manual/ddrescue_manual.html) y la recuperación lógica con [TestDisk y PhotoRec](https://www.cgsecurity.org/wiki/TestDisk_Download).
- **Notebooks y periféricos.** Se enlazan buscadores del fabricante para seleccionar el modelo y guías específicas de [diagnóstico de Apple](https://support.apple.com/es-es/102550), [fallos de alimentación en Dell](https://www.dell.com/support/contents/es-es/article/product-support/self-support-knowledgebase/fix-common-issues/no-power), [unidades que no aparecen durante la instalación](https://rog.asus.com/es/support/faq/1044458/) y [baterías hinchadas](https://www.ifixit.com/Wiki/What_to_do_with_a_swollen_battery).
- **Seguridad y diagnóstico de Windows.** Las fichas remiten, entre otros, a [Sysinternals](https://learn.microsoft.com/es-es/sysinternals/downloads/sysinternals-suite/), [Safety Scanner](https://learn.microsoft.com/es-es/defender-endpoint/safety-scanner-download) y [No More Ransom](https://www.nomoreransom.org/es/index.html).

## Revisar una PC

Las pruebas de teclado y sonido se ejecutan en el navegador. El teclado marca posiciones físicas mientras el recuadro tiene el foco. El sistema y los atajos del navegador pueden reservar algunas teclas. El sonido genera un tono breve al seleccionar un canal. El resultado lo evalúa la persona que escucha.

Para revisar puertos y baterías se enlazan [USB Device Tree Viewer de Uwe Sieber](https://www.uwe-sieber.de/usbtreeview_e.html) y [BatteryInfoView de NirSoft](https://www.nirsoft.net/utils/battery_information_view.html). [LatencyMon](https://www.resplendence.com/latencymon) permite investigar cortes de audio. La descarga corresponde a la [edición Home](https://www.resplendence.com/downloads). Consultá las condiciones de uso profesional antes de utilizarla en un taller.

[Fastfetch](https://github.com/fastfetch-cli/fastfetch) resume la configuración del equipo en la terminal. [NAPS2](https://www.naps2.com/download) permite probar el escáner con una aplicación independiente. El proyecto publica su [código y licencia](https://github.com/cyanfish/naps2).

## Pruebas de red y herramientas abiertas

Los tres accesos de [Pruebas](https://tecnokit-pi.vercel.app/#pruebas) se comprobaron en Edge con un perfil temporal. Se verificaron el destino y la interfaz de inicio, sin ejecutar una medición completa. [Meter.net](https://www.meter.net/ping-test/) usa WebSockets para observar la latencia hasta un servidor. [Packet Loss Test](https://packetlosstest.com/) mide pérdida y variación mediante WebRTC. [Cloudflare](https://speed.cloudflare.com/) muestra latencia, variación y pérdida, y advierte sobre un consumo de hasta 200 MB. En el control automatizado se bloquearon sus transferencias de prueba.

Las fichas de código abierto incluyen el repositorio y la licencia principal declarada por cada proyecto. Se incorporaron [GSmartControl](https://github.com/ashaduri/gsmartcontrol), [Libre Hardware Monitor](https://github.com/LibreHardwareMonitor/LibreHardwareMonitor), [F3](https://github.com/AltraMayor/f3), [Czkawka](https://github.com/qarmin/czkawka), [restic](https://github.com/restic/restic), [dust](https://github.com/bootandy/dust), [iPerf3](https://github.com/esnet/iperf), [LocalSend](https://github.com/localsend/localsend), [Syncthing](https://github.com/syncthing/syncthing) y [ShareX](https://github.com/ShareX/ShareX). Consultá los avisos específicos de cada versión y sus componentes antes de redistribuirla.

Para diagnóstico se consultaron también las guías de [Wi-Fi de Microsoft](https://support.microsoft.com/es-es/windows/experience/connectivity-networking/fix-wi-fi-connection-issues-in-windows), [configuración de inicio](https://support.microsoft.com/es-es/windows/experience/startup-boot/windows-startup-settings) y [respuesta a ransomware de CISA](https://www.cisa.gov/sites/default/files/2025-03/StopRansomware-Guide%20508.pdf). Las pruebas de escritura de F3 se reservan para medios vacíos y prescindibles.

## Control de enlaces

En la ampliación del catálogo se verificaron por separado las 12 páginas de los editores, los 12 hilos, las 6 referencias de Microsoft y las 15 opciones de descarga añadidas. Todos devolvieron HTTP 200. Los archivos locales de PowerShell se comprobaron por comparación del contenido descargado con el código mostrado.

### Control previo del 30 de diciembre de 2026

| Destino | Resultado |
| --- | --- |
| 180 opciones de descarga en 82 fichas | Las 180 respondieron 200 con tipo de archivo de aplicación, una de ellas al reintentar. TestDisk y PhotoRec comparten paquetes. |
| 158 páginas de referencia | 139 respondieron 200 en el control HTTP y otras 7 en Edge. Se incluyen las dos variantes regionales de cada edición LTSC. |
| 12 páginas sin confirmación local | Nueve devolvieron 403 en Edge y tres no se pudieron confirmar por otros errores de red o del sitio. |

Las nueve con 403 fueron HWiNFO, Gigabyte, Lenovo, MSI, Kingston, PCPartPicker y las tres páginas de Dell. Las otras tres fueron Brother, AMD y Acer. En estos casos la disponibilidad puede variar por red, región o navegador.

El control comprueba la respuesta del servidor. No verifica el contenido de instaladores ni reemplaza una validación de firmas, permisos, licencias o compatibilidad. Las URL con versión pueden caducar. No se ejecutaron instaladores ni se intervinieron equipos de clientes.
