// Vista previa de los archivos públicos en este equipo.
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const types = {html:"text/html; charset=utf-8",js:"text/javascript; charset=utf-8",
  css:"text/css; charset=utf-8",svg:"image/svg+xml",png:"image/png",woff2:"font/woff2",txt:"text/plain; charset=utf-8",
  xml:"application/xml; charset=utf-8",webmanifest:"application/manifest+json; charset=utf-8"};
const web=process.argv.includes("--web");
const raiz=web?path.join(__dirname,"dist","web"):__dirname;
const paginas=new Set(web?["/sitemap.xml","/robots.txt","/manifest.webmanifest","/sw.js",
  "/"+require("./preparar-web").claveIndexNow+".txt","/manifest-en.webmanifest",...require("./preparar-web").rutasWeb]:[]);
const server = http.createServer((request, response) => {
  const route = request.url.split("?")[0];
  const file = route === "/" ? "/index.html" : route;
  if (!paginas.has(file) && !/^\/(?:index\.html|(?:assets|src)\/(?:[\w-]+\/)*[\w-]+\.(?:js|css|svg|png|woff2|txt))$/.test(file)) {
    response.writeHead(404).end();
    return;
  }
  fs.readFile(path.join(raiz, file), (err,content) => {
    if (err) response.writeHead(404).end();
    else response.writeHead(200, {"Content-Type":types[file.split(".").pop()],"Cache-Control":"no-store"}).end(content);
  });
});
const port = Number(process.env.PORT || 4173);
server.listen(port,"127.0.0.1",()=>console.log("TecnoKit en http://127.0.0.1:"+port+"/"));
