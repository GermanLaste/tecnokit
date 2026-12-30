// Control opcional en línea. No pulsa los botones para iniciar las mediciones.
const {chromium}=require("../build/node_modules/playwright-core");
const {lista}=require("../src/catalogo");
const assert=require("node:assert/strict");
const sitios={
  meter:/start ping test|iniciar (?:la )?prueba de ping/i,
  packetloss:/start test|iniciar prueba/i,
  cloudflare:/^Jitter$/i
};
async function revisar() {
  const browser=await chromium.launch({channel:"msedge",headless:true});
  try {
    for (const [id,pattern] of Object.entries(sitios)) {
      const {url}=lista.find(r=>r.id===id);
      const page=await browser.newPage({locale:"en-US"});
      try {
        // Cloudflare puede arrancar al abrir. Bloqueamos las transferencias de prueba.
        if(id==="cloudflare") await page.route("**/*",route=>
          ["xhr","fetch"].includes(route.request().resourceType())?route.abort():route.continue());
        const response=await page.goto(url,{waitUntil:"domcontentloaded",timeout:30000});
        assert.ok(response.ok(),"HTTP "+response.status());
        assert.equal(new URL(page.url()).origin,new URL(url).origin);
        await page.getByText(pattern).first().waitFor({state:"visible",timeout:12000});
        console.log(id,response.status(),page.url(),await page.title());
      } catch (error) {
        process.exitCode=1;
        console.error(id,error.message.slice(0,250),await page.title().catch(()=>""));
        console.error((await page.locator("body").innerText({timeout:2000}).catch(()=>"")).split("\n")
          .filter(line=>/start|test|ping|latency/i.test(line)).slice(0,8).join(" ").slice(0,300));
      } finally { await page.close(); }
    }
  } finally { await browser.close(); }
}
revisar().catch(err=>{console.error(err);process.exitCode=1;});
