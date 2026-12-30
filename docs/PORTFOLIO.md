# TecnoKit · Biblioteca para técnicos de PC

[Abrir la aplicación](https://tecnokit-pi.vercel.app/) · [Probar una guía de diagnóstico](https://tecnokit-pi.vercel.app/#guia/no-arranca)

Un técnico llega a una notebook que no inicia. Sabe qué falla, pero puede que todavía no sepa qué herramienta necesita. En TecnoKit puede escribir «no arranca Windows», abrir la guía sugerida y pasar del diagnóstico a la herramienta en el mismo lugar.

![Panel de TecnoKit con el catálogo y el buscador](biblioteca.png)

## Del síntoma a una prueba concreta

El buscador reconoce nombres, categorías y expresiones habituales del taller, con o sin tildes. El catálogo distingue las descargas directas de los sitios que requieren seleccionar modelo, arquitectura o edición. Cada descarga conserva el enlace del editor.

Las guías se pueden abrir desde el buscador o por enlace. Cada respuesta orienta la prueba siguiente. Ante señales de daño, la guía puede detener los pasos. El técnico marca lo que hizo y puede copiar un resumen para la orden de trabajo.

En una visita por cortes de Internet, la portada da acceso directo a pruebas de ping, pérdida de paquetes y latencia bajo carga. El técnico también puede probar la pantalla y el mouse, estimar la capacidad de batería y calcular el tiempo de una copia sin instalar software.

<img src="guia-movil.png" width="340" alt="Guía de migración de disco con cuatro pasos, una marca de progreso y enlaces a herramientas">

## Dos lugares de trabajo

En el taller, los favoritos, recursos propios y preferencias quedan en el navegador. En la PC del cliente, el modo temporal permite trabajar sin consultar ni modificar esa biblioteca personal. Para visitas sin conexión, el catálogo y las guías viajan en un solo HTML. Las descargas necesitan red.

![Vista de lista con el tema oscuro](vista-lista.png)

## Implementación y pruebas

HTML, CSS, JavaScript y una ilustración vectorial original. La búsqueda funciona localmente. Las fuentes y los íconos se sirven con el sitio. La sección Comunidad permite preparar propuestas con crédito y consultar temas de GitHub cuando son públicos.

Se probaron 12 anchos entre 320 y 1920 píxeles en Edge, las guías interactivas, los filtros, la recuperación de una copia de favoritos, el modo cliente y la apertura del archivo portátil sin conexión.

[Ver instrucciones de uso y pruebas](../README.md)
