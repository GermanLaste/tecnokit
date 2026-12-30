# TecnoKit

**Una caja de herramientas en español para reparar PC.** Buscá el síntoma, elegí qué probar y llevate un resumen de lo que hiciste. Podés usarla en el taller, en la computadora del cliente o desde un pendrive.

[**Abrir TecnoKit**](https://tecnokit-pi.vercel.app/) · [Modo cliente](https://tecnokit-pi.vercel.app/?cliente) · [Pruebas sin instalar](https://tecnokit-pi.vercel.app/#pruebas) · [Proponer un aporte](CONTRIBUTING.md)

![TecnoKit con accesos a pruebas de red, recursos de diagnóstico y filtro de código abierto](docs/biblioteca.png)

## Probalo con una falla

> «Las videollamadas se cortan, pero el test de velocidad da bien».

1. Abrí la [guía de conexión](https://tecnokit-pi.vercel.app/#guia/wifi) y elegí qué observás en el adaptador activo.
2. Compará [ping y variación](https://www.meter.net/ping-test/) y [pérdida de paquetes](https://packetlosstest.com/) por cable y Wi-Fi. Repetí cada prueba con el mismo servidor y los mismos ajustes.
3. Si el problema aparece al subir archivos, revisá la [latencia bajo carga](https://speed.cloudflare.com/). Pedí permiso antes de abrir esa prueba. Puede empezar sola y consumir hasta 200 MB.
4. Desplegá **Comparar cable y Wi-Fi** en la guía. Ingresá los valores de cada prueba para ver la diferencia. Repetí la llamada desde el puesto habitual y copiá el resumen con las mediciones en la orden de trabajo.

La portada enlaza las pruebas externas en otra pestaña. Abrir TecnoKit no inicia mediciones. La latencia hasta un servidor de prueba no identifica por sí sola dónde está la falla.

## Qué hay adentro

| Para qué | Dónde empezar |
| --- | --- |
| Orientar el diagnóstico | [17 guías por falla](https://tecnokit-pi.vercel.app/#guias) con decisiones, alertas, pasos y enlaces. Probá «no arranca Windows» o «no detecta el SSD». |
| Elegir software | 139 recursos en 12 categorías. El filtro **Código abierto** reúne 19 fichas con enlace al código y licencia identificada. |
| Probar sin instalar | [Pantalla](https://tecnokit-pi.vercel.app/#probar/pantalla), [mouse](https://tecnokit-pi.vercel.app/#probar/mouse), [capacidad de batería](https://tecnokit-pi.vercel.app/#probar/bateria) y [tiempo de copia](https://tecnokit-pi.vercel.app/#probar/copia). Estas cuatro herramientas funcionan sin red. |
| Contrastar una sospecha | [10 trucos de taller](https://tecnokit-pi.vercel.app/#trucos), desde detectar un lector de SD defectuoso hasta probar si un SSD clonado realmente arranca solo. |

Usá **Ctrl + K** o **/** para buscar dentro de la sección. Abrí el título de una ficha para ver la fuente y las precauciones. **Descargar** apunta a un archivo externo. Revisá versión, firma y licencia antes de usarlo. [Fuentes y alcance del control](docs/FUENTES.md).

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
| `node --test` | Comprueba catálogo, búsqueda, decisiones, cálculos, propuestas y archivos de publicación. |
| `node portatil.js` | Genera `dist/TecnoKit.html` para llevar en un USB. |
| `./empaquetar.ps1` | Regenera el HTML y crea `dist/TecnoKit-web.zip` con los archivos de [publicos.json](publicos.json) verificados. Requiere PowerShell 7. |
| `node --test && node preparar-web.js` | Ejecuta la preparación de [Vercel](vercel.json) en `dist/web/`. |

### Pruebas opcionales en Edge

```powershell
npm install --prefix build --ignore-scripts --no-audit --no-fund playwright-core
node portatil.js
node tests/navegador.js
```

El recorrido usa Edge instalado, un perfil temporal, datos de foro simulados y el puerto local 4181. Las capturas quedan en `build/`.

Con Internet, comprobá la interfaz de los tres tests de red y las respuestas de los destinos del catálogo. El segundo comando requiere PowerShell 7, curl.exe y la carpeta `build/`.

```powershell
node tests/pruebas-red.js
./tests/enlaces.ps1 | Export-Csv build/estado-final.csv -NoTypeInformation
```

### Publicación

La integración con Vercel publica los cambios enviados a `main` en [tecnokit-pi.vercel.app](https://tecnokit-pi.vercel.app/). Los cambios locales no llegan a la web hasta subirlos. El sitio puede estar publicado aunque el repositorio sea privado.

```powershell
git push origin main
```
