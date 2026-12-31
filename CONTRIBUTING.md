# Cómo aportar a TecnoKit

¿Te sirvió una herramienta poco conocida? ¿Encontraste un paso que falta en una guía? Podés aportar sin saber programar.

1. Buscá si ya existe la ficha o el tema en [Comunidad](https://tecnokit-pi.vercel.app/#comunidad). Si lo encontraste, sumá lo que probaste al hilo existente.
2. Elegí **Consultar foro** y después **Proponer un aporte**. Indicá recurso, truco, caso resuelto o corrección. También podés [abrir un tema en GitHub](https://github.com/GermanLaste/tecnokit/issues/new?template=aporte.md).
3. Explicá el síntoma, las condiciones de la prueba y qué cambió. Contá cómo verificaste el resultado y en qué caso hay que frenar. Para recomendar una herramienta incluí la fuente original HTTPS.
4. Dejá un alias si querés que aparezca en la ficha. Si la idea es de otra persona, citá la fuente y respetá su licencia. Podés pedir que no agreguemos una mención personal.
5. **Revisar en GitHub** incluye el borrador en la dirección de la página. Revisalo antes de abrir ese enlace y confirmá la publicación en GitHub. Tu cuenta quedará visible en el hilo aunque no pidas crédito en la ficha.

**Protegé al cliente.** Omití nombres, IP, números de serie, claves, informes completos, capturas identificables y enlaces privados. No subas ejecutables. Si encontrás una vulnerabilidad o datos expuestos, evitá publicarlos en un hilo abierto.

## Ejemplo de un aporte útil

> La llamada se cortaba en el escritorio, incluso con buena velocidad de descarga. Repetí una transferencia local contra la misma PC por cable, por Wi-Fi junto al router y desde el escritorio. La caída solo se repetía en el escritorio. Tras reubicar el punto de acceso, repetí la transferencia y la llamada en el lugar de uso.

## Cómo se incorpora una propuesta

Las conversaciones muestran el usuario de GitHub y las reacciones 👍. Los votos ayudan a ordenar temas. La persona que mantiene el catálogo revisa procedencia, utilidad, condiciones de uso, duplicados y riesgos, y deja el motivo del cierre en el hilo. Una propuesta se incorpora mediante un cambio revisado en el repositorio.

Al aceptar un aporte, conservá el enlace al proyecto original y registrá el crédito solicitado en la propiedad `credit` de la ficha o guía, o en el último campo del truco. Indicá el número del tema junto al alias si hay acuerdo. No copies tutoriales, imágenes o textos ajenos sin permiso.

## Si editás el código

- Usá IDs estables en [catálogo](src/catalogo.js) y [guías](src/guias.js). Un favorito puede depender de ese ID. Para proyectos abiertos, enlazá el código y comprobá la licencia en origen.
- Para una descarga directa, agregá las variantes en [descargas](src/descargas.js). Indicá sistema, formato y arquitectura cuando corresponda. Conservá la página de origen. Si hace falta elegir un modelo o entrar a una tienda, enlazá a ese paso. Comprobá cada variante con `./tests/enlaces.ps1 -Ids supergrub,dotnet` sustituyendo los IDs por los de tu aporte.
- En [taller](src/taller.js) incluí una prueba, su interpretación y la referencia que permite ampliarla. En las guías, marcá las respuestas que requieren detener la intervención.
- Mantené las propuestas separadas de los datos personales. Si agregás archivos para el navegador, revisá [publicos.json](publicos.json) y el [empaquetador](portatil.js).
- Ejecutá las [comprobaciones del README](README.md#ejecutar-y-verificar). Indicá qué probaste, los límites y la fuente en la solicitud de cambios.

Las licencias de herramientas y gráficos pertenecen a sus respectivos titulares. TecnoKit todavía no tiene una licencia general de redistribución.
