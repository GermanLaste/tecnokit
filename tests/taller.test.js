const {test}=require("node:test");
const assert=require("node:assert/strict");
const {lista,categorias,grupos}=require("../src/catalogo");
const guias=require("../src/guias");
const {trucos,calcular,compararRed}=require("../src/taller");
const {buscar}=require("../src/busqueda");
const comunidad=require("../src/comunidad");

test("El orden por tarea conserva todos los recursos sin duplicarlos",()=>{
  assert.deepEqual(grupos.flatMap(g=>g.ids).sort(),lista.map(r=>r.id).sort());
  for (const g of grupos.filter(g=>g.guide)) assert.ok(guias.some(guia=>guia.id===g.guide));
  for (const r of lista.filter(r=>r.code)) {
    assert.match(r.code,/^https:\/\/(?:github\.com\/[\w.-]+\/[\w.-]+|sourceforge\.net\/p\/[\w.-]+\/code\/HEAD\/tree\/)$/);
    assert.ok(r.license && r.tags.includes("codigo abierto"),r.id);
  }
});

test("Trucos y decisiones enlazan pruebas y guías existentes",()=>{
  const ids=new Set(guias.map(g=>g.id));
  for (const t of trucos) {
    assert.ok(ids.has(t.guide) && lista.some(r=>r.id===t.source),t.title);
    assert.ok(t.desc && t.lectura);
  }
  for (const g of guias) {
    assert.ok(g.question && g.choices.length>=3,g.id);
    for(const [answer,next,go] of g.choices) {
      assert.ok(answer && next && (!go || (ids.has(go) && go!==g.id)),g.id);
    }
  }
});
test("Reconoce latencia y microcortes con el vocabulario del taller",()=>{
  for(const [query,id] of Object.entries({"ping test":"meter","pin test":"meter","ping alto":"meter",
    "pérdida de paquetes":"packetloss","microcortes":"packetloss","latencia bajo carga":"cloudflare"})) {
    assert.equal(buscar(lista,query,categorias)[0]?.id,id,query);
  }
  assert.equal(buscar(guias,"wifi lento")[0].id,"wifi");
});
test("Las calculadoras distinguen MB/s de Mbps y validan capacidades",()=>{
  assert.match(calcular("bateria","50000","38000"),/^76 %/);
  assert.match(calcular("bateria","50000","51000"),/Supera/);
  assert.match(calcular("copia","1,5","10","MB"),/2 min 30 s/);
  assert.match(calcular("copia","1.5","10","Mbps"),/20 min 0 s/);
  for (const n of ["","0","-40","1.2.3","1e10","Infinity"]) assert.match(calcular("copia",1,n),/positivos/);
});
test("La comparación de red acepta ceros, decimales y pares opcionales",()=>{
  const {texto}=compararRed({cable0:"30",wifi0:"28,5",cable1:"4",wifi1:"4",cable2:"0",wifi2:"2.5"});
  assert.match(texto,/−1,5 ms/);
  assert.match(texto,/sin diferencia/);
  assert.match(texto,/\+2,5 puntos porcentuales/);
  assert.equal(compararRed({}).texto,"");
  for(const item of [{wifi0:"1"},{cable2:"101",wifi2:"2"},{cable0:"-1",wifi0:"3"}]) assert.ok(compararRed(item).error);
});
test("La propuesta mantiene crédito, enlace y texto sin permitir otros protocolos",()=>{
  const propuesta={tipo:"Recurso",titulo:"Caso #2 & más",fuente:"https://example.org/",uso:"Prueba",credito:"Autor"};
  const data=comunidad.preparar(propuesta);
  const web=comunidad.destinos("prueba/taller").web;
  const link=new URL(comunidad.enlaceNuevo(web,data));
  assert.equal(link.origin,"https://github.com");
  assert.equal(link.searchParams.get("title"),"[Recurso] Caso #2 & más");
  assert.match(link.searchParams.get("body"),/Autor/);
  for (const fuente of ["","javascript:alert(1)","http://example.org","https://a:b@example.org/"]) {
    assert.throws(()=>comunidad.preparar({...propuesta,fuente}));
  }
  assert.equal(comunidad.destinos(""),null);
  assert.equal(comunidad.destinos("a/b?q=1"),null);
});
test("El tablón separa temas de pull requests y ordena votos o comentarios",()=>{
  const rows=[{number:1,title:"Uno",reactions:{"+1":3}},{number:2,title:"Dos",comments:5},
    {number:3,title:"Tres",pull_request:{}},{number:4,title:"Cuatro"},{number:"../",title:"Inválido"}];
  assert.deepEqual(comunidad.temas(rows,"new").map(t=>t.number),[4,2,1]);
  assert.equal(comunidad.temas(rows,"votes")[0].number,1);
  assert.equal(comunidad.temas(rows,"comments")[0].number,2);
});
