# Selección y control de enlaces

El [catálogo](../src/catalogo.js) contiene la fuente de cada ficha, el tipo de acceso y, cuando corresponde, una URL separada para descargar. La ficha ampliada conserva la página del editor para encontrar otra versión o revisar la firma.

## Criterios de selección

- **Instalación y activación.** Se priorizaron la [ISO de Microsoft](https://www.microsoft.com/es-es/software-download/windows11), las [opciones de recuperación](https://support.microsoft.com/es-es/windows/experience/backup-recovery/recovery-options-in-windows), la [reactivación tras un cambio de hardware](https://support.microsoft.com/es-es/windows/activation/reactivating-windows-after-a-hardware-change) y la [recuperación de BitLocker](https://support.microsoft.com/es-es/windows/security/encryption/find-your-bitlocker-recovery-key). [MAS](https://github.com/massgravel/Microsoft-Activation-Scripts) se identifica como un proyecto independiente y se enlaza a su repositorio. No se integran comandos de activación.
- **Archivo y sistemas anteriores.** La búsqueda en [Internet Archive](https://archive.org/details/software) se limita a la colección de software. El origen, la licencia y la integridad dependen de cada archivo. Para Windows 10 conviene revisar la [situación de soporte de Microsoft](https://support.microsoft.com/es-es/windows/deployment/updates-lifecycle/windows-10-support-has-ended-on-october-14-2025).
- **Arranque y rescate.** Las alternativas cubren un medio de instalación con [Rufus](https://rufus.ie/es/), varias imágenes con [Ventoy](https://www.ventoy.net/en/download.html) y un entorno de rescate con [Hiren’s BootCD PE](https://www.hirensbootcd.org/download/).
- **Hardware y datos.** Se diferenciaron la consulta de estado con [CrystalDiskInfo](https://crystalmark.info/en/software/CrystalDiskInfo/), las pruebas de memoria con [MemTest86](https://www.memtest86.com/download.htm), la copia de una unidad con errores según el [manual de GNU ddrescue](https://www.gnu.org/software/ddrescue/manual/ddrescue_manual.html) y la recuperación lógica con [TestDisk y PhotoRec](https://www.cgsecurity.org/wiki/TestDisk_Download).
- **Notebooks y periféricos.** Se enlazan buscadores del fabricante para seleccionar el modelo y guías específicas de [diagnóstico de Apple](https://support.apple.com/es-es/102550), [fallos de alimentación en Dell](https://www.dell.com/support/contents/es-es/article/product-support/self-support-knowledgebase/fix-common-issues/no-power), [unidades que no aparecen durante la instalación](https://rog.asus.com/es/support/faq/1044458/) y [baterías hinchadas](https://www.ifixit.com/Wiki/What_to_do_with_a_swollen_battery).
- **Seguridad y diagnóstico de Windows.** Las fichas remiten, entre otros, a [Sysinternals](https://learn.microsoft.com/es-es/sysinternals/downloads/sysinternals-suite/), [Safety Scanner](https://learn.microsoft.com/es-es/defender-endpoint/safety-scanner-download) y [No More Ransom](https://www.nomoreransom.org/es/index.html).

## Pruebas de red y herramientas abiertas

Los tres accesos de la portada se comprobaron en Edge con un perfil temporal. Se verificaron el destino y la interfaz de inicio, sin ejecutar una medición completa. [Meter.net](https://www.meter.net/ping-test/) usa WebSockets para observar la latencia hasta un servidor. [Packet Loss Test](https://packetlosstest.com/) mide pérdida y variación mediante WebRTC. [Cloudflare](https://speed.cloudflare.com/) muestra latencia, variación y pérdida, y advierte sobre un consumo de hasta 200 MB. En el control automatizado se bloquearon sus transferencias de prueba.

Las fichas de código abierto incluyen el repositorio y la licencia principal declarada por cada proyecto. Se incorporaron [GSmartControl](https://github.com/ashaduri/gsmartcontrol), [Libre Hardware Monitor](https://github.com/LibreHardwareMonitor/LibreHardwareMonitor), [F3](https://github.com/AltraMayor/f3), [Czkawka](https://github.com/qarmin/czkawka), [restic](https://github.com/restic/restic), [dust](https://github.com/bootandy/dust), [iPerf3](https://github.com/esnet/iperf), [LocalSend](https://github.com/localsend/localsend), [Syncthing](https://github.com/syncthing/syncthing) y [ShareX](https://github.com/ShareX/ShareX). Consultá los avisos específicos de cada versión y sus componentes antes de redistribuirla.

Para diagnóstico se consultaron también las guías de [Wi-Fi de Microsoft](https://support.microsoft.com/es-es/windows/experience/connectivity-networking/fix-wi-fi-connection-issues-in-windows), [configuración de inicio](https://support.microsoft.com/es-es/windows/experience/startup-boot/windows-startup-settings) y [respuesta a ransomware de CISA](https://www.cisa.gov/sites/default/files/2025-03/StopRansomware-Guide%20508.pdf). Las pruebas de escritura de F3 se reservan para medios vacíos y prescindibles.

## Control de la entrega del 30 de diciembre de 2026

| Destino | Resultado |
| --- | --- |
| 17 descargas directas | Las 17 respondieron 200 con tipo de archivo binario o ZIP. |
| 139 páginas de referencia | 119 respondieron 200 a la consulta HTTP y otras 8 respondieron 200 en Edge. |
| 12 páginas sin confirmación local | Nueve devolvieron 403 en Edge y tres no se pudieron confirmar por otros errores de red o del sitio. |

Las nueve con 403 fueron HWiNFO, Gigabyte, Lenovo, MSI, Kingston, PCPartPicker y las tres páginas de Dell. Las otras tres fueron Brother, AMD y Acer. En estos casos la disponibilidad puede variar por red, región o navegador.

El control comprueba la respuesta del servidor. No verifica el contenido de instaladores ni reemplaza una validación de firmas, permisos, licencias o compatibilidad. Las URL con versión pueden caducar. No se ejecutaron instaladores ni se intervinieron equipos de clientes.
