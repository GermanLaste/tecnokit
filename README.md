# TecnoKit

**Herramientas en español e inglés para diagnosticar, reparar y entregar una PC.** Creado por [German Laste](https://github.com/GermanLaste).

[**Abrir TecnoKit**](https://tecnokit-pi.vercel.app/) · [Atajos de taller](https://tecnokit-pi.vercel.app/#recursos/taller) · [Scripts](https://tecnokit-pi.vercel.app/#recursos/scripts) · [Descargas](https://tecnokit-pi.vercel.app/#descargas) · [Modo cliente](https://tecnokit-pi.vercel.app/?cliente)

[**Open TecnoKit in English**](https://tecnokit-pi.vercel.app/en.html) · TecnoKit opens in English when your browser’s primary language is English. Choose **EN** in the top bar to switch manually. Search for `USB keeps disconnecting` or `Windows won’t boot` to get started. For an offline copy that opens in English, run `node portatil.js` and open `dist/TecnoKit-EN.html`. Some third-party downloads are in Spanish. Check the file label before downloading.

La barra superior permite cambiar entre **EN** y **ES** sin perder los pasos marcados ni las notas de la revisión. La elección se recuerda en el navegador, salvo en modo cliente. En la web compilada, `/en.html` abre directamente en inglés. Los enlaces anteriores en español siguen funcionando.

Windows hace el sonido de desconexión cada cinco minutos. El cliente no sabe qué falla. Escribí `usb se desconecta` en TecnoKit y abrí **USBLogView**. La ficha explica cómo identificar el dispositivo, repetir la prueba sin el hub y distinguir un problema del cable de uno del puerto.

[![Portada de TecnoKit con buscador y herramientas esenciales](docs/biblioteca.png)](https://tecnokit-pi.vercel.app/)

## Encontrá la herramienta por el problema

Buscá con **Ctrl + K** o **/**. **Enter** abre la primera sugerencia, prueba o ficha. Para acotar la búsqueda, escribí directamente en la sección que te interesa.

| Lo que pasa en el taller | Por dónde empezar |
| --- | --- |
| Reinstalaste Windows y la notebook quedó sin red | En [Atajos de taller](https://tecnokit-pi.vercel.app/#recursos/taller), buscá **Snappy Driver Installer Origin**. El ZIP trae el programa. Para usarlo sin conexión, prepará también los paquetes de red. |
| La PC vieja no arranca y el cliente necesita sus datos | Leé [Recuperar archivos](https://tecnokit-pi.vercel.app/recuperar-archivos-disco-raw.html) antes de intervenir. Si el disco está sano, **Fab’s AutoBackup Pro** permite migrar perfiles. Es una herramienta paga. |
| Una videollamada se corta aunque el test de velocidad da bien | Abrí [Pruebas de red](https://tecnokit-pi.vercel.app/#pruebas) y compará cable con Wi-Fi en la [guía de conexión](https://tecnokit-pi.vercel.app/wifi-se-corta-sin-internet.html). |
| Windows no detecta el SSD al instalar | Compará lo que ve el firmware con lo que muestra el [instalador de Windows](https://tecnokit-pi.vercel.app/windows-no-detecta-ssd.html). |
| Tenés que instalar las mismas aplicaciones en varias PC | Armá una lista reutilizable con **UniGetUI** o elegí un instalador en [Programas básicos](https://tecnokit-pi.vercel.app/#software/basicos). |
| El SSD clonado solo arranca con el HDD conectado | Seguí la [guía de migración](https://tecnokit-pi.vercel.app/clonar-hdd-a-ssd.html) antes de borrar el disco anterior. |

El [catálogo](https://tecnokit-pi.vercel.app/#recursos) agrupa **174 recursos en 12 categorías**. Hay 41 fichas con código y licencia, [17 guías por falla](https://tecnokit-pi.vercel.app/#guias) y [10 trucos de taller](https://tecnokit-pi.vercel.app/#trucos). Las fichas de **Atajos de taller** enlazan al proyecto original y al hilo de la comunidad que inspiró cada caso.

<details>
<summary>Ver un caso de taller y su fuente</summary>

![Ficha de USBLogView con ejemplo, descarga y crédito a la comunidad](docs/caso-usb.png)

</details>

## Scripts listos para revisar

En [Scripts](https://tecnokit-pi.vercel.app/#recursos/scripts) podés leer, copiar o guardar seis archivos de PowerShell. **La web no ejecuta comandos.** Revisá el contenido y los permisos con el titular del equipo antes de usarlo.

| Tarea | Qué hace en la PC |
| --- | --- |
| Ficha técnica, lista de programas, dispositivos con errores e historial de reinicios | Cuatro consultas de solo lectura. Los resultados aparecen en la consola. |
| Informe de batería | Crea un HTML temporal. Con los valores del informe podés [calcular la salud de la batería](https://tecnokit-pi.vercel.app/#probar/bateria). |
| Respaldo de drivers | Requiere administrador. Exporta controladores de terceros a una carpeta nueva en el destino elegido. |

<details>
<summary>Ver una ficha de PowerShell</summary>

![Permisos, código y resultado esperado del diagnóstico de dispositivos](docs/script.png)

</details>

## Trabajar en la PC del cliente

1. Abrí el [modo cliente](https://tecnokit-pi.vercel.app/?cliente) y elegí **Revisar equipo**. TecnoKit deja intactos los favoritos y el historial de la biblioteca. El navegador puede conservar su propio historial y los archivos descargados.
2. Probá [teclado](https://tecnokit-pi.vercel.app/#probar/teclado), [pantalla](https://tecnokit-pi.vercel.app/#probar/pantalla), [mouse](https://tecnokit-pi.vercel.app/#probar/mouse) y [sonido](https://tecnokit-pi.vercel.app/#probar/sonido). Marcá **Bien**, **Revisar** o **No aplica** según lo que observes.
3. Anotá la falla sin datos personales y elegí **Copiar resumen** para la orden de trabajo. Al limpiar la revisión, recargar o cerrar la pestaña se pierde el registro.

En tu computadora, marcá tus herramientas favoritas para tener hasta seis accesos en la portada. El ícono de luna o sol de la barra superior cambia el tema. **Menú → Ajustes** permite exportar e importar enlaces propios y favoritos en JSON.

## Instalar TecnoKit y trabajar sin conexión

Abrí la [web](https://tecnokit-pi.vercel.app/) con Internet en tu equipo. Elegí **Menú → Instalar TecnoKit** y esperá el mensaje de disponibilidad sin conexión. En navegadores compatibles podés instalar la aplicación. En iPhone o iPad, usá Compartir y Agregar a inicio. También podés volver con el mismo navegador sin instalarla.

El service worker guarda únicamente la portada, las guías, las pruebas y sus archivos públicos. En un navegador nuevo, el modo cliente no registra el worker. No guarda notas de revisión, consultas, archivos de terceros ni respuestas del foro. La copia puede desaparecer si borrás los datos del sitio o el navegador libera espacio. Para actualizar, copiá primero tus notas y cerrá todas las pestañas y ventanas de TecnoKit.

Probá el [teclado](https://tecnokit-pi.vercel.app/test-teclado.html), el [mouse](https://tecnokit-pi.vercel.app/test-mouse-doble-clic.html), la [pantalla](https://tecnokit-pi.vercel.app/test-pantalla-pixeles.html) y el [sonido estéreo](https://tecnokit-pi.vercel.app/test-sonido-estereo.html). También podés calcular la [salud de la batería](https://tecnokit-pi.vercel.app/calcular-salud-bateria.html) y el [tiempo de copia](https://tecnokit-pi.vercel.app/calcular-tiempo-copia.html).

[Descargas](https://tecnokit-pi.vercel.app/#descargas) reúne **91 fichas y 195 opciones de archivo**. Elegí sistema y arquitectura desde la tarjeta o usá la vista de lista del catálogo. Para preparar un USB, entrá en [Windows](https://tecnokit-pi.vercel.app/#sistemas/windows), [Linux](https://tecnokit-pi.vercel.app/#sistemas/linux), [macOS](https://tecnokit-pi.vercel.app/#sistemas/macos) o [Testeo y rescate](https://tecnokit-pi.vercel.app/#sistemas/testeo).

- **Antes de salir al taller**, generá `dist/TecnoKit.html` o su versión en inglés `dist/TecnoKit-EN.html` con `node portatil.js`. Cada archivo lleva el buscador, las fichas, los scripts, las guías y seis utilidades locales. Las descargas externas, las pruebas de Internet y el foro necesitan conexión.
- **Antes de instalar**, comprobá la fuente, la firma y la licencia. Las ISO de Enterprise LTSC alojadas en [Internet Archive](https://tecnokit-pi.vercel.app/#sistemas/archivo) son copias comunitarias. La evaluación de Microsoft tiene su propia ficha. Consultá [fuentes y límites de la verificación](docs/FUENTES.md).

## Aportar a TecnoKit

**Guardar recurso** incorpora un enlace a tu biblioteca personal. Para recomendarlo al resto, abrí [Comunidad](https://tecnokit-pi.vercel.app/#comunidad), explicá en qué equipo lo probaste, qué resolvió y cómo querés figurar en los créditos. Podés copiar el borrador sin enviarlo.

Elegí **Consultar foro** para leer los [temas públicos de GitHub](https://github.com/GermanLaste/tecnokit/issues) sin iniciar sesión. Después, **Proponer un aporte** te permite preparar un borrador y **Revisar en GitHub** abre el formulario para publicarlo con tu cuenta. Omití datos de clientes. Los aportes se revisan antes de incorporarlos al catálogo.

[Cómo contribuir](CONTRIBUTING.md) · [Créditos gráficos](assets/licencias/index.txt) · [Presentación del proyecto](docs/PORTFOLIO.md)

## Ejecutar y verificar

Abrí [index.html](index.html) con doble clic, junto con `src/` y `assets/`. Para servirlo por HTTP, usá Node.js 20 desde la raíz.

```powershell
node servidor.js
```

Abrí [127.0.0.1:4173](http://127.0.0.1:4173/) y cerrá el servidor con Ctrl + C. La aplicación usa HTML, CSS y JavaScript sin dependencias externas en ejecución.

| Comando | Resultado |
| --- | --- |
| `node --test` | Comprueba catálogo, variantes de descarga, filtros, búsqueda, decisiones, cálculos, propuestas y archivos de publicación. |
| `powershell.exe -NoProfile -File ./tests/scripts.ps1` | Valida la sintaxis de los seis scripts en ambos idiomas en Windows PowerShell 5.1 y prueba las cuatro consultas con datos simulados. |
| `./tests/scripts.ps1` | Repite el control en la sesión de PowerShell actual. No genera informes reales ni exporta controladores. |
| `node portatil.js` | Genera `dist/TecnoKit.html` con selección automática y `dist/TecnoKit-EN.html` con inicio en inglés para llevar en un USB. |
| `./empaquetar.ps1` | Regenera ambos HTML y crea `dist/TecnoKit-web.zip` con los archivos de [publicos.json](publicos.json) verificados. Requiere PowerShell 7. |
| `npm ci` | Instala TypeScript desde la versión fijada en el archivo de bloqueo. |
| `npm run check` | Comprueba el buscador, la instalación y el service worker en modo estricto. |
| `npm run build` | Compila TypeScript, ejecuta las pruebas y prepara [Vercel](vercel.json) en `dist/web/`. |

### Pruebas opcionales en Edge

```powershell
npm install --prefix build --ignore-scripts --no-audit --no-fund playwright-core
node portatil.js
node tests/navegador.js
```

El recorrido usa Edge instalado, un perfil temporal, datos de foro simulados y el puerto local 4181. Comprueba el cambio de tema, las dos vistas del catálogo, los créditos, las descargas por plataforma y la apertura sin conexión. Compara el código visible con el texto copiado y cada PS1 descargado. Las capturas quedan en `build/`.

Con Internet, comprobá la interfaz de los tres tests de red y las respuestas de los destinos del catálogo. El segundo comando requiere PowerShell 7, curl.exe y la carpeta `build/`.

```powershell
node tests/pruebas-red.js
./tests/enlaces.ps1 | Export-Csv build/estado-final.csv -NoTypeInformation
./tests/enlaces.ps1 -Ids sdio,ddu,unattend,h2testw,fabs,disk2vhd,usblog,pinginfo,rapr,why11,uniget,winutil
```

### Publicación

El generador usa los mismos datos de [guías](src/guias.js) y [pruebas](src/taller.js) que la aplicación. Produce 48 páginas con una portada, 17 guías y 6 pruebas por idioma. Genera también [robots.txt](https://tecnokit-pi.vercel.app/robots.txt) y un [mapa del sitio](https://tecnokit-pi.vercel.app/sitemap.xml). Conservá las rutas publicadas aunque cambie el título.

Los enlaces de la web llevan a cada página directamente. El HTML portátil y el ZIP mantienen la navegación por fragmentos. La web también admite los enlaces anteriores con `#guia/` y `#probar/`. Los [datos estructurados](src/seo.js) describen el contenido público de cada URL y se actualizan al navegar. Las búsquedas, las notas y el parámetro `?cliente` quedan fuera de esos datos.

Editá [busqueda.ts](src/busqueda.ts) y ejecutá `npm run compile` para regenerar el JavaScript que se incluye en el repositorio para abrir la página con doble clic. La PWA se habilita en la compilación web con HTTPS o en la vista previa local. La prueba de instalación usa un perfil temporal de Edge.

Para probar la publicación en Edge, instalá la dependencia opcional indicada arriba. El último comando deja abierta la vista previa en el puerto 4173.

```powershell
npm run build
node tests/web.js
node tests/pwa.js
node portatil.js
node tests/idioma.js
node servidor.js --web
```

La prueba `node tests/idioma.js` comprueba el idioma del navegador, los enlaces en inglés con y sin JavaScript, el selector, la revisión, los dos HTML portátiles y el uso sin conexión. Los textos en inglés del [catálogo](src/catalogo-en.js), las [guías](src/guias-en.js) y las [pruebas](src/taller-en.js) comparten los identificadores del contenido en español. Si agregás pasos o decisiones, mantené el mismo orden en los dos idiomas.

La prueba `node tests/web.js` compara los enlaces y las direcciones canónicas con los datos estructurados de cada página, con y sin JavaScript. Para comprobar qué páginas de la versión pública aparecen en Google, revisá **Sitemaps** e **Inspección de URLs** en [Search Console](https://search.google.com/search-console?resource_id=https%3A%2F%2Ftecnokit-pi.vercel.app%2F). El total de páginas descubiertas puede superar el de páginas indexadas.

Vercel publica los cambios de `main` en [tecnokit-pi.vercel.app](https://tecnokit-pi.vercel.app/). Si mantenés el repositorio, ejecutá las pruebas antes de subir los cambios.

```powershell
git push origin main
```

## Autor y créditos

[German Laste](https://github.com/GermanLaste) creó y mantiene TecnoKit. En su [portfolio](https://portfolio-germanlaste.vercel.app/#tecnokit) explica cómo funciona la versión sin conexión.

El código de cada herramienta externa, sus marcas y sus licencias pertenecen a sus respectivos titulares. Los casos de taller enlazan las conversaciones originales. Las [fuentes de los scripts](src/scripts.js) incluyen las referencias técnicas de Microsoft.
