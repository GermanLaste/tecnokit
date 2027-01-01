const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const archivos = require("../publicos.json");
const {paginas,contenido,contenidoEn,claveIndexNow,sitio} = require("../preparar-web");
const guias = require("../src/guias");

test("El mapa incluye las dos portadas y las páginas canónicas de cada idioma", () => {
  const web=paginas();
  assert.equal(sitio,"https://tecnokit-pi.vercel.app");
  const urls=Array.from(web["sitemap.xml"].matchAll(/<loc>([^<]+)<\/loc>/g), m=>m[1]);
  assert.deepEqual(urls,[sitio+"/",...contenido.map(g=>sitio+g.ruta),sitio+"/en.html",...contenidoEn.map(g=>sitio+g.ruta)]);
  assert.equal(new Set(urls).size,2*(contenido.length+1));
  assert.equal(web[claveIndexNow+".txt"],claveIndexNow);
  assert.ok(web["robots.txt"].includes("Sitemap: "+sitio+"/sitemap.xml"));
  const identidad=JSON.parse(web["index.html"].match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]);
  assert.equal(identidad.name,"TecnoKit");
  assert.equal(identidad.url,sitio+"/");
  assert.match(web["index.html"],/<meta name="google-site-verification" content="[\w-]+" \/>/);
  assert.ok(fs.existsSync(path.join(__dirname,"../docs/biblioteca.png")));
  for (const url of urls) {
    const html=web[url.slice(sitio.length+1)||"index.html"];
    assert.ok(html.includes(`<link rel="canonical" href="${url}">`),url);
    assert.ok(html.includes(`property="og:url" content="${url}"`),url);
    assert.equal(html.match(/rel="canonical"/g).length,1);
  }
});

test("Los enlaces del HTML y los datos estructurados señalan la misma página pública",()=>{
  const web=paginas();
  for (const ficha of [null,...contenido]) {
    const html=web[ficha?ficha.ruta.slice(1):"index.html"];
    assert.doesNotMatch(html,/href="#(?:guia|probar)\//);
    const bloques=[...html.matchAll(/<script type="application\/ld\+json">(.+?)<\/script>/g)];
    assert.equal(bloques.length,1,ficha?.ruta);
    const datos=JSON.parse(bloques[0][1]);
    assert.equal(datos.url,sitio+(ficha?.ruta||"/"));
    assert.equal(datos.inLanguage,"es-AR");
    assert.equal(datos["@type"],!ficha?"WebSite":ficha.steps?"TechArticle":"WebPage");
    if (!ficha) continue;
    assert.equal(datos.isPartOf.url,sitio+"/");
    assert.equal(datos.name,ficha.tituloWeb||ficha.title);
    assert.equal(datos.description,ficha.caso||ficha.desc);
    if (ficha.steps) assert.equal(datos.headline,ficha.title);
  }
});

test("Las pruebas tienen explicación propia y la aplicación tiene iconos instalables",()=>{
  const web=paginas();
  for(const u of require("../src/taller").utilidades) {
    assert.ok(web["index.html"].includes(`href="${u.ruta}"`));
    const html=web[u.ruta.slice(1)];
    for(const texto of [u.tituloWeb,u.desc,u.uso,u.lectura]) assert.ok(html.includes(texto),u.id);
  }
  const manifiesto=JSON.parse(fs.readFileSync(path.join(__dirname,"../manifest.webmanifest"),"utf8"));
  assert.equal(manifiesto.start_url,"/");
  assert.equal(manifiesto.display,"standalone");
  for(const lado of [192,512]){
    const icono=manifiesto.icons.find(i=>i.sizes===lado+"x"+lado);
    const bytes=fs.readFileSync(path.join(__dirname,"..",icono.src));
    assert.equal(bytes.readUInt32BE(16),lado);
    assert.equal(bytes.readUInt32BE(20),lado);
  }
});

test("Cada caso se puede descubrir y leer completo sin ejecutar la aplicación", () => {
  const web=paginas();
  for (const g of guias) {
    assert.ok(web["index.html"].includes(`href="${g.ruta}"`),g.id);
    const html=web[g.ruta.slice(1)];
    for(const texto of [g.title,g.caso,g.explicacion,g.criterio,g.cierre,...g.steps.map(s=>s[1])]) {
      assert.ok(html.includes(texto.replaceAll("&","&amp;").replaceAll('"',"&quot;")),g.id);
    }
  }
});

test("El sitio incluye sus scripts, estilos, imágenes y fuentes locales", () => {
  const publicados = new Set(archivos);
  assert.equal(publicados.size, archivos.length, "Hay rutas duplicadas en publicos.json");
  const comprobar = ruta => assert.ok(publicados.has(ruta), "Falta en publicos.json: " + ruta);
  comprobar("index.html");
  for (const ruta of archivos) {
    const origen = path.join(__dirname, "..", ruta);
    assert.ok(fs.statSync(origen).isFile(), ruta);
    if (!/\.(html|css)$/.test(ruta)) continue;
    const etiquetas = ruta.endsWith(".html")
      ? /(?:src|href)="((?:src|assets)\/[^"]+)"/g
      : /url\(["']?([^"')]+)["']?\)/g;
    for (const [, destino] of fs.readFileSync(origen, "utf8").matchAll(etiquetas)) {
      if (/^(data:|https?:|#)/.test(destino)) continue;
      comprobar(path.posix.join(path.posix.dirname(ruta), destino.split(/[?#]/)[0]));
    }
  }
});
