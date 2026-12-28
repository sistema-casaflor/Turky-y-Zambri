const {abrir}=require('./ver.cjs');const vp=process.argv[2]?process.argv[2].split('x').map(Number):[960,680];
(async()=>{const{p,fin}=await abrir({width:vp[0],height:vp[1]});const t0=Date.now();let dicho=[];
const st=()=>p.evaluate(()=>({...Juego._(),op:!document.getElementById('opciones').hidden,voz:document.getElementById('voz').hidden?'':document.getElementById('voz').textContent}));
const foto=n=>p.screenshot({path:`${__dirname}/capturas/${n}_${vp[0]}.png`});
const libre=async(pick,max=60000)=>{const a=Date.now();for(;;){const s=await st();if(s.voz&&dicho.at(-1)!==s.voz){if(dicho.length===4||s.voz.startsWith('¡Suelten')||s.voz.startsWith('La puedo mirar'))await foto('voz'+dicho.length);dicho.push(s.voz);const o=await p.evaluate(()=>{const v=document.getElementById('voz').getBoundingClientRect(),c=document.getElementById('teatro').getBoundingClientRect();return v.left<c.left-1||v.right>c.right+1||v.top<c.top-1||v.bottom>c.bottom+1});if(o)process.exitCode=1,console.log('SE SALE:',s.voz);
 const tp=await p.evaluate(()=>{const k=x=>dispatchEvent(new KeyboardEvent('keydown',{key:x,cancelable:true}));k(' ');const r=i=>document.getElementById(i).getBoundingClientRect(),a=r('pausa'),b=r('voz'),t=r('teatro'),vis=!document.getElementById('voz').hidden&&Juego._().pausa;const m=vis&&(Math.min(a.bottom,b.bottom)>Math.max(a.top,b.top)||a.top<t.top||a.bottom>t.bottom);k(' ');return m});if(tp)process.exitCode=1,console.log('PAUSA TAPA:',s.voz)}
 if(s.op){const al=await p.evaluate(()=>document.documentElement.scrollHeight-innerHeight);if(al>0)process.exitCode=1,console.log('desborda',al);if(!globalThis.op1){globalThis.op1=1;await foto('op1')}if(!pick?.length)throw'opciones';await foto('op');;await p.click(`#opciones button[data-k=${pick.shift()}]`)}else if(s.avanzar)await p.keyboard.press('.');else if(!s.ocupado)return s;if(Date.now()-a>max)throw'colgado '+JSON.stringify(s);await p.waitForTimeout(60)}};
const cosa=async(v,id,pick)=>{if(v)await p.click(`[data-v=${v}]`);const r=await p.evaluate(id=>{const z=Juego.salas[Juego._().E.sala].cosas[id].zona,c=typeof z==='function'?z(Juego.api):z,b=document.getElementById('escena').getBoundingClientRect();return[b.left+(c[0]+c[2]/2)/320*b.width,b.top+(c[1]+c[3]/2)/160*b.height]},id);await p.mouse.click(...r);await p.waitForTimeout(100);return libre(pick)};
const item=(id)=>p.click(`#inv [data-o=${id}]`);
await foto('t');await p.click('#empezar');await p.waitForTimeout(400);await libre();await foto('j1');
await cosa('abrir','puerta');await cosa('agarrar','antenaAuto');
await cosa('hablar','elisa',['chicle','luz','historia','cuatro','cuatro','sombrero','filo','miedo','fe','chau']);for(const _ of [2,3,4,5])await cosa('hablar','elisa',['chau']);await cosa('agarrar','antenaAuto');
await p.click('[data-v=abrir]');await item('walkman');await libre();
await item('pilas');await item('linterna');await libre();
await item('chicle');await item('antena');await libre();
await p.click('#pista');await libre();
await item('cana');await cosa(null,'rejilla');await cosa(null,'luz');await foto('j2');
await p.click('#ver');await foto('j3');await p.click('#ver');
await cosa(null,'puerta');
let s=await st();console.log(s.E.sala);
const b=await p.evaluate(()=>{const b=document.getElementById('escena').getBoundingClientRect();return[b.left,b.top,b.width]});
await p.mouse.move(b[0]+b[2]*.42,b[1]+b[2]*.2);await p.waitForTimeout(200);await foto('h1');
await cosa(null,'salida');await cosa(null,'copas');for(const c of['cartelera','preceptoria','patio','escalera','escalera2','fondo'])await cosa('mirar',c);await p.click('#pista');await libre();
await cosa('agarrar','copas');s=await st();if(!s.E.marcas['entrada.ruido']){process.exitCode=1;console.log('MAL no hubo ruido')}
await p.mouse.move(b[0]+b[2]*.6,b[1]+b[2]*.3);await p.waitForTimeout(200);await foto('h3');await p.click('#pista');await libre();
// el encuentro y todo lo que sigue, con una foto en las escenas principales
const q=cosa(null,'fondo'),hechas=new Set();let listo=false;q.finally(()=>listo=true);const escenas={'El otro brazo, profe.':'r1','¡Que nadie se mueva!':'r2','De la bronca. Subí.':'r3','Está en cero.':'r4'};
while(!listo){const v=(await st()).voz,n=escenas[v];if(n&&!hechas.has(n)){hechas.add(n);await foto(n)}await p.waitForTimeout(25)}await q;
// los cinco en paralelo: el fusible va del laboratorio al taller
const pasarA=async q=>{await p.click(`#caras [data-q=${q}]`);await p.waitForTimeout(150);await libre()},ver=(n,c)=>{if(!c){process.exitCode=1;console.log('MAL',n)}};
s=await st();ver('después de la fuga se elige personaje',s.E.quien==='larralde'&&s.E.grupo?.length===5);await foto('g1');
for(const q of['larralde','torriani','cieri','santamaria','fridel']){if(q!=='larralde')await pasarA(q);await p.click('#pista');await libre();const ids=await p.evaluate(()=>{const s=Juego.salas[Juego._().E.sala];return Object.keys(s.cosas).filter(c=>!s.cosas[c].si||s.cosas[c].si(Juego.api))});for(const c of ids){await cosa('mirar',c);await cosa('hablar',c)}await foto('g_'+q)}
// cada uno salva su paquete
const usa=async(o,c)=>{await item(o);await cosa(null,c)},junta=async(a,b)=>{await item(a);await item(b);await p.waitForTimeout(80);await libre()},salvo=async n=>{s=await st();ver('a salvo: '+n,s.E.marcas[n+'.salvo']&&!s.E.inv.includes('paquete'));await foto('s_'+n)};
await cosa('agarrar','banco');await usa('paquete','amen');await cosa('agarrar','pelota');await usa('pelota','mastil');await usa('paquete','mastil');await usa('pelota','mastil');await salvo('patio');
await pasarA('cieri');await cosa('agarrar','archivo');await usa('paquete','archivo');await cosa('agarrar','sello');await junta('sello','paquete');await usa('paquete','archivo');await salvo('preceptoria');
await pasarA('santamaria');await cosa('agarrar','estante2');await usa('paquete','elisa');await cosa('agarrar','estante');await junta('paquete','iliada');await usa('paquete','elisa');await salvo('biblioteca');
await pasarA('torriani');await cosa('agarrar','banco');await cosa('agarrar','banco');await usa('remaches','pared');await usa('paquete','pared');await foto('g2');await usa('remaches','pared');await salvo('taller');
// la ayuda entre dos: el fusible va del laboratorio al taller
await p.keyboard.press('1');await p.waitForTimeout(150);await libre();
await cosa('abrir','puerta');s=await st();ver('Bit no deja salir',s.E.sala==='laboratorio');
await cosa('agarrar','pecera');await usa('paquete','conducto');ver('el paquete no se manda',(await st()).E.inv.includes('paquete'));
await cosa('abrir','cajonera');await usa('fusible','conducto');s=await st();ver('el fusible llegó',!s.E.inv.includes('fusible')&&s.E.otros.torriani.inv.includes('fusible'));
await pasarA('torriani');await cosa('usar','torno');await usa('fusible','tablero');await cosa('usar','torno');await foto('g3');
await pasarA('larralde');await cosa('abrir','puerta');s=await st();ver('Larralde llega a la biblioteca',s.E.sala==='biblioteca'&&s.modo==='juego');await foto('g4');await cosa('hablar','companero');
await usa('paquete','fichero');s=await st();ver('con los cinco a salvo, termina',s.modo==='creditos'&&s.E.marcas['laboratorio.salvo']);
await p.click('#volver');await p.waitForTimeout(150);s=await st();ver('se puede seguir recorriendo',s.modo==='juego'&&!s.ocupado);await pasarA('fridel');s=await st();ver('cada uno sigue en su lugar',s.E.sala==='patio'&&!s.E.inv.length);
await p.evaluate(()=>{Juego.api.creditos()});await p.waitForTimeout(300);s=await st();console.log(s.modo);await p.waitForTimeout(6500);await foto('fin');
require('fs').writeFileSync(__dirname+'/capturas/dialogos.txt',dicho.join('\n'));console.log(dicho.length,'líneas',(Date.now()-t0)/1000,'s');await fin()})().catch(e=>{console.log('FALLO',e);process.exit(1)})
