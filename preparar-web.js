// Vercel agrega las páginas de lectura a los recursos de la aplicación portátil.
const fs = require("node:fs");
const path = require("node:path");
const {createHash} = require("node:crypto");
const archivos = require("./publicos.json");
const guias = require("./src/guias");
const datosPagina = require("./src/seo");
const {utilidades} = require("./src/taller");
const catalogo = require("./src/catalogo");
const {idioma,indicePublico,plantillaEn}=require("./src/idioma");
const guiasEn=require("./src/guias-en")(guias);
const pruebasEn=require("./src/taller-en")(require("./src/taller")).utilidades;
const contenido=[...guias,...utilidades];
const contenidoEn=[...guiasEn,...pruebasEn];
const ediciones=[
  {en:false,inicio:"/",guias,utilidades,lista:catalogo.lista,fichas:contenido},
  {en:true,inicio:"/en.html",guias:guiasEn,utilidades:pruebasEn,lista:require("./src/catalogo-en")(catalogo).lista,fichas:contenidoEn}
];
const rutasWeb=ediciones.flatMap(e=>[e.inicio,...e.fichas.map(f=>f.ruta)]);
const claveIndexNow = "19393864b7374f4bb7996ebd4a16e2c6";
const sitio = "https://tecnokit-pi.vercel.app";
const salida = path.join(__dirname, "dist", "web");
const extras = ["manifest.webmanifest","src/pwa.js","src/seo.js","assets/tecnokit-192.png","assets/tecnokit-512.png"];
const texto = valor => String(valor).replace(/[&<>"]/g, c =>
  ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);

// Sólo se traducen las etiquetas de la plantilla, antes de insertar el contenido.
function plantilla(base,en) {
  base=base.replace('<div class="side-settings">','<div class="side-settings"><button id="pwaOpen" class="text-btn" hidden>Instalar TecnoKit</button>')
    .replace('<main id="app">','<main id="app"><p id="pwaStatus" hidden role="status">Sin conexión · Las descargas externas, las pruebas de red y el foro necesitan Internet.</p>');
  return en?plantillaEn(base):base;
}

function manifiestoEn() {
  const original=fs.readFileSync(path.join(__dirname,"manifest.webmanifest"),"utf8");
  return JSON.stringify({...JSON.parse(original),lang:"en",start_url:"/en.html",
    name:"TecnoKit · PC repair tools",description:"Find tools, follow troubleshooting guides and test a PC, even offline.",
    shortcuts:[{name:"Troubleshooting guides",url:"/en.html#guias"},{name:"Local tests",url:"/en.html#pruebas"}]},null,2);
}

// El lector interactivo parte de los mismos datos. Sin JS se puede leer el caso completo.
function lectura(g,{en,guias,lista,inicio}) {
  const t=(es,ingles)=>en?ingles:es;
  if (!g.steps) {
    return `<div class="reader-bar"><a class="text-btn" href="${inicio}">${t("Todas las pruebas de TecnoKit","All TecnoKit tests")}</a></div>
      <article class="thread"><header><span class="byline">${t("Pruebas locales","Local tests")}</span>
        <h1>${texto(g.tituloWeb)}</h1><p class="case">${texto(g.desc)}</p></header>
        <div class="reply"><h2>${t("Cómo hacer la prueba","How to run the test")}</h2><p>${texto(g.uso)}</p>
          <h2>${t("Cómo interpretar el resultado","How to interpret the result")}</h2><p>${texto(g.lectura)}</p>
          <noscript>${t("Para ejecutar la prueba activá JavaScript.","Enable JavaScript to run the test.")}</noscript></div></article>`;
  }
  const recursos = [...new Set(g.steps.flatMap(s=>s.slice(2)))].map(id=>lista.find(r=>r.id===id));
  const decisiones = g.choices.map(([label,next,go,stop])=>{
    const otra = guias.find(item=>item.id===go);
    return `<section class="${stop?"stop":""}"><h3>${texto(label)}</h3><p>${texto(next)}</p>
      ${otra?`<a class="text-btn" href="${otra.ruta}">${texto(otra.title)}</a>`:""}</section>`;
  });
  return `<div class="reader-bar"><a class="text-btn" href="${inicio}">${t("Todas las guías de TecnoKit","All TecnoKit guides")}</a></div>
    <article class="thread">
      <header><span class="byline">${t("Guías por falla","Troubleshooting guides")}</span><h1>${texto(g.title)}</h1><p class="case">${texto(g.caso)}</p></header>
      <div class="reply"><p>${texto(g.explicacion)}</p><p>${texto(g.criterio)}</p>
        <h2>${texto(g.question)}</h2><div class="paths">${decisiones.join("")}</div>
        <h2>${t("Cómo confirmar el resultado","How to confirm the result")}</h2><p>${texto(g.cierre)}</p></div>
      <section class="worklog"><h2>${t("Pasos de diagnóstico","Diagnostic steps")}</h2>
        <ol>${g.steps.map(([paso,desc],i)=>`<li><strong>${i+1}. ${texto(paso)}</strong><p>${texto(desc)}</p></li>`).join("")}</ol>
      </section>
      <aside class="tool-list"><h2>${t("Recursos de la guía","Guide resources")}</h2>
        ${recursos.map(r=>`<div><a class="text-btn" href="${texto(r.url)}" rel="noopener noreferrer">${texto(r.title)}</a></div>`).join("")}
      </aside>
    </article>`;
}

function paginas() {
  const base = fs.readFileSync(path.join(__dirname,"index.html"),"utf8");
  const titulo = base.match(/<title>([^<]+)<\/title>/)[1];
  const descripcion = base.match(/<meta name="description" content="([^"]+)">/)[1];
  const archivosWeb = {};
  const urls = [];
  for (const edicion of ediciones) {
    const {en,inicio,guias,utilidades,fichas}=edicion;
    const otra=ediciones.find(e=>e!==edicion);
    const plantillaIdioma=plantilla(base,en);
    const indice=indicePublico(guias,utilidades,en,texto);
    for (const g of [null,...fichas]) {
      const ruta = g ? g.ruta : inicio;
      const alterna=g?otra.fichas.find(f=>f.id===g.id && !!f.steps===!!g.steps).ruta:otra.inicio;
      const nombre = ruta==="/"?"index.html":ruta.slice(1);
      if (!/^[a-z0-9-]+\.html$/.test(nombre) || nombre==="undefined.html" || Object.hasOwn(archivosWeb,nombre)) {
        throw new Error("Dirección inválida o repetida: "+ruta);
      }
      const url = sitio+ruta;
      urls.push(url);
      const title = g ? texto(g.tituloWeb||g.title)+" · TecnoKit" : en?idioma.base[titulo]:titulo;
      const resumen = g ? g.caso||g.desc : en?idioma.base[descripcion]:descripcion;
      const desc = texto(resumen);
      const datos = JSON.stringify(datosPagina(g,url,resumen,en)).replaceAll("<","\\u003c");
      const head = `<title>${title}</title>
  <link rel="manifest" href="/manifest${en?"-en":""}.webmanifest">
  <link rel="apple-touch-icon" href="/assets/tecnokit-192.png">
  <link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="es" href="${sitio}${en?alterna:ruta}">
  <link rel="alternate" hreflang="en" href="${sitio}${en?ruta:alterna}">
  <meta property="og:site_name" content="TecnoKit">
  <meta property="og:locale" content="${en?"en_US":"es_AR"}">
  <meta property="og:type" content="${g?.steps?"article":"website"}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${desc}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${sitio}/assets/tecnokit.png">
  <meta property="og:image:alt" content="${en?"TecnoKit search and diagnostic tools":"Buscador y herramientas de diagnóstico de TecnoKit"}">
  <meta name="twitter:card" content="summary_large_image">
  ${g||en?"":`<meta name="google-site-verification" content="ZDQLWHOPipmBhoBnSB00SnPb2G-hKb5IE7gBPNLFqLw" />`}
  <script type="application/ld+json">${datos}</script>
  <noscript><style>#primaryNav,.bar-actions button,.skip,.footer-links,.hero,.toolbar,#facets{display:none!important}</style></noscript>`;
      let html = plantillaIdioma.replace(/<title>[^<]+<\/title>/,()=>head)
        .replace('<script defer src="src/app.js">','<script defer src="/src/pwa.js"></script>\n  <script defer src="/src/seo.js"></script>\n  <script defer src="src/app.js">')
        .replace(/href="#(guia|probar)\/([\w-]+)"/g,(_,tipo,id)=>{
          const coleccion=tipo==="guia"?guias:utilidades;
          return `href="${coleccion.find(f=>f.id===id).ruta}"`;
        })
        .replace(/<a id="language"[^>]+>EN<\/a>/,()=>en
          ? `<a id="language" href="${alterna}" lang="es" hreflang="es" aria-label="Cambiar a español" title="Español">ES</a>`
          : `<a id="language" href="${alterna}" lang="en" hreflang="en" aria-label="Switch to English" title="English">EN</a>`)
        .replace(/name="description" content="[^"]+"/,()=>`name="description" content="${desc}"`)
        .replace("<body>",()=>`<body data-publicada>`)
        .replace("<!-- Índice público de guías -->",()=>`<section id="guideIndex" aria-labelledby="guideIndexTitle">${indice}</section>`);
      if (g) html = html.replace('id="library"', 'id="library" hidden')
        .replace(/<section id="reader" hidden (aria-label="[^"]+")><\/section>/,
          (_,aria)=>`<section id="reader" ${aria}>${lectura(g,edicion)}</section>`);
      archivosWeb[nombre] = html;
    }
  }
  archivosWeb["manifest-en.webmanifest"]=manifiestoEn();
  archivosWeb[claveIndexNow+".txt"] = claveIndexNow;
  archivosWeb["robots.txt"] = `User-agent: *\nAllow: /\nSitemap: ${sitio}/sitemap.xml\n`;
  archivosWeb["sitemap.xml"] = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url=>`  <url><loc>${texto(url)}</loc></url>`).join("\n")}
</urlset>\n`;
  return archivosWeb;
}

function generarWorker(generados) {
  const rutas = [...rutasWeb, "/manifest-en.webmanifest", ...archivos.filter(f=>f!=="index.html").map(f=>"/"+f),
    ...extras.map(f=>"/"+f)];
  const codigo = fs.readFileSync(path.join(__dirname,"src/sw.js"),"utf8");
  const hash = createHash("sha256").update(codigo).update(JSON.stringify(rutas));
  for (const ruta of rutas) {
    const archivo=ruta==="/"?"index.html":ruta.slice(1);
    hash.update(generados[archivo] ?? fs.readFileSync(path.join(__dirname,archivo)));
  }
  return `const VERSION="${hash.digest("hex")}";\nconst ARCHIVOS=${JSON.stringify(rutas)};\n${codigo}`;
}

if (require.main===module) {
  const generados = paginas();
  generados["sw.js"] = generarWorker(generados);
  for (const archivo of archivos) {
    if (!/^(?:index\.html|(?:src|assets)\/(?:[\w-]+\/)*[\w-]+\.[\w-]+)$/.test(archivo)) {
      throw new Error("Ruta pública no válida en publicos.json: " + archivo);
    }
    if (archivo==="index.html") continue;
    const destino = path.join(salida, archivo);
    fs.mkdirSync(path.dirname(destino), {recursive:true});
    fs.copyFileSync(path.join(__dirname, archivo), destino);
  }
  for (const archivo of extras) fs.copyFileSync(path.join(__dirname,archivo),path.join(salida,archivo));
  fs.copyFileSync(path.join(__dirname,"docs","biblioteca.png"), path.join(salida,"assets","tecnokit.png"));
  for(const [nombre,html] of Object.entries(generados)) fs.writeFileSync(path.join(salida,nombre),html);
  console.log("Sitio preparado en dist/web en español e inglés con portada, "+guias.length+" guías, "+utilidades.length+" pruebas y mapa del sitio.");
}
module.exports = {paginas,generarWorker,claveIndexNow,contenido,contenidoEn,rutasWeb,sitio};
