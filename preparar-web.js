// Vercel agrega las páginas de lectura a los recursos de la aplicación portátil.
const fs = require("node:fs");
const path = require("node:path");
const {createHash} = require("node:crypto");
const archivos = require("./publicos.json");
const guias = require("./src/guias");
const datosPagina = require("./src/seo");
const {utilidades} = require("./src/taller");
const {lista} = require("./src/catalogo");
const contenido = [...guias,...utilidades];
const claveIndexNow = "19393864b7374f4bb7996ebd4a16e2c6";
const sitio = "https://tecnokit-pi.vercel.app";
const salida = path.join(__dirname, "dist", "web");
const extras = ["manifest.webmanifest","src/pwa.js","src/seo.js","assets/tecnokit-192.png","assets/tecnokit-512.png"];
const texto = valor => String(valor).replace(/[&<>"]/g, c =>
  ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);

function indice() {
  const enlace = g => `<a href="${g.ruta}">${texto(g.title)}</a>`;
  const principales = ["no-arranca","ssd","datos"];
  const otras = guias.filter(g=>!principales.includes(g.id));
  return `<section id="guideIndex" aria-labelledby="guideIndexTitle">
    <h2 id="guideIndexTitle">Guías de diagnóstico de PC</h2>
    <p>TecnoKit reúne herramientas y pruebas para técnicos de PC. Buscá una falla, elegí la próxima prueba y copiá el resultado para la orden de trabajo.</p>
    <div>${principales.map(id=>enlace(guias.find(g=>g.id===id))).join("")}</div>
    <details><summary>Ver las otras ${otras.length} guías</summary>
      <div>${otras.map(enlace).join("")}</div>
    </details>
    <h2>Pruebas y calculadoras sin instalar programas</h2>
    <div id="testIndex">${utilidades.map(u=>`<a href="${u.ruta}">${texto(u.tituloWeb)}</a>`).join("")}</div>
  </section>`;
}

// El lector interactivo parte de los mismos datos. Sin JS se puede leer el caso completo.
function lectura(g) {
  if (!g.steps) {
    return `<div class="reader-bar"><a class="text-btn" href="/">Todas las pruebas de TecnoKit</a></div>
      <article class="thread"><header><span class="byline">Pruebas locales</span>
        <h1>${texto(g.tituloWeb)}</h1><p class="case">${texto(g.desc)}</p></header>
        <div class="reply"><h2>Cómo hacer la prueba</h2><p>${texto(g.uso)}</p>
          <h2>Cómo interpretar el resultado</h2><p>${texto(g.lectura)}</p>
          <noscript>Para ejecutar la prueba activá JavaScript.</noscript></div></article>`;
  }
  const recursos = [...new Set(g.steps.flatMap(s=>s.slice(2)))].map(id=>lista.find(r=>r.id===id));
  const decisiones = g.choices.map(([label,next,go,stop])=>{
    const otra = guias.find(item=>item.id===go);
    return `<section class="${stop?"stop":""}"><h3>${texto(label)}</h3><p>${texto(next)}</p>
      ${otra?`<a class="text-btn" href="${otra.ruta}">${texto(otra.title)}</a>`:""}</section>`;
  });
  return `<div class="reader-bar"><a class="text-btn" href="/">Todas las guías de TecnoKit</a></div>
    <article class="thread">
      <header><span class="byline">Guías por falla</span><h1>${texto(g.title)}</h1><p class="case">${texto(g.caso)}</p></header>
      <div class="reply"><p>${texto(g.explicacion)}</p><p>${texto(g.criterio)}</p>
        <h2>${texto(g.question)}</h2><div class="paths">${decisiones.join("")}</div>
        <h2>Cómo confirmar el resultado</h2><p>${texto(g.cierre)}</p></div>
      <section class="worklog"><h2>Pasos de diagnóstico</h2>
        <ol>${g.steps.map(([paso,desc],i)=>`<li><strong>${i+1}. ${texto(paso)}</strong><p>${texto(desc)}</p></li>`).join("")}</ol>
      </section>
      <aside class="tool-list"><h2>Recursos de la guía</h2>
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
  for (const g of [null,...contenido]) {
    const ruta = g ? g.ruta : "/";
    const nombre = g ? ruta.slice(1) : "index.html";
    if (!/^[a-z0-9-]+\.html$/.test(nombre) || nombre==="undefined.html" || Object.hasOwn(archivosWeb,nombre)) {
      throw new Error("Dirección de guía inválida o repetida: "+ruta);
    }
    const url = sitio+ruta;
    urls.push(url);
    const title = g ? texto(g.tituloWeb||g.title)+" · TecnoKit" : titulo;
    const resumen = g ? g.caso||g.desc : descripcion;
    const desc = texto(resumen);
    const datos = JSON.stringify(datosPagina(g,url,resumen)).replaceAll("<","\\u003c");
    const head = `<title>${title}</title>
  <link rel="manifest" href="/manifest.webmanifest">
  <link rel="apple-touch-icon" href="/assets/tecnokit-192.png">
  <script defer src="/src/pwa.js"></script>
  <script defer src="/src/seo.js"></script>
  <link rel="canonical" href="${url}">
  <meta property="og:site_name" content="TecnoKit">
  <meta property="og:locale" content="es_AR">
  <meta property="og:type" content="${g?.steps?"article":"website"}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${desc}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${sitio}/assets/tecnokit.png">
  <meta property="og:image:alt" content="Buscador y herramientas de diagnóstico de TecnoKit">
  <meta name="twitter:card" content="summary_large_image">
  ${g?"":`<meta name="google-site-verification" content="ZDQLWHOPipmBhoBnSB00SnPb2G-hKb5IE7gBPNLFqLw" />`}
  <script type="application/ld+json">${datos}</script>
  <noscript><style>#primaryNav,.bar-actions,.skip,.footer-links,.hero,.toolbar,#facets{display:none!important}</style></noscript>`;
    let html = base.replace("<title>"+titulo+"</title>",()=>head)
      .replace(/href="#(guia|probar)\/([\w-]+)"/g,(_,tipo,id)=>{
        const fichas=tipo==="guia"?guias:utilidades;
        return `href="${fichas.find(f=>f.id===id).ruta}"`;
      })
      .replace('<div class="side-settings">','<div class="side-settings"><button id="pwaOpen" class="text-btn" hidden>Instalar TecnoKit</button>')
      .replace('<main id="app">','<main id="app"><p id="pwaStatus" hidden role="status">Sin conexión · Las descargas externas, las pruebas de red y el foro necesitan Internet.</p>')
      .replace('name="description" content="'+descripcion+'"',()=>`name="description" content="${desc}"`)
      .replace("<body>",()=>`<body data-titulo="${titulo}" data-descripcion="${descripcion}">`)
      .replace("<!-- Índice público de guías -->",indice);
    if (g) html = html.replace('id="library"', 'id="library" hidden')
      .replace('<section id="reader" hidden aria-label="Guía técnica"></section>',
        ()=>`<section id="reader" aria-label="Guía técnica">${lectura(g)}</section>`);
    archivosWeb[nombre] = html;
  }
  archivosWeb[claveIndexNow+".txt"] = claveIndexNow;
  archivosWeb["robots.txt"] = `User-agent: *\nAllow: /\nSitemap: ${sitio}/sitemap.xml\n`;
  archivosWeb["sitemap.xml"] = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url=>`  <url><loc>${texto(url)}</loc></url>`).join("\n")}
</urlset>\n`;
  return archivosWeb;
}

function generarWorker(generados) {
  const rutas = ["/", ...archivos.filter(f=>f!=="index.html").map(f=>"/"+f),
    ...extras.map(f=>"/"+f), ...contenido.map(g=>g.ruta)];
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
  console.log("Sitio preparado en dist/web con portada, "+guias.length+" guías, "+utilidades.length+" pruebas y mapa del sitio.");
}
module.exports = {paginas,generarWorker,claveIndexNow,contenido,sitio};
