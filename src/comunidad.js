// La lectura anónima se solicita solo desde "Consultar foro".
// GitHub no devuelve los temas privados. Usá "" para desactivar la integración.
const repositorioPublico = "GermanLaste/tecnokit";
const comunidad = (() => {
  function destinos(repo) {
    if (!/^[a-z\d-]+\/[a-z\d][a-z\d_.-]*$/i.test(repo)) return null;
    return {
      web:"https://github.com/"+repo+"/issues",
      api:"https://api.github.com/repos/"+repo+"/issues?state=all&per_page=50&sort=created&direction=desc"
    };
  }
  const tipos=["Recurso","Truco","Caso resuelto","Corrección"];
  function preparar({tipo,titulo,fuente,uso,credito}) {
    titulo=titulo.trim();
    uso=uso.trim();
    fuente=fuente.trim();
    if (!tipos.includes(tipo) || !titulo || !uso) throw Error("Completá el título y contá cómo lo comprobaste.");
    if (fuente || tipo==="Recurso") {
      let url;
      try { url=new URL(fuente); } catch {}
      if (!url || url.protocol!=="https:" || url.username || url.password) {
        throw Error("Incluí un enlace HTTPS al proyecto original, sin credenciales.");
      }
    }
    const title="["+tipo+"] "+titulo;
    const body=["### Prueba y resultado",uso,"","### Fuente",fuente||"Experiencia propia",
      "","### Crédito solicitado",credito.trim()||"Sin mención adicional"].join("\n");
    return {title,body};
  }
  function enlaceNuevo(web,{title,body}) {
    const url=new URL(web+"/new");
    url.searchParams.set("title",title);
    url.searchParams.set("body",body);
    return url.href;
  }
  function temas(rows,orden) {
    if (!Array.isArray(rows)) throw Error();
    const items=rows.filter(row=>row && !row.pull_request && Number.isSafeInteger(row.number) && row.number>0 && typeof row.title==="string")
      .map(row=>({number:row.number,title:row.title,author:row.user?.login||"Cuenta eliminada",
        closed:row.state==="closed",comments:Number(row.comments)||0,votes:Number(row.reactions?.["+1"])||0}));
    return items.sort((a,b)=>(orden==="votes"?b.votes-a.votes:orden==="comments"?b.comments-a.comments:0)||b.number-a.number);
  }
  return {destinos,urls:destinos(repositorioPublico),tipos,preparar,enlaceNuevo,temas};
})();
if (typeof module!=="undefined") module.exports=comunidad;
