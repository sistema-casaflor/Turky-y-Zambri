// La música: que cada tema esté bien escrito y suene parejo, que cambie con el lugar y que se tense con la ronda.
const {abrir}=require('./ver.cjs');(async()=>{const{p,fin}=await abrir();const eq=(n,c)=>{console.log(c?'ok ':'MAL',n);if(!c)process.exitCode=1};
const mal=await p.evaluate(()=>{const m=[];for(const[n,T]of Object.entries(Temas))for(const[q,P]of Object.entries(T.partes)){const a=(P.acordes||'').split('|').length,c=P.melodia.split('|').map(x=>x.trim().split(/\s+/).length);if(P.acordes&&a!==c.length)m.push(`${n} ${q}: ${a} acordes y ${c.length} compases`);if(new Set(c).size>1)m.push(`${n} ${q}: compases de distinto largo: ${c}`)}
  for(const[id,s]of Object.entries(Juego.salas)){const a=typeof s.ambiente==='function'?s.ambiente(Juego.api):s.ambiente;if(!Temas[a?.musica])m.push(`${id}: no existe el tema ${a?.musica}`)}return m});
eq('temas bien escritos'+(mal.length?': '+mal.join('; '):''),!mal.length);
// se graban de a varios, sin esperar a que suenen
const vol=await p.evaluate(async()=>Promise.all(Object.keys(Temas).map(async n=>{const T=Temas[n],d=T.forma.reduce((s,[q])=>s+T.partes[q].melodia.split('|').length*T.compas,0),x=await Sonido.grabar(n,40);let e=0,m=0;for(const v of x){e+=v*v;m=Math.max(m,Math.abs(v))}return{n,d,m,r:Math.sqrt(e/x.length)}})));
for(const v of vol)eq(`${v.n}: ${v.d.toFixed(0)} s, volumen ${v.r.toFixed(3)}, pico ${v.m.toFixed(2)}`,v.d>60&&v.r>.009&&v.r<.04&&v.m<.75);
await p.evaluate(()=>Sonido.prender());const st=()=>p.evaluate(()=>Sonido._());
// sin esperar la escena de cada lugar, que a veces pide un toque
const va=async id=>{await p.evaluate(id=>{Juego.api.irA(id)},id);await p.waitForFunction(id=>Juego._().E.sala===id,id,{timeout:5000});await p.waitForTimeout(700)};
await p.mouse.click(5,5);await p.waitForTimeout(200);eq('empieza con la de siempre',(await st()).tema==='calle'&&(await st()).estado==='running');
for(const[id,t]of Object.entries({patio:'patio',taller:'taller',talleres:'taller',tercero:'tercero',direccion:'direccion',primero:'pasillo'})){await va(id);eq(`${id}: ${t}`,(await st()).tema===t)}
await va('taller');const n=k=>p.evaluate(k=>{Juego.api.marcar('taller.pasos',k)},k);
eq('sin nadie, tranquila',(await st()).tension===0);for(const k of[1,2]){await n(k);await p.waitForTimeout(250);eq('se acerca: '+k,(await st()).tension===k)}
await va('hall');await p.waitForTimeout(200);eq('al irse, afloja',(await st()).tension===0&&(await st()).tema==='hall');
await p.click('#sonido');await p.click('#sonido');eq('sigue sonando después del botón',(await st()).estado==='running');await fin()})().catch(e=>{console.log('FALLO',e);process.exit(1)});
