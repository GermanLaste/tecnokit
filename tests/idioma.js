// Ejecutar con la web compilada y el HTML portátil recién generado.
const {chromium}=require("../build/node_modules/playwright-core");
const {pathToFileURL}=require("node:url");
const path=require("node:path");
const assert=require("node:assert/strict");
const {contenidoEn}=require("../preparar-web");
process.env.PORT="4185";
process.argv.push("--web");
require("../servidor");
const base="http://127.0.0.1:4185";

async function verificar() {
  const browser=await chromium.launch({channel:"msedge",headless:true});
  const errores=[];
  try {
    for (const javaScriptEnabled of [false,true]) {
      const page=await browser.newPage({locale:javaScriptEnabled?"en-GB":"es-AR",javaScriptEnabled,viewport:{width:320,height:780}});
      page.on("pageerror",e=>errores.push(e.message));
      page.on("response",r=>{if(r.status()>=400) errores.push(r.url());});
      page.setDefaultTimeout(5000);
      const el=s=>page.locator(s);
      const ancho=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),page.url());
      await page.goto(base+(javaScriptEnabled?"/":"/en.html"));
      assert.equal(await el("html").getAttribute("lang"),"en");
      assert.equal(await el("#language").innerText(),"ES");
      assert.equal(await el("#guideIndex a").count(),contenidoEn.length);
      assert.equal(await page.title(),"TecnoKit · PC repair tools and guides");
      await ancho();
      if (!javaScriptEnabled) {
        await el("#language").click();
        assert.equal(await el("html").getAttribute("lang"),"es-AR");
      }
      for(const f of contenidoEn) {
        await page.goto(base+f.ruta);
        assert.equal(await el("html").getAttribute("lang"),"en");
        assert.equal(await el(f.steps||!javaScriptEnabled?"#reader h1":"#dialogTitle").innerText(),
          javaScriptEnabled?f.title:f.tituloWeb||f.title);
        if(f.steps) assert.equal(await el("#reader .paths section").count(),f.choices.length);
        await ancho();
      }
      if (!javaScriptEnabled) {await page.close();continue;}
      await page.goto(base+"/");
      for (const width of [320,360,390,411,480,761,820,941,1024,1366]) {
        await page.setViewportSize({width,height:800});
        await ancho();
        assert.ok(await el("#topbar").evaluate(n=>{
          const visibles=[...n.children].map(el=>el.getBoundingClientRect()).filter(r=>r.width);
          return visibles.every((r,i)=>!i||r.left>=visibles[i-1].right-1);
        }),"Barra a "+width);
        if ([320,390,1366].includes(width)) await page.screenshot({path:"build/ingles-"+width+".png"});
      }
      await el("#buscar").fill("Wi-Fi keeps dropping every 5 minutes");
      await el("#buscar").press("Enter");
      await el("#answer").selectOption("1");
      await el("#guideWork li input").first().check();
      await el("#compare summary").click();
      await el('[name="cable0"]').fill("12.5");
      await el('[name="wifi0"]').fill("14");
      assert.match(await el("#difference").innerText(),/1.5 ms on Wi-Fi/);
      await el("#language").click();
      assert.equal(await el("#reader h1").innerText(),"Sin Wi-Fi o Internet");
      assert.equal(await el("#answer").inputValue(),"1");
      assert.ok(await el("#guideWork li input").first().isChecked());
      assert.match(await el("#difference").innerText(),/1,5 ms en Wi-Fi/);
      await page.reload();
      assert.equal(await el("html").getAttribute("lang"),"es-AR");
      await el("#reviewButton").click();
      await el("#reviewNote").fill("Revisión · keep this note");
      await el("[data-check=teclado]").selectOption("ok");
      await el("#language").click();
      assert.equal(await el("#reviewNote").inputValue(),"Revisión · keep this note");
      assert.equal(await el("[data-check=teclado] option:checked").innerText(),"Pass");
      await page.goto(base+"/?cliente");
      await el("#language").click();
      assert.equal(await el("html").getAttribute("lang"),"es-AR");
      await page.reload();
      assert.equal(await el("html").getAttribute("lang"),"es-AR");
      assert.equal(await page.evaluate(()=>localStorage.getItem("tecnokit-lang")),"en");
      await page.goto(base+"/en.html#comunidad");
      await el('[data-do=propose]').click();
      assert.equal(await el("[name=tipo] option:checked").innerText(),"Resource");
      await el("[name=tipo]").selectOption("Tip");
      await el("[name=titulo]").fill("Test");
      await el("[name=uso]").fill("Sample");
      await el("#proposal button.primary").click();
      assert.match(await el("#draft textarea").inputValue(),/### Test and result/);
      await page.keyboard.press("Escape");
      await page.goto(base+"/en.html#descargas");
      await el('[data-variant="ltsc10"]').selectOption("1");
      await el("#language").click();
      assert.match(await el('[data-variant="ltsc10"] option:checked').innerText(),/España/);
      await el("#language").click();
      assert.match(await el('[data-variant="ltsc10"] option:checked').innerText(),/Spain/);
      await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
      await page.context().setOffline(true);
      await page.goto(base+"/en-battery-health-calculator.html");
      await el("#calc [name=a]").fill("50000");
      await el("#calc [name=b]").fill("38000");
      await el("#calc button").click();
      assert.equal(await el("#value").innerText(),"76% of design capacity.");
      await page.keyboard.press("Escape");
      assert.match(page.url(),/en\.html#pruebas/);
      assert.match(await el("#pwaStatus").innerText(),/Offline/);
      for (const file of ["index.html","dist/TecnoKit.html"]) {
        await page.goto(pathToFileURL(path.resolve(file)).href);
        assert.equal(await el(".hero h1").innerText(),"What needs fixing?");
        await el("#buscar").fill("usb keeps disconnecting every 5 minutes");
        await el("#buscar").press("Enter");
        assert.match(await el("#modal").innerText(),/USB chime/);
        await page.keyboard.press("Escape");
        await el("#language").click();
        assert.equal(await el("html").getAttribute("lang"),"es-AR");
        await page.reload();
        assert.equal(await el("html").getAttribute("lang"),"es-AR");
        await el("#language").click();
      }
    }
    const ingles=await browser.newPage({locale:"es-AR",offline:true});
    await ingles.goto(pathToFileURL(path.resolve("dist/TecnoKit-EN.html")).href);
    assert.equal(await ingles.locator("html").getAttribute("lang"),"en");
    assert.equal(await ingles.locator("#heading").innerText(),"Essential tools");
    await ingles.locator("#language").click();
    assert.equal(await ingles.locator("#heading").innerText(),"Herramientas esenciales");
    assert.deepEqual(errores,[]);
    console.log("OK. Inglés en web, HTML local y portátil, cambio de idioma, revisión, búsqueda y pruebas sin conexión.");
  } finally {await browser.close();}
}
verificar().then(()=>process.exit(0),e=>{console.error(e);process.exit(1);});
