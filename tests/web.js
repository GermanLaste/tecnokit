// Ejecutar después de preparar-web.js. Usa la misma instalación de Edge que navegador.js.
const {chromium} = require("../build/node_modules/playwright-core");
const assert = require("node:assert/strict");
const guias = require("../src/guias");
const {utilidades}=require("../src/taller");
process.env.PORT="4183";
process.argv.push("--web");
require("../servidor");
const sitio="http://127.0.0.1:4183";
const consultas={
  "mi pc no prende":"sin-energia",
  "la compu prende pero no da video":"pantalla",
  "pc enciende pero no da imagen":"pantalla",
  "Windows no arranca":"no-arranca",
  "la PC está lenta":"pc-lenta",
  "disco al 100%":"pc-lenta",
  "el instalador no encuentra el disco":"ssd",
  "Windows 11 no detecta el SSD":"ssd",
  "disco en RAW":"datos",
  "me pide formatear el disco":"datos",
  "cloné el disco y no arranca":"migrar",
  "se corta el wifi":"wifi",
  "se corta la videollamada":"wifi",
  "la batería no pasa del 80%":"bateria",
  "la impresora está sin conexión":"impresora",
  "no tengo sonido":"audio",
  "la PC se reinicia sola":"azul",
  "pantalla azul":"azul",
  "mi notebook se apaga sola":"calor",
  "no se activa Windows":"licencia",
  "no hay señal en monitor":"pantalla",
  "no me aparece el disco al instalar windows 11":"ssd",
  "pc con pantalla negra":"pantalla",
  "no reconoce el m.2":"ssd",
  "mi notebook calienta mucho":"calor",
  "perdí fotos del pendrive":"datos",
  "clonar hdd a ssd":"migrar",
  "impresora no imprime por wifi":"impresora",
  "no suena nada":"audio",
  "notebook sin internet":"wifi",
  "se me corta internet cada 5 minutos":"wifi",
  "pantallazo azul al jugar":"azul"
};
async function probar() {
  const browser=await chromium.launch({channel:"msedge",headless:true});
  try {
    const errores=[];
    const ruta=id=>guias.find(g=>g.id===id).ruta;
    for (const javaScriptEnabled of [false,true]) {
      const page=await browser.newPage({javaScriptEnabled,locale:"es-AR",viewport:{width:320,height:710}});
      page.on("pageerror",e=>errores.push(e.message));
      page.on("console",e=>{if(e.type()==="error") errores.push(e.text().slice(0,180));});
      page.on("response",r=>{if(r.status()>=400) errores.push([r.status(),r.url()]);});
      page.setDefaultTimeout(4500);
      const el=s=>page.locator(s);
      const verificarFicha=async (ruta="/")=>{
        const datos=JSON.parse(await el('script[type="application/ld+json"]').textContent());
        assert.equal(datos.url,"https://tecnokit-pi.vercel.app"+ruta);
        assert.equal(datos.url,await el("link[rel=canonical]").getAttribute("href"));
        assert.equal(datos.description,await el('meta[name="description"]').getAttribute("content"));
        assert.equal(await el('a[href^="#guia/"], a[href^="#probar/"]').count(),0,page.url());
      };
      const ancho=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),page.url());
      await page.goto(sitio+"/");
      await verificarFicha();
      assert.equal(await el("#guideIndex a").count(),guias.length+utilidades.length);
      await el("#guideIndex summary").click();
      await ancho();
      for (const g of guias) {
        const respuesta=await page.goto(sitio+g.ruta);
        assert.equal(respuesta.status(),200);
        assert.equal(await el("h1:visible").innerText(),g.title);
        assert.equal(await el("#reader .paths section").count(),g.choices.length);
        assert.equal(await el("#reader ol li").count(),g.steps.length);
        await verificarFicha(g.ruta);
        const destinos=g.choices.filter(c=>c[2]).map(c=>ruta(c[2]));
        assert.deepEqual(await el("#reader .paths a").evaluateAll(as=>as.map(a=>a.getAttribute("href"))),destinos);
        await ancho();
      }
      for (const u of utilidades) {
        assert.equal((await page.goto(sitio+u.ruta)).status(),200);
        await verificarFicha(u.ruta);
        if (javaScriptEnabled) {
          assert.equal(await el("#dialogTitle").innerText(),u.title);
          await el(".uso-prueba summary").click();
          assert.ok((await el(".uso-prueba").innerText()).includes(u.lectura));
          await page.keyboard.press("Escape");
          await page.waitForURL(sitio+"/#pruebas");
          await verificarFicha();
        } else assert.equal(await el("h1:visible").innerText(),u.tituloWeb);
        await ancho();
      }
      if (!javaScriptEnabled) {await page.close();continue;}
      await page.addInitScript(()=>Object.defineProperty(navigator,"clipboard",{value:{writeText:async t=>window.copia=t}}));
      await page.setViewportSize({width:390,height:844});
      await page.goto(sitio+"/");
      await page.screenshot({path:"build/qa-portada.png",fullPage:true});
      for (const [q,id] of Object.entries(consultas)) {
        await el("#buscar").fill(q);
        assert.equal(await el(".suggestion").first().getAttribute("href"),ruta(id),q);
        assert.equal(await el(".empty").count(),0,q);
        await ancho();
      }
      await el("#buscar").fill("Windows 11 no detecta el SSD");
      await el("#buscar").press("Enter");
      await page.waitForURL(sitio+ruta("ssd"));
      await verificarFicha(ruta("ssd"));
      await el("#guideWork input").first().check();
      await page.goBack();
      assert.equal(await el("#buscar").inputValue(),"Windows 11 no detecta el SSD");
      await page.goForward();
      assert.equal(await el("#guideWork input").first().isChecked(),true);
      await page.reload();
      assert.equal(await el("#guideWork input").first().isChecked(),false);
      await el("#answer").selectOption("2");
      assert.equal(await el("#guideWork").isVisible(),false);
      await el(".reader-bar a").click();
      await page.waitForURL(sitio+"/#guias");
      await el("#results .guide").first().click();
      await el("#reader .thread").waitFor();
      await page.keyboard.press("Control+k");
      await el("#buscar").waitFor();
      assert.equal(new URL(page.url()).pathname,"/");
      await page.goto(sitio+"/?cliente#guia/datos");
      await page.waitForURL(sitio+ruta("datos")+"?cliente");
      await verificarFicha(ruta("datos"));
      assert.equal(await el("#guideIndex a").first().getAttribute("href"),sitio+ruta("no-arranca")+"?cliente");
      await el("[data-do=share]").click();
      assert.equal(await page.evaluate(()=>window.copia),sitio+ruta("datos"));
      await el("#reviewButton").click();
      await el("#reviewNote").fill("Nota temporal");
      await el(`.checks a[href="${ruta("wifi")}?cliente"]`).click();
      await page.waitForURL(sitio+ruta("wifi")+"?cliente");
      await el(".reader-bar a").click();
      assert.equal(await el("#reviewNote").inputValue(),"Nota temporal");
      assert.equal(await page.evaluate(()=>localStorage.length),0);
      await page.setViewportSize({width:1366,height:768});
      await page.goto(sitio+"/");
      await el("#guideIndex summary").click();
      await page.evaluate(()=>scrollTo(0,0));
      await page.screenshot({path:"build/qa-indice.png",fullPage:true});
      await el("#guideIndex a").first().click();
      await page.waitForURL(sitio+ruta("no-arranca"));
      await el("#reader .paths a").first().click();
      await page.waitForURL(sitio+ruta("sin-energia"));
      await verificarFicha(ruta("sin-energia"));
      await el("#primaryNav a[href='#descargas']").click();
      await page.waitForURL(sitio+"/#descargas");
      await el("#results .card").first().waitFor();
      await ancho();
      await page.close();
    }
    assert.deepEqual(errores,[]);
    console.log("OK. 17 guías con y sin JavaScript, "+Object.keys(consultas).length+" consultas, historial, enlace anterior, modo cliente y revisión.");
  } finally {await browser.close();}
}
probar().then(()=>process.exit(0),err=>{console.error(err);process.exit(1);});
