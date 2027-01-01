// La lectura anónima se solicita solo desde "Consultar foro".
// GitHub no devuelve los temas privados. Usá "" para desactivar la integración.
const repositorioPublico = "GermanLaste/tecnokit";
const comunidad = ((trad) => {
  function destinos(repo) {
    if (!/^[a-z\d-]+\/[a-z\d][a-z\d_.-]*$/i.test(repo)) return null;
    return {
      web:"https://github.com/"+repo+"/issues",
      api:"https://api.github.com/repos/"+repo+"/issues?state=all&per_page=50&sort=created&direction=desc"
    };
  }
  const tipos=()=>[trad("Recurso","Resource"),trad("Truco","Tip"),trad("Caso resuelto","Solved case"),trad("Corrección","Correction")];
  function preparar({tipo,titulo,fuente,uso,credito}) {
    titulo=titulo.trim();
    uso=uso.trim();
    fuente=fuente.trim();
    if (!tipos().includes(tipo) || !titulo || !uso) throw Error(trad("Completá el título y contá cómo lo comprobaste.","Enter a title and explain how you tested it."));
    if (fuente || tipo===trad("Recurso","Resource")) {
      let url;
      try { url=new URL(fuente); } catch {}
      if (!url || url.protocol!=="https:" || url.username || url.password) {
        throw Error(trad("Incluí un enlace HTTPS al proyecto original, sin credenciales.","Include an HTTPS link to the original project without credentials."));
      }
    }
    const title="["+tipo+"] "+titulo;
    const body=[trad("### Prueba y resultado","### Test and result"),uso,"",trad("### Fuente","### Source"),fuente||trad("Experiencia propia","Personal experience"),
      "",trad("### Crédito solicitado","### Requested credit"),credito.trim()||trad("Sin mención adicional","No additional credit")].join("\n");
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
      .map(row=>({number:row.number,title:row.title,author:row.user?.login||trad("Cuenta eliminada","Deleted account"),
        closed:row.state==="closed",comments:Number(row.comments)||0,votes:Number(row.reactions?.["+1"])||0}));
    return items.sort((a,b)=>(orden==="votes"?b.votes-a.votes:orden==="comments"?b.comments-a.comments:0)||b.number-a.number);
  }
  return {destinos,urls:destinos(repositorioPublico),get tipos(){return tipos();},preparar,enlaceNuevo,temas};
})(typeof module==="undefined"?trad:es=>es);
if (typeof module!=="undefined") module.exports=comunidad;
