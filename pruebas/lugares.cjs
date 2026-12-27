// Revisa que cada lugar registrado esté completo, se dibuje y se pueda visitar.
const {abrir}=require('./ver.cjs');
(async()=>{
  const {p,fin}=await abrir();
  const rotos=await p.evaluate(()=>[...document.scripts].filter(s=>s.src).map(s=>s.src)
    .reduce((c,u)=>c.then(async l=>(await fetch(u)).ok?l:[...l,`index.html pide un archivo que no existe: ${new URL(u).pathname}`]),Promise.resolve([])));
  const {ids,mal}=await p.evaluate(()=>{
    const mal=[];
    for(const [id,s] of Object.entries(Juego.salas)){
      for(const k of ['inicio','piso','fondo','pista','cosas'])if(!s[k])mal.push(`al lugar "${id}" le falta "${k}"`);
      for(const [c,d] of Object.entries(s.cosas||{}))for(const k of ['nombre','zona','pie'])if(!d[k])mal.push(`a "${c}" (${id}) le falta "${k}"`);
      try{s.fondo?.(new Dibujo.Pincel(),Juego.api)}catch(e){mal.push(`el fondo de "${id}" falla: ${e.message}`)}
    }
    for(const [id,o] of Object.entries(Juego.objetos))for(const k of ['nombre','icono','mirar'])if(!o[k])mal.push(`al objeto "${id}" le falta "${k}"`);
    return {ids:Object.keys(Juego.salas),mal};
  });
  for(const id of ids){await p.evaluate(id=>{Juego.api.irA(id)},id);await p.waitForTimeout(1500);await p.screenshot({path:`${__dirname}/capturas/lugar_${id}.png`});await p.reload();await p.waitForTimeout(300)}
  for(const m of [...rotos,...mal]){console.log('MAL',m);process.exitCode=1}
  console.log('Lugares:',ids.join(', '));
  await fin();
})().catch(e=>{console.log('FALLO',e);process.exit(1)});
