// Fuente de src/busqueda.js. Editá busqueda.ts y ejecutá npm run compile.
interface Buscable {
  title: string;
  cat?: string;
  tags?: string;
  desc?: string;
  os?: string;
  script?: string;
}
type Categorias = Record<string, readonly string[]>;
const sistemas = ["Windows","Linux","macOS","Arranque","Windows Linux macOS"] as const;
interface RecursoPropio extends Buscable {
  id: string;
  cat: string;
  url: string;
  desc: string;
  os: typeof sistemas[number];
  custom: true;
}
declare const module: {exports: unknown};

const biblioteca = (() => {
  function normalizar(value: string) {
    return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/(\w)[’'](\w)/g, "$1$2")
      .replace(/wi[ -]fi/g, "wifi").replace(/\bm\.2\b/g, "m2")
      .replace(/[^a-z0-9+#]+/g, " ").trim();
  }
  const palabrasVacias = new Set((
    "la las lo los el a en de del al un una con para que mi me se hay da puedo quiero como por y tengo anda esta "+
    "i my the is are it an and at in for of with from to do can how why when but has"
  ).split(" "));
  function terminos(query: string) {
    const words = normalizar(query).split(" ");
    const useful = words.filter(s => !palabrasVacias.has(s));
    return useful.length ? useful : words;
  }
  function puntaje(item: Buscable, words: string[], category = "") {
    const title = normalizar(item.title);
    const index = normalizar([title, item.tags, item.desc, item.os, category].join(" "));
    const compact = index.replaceAll(" ", "");
    let score = 1;
    if (item.script && words.some(w=>["script","scripts","powershell","ps1"].includes(w))) score += 12;
    if (words.length>1 && index.includes(words.join(" "))) score += 5;
    if (terminos(title).join(" ").includes(words.join(" "))) score += 6;
    for (const word of words) {
      if ((word==="no" || /^\d+$/.test(word)) && !index.split(" ").includes(word)) return 0;
      if (title === word) score += 10;
      else if (title.includes(word)) score += 4;
      else if (index.includes(word)) score += 2;
      else if (word.length < 4 || !compact.includes(word)) return 0;
    }
    return score;
  }
  function buscar<T extends Buscable>(items: T[], query: string, categorias: Categorias = {}): T[] {
    if (!query.trim()) return items;
    const words = terminos(query);
    return items.map(item => ({item,score:puntaje(item, words, item.cat ? categorias[item.cat]?.[0] : undefined)}))
      .filter(entry => entry.score).sort((a,b) => b.score - a.score).map(entry => entry.item);
  }
  function enlace(raw: string) {
    try {
      const url = new URL(raw);
      if (!["https:","http:"].includes(url.protocol) || url.username || url.password) return "";
      return url.href;
    } catch { return ""; }
  }
  function personal(valor: unknown, categorias: Categorias): RecursoPropio | null {
    if (!valor || typeof valor !== "object") return null;
    const input = valor as Record<string, unknown>;
    const os = sistemas.find(sistema=>sistema===input.os);
    if (typeof input.id !== "string" || !/^local-[a-z0-9-]{4,64}$/.test(input.id)
        || typeof input.title !== "string" || !input.title.trim() || input.title.length > 80
        || typeof input.desc !== "string" || input.desc.length > 220 || typeof input.cat !== "string" || !Object.hasOwn(categorias, input.cat)
        || typeof input.url !== "string" || input.url.length > 2048 || !enlace(input.url)
        || !os) return null;
    return { id:input.id, cat:input.cat, url:enlace(input.url), title:input.title.trim(),
      desc:input.desc.trim(), os, custom:true };
  }
  return {buscar, enlace, personal};
})();
if (typeof module !== "undefined") module.exports = biblioteca;
