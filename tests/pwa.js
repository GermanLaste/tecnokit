// Con npm run build ya ejecutado, probar una visita nueva y una sin red.
const {chromium}=require("../build/node_modules/playwright-core");
const assert=require("node:assert/strict");
const guias=require("../src/guias");
process.env.PORT="4184";
process.argv.push("--web");
require("../servidor");
const base="http://127.0.0.1:4184/";
async function probar() {
  // Edge no ofrece instalación en incógnito. El perfil temporal no usa datos del usuario.
  const contexto=await chromium.launchPersistentContext("",{channel:"msedge",headless:true,locale:"es-AR",viewport:{width:360,height:800}});
  try {
    const invitado=await contexto.newPage();
    await invitado.goto(base+"?cliente");
    assert.equal(await invitado.locator("#pwaOpen").isHidden(),true);
    assert.equal(await invitado.evaluate(async()=>(await navigator.serviceWorker.getRegistrations()).length),0);
    assert.deepEqual(await invitado.evaluate(()=>caches.keys()),[]);
    await invitado.close();

    const errores=[];
    contexto.on("weberror",error=>errores.push(error.error().message));
    const page=await contexto.newPage();
    page.setDefaultTimeout(8000);
    page.on("console",msg=>{if(msg.type()==="error") console.log(msg.text().slice(0,130));});
    await page.goto(base);
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    const cdp=await contexto.newCDPSession(page);
    const {installabilityErrors}=await cdp.send("Page.getInstallabilityErrors");
    assert.deepEqual(installabilityErrors,[]);
    const cache=await page.evaluate(async()=>{
      const keys=await caches.keys();
      const archivos=await (await caches.open(keys[0])).keys();
      return {keys,urls:archivos.map(r=>r.url)};
    });
    assert.equal(cache.keys.length,1);
    assert.ok(cache.keys[0].startsWith("tecnokit-publico-"));
    assert.ok(cache.urls.every(url=>url.startsWith(base)&&!url.includes("?")));
    for(const g of guias) assert.ok(cache.urls.includes(base+g.ruta.slice(1)),g.id);
    assert.ok(!cache.urls.includes(base+"sw.js"));
    await page.locator("#topbar [data-do=menu]").click();
    await page.locator("#pwaOpen").click();
    assert.match(await page.locator("#pwaCopy").innerText(),/Listo para usar/);
    await page.screenshot({path:"build/pwa-menu.png"});
    await page.keyboard.press("Escape");
    await page.locator("#reviewButton").click();
    await page.locator("#reviewNote").fill("Nota temporal");
    await contexto.setOffline(true);
    await page.locator("#pwaStatus").waitFor();
    assert.equal(await page.locator("#reviewNote").inputValue(),"Nota temporal");
    await page.close();

    const offline=await contexto.newPage();
    offline.setDefaultTimeout(6500);
    for (const g of guias) {
      const res=await offline.goto(base+g.ruta.slice(1));
      assert.ok(res.fromServiceWorker(),g.id);
      assert.equal(await offline.locator("#reader h1").innerText(),g.title);
    }
    await offline.goto(base+"?cliente");
    await offline.locator(".cliente .landing").waitFor();
    await offline.locator("#reviewButton").click();
    assert.equal(await offline.locator("#reviewNote").inputValue(),"");
    await offline.goto(base);
    await offline.locator("#pwaStatus").waitFor();
    await offline.locator("#buscar").fill("no reconoce el m.2");
    await offline.locator("#buscar").press("Enter");
    await offline.locator("#reader .thread").waitFor();
    assert.match(offline.url(),/windows-no-detecta-ssd/);
    await offline.goto(base+"#probar/bateria");
    await offline.locator("#calc [name=a]").fill("50000");
    await offline.locator("#calc [name=b]").fill("38000");
    await offline.locator("#calc button").click();
    assert.match(await offline.locator("#value").innerText(),/76 %/);
    await offline.keyboard.press("Escape");
    await offline.goto(base+"#inicio");
    await offline.screenshot({path:"build/pwa-offline.png"});
    await contexto.setOffline(false);
    await offline.locator("#pwaStatus").waitFor({state:"hidden"});
    const final=await offline.evaluate(async nombre=>(await (await caches.open(nombre)).keys()).map(r=>r.url),cache.keys[0]);
    assert.deepEqual(final,cache.urls);
    assert.deepEqual(errores,[]);
    console.log("OK. Instalable en Edge, "+cache.urls.length+" archivos públicos, 17 guías sin red, modo cliente, búsqueda y cálculo de batería.");
  } finally {await contexto.close();}
}
probar().then(()=>process.exit(0),err=>{console.error(err);process.exit(1);});
