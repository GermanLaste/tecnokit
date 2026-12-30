const {test}=require("node:test");
const assert=require("node:assert/strict");
const {lista,categorias}=require("../src/catalogo");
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

test("Todas las guías tienen al menos tres pasos y referencias existentes",()=>{
  const valid=new Set(lista.map(r=>r.id));
  assert.equal(new Set(guias.map(g=>g.id)).size,guias.length);
  for (const g of guias) {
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
