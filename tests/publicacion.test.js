const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const archivos = require("../publicos.json");

test("El sitio incluye sus scripts, estilos, imágenes y fuentes locales", () => {
  const publicados = new Set(archivos);
  assert.equal(publicados.size, archivos.length, "Hay rutas duplicadas en publicos.json");
  const comprobar = ruta => assert.ok(publicados.has(ruta), "Falta en publicos.json: " + ruta);
  comprobar("index.html");
  for (const ruta of archivos) {
    const origen = path.join(__dirname, "..", ruta);
    assert.ok(fs.statSync(origen).isFile(), ruta);
    if (!/\.(html|css)$/.test(ruta)) continue;
    const etiquetas = ruta.endsWith(".html")
      ? /(?:src|href)="((?:src|assets)\/[^"]+)"/g
      : /url\(["']?([^"')]+)["']?\)/g;
    for (const [, destino] of fs.readFileSync(origen, "utf8").matchAll(etiquetas)) {
      if (/^(data:|https?:|#)/.test(destino)) continue;
      comprobar(path.posix.join(path.posix.dirname(ruta), destino.split(/[?#]/)[0]));
    }
  }
});
