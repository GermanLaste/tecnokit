const {test}=require("node:test");
const assert=require("node:assert/strict");
const {lista,categorias,familias,coleccion}=require("../src/catalogo");
const {disponibles,preferida}=require("../src/descargas");
const guias=require("../src/guias");
const {buscar,personal,enlace}=require("../src/busqueda");

test("Cada recurso tiene una ficha única, una categoría y un origen HTTPS",()=>{
  assert.equal(new Set(lista.map(r=>r.id)).size,lista.length);
  assert.equal(new Set(lista.map(r=>r.url)).size,lista.length);
  assert.deepEqual(new Set(lista.map(r=>r.cat)),new Set(Object.keys(categorias)));
  for (const item of lista) {
    assert.match(item.id,/^[a-z0-9-]+$/);
    assert.ok(item.title && item.desc && item.os,item.id);
    for (const url of [item.url,item.direct].filter(Boolean)) {
      assert.ok(enlace(url).startsWith("https://"),item.id);
    }
  }
});

test("Las secciones y sus filtros incluyen una sola vez cada descarga disponible",()=>{
  const ids=new Set(lista.map(r=>r.id));
  for (const [grupo,opciones] of Object.entries(familias)) {
    for (const filtro of Object.keys(opciones)) {
      const entradas=coleccion(grupo,filtro);
      assert.equal(new Set(entradas).size,entradas.length,filtro);
      assert.ok(entradas.every(id=>ids.has(id)),filtro);
    }
  }
  const directas=lista.filter(r=>r.direct).map(r=>r.id).sort();
  assert.deepEqual(coleccion("descargas").sort(),directas);
  assert.deepEqual(Object.values(familias.descargas).flatMap(([,ids])=>ids).sort(),directas);
  for (const [filtro,id] of [["linux","mint"],["windows","ltsc10"],["testeo","memtestplus"]]) {
    assert.ok(coleccion("sistemas",filtro).includes(id));
  }
});

test("Los atajos de taller llevan a un caso, un hilo y una fuente independiente",()=>{
  const atajos=lista.filter(r=>r.debate);
  assert.deepEqual(coleccion("recursos","taller").slice().sort(),atajos.map(r=>r.id).sort());
  for(const r of atajos) {
    const [titulo,caso,guia]=r.example;
    assert.ok(titulo && caso && (!guia || guias.some(g=>g.id===guia)),r.id);
    assert.match(r.debate,/^https:\/\/www\.(technibble\.com\/forums\/threads|reddit\.com\/r)\//);
    assert.notEqual(new URL(r.debate).hostname,new URL(r.url).hostname);
  }
  for(const [query,id] of Object.entries({
    "drivers sin internet":"sdio","usb se desconecta":"usblog","ping router":"pinginfo",
    "instalación desatendida":"unattend","memoria trucha":"h2testw","drivers faltantes":"ps-dispositivos",
    "programas instalados":"ps-programas","respaldo drivers":"ps-drivers"
  })) assert.equal(buscar(lista,query,categorias)[0].id,id,query);
});

test("La búsqueda de scripts prioriza el código local con permisos y efectos visibles",()=>{
  const scripts=lista.filter(r=>r.script);
  assert.deepEqual(coleccion("recursos","scripts"),scripts.map(r=>r.id));
  assert.deepEqual(buscar(lista,"scripts",categorias).slice(0,scripts.length),scripts);
  for (const r of scripts) {
    assert.ok(r.script.includes(r.permisos) && r.script.includes(r.efecto) && r.lectura,r.id);
    assert.equal(new URL(r.url).hostname,"learn.microsoft.com");
    assert.doesNotMatch(r.script,/Invoke-Expression|ExecutionPolicy|Invoke-WebRequest|https?:\/\//i);
  }
});

test("Las variantes conservan archivo, formato, procedencia y plataforma",()=>{
  for (const r of lista) {
    const todas=disponibles(r);
    assert.equal(Boolean(r.direct),todas.length>0,r.id);
    if (!todas.length) continue;
    assert.equal(todas[0].direct,r.direct,r.id);
    assert.equal(todas[0].url,r.url,r.id);
    assert.equal(new Set(todas.map(v=>v.direct)).size,todas.length,r.id);
    assert.equal(new Set(todas.map(v=>v.label)).size,todas.length,r.id);
    for (const v of todas) {
      assert.ok(v.format && v.label && r.os.split(" ").includes(v.os),r.id);
      assert.match(enlace(v.direct),/^https:\/\//,r.id);
      assert.match(enlace(v.url),/^https:\/\//,r.id);
      assert.notEqual(v.direct,v.url,r.id);
      if (v.os!=="Windows") assert.doesNotMatch(v.direct,/\.(exe|msi)$/i,r.id);
    }
    for (const os of ["Linux","Windows","macOS","Arranque"]) {
      assert.deepEqual(disponibles(r,os),todas.filter(v=>v.os===os),r.id);
    }
  }
});

test("La plataforma elegida tiene prioridad sobre una búsqueda y sugiere el archivo correcto",()=>{
  const obtener=id=>lista.find(r=>r.id===id);
  const brave=obtener("brave");
  assert.match(disponibles(brave,"Linux","Brave Windows")[0].direct,/\.deb$/);
  assert.match(disponibles(brave,"","Brave macOS")[0].direct,/\.dmg$/);
  assert.match(preferida(disponibles(brave,"Windows"),"brave arm64").direct,/Arm64\.exe$/);
  assert.equal(disponibles(obtener("git"),"Linux").length,0);
  for(const id of ["ltsc10","ltsc11"]) {
    const archivos=disponibles(obtener(id));
    for (const v of archivos) {
      const origen=new URL(v.url);
      const clave=origen.pathname.split("/").pop();
      assert.equal(origen.hostname,"archive.org");
      assert.equal(v.direct,"https://archive.org/download/"+clave+"/"+clave+".iso");
    }
  }
});

test("Todas las guías tienen una consulta, explicación, cierre, pasos y referencias existentes",()=>{
  const valid=new Set(lista.map(r=>r.id));
  assert.equal(new Set(guias.map(g=>g.id)).size,guias.length);
  for (const g of guias) {
    assert.ok(g.caso && g.explicacion && g.criterio && g.cierre,g.id);
    assert.ok(g.steps.length>=3);
    for (const [title,desc,...ids] of g.steps) {
      assert.ok(title && desc && ids.length);
      for (const id of ids) assert.ok(valid.has(id),id);
    }
  }
});

test("Reconoce síntomas, nombres alternativos, números y acentos",()=>{
  for (const [query,id] of Object.entries({
    "mass activation":"mas","WINDOWS 11":"win11","windows 7":"archive","cpu z":"cpuz",
    "crystaldiskinfo":"crystal","Internet Archive":"archive","no tengo wifi":"wifi",
    "no aparece el SSD":"rst","disco lleno":"wiztree","recuperar fotos":"photorec",
    fotorrec:"photorec",czk:"czkawka",dusk:"dust","ublock origin":"ublock",
    "windows enterprise lsr":"ltsc10","mint xfce":"mint",
  })) assert.equal(buscar(lista,query,categorias)[0]?.id,id,query);
  assert.equal(buscar(lista,"diagnostico",categorias).length,buscar(lista,"diagnóstico",categorias).length);
  for (const [query,id] of Object.entries({
    "no arranca windows":"no-arranca","no anda internet":"wifi","no enciende":"sin-energia",
    "notebook lenta":"pc-lenta","se reinicia":"azul","pantalla azul":"azul","no me detecta el disco":"ssd",
    "clonar disco":"migrar","se apaga sola":"calor","no imprime":"impresora","macbook no arranca":"mac"
  })) assert.equal(buscar(guias,query)[0]?.id,id,query);
});

test("Los datos propios solo admiten enlaces web y no pueden suplantar recursos",()=>{
  const item={id:"local-test",title:"Ejemplo",cat:"datos",desc:"Uso",os:"Linux",url:"https://example.org/"};
  assert.equal(personal(item,categorias).custom,true);
  for(const patch of [{id:"rufus"},{cat:"constructor"},{cat:"__proto__"},{title:" "},{os:"otro"},
    {url:"javascript:alert(1)"},{url:"file:///a"},{url:"https://user:password@example.org"},{url:"data:,hola"}]) {
    assert.equal(personal({...item,...patch},categorias),null);
  }
  assert.equal(personal({...item,direct:"https://example.com"},categorias).direct,undefined);
});
