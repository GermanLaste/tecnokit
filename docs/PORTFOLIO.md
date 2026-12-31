# TecnoKit · Biblioteca para técnicos de PC

Creado por [German Laste](https://github.com/GermanLaste) · [Abrir la aplicación](https://tecnokit-pi.vercel.app/) · [Probar una guía de diagnóstico](https://tecnokit-pi.vercel.app/windows-no-arranca.html)

Un técnico llega a una notebook que no inicia. Sabe qué falla, pero puede que todavía no sepa qué herramienta necesita. En TecnoKit puede escribir «no arranca Windows», abrir la guía sugerida y pasar del diagnóstico a la herramienta en el mismo lugar.

![Buscador y herramientas esenciales de TecnoKit](biblioteca.png)

## Del síntoma a una prueba concreta

El buscador reconoce nombres, categorías y expresiones habituales del taller, con o sin tildes. El [catálogo](https://tecnokit-pi.vercel.app/#recursos) agrupa las herramientas por tarea. En la cuadrícula alcanza con leer para qué sirve cada una. Al abrir la ficha se pueden consultar la fuente, las precauciones y las opciones de descarga.

![Catálogo por tarea con herramientas para revisar el equipo](catalogo.png)

La vista de lista y [Descargas](https://tecnokit-pi.vercel.app/#descargas) permiten elegir el archivo sin abrir la ficha. Para buscar un controlador o una extensión, se puede ir directamente al selector de modelos o a la tienda.

![Descargas de programas filtradas por Linux](descargas.png)

Las guías tienen formato de consulta técnica. En una página se leen el síntoma, la explicación, las pruebas posibles y cómo comprobar la solución. El registro de trabajo permite marcar pasos, detectar cuándo detenerse y copiar un resumen para la orden de trabajo.

En una visita por cortes de Internet, la sección [Pruebas](https://tecnokit-pi.vercel.app/#pruebas) reúne mediciones de ping, pérdida de paquetes y latencia bajo carga. Para una revisión general, el técnico puede probar teclado, pantalla, mouse y sonido desde el navegador, registrar lo que observó y copiar el resumen antes de pasar al siguiente equipo.

![Revisión temporal de siete puntos con observaciones y resumen para copiar](revision.png)

<img src="guia-movil.png" width="340" alt="Consulta de migración de disco y respuesta técnica en un celular">

## De la experiencia de otros técnicos al taller

En [Atajos de taller](https://tecnokit-pi.vercel.app/#recursos/taller), doce fichas relacionan una herramienta con un problema concreto. Por ejemplo, USBLogView permite comprobar qué periférico se corta al mismo tiempo que se oye el aviso de desconexión. La ficha conserva el enlace al debate y distingue la descarga del fabricante.

Los [scripts de PowerShell](https://tecnokit-pi.vercel.app/#recursos/scripts) muestran el código, los permisos y qué resultado esperar. La página permite copiarlos o descargarlos. El técnico decide cuándo ejecutarlos en Windows.

## Dos lugares de trabajo

En el taller, los favoritos, recursos propios y preferencias quedan en el navegador. En la PC del cliente, el modo temporal permite trabajar sin consultar ni modificar esa biblioteca personal. Para visitas sin conexión, el catálogo y las guías viajan en un solo HTML. Las descargas necesitan red.

![Vista de lista con el tema oscuro](vista-lista.png)

## Implementación y pruebas

**TypeScript y aplicación web progresiva.** El buscador usa genéricos para devolver el tipo de ficha que recibe y valida las importaciones antes de aceptarlas. La instalación y el service worker se compilan por separado con las interfaces de navegador y de trabajador web. El navegador guarda una versión de los archivos públicos. Las actualizaciones esperan a que se cierren las sesiones anteriores para conservar las revisiones en curso. La [prueba sin conexión](../tests/pwa.js) abre las guías con la red desactivada.

**Del problema al resultado medible.** Al buscar «cloné el disco y no arranca», la guía ya existía pero no aparecía. En una prueba de 20 consultas elegidas para el taller, la guía esperada apareció como primera sugerencia en 10 casos. Tras ajustar el vocabulario, apareció en los 20. El [recorrido de Playwright](../tests/web.js) incluye también 12 consultas posteriores, como «no reconoce el M.2» y «se me corta internet cada 5 minutos». La medición evalúa esas consultas concretas.

**Generación estática con Node.js.** Un único conjunto de datos alimenta el lector interactivo, la versión portátil y 17 páginas que se pueden leer sin JavaScript. Cada guía tiene dirección y metadatos propios. Al entrar desde el buscador se mantiene el registro de la sesión y se puede compartir la guía sin enviar las observaciones.

HTML, CSS, JavaScript e ilustraciones vectoriales originales. La búsqueda funciona localmente. Las fuentes y los íconos se sirven con el sitio. La sección Comunidad permite preparar propuestas con crédito y consultar temas de GitHub cuando son públicos.

Se probaron 12 anchos entre 320 y 1920 píxeles en Edge, las guías interactivas, los filtros, la recuperación de una copia de favoritos, el modo cliente y la apertura del archivo portátil sin conexión.

[Ver instrucciones de uso y pruebas](../README.md)
