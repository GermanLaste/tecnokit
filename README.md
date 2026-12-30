# TecnoKit

Biblioteca técnica en español con 127 recursos, 12 categorías, 17 guías de diagnóstico y 17 enlaces directos a archivos. Funciona como sitio estático, sin servidor de datos, cuentas ni instalación.

## Abrir y usar

- [Abrí TecnoKit en Vercel](https://tecnokit-pi.vercel.app/) o guardá el acceso directo al [modo cliente](https://tecnokit-pi.vercel.app/?cliente) para los equipos del taller.
- Abrí [index.html](index.html) con doble clic. Conservá `src/` y `assets/` junto al archivo.
- Para llevarla en un pendrive copiá solo `dist/TecnoKit.html`. El catálogo, los filtros y las guías funcionan sin conexión. Se necesita Internet para consultar sitios, buscar en Internet Archive o descargar archivos.
- Usá **Ctrl + K** o **/** para enfocar el buscador. Probá «no arranca Windows», «sin wifi», «clonar disco» o «mass activation». La búsqueda se limita a la sección seleccionada.
- Hacé clic en el título para consultar la ficha, el origen y los avisos. **Descargar** apunta a un archivo y **Abrir sitio** permite elegir versión o consultar documentación. La ficha de Internet Archive incluye un buscador de software.
- En **Guías por falla**, marcá los pasos y copiá el resumen. El progreso se conserva en la página hasta recargarla. **Copiar enlace** está disponible al servir la web por HTTP o HTTPS. Un enlace local solo funciona en la máquina que sirve el sitio.
- Desde **Ajustes** podés exportar e importar un JSON de favoritos y recursos propios. La importación conserva los registros actuales si coincide el identificador. La copia no incluye actividad reciente.
- Para usar una PC ajena, abrí **Ajustes → Abrir en modo cliente** o agregá `?cliente` a la URL. Esa sesión no lee ni escribe en el almacenamiento de TecnoKit. Al recargar pierde los cambios. El navegador puede conservar el historial y las descargas.

La persistencia depende del navegador, el perfil y la dirección. Exportá tus enlaces antes de mover el archivo, publicar el sitio o cambiar de navegador. No se sincronizan entre equipos.

## Preparar la entrega

Con Node.js 20 y PowerShell 7, desde la carpeta del proyecto, ejecutá el comando que corresponda.

```powershell
node servidor.js
```

Sirve una vista previa en [127.0.0.1](http://127.0.0.1:4173/) solo para este equipo. Cerrala con Ctrl + C.

```powershell
node portatil.js
./empaquetar.ps1
```

El primer comando genera únicamente el HTML. El segundo lo regenera y crea `dist/TecnoKit-web.zip`, con 22 archivos públicos verificados contra los originales.

## Publicación automática en Vercel

El [proyecto tecnokit](https://vercel.com/germanlastes-projects/tecnokit) está conectado al [repositorio privado de GitHub](https://github.com/GermanLaste/tecnokit). Cada push a `main`, incluida la fusión de una solicitud de cambios, inicia una publicación en [tecnokit-pi.vercel.app](https://tecnokit-pi.vercel.app/). Si trabajás en otra rama, Vercel genera una vista previa. Los archivos que solo cambian en tu equipo siguen siendo locales.

Después de crear un commit en `main`, alcanza con ejecutar lo siguiente desde esta carpeta.

```powershell
git push origin main
```

[vercel.json](vercel.json) ejecuta las pruebas y prepara `dist/web/` desde [publicos.json](publicos.json). El ZIP usa esa misma lista. Si falla la preparación, la última versión publicada sigue en línea. Consultá el resultado en [Deployments](https://vercel.com/germanlastes-projects/tecnokit/deployments).

Para comprobar la preparación localmente, usá el mismo comando que ejecuta Vercel.

```powershell
node --test && node preparar-web.js
```

## Comprobaciones

```powershell
node --test
```

Prueba la integridad del catálogo, las referencias de las guías, las búsquedas y la validación de enlaces personales.

```powershell
npm install --prefix build --ignore-scripts --no-audit --no-fund playwright-core
node portatil.js
node tests/navegador.js
```

La prueba opcional usa Edge instalado, un perfil aislado y el puerto local 4181. Comprueba las funciones, el diseño adaptable y la apertura sin conexión. Escribe capturas y un JSON ficticio en `build/`.

```powershell
./tests/enlaces.ps1 | Export-Csv build/estado-final.csv -NoTypeInformation
```

El control de enlaces requiere acceso a Internet, PowerShell 7, Node.js, curl.exe y la carpeta `build/` que crea el paso anterior. Solo consulta destinos públicos. No instala programas. Una respuesta 403 o 429 puede deberse al bloqueo de comprobaciones automáticas. [Ver el control de fuentes](docs/FUENTES.md).

## Mantenimiento

- [Catálogo](src/catalogo.js) agrupa los enlaces por tarea. Cada ID debe permanecer estable porque identifica favoritos y referencias de las guías. Revisá los enlaces a versiones específicas antes de redistribuir el paquete.
- [Guías](src/guias.js) contiene los pasos y sus recursos. [Búsqueda](src/busqueda.js) reúne la normalización y la validación de datos propios.
- [Aplicación](src/app.js), [estilos](src/estilos.css) e [íconos](src/iconos.js) se sirven sin dependencias externas. Si agregás archivos públicos, incluilos en [publicos.json](publicos.json) y revisá la [variante portátil](portatil.js).
- [Créditos gráficos](assets/licencias/index.txt) y [presentación para portfolio](docs/PORTFOLIO.md).
