// Misma descripción en el HTML inicial y al navegar sin recargar la aplicación.
function datosPagina(ficha, url, descripcion, en=false) {
  const sitio = {"@type":"WebSite", name:"TecnoKit", url:new URL(en?"/en.html":"/",url).href};
  const base = {"@context":"https://schema.org", inLanguage:en?"en":"es-AR", description:descripcion};
  if (!ficha) return {...base, ...sitio};
  const pagina = {...base, name:ficha.tituloWeb||ficha.title, url, isPartOf:sitio};
  if (!ficha.steps) return {...pagina, "@type":"WebPage"};
  return {...pagina, "@type":"TechArticle", headline:ficha.title,
    author:{"@type":"Organization", name:"TecnoKit", url:sitio.url}};
}
if (typeof module!=="undefined") module.exports=datosPagina;
