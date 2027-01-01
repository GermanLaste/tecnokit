const {test}=require("node:test");
const assert=require("node:assert/strict");
const catalogo=require("../src/catalogo");
const en=require("../src/catalogo-en")(catalogo);
const guias=require("../src/guias");
const guiasEn=require("../src/guias-en")(guias);
const taller=require("../src/taller");
const tallerEn=require("../src/taller-en")(taller);
const {buscar}=require("../src/busqueda");
const {paginas,contenido,contenidoEn,sitio}=require("../preparar-web");

test("Las fichas en inglés mantienen fuentes, advertencias y descargas",()=>{
  assert.equal(en.lista.length,catalogo.lista.length);
  for (const [i,r] of catalogo.lista.entries()) {
    const f=en.lista[i];
    for (const key of ["id","cat","os","url","direct","code","license","debate"]) assert.equal(f[key],r[key],r.id);
    assert.ok(f.desc && f.desc!==r.desc,r.id);
    if (r.note) assert.ok(f.note && f.note!==r.note,r.id);
    if (r.script) assert.ok(f.lectura!==r.lectura && f.script.startsWith("# TecnoKit · "+f.title),r.id);
    if (r.example) {
      assert.equal(f.example[2],r.example[2]);
      assert.notEqual(f.example[0],r.example[0]);
    }
    const enlaces=item=>item.variants?.map(({os,url,direct})=>[os,url,direct]);
    assert.deepEqual(enlaces(f),enlaces(r),r.id);
  }
  assert.ok(en.lista.find(r=>r.id==="ltsc11").variants.every(v=>v.label.includes("Spanish")));
});

test("Las guías conservan sus derivaciones, paradas y herramientas en ambos idiomas",()=>{
  for (const [i,g] of guias.entries()) {
    const f=guiasEn[i];
    assert.equal(f.id,g.id);
    for (const key of ["title","caso","explicacion","criterio","cierre","question"]) assert.ok(f[key] && f[key]!==g[key],g.id);
    for (const key of ["choices","steps"]) {
      assert.deepEqual(f[key].map(s=>s.slice(2)),g[key].map(s=>s.slice(2)),g.id);
      for(const [j,[label,desc]] of f[key].entries()) {
        assert.ok(label && desc && label!==g[key][j][0] && desc!==g[key][j][1],g.id);
      }
    }
  }
  assert.equal(tallerEn.trucos.length,taller.trucos.length);
  assert.equal(tallerEn.calcular("bateria",50000,38000),"76% of design capacity.");
  assert.match(tallerEn.compararRed({cable2:0,wifi2:"2,5"}).texto,/2.5 percentage points/);
});

test("Búsqueda en inglés por síntomas y por tareas",()=>{
  for (const [q,id] of Object.entries({
    "my PC won't turn on":"sin-energia","my pc has no power":"sin-energia","Windows won’t boot":"no-arranca",
    "computer turns on but no display":"pantalla","my laptop is slow":"pc-lenta",
    "Windows 11 does not detect SSD":"ssd","install Windows from USB":"instalar","Windows 11 won’t install":"instalar",
    "recover deleted files":"datos","cloned SSD won't boot":"migrar",
    "blue screen":"azul","Wi-Fi keeps disconnecting":"wifi","connected but no internet":"wifi",
    "Windows won't activate":"licencia","laptop overheating":"calor","printer offline":"impresora",
    "no sound":"audio","battery stuck at 80%":"bateria","Mac won't start":"mac","virus pop ups":"malware"
  })) assert.equal(buscar(guiasEn,q)[0]?.id,id,q);
  assert.equal(buscar(en.lista,"USB keeps disconnecting",en.categorias)[0].id,"usblog");
  assert.equal(buscar(tallerEn.utilidades,"dead pixels")[0].id,"pantalla");
});

test("Cada página inglesa tiene una alternativa en español, y viceversa",()=>{
  const web=paginas();
  for(const [i,ficha] of [null,...contenidoEn].entries()) {
    const ruta=ficha?.ruta||"/en.html";
    const rutaES=contenido[i-1]?.ruta||"/";
    const html=web[ruta.slice(1)];
    const htmlES=web[rutaES.slice(1)||"index.html"];
    assert.ok(html.includes('<html lang="en">'));
    assert.ok(html.includes(`hreflang="es" href="${sitio}${rutaES}"`));
    assert.ok(htmlES.includes(`hreflang="en" href="${sitio}${ruta}"`));
    const datos=JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]);
    assert.equal(datos.inLanguage,"en");
    assert.equal(datos.url,sitio+ruta);
    if(!ficha) continue;
    assert.equal(datos.isPartOf.url,sitio+"/en.html");
    assert.ok(web["en.html"].includes(`href="${ruta}"`),ruta);
    for (const contenido of [ficha.tituloWeb||ficha.title,ficha.caso||ficha.desc,ficha.cierre||ficha.lectura]) {
      assert.ok(html.includes(contenido),ruta);
    }
  }
});
