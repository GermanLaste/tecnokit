# TecnoKit

**Una caja de herramientas en español para reparar PC.** Buscá el síntoma, elegí qué probar y llevate un resumen de lo que hiciste. Podés usarla en el taller, en la computadora del cliente o desde un pendrive.

[**Abrir TecnoKit**](https://tecnokit-pi.vercel.app/) · [Descargas](https://tecnokit-pi.vercel.app/#descargas) · [Modo cliente](https://tecnokit-pi.vercel.app/?cliente) · [Pruebas sin instalar](https://tecnokit-pi.vercel.app/#pruebas) · [Proponer un aporte](CONTRIBUTING.md)

![Portada de TecnoKit con el buscador y seis herramientas esenciales](docs/biblioteca.png)

Para empezar, buscá una falla como `no arranca Windows` o el nombre de un programa. Si querés explorar, abrí el [catálogo por tarea](https://tecnokit-pi.vercel.app/#recursos). Tocá una ficha para ver la fuente, las precauciones y las versiones disponibles. La **vista de lista** te permite descargar desde el catálogo sin abrir cada ficha.

El menú de la esquina superior derecha reúne las categorías, tus favoritos, la comunidad y los ajustes. En el celular también encontrás ahí Descargas, Pruebas y Guías.

## Revisá un equipo desde el inicio

1. En la PC de un cliente, abrí [Modo cliente](https://tecnokit-pi.vercel.app/?cliente) y elegí **Revisar equipo**.
2. Abrí una prueba desde el panel. Marcá **Bien**, **Revisar** o **No aplica** según lo que observes. Los controles pendientes quedan como **Sin probar**. Para comprobar Internet y el estado del disco, seguí los enlaces y registrá el resultado al volver.
3. Anotá la falla sin incluir datos del cliente. **Copiar resumen** prepara el texto para la orden de trabajo. La revisión dura hasta que la limpies, recargues o cierres la pestaña.

En tu propia PC, abrí una ficha y usá el marcador para guardarla. En la portada, **A mano** reemplaza la selección inicial con hasta seis favoritos y enlaces propios. Tus favoritos aparecen primero.

## Encontrá el archivo para el equipo que tenés delante

En [Descargas](https://tecnokit-pi.vercel.app/#descargas) hay **82 recursos y 180 opciones** de archivo. Filtrá por sistema y elegí la arquitectura o edición en la misma tarjeta. Por ejemplo, en [Programas](https://tecnokit-pi.vercel.app/#descargas/apps) elegí Linux y buscá Brave para descargar el paquete DEB. Para otra distribución, consultá **Ver versiones**.

| Trabajo | Acceso |
| --- | --- |
| Preparar una instalación | [Windows](https://tecnokit-pi.vercel.app/#sistemas/windows) · [Linux](https://tecnokit-pi.vercel.app/#sistemas/linux) · [macOS](https://tecnokit-pi.vercel.app/#sistemas/macos) |
| Diagnosticar desde un USB | [Testeo y rescate](https://tecnokit-pi.vercel.app/#sistemas/testeo) · [Herramientas de taller](https://tecnokit-pi.vercel.app/#descargas/taller) |
| Dejar lista la PC | [Programas básicos](https://tecnokit-pi.vercel.app/#software/basicos) con Brave, Firefox, uBlock Origin, qBittorrent, 7-Zip y lectores de documentos |

**Descargar** abre el archivo indicado. Si el editor pide un modelo, una cuenta o una tienda, la tarjeta indica dónde continuar. Los EXE de Windows 10 y 11 permiten crear un USB o guardar una ISO. Las copias de Enterprise LTSC en [Internet Archive](https://tecnokit-pi.vercel.app/#sistemas/archivo) son comunitarias. Verificá su procedencia, integridad y licencia antes de usarlas. La evaluación de Microsoft tiene su propia ficha.

## Probalo con una falla

> «Las videollamadas se cortan, pero el test de velocidad da bien».

1. Abrí la [guía de conexión](https://tecnokit-pi.vercel.app/#guia/wifi) y elegí qué observás en el adaptador activo.
2. Compará [ping y variación](https://www.meter.net/ping-test/) y [pérdida de paquetes](https://packetlosstest.com/) por cable y Wi-Fi. Repetí cada prueba con el mismo servidor y los mismos ajustes.
3. Si el problema aparece al subir archivos, revisá la [latencia bajo carga](https://speed.cloudflare.com/). Pedí permiso antes de abrir esa prueba. Puede empezar sola y consumir hasta 200 MB.
4. Desplegá **Comparar cable y Wi-Fi** en la guía. Ingresá los valores de cada prueba para ver la diferencia. Repetí la llamada desde el puesto habitual y copiá el resumen con las mediciones en la orden de trabajo.

En [Pruebas](https://tecnokit-pi.vercel.app/#pruebas), los tres sitios externos se abren en otra pestaña. Abrir TecnoKit no inicia mediciones. La latencia hasta un servidor de prueba no identifica por sí sola dónde está la falla.

## Qué hay adentro

| Para qué | Dónde empezar |
| --- | --- |
| Orientar el diagnóstico | [17 guías por falla](https://tecnokit-pi.vercel.app/#guias) con una consulta, una respuesta técnica y cómo confirmar el resultado. Probá [Windows no arranca](https://tecnokit-pi.vercel.app/#guia/no-arranca) o [recuperar archivos](https://tecnokit-pi.vercel.app/#guia/datos). |
| Elegir software | 156 recursos en 12 categorías. El filtro **Código abierto** reúne 36 fichas con enlace al código y datos de licencia. |
| Probar sin instalar | [Teclado](https://tecnokit-pi.vercel.app/#probar/teclado), [sonido](https://tecnokit-pi.vercel.app/#probar/sonido), [pantalla](https://tecnokit-pi.vercel.app/#probar/pantalla), [mouse](https://tecnokit-pi.vercel.app/#probar/mouse), [capacidad de batería](https://tecnokit-pi.vercel.app/#probar/bateria) y [tiempo de copia](https://tecnokit-pi.vercel.app/#probar/copia). Las seis funcionan sin red. |
| Contrastar una sospecha | [10 trucos de taller](https://tecnokit-pi.vercel.app/#trucos), desde detectar un lector de SD defectuoso hasta probar si un SSD clonado realmente arranca solo. |

Usá **Ctrl + K** o **/** para buscar en todo TecnoKit. **Enter** abre la primera sugerencia, prueba o ficha. Para buscar solo en una sección, escribí directamente en su buscador. Abrí el título de una ficha para ver la fuente y las precauciones. [Fuentes y alcance del control](docs/FUENTES.md).

## En la PC del cliente

- Con [modo cliente](https://tecnokit-pi.vercel.app/?cliente) la aplicación no lee ni escribe la biblioteca del navegador. Al recargar se pierden los cambios. El navegador puede conservar su propio historial y las descargas.
- En modo normal, favoritos, recientes, preferencias y recursos personales se guardan en el navegador. **Ajustes** permite exportar e importar favoritos y enlaces propios en JSON. La importación respeta los IDs existentes.
- Las marcas y respuestas de las guías duran hasta recargar. Compartir el enlace de una guía solo incluye su identificador. El resumen copiado sí incluye tus observaciones.
- El HTML portátil incluye el catálogo, las guías y las pruebas locales. Las páginas de terceros, las descargas y el foro requieren Internet.

## Compartir experiencia

**Guardar recurso** agrega un enlace personal. Para recomendarlo al resto, entrá en [Comunidad](https://tecnokit-pi.vercel.app/#comunidad). Podés preparar una propuesta con fuente, resultado y crédito, y copiarla sin enviarla.

**Consultar foro** pide los temas públicos de GitHub sin usar credenciales. Mientras el repositorio sea privado solo podrás preparar borradores. Con Issues públicos podrás ordenar temas por votos, comentarios o fecha y abrir GitHub para publicar con tu cuenta. La incorporación al catálogo requiere revisión.

[Cómo contribuir y dar crédito](CONTRIBUTING.md) · [Créditos gráficos](assets/licencias/index.txt) · [Presentación del proyecto](docs/PORTFOLIO.md)

## Ejecutar y verificar

Abrí [index.html](index.html) con doble clic, junto con `src/` y `assets/`. Para servirlo por HTTP, usá Node.js 20 desde la raíz.

```powershell
node servidor.js
```

Abrí [127.0.0.1:4173](http://127.0.0.1:4173/) y cerrá el servidor con Ctrl + C. La aplicación usa HTML, CSS y JavaScript sin dependencias externas en ejecución.

| Comando | Resultado |
| --- | --- |
| `node --test` | Comprueba catálogo, variantes de descarga, filtros, búsqueda, decisiones, cálculos, propuestas y archivos de publicación. |
| `node portatil.js` | Genera `dist/TecnoKit.html` para llevar en un USB. |
| `./empaquetar.ps1` | Regenera el HTML y crea `dist/TecnoKit-web.zip` con los archivos de [publicos.json](publicos.json) verificados. Requiere PowerShell 7. |
| `node --test && node preparar-web.js` | Ejecuta la preparación de [Vercel](vercel.json) en `dist/web/`. |

### Pruebas opcionales en Edge

```powershell
npm install --prefix build --ignore-scripts --no-audit --no-fund playwright-core
node portatil.js
node tests/navegador.js
```

El recorrido usa Edge instalado, un perfil temporal, datos de foro simulados y el puerto local 4181. Comprueba la navegación por menú y teclado, las dos vistas del catálogo, las descargas por plataforma y la apertura sin conexión. Las capturas quedan en `build/`.

Con Internet, comprobá la interfaz de los tres tests de red y las respuestas de los destinos del catálogo. El segundo comando requiere PowerShell 7, curl.exe y la carpeta `build/`.

```powershell
node tests/pruebas-red.js
./tests/enlaces.ps1 | Export-Csv build/estado-final.csv -NoTypeInformation
./tests/enlaces.ps1 -Ids supergrub,dotnet
./tests/enlaces.ps1 -Ids naps2,usbtree,fastfetch,batteryinfo,latencymon
```

### Publicación

La integración con Vercel publica los cambios enviados a `main` en [tecnokit-pi.vercel.app](https://tecnokit-pi.vercel.app/). Los cambios locales no llegan a la web hasta subirlos. El sitio puede estar publicado aunque el repositorio sea privado.

```powershell
git push origin main
```
