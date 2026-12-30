// La publicación desde Git y el ZIP usan la misma lista de archivos públicos.
const fs = require("node:fs");
const path = require("node:path");
const archivos = require("./publicos.json");
const salida = path.join(__dirname, "dist", "web");

for (const archivo of archivos) {
  if (!/^(?:index\.html|(?:src|assets)\/(?:[\w-]+\/)*[\w-]+\.[\w-]+)$/.test(archivo)) {
    throw new Error("Ruta pública no válida en publicos.json: " + archivo);
  }
  const destino = path.join(salida, archivo);
  fs.mkdirSync(path.dirname(destino), {recursive:true});
  fs.copyFileSync(path.join(__dirname, archivo), destino);
}
console.log("Sitio preparado en dist/web con " + archivos.length + " archivos.");
