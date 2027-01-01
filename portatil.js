// Empaqueta la misma aplicación en un HTML autónomo para usar en el taller.
const fs = require("node:fs");
const {createHash} = require("node:crypto");
const read = file => fs.readFileSync(file,"utf8").replace(/\r\n/g,"\n").trim();
const data = (file,type) => "data:"+type+";base64,"+fs.readFileSync(file).toString("base64");

const {plantillaEn}=require("./src/idioma");
let html=read("index.html");
const css=read("src/estilos.css").replace(/\.\.\/assets\/[\w-]+\.woff2/g,
  ref=>data(ref.slice(3),"font/woff2"));
function integrarEstilos(html) {
  return html.replaceAll(/assets\/[\w-]+\.svg/g, file=>data(file,"image/svg+xml"))
    .replace(/<link rel="stylesheet".*?>/,()=>"<style>"+css+"</style>")
    .replace("object-src 'none'","font-src data:; object-src 'none'");
}
const logos={};
for (const file of fs.readdirSync("assets/marcas")) {
  if (file.endsWith(".png")) logos[file.slice(0,-4)]=data("assets/marcas/"+file,"image/png");
}
const licenses=["index","Inter","SpaceGrotesk","Lucide","SimpleIcons"]
  .map(file=>read("assets/licencias/"+file+".txt")).join("\n\n");
const scripts=[];
html=html.replace(/<script defer src="(src\/[\w-]+\.js)"><\/script>/g,(_,file)=>{
  scripts.push(read(file));return "";
});
const js="const imagenes="+JSON.stringify(logos)+";\n"+scripts.join("\n")
  .replace("assets/marcas/${id}.png","${imagenes[id]}")
  .replace('href="assets/licencias/index.txt" target="_blank" rel="noopener"',
    ()=>'download="Licencias.txt" href="data:text/plain;charset=utf-8;base64,'+Buffer.from(licenses).toString("base64")+'"');
const hash=createHash("sha256").update(js).digest("base64");
function empaquetar(plantilla) {
  return integrarEstilos(plantilla).replace("default-src 'self' file:;","default-src 'none'; script-src 'sha256-"+hash+"';")
    .replace("</body>",()=>"<script>"+js+"</script></body>");
}
fs.mkdirSync("dist",{recursive:true});
fs.writeFileSync("dist/TecnoKit.html",empaquetar(html));
fs.writeFileSync("dist/TecnoKit-EN.html",empaquetar(plantillaEn(html)));
console.log("Listos dist/TecnoKit.html y dist/TecnoKit-EN.html");
