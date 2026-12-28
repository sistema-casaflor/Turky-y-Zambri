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
await cosa('hablar','elisa',['historia','calzoncillo','cuatro','filo','miedo','fe','chau']);const ops=await p.evaluate(()=>[...document.querySelectorAll('#opciones button')].map(b=>b.dataset.k));if(ops.includes('chicle')||ops.includes('luz'))process.exitCode=1,console.log('MAL adelanta la solución');
for(const _ of [2,3,4])await cosa('hablar','elisa',['chau']);await cosa('agarrar','rejilla');await cosa('hablar','elisa',['chicle','chau']);await cosa('agarrar','antenaAuto');
await p.click('[data-v=abrir]');await item('walkman');await libre();
await item('chicle');await item('antena');await libre();
await p.click('#pista');await libre();
await item('cana');await cosa(null,'rejilla');await cosa(null,'luz');await foto('j2');
await p.click('#ver');await foto('j3');await p.click('#ver');
await cosa(null,'puerta');await cosa('hablar','elisa',['luz','sombrero','chau']);await item('pilas');await item('linterna');await libre();
await cosa(null,'puerta');
let s=await st();console.log(s.E.sala);
const b=await p.evaluate(()=>{const b=document.getElementById('escena').getBoundingClientRect();return[b.left,b.top,b.width]});
await p.mouse.move(b[0]+b[2]*.42,b[1]+b[2]*.2);await p.waitForTimeout(200);await foto('h1');
await cosa(null,'salida');await cosa(null,'copas');for(const c of['cartelera','direccion','patio','escalera','escalera2','fondo'])await cosa('mirar',c);await p.click('#pista');await libre();
await cosa('agarrar','copas');s=await st();if(!s.E.marcas['entrada.ruido']){process.exitCode=1;console.log('MAL no hubo ruido')}
await p.mouse.move(b[0]+b[2]*.6,b[1]+b[2]*.3);await p.waitForTimeout(200);await foto('h3');await p.click('#pista');await libre();
// el encuentro y todo lo que sigue, con una foto en las escenas principales
const q=cosa(null,'fondo'),hechas=new Set();let listo=false;q.finally(()=>listo=true);const escenas={'El otro brazo, profe.':'r1','¡Que nadie se mueva!':'r2','De la bronca. Subí.':'r3','Está en cero.':'r4','Hasta que venga un padre.':'r5'};
while(!listo){const v=(await st()).voz,n=escenas[v];if(n&&!hechas.has(n)){hechas.add(n);await foto(n)}await p.waitForTimeout(25)}await q;
// los seis en paralelo: el fusible va del laboratorio al taller
const pasarA=async q=>{await p.click(`#caras [data-q=${q}]`);await p.waitForTimeout(150);await libre()},ver=(n,c)=>{if(!c){process.exitCode=1;console.log('MAL',n)}};
s=await st();ver('después de la fuga se elige personaje',s.E.quien==='larralde'&&s.E.grupo?.length===6);await foto('g1');
for(const q of['larralde','torriani','cieri','santamaria','fridel','marquevichi']){if(q!=='larralde')await pasarA(q);await p.click('#pista');await libre();const ids=await p.evaluate(()=>{const s=Juego.salas[Juego._().E.sala];return Object.keys(s.cosas).filter(c=>!s.cosas[c].si||s.cosas[c].si(Juego.api))});for(const c of ids){await cosa('mirar',c);await cosa('hablar',c,c==='conducto'?['estan']:[])}await foto('g_'+q)}
await pasarA('fridel');
// cada uno salva su paquete
const usa=async(o,c)=>{await item(o);await cosa(null,c)},junta=async(a,b)=>{await item(a);await item(b);await p.waitForTimeout(80);await libre()},salvo=async n=>{s=await st();ver('a salvo: '+n,s.E.marcas[n+'.salvo']&&!s.E.inv.includes('paquete'));await foto('s_'+n)};
const m=async k=>(await st()).E.marcas[k],luz=()=>cosa(null,'luz'),escondo=()=>cosa(null,'escondite');
// patio: sin luz no hay nudo; con luz viene Rizo, y escondido no te ve
await cosa('agarrar','hueco');await usa('paquete','rizo');await cosa('agarrar','pelota');await usa('pelota','soga');await usa('paquete','soga');await usa('pelota','soga');ver('a oscuras no se hace el nudo',!await m('patio.salvo'));
await luz();ver('prender la luz acerca al docente',await m('patio.pasos')===1);await foto('luz');await cosa('mirar','aro');ver('mirar no cuenta',await m('patio.pasos')===1);await usa('pelota','soga');await salvo('patio');ver('ya está en la puerta',await m('patio.pasos')===2);await foto('puerta');
await escondo();s=await st();ver('escondido no te ven y apagan la luz',s.E.sala==='patio'&&!s.E.marcas['patio.luz']&&!s.E.marcas['patio.pasos']);
// preceptoría: apagar a tiempo también sirve
await pasarA('cieri');await cosa('agarrar','archivo');await usa('paquete','archivo');await cosa('agarrar','sello');await junta('sello','paquete');await usa('paquete','archivo');ver('a oscuras no se archiva',!await m('preceptoria.salvo'));await luz();await usa('paquete','archivo');await salvo('preceptoria');await luz();ver('apagada, se va',!await m('preceptoria.pasos'));
// el timbre hace ruido: hay que esconderse. Cambiar de personaje también deja todo en calma
await cosa('usar','timbre');ver('el ruido lo trae',await m('preceptoria.pasos')===2);await escondo();ver('y se va',!await m('preceptoria.pasos'));
// computación
await pasarA('santamaria');await cosa('agarrar','armario');await usa('paquete','elisa');await cosa('agarrar','estante');ver('a oscuras no se leen los lomos',!(await st()).E.inv.includes('iliada'));await luz();await cosa('agarrar','estante');await luz();await junta('paquete','iliada');await usa('paquete','elisa');await salvo('computacion');
// taller sin luz: el fusible está en el laboratorio
await pasarA('torriani');await cosa('agarrar','banco');await cosa('agarrar','banco');await usa('remaches','pared');await usa('paquete','pared');await foto('g2');await usa('remaches','pared');await luz();ver('sin fusible no hay luz',!await m('taller.luz'));
await p.keyboard.press('1');await p.waitForTimeout(150);await libre();
await cosa('abrir','puerta',['no']);s=await st();ver('se queda si no abre',s.E.sala==='laboratorio');
await cosa('agarrar','pecera');await usa('paquete','conducto');ver('el paquete no se manda',(await st()).E.inv.includes('paquete'));
await cosa('abrir','cajonera');ver('a oscuras no se encuentra el fusible',!(await st()).E.inv.includes('fusible'));await luz();await cosa('abrir','cajonera');await luz();
await item('fusible');await cosa(null,'conducto',['torriani']);s=await st();ver('el fusible llegó',!s.E.inv.includes('fusible')&&s.E.otros.torriani.inv.includes('fusible'));
await cosa('hablar','conducto',['grito']);ver('desde el laboratorio no sirve gritar',!await m('laboratorio.libre'));
await pasarA('torriani');await cosa('usar','torno');await usa('fusible','tablero');await usa('remaches','pared');ver('sin el torno se escucharía',!await m('taller.salvo'));await cosa('usar','torno');await luz();ver('Tuky está distraído',!await m('taller.pasos'));await usa('remaches','pared');await salvo('taller');await foto('g3');
// gimnasio: el tablón, la luz para cruzar y la bolsa de cemento
await pasarA('marquevichi');await cosa('agarrar','revistas');await cosa('agarrar','tablon');await usa('tablon','hueco');await cosa('agarrar','revistas');ver('a oscuras no se cruza',!(await st()).E.inv.includes('paquete'));await luz();await cosa('agarrar','revistas');ver('con luz, sí',(await st()).E.inv.includes('paquete'));await luz();await usa('paquete','bolsas');await cosa('agarrar','vacia');await junta('bolsa','paquete');await usa('paquete','bolsas');await salvo('gimnasio');
// caer solo: con la luz prendida, a la segunda cosa entra Joan. Solo no se llega a la llave
await pasarA('cieri');await luz();await cosa('usar','telefono');await cosa('usar','telefono');s=await st();ver('el que se deja ver va a dirección',s.E.sala==='direccion'&&!s.E.marcas['preceptoria.luz']);await foto('d1');
for(const c of['puerta','escritorio','banco','retrato','faltas','ventana'])await cosa('mirar',c);await cosa('abrir','puerta');await cosa('agarrar','llave');await p.click('#pista');await libre();ver('solo no llega',!(await st()).E.inv.includes('llaveDireccion'));await cosa('hablar','conducto',['estan']);
// otro se deja atrapar, patita y salen los dos
await pasarA('fridel');await cosa('abrir','porton',['si']);s=await st();ver('se dejó atrapar',s.E.sala==='direccion');await foto('d2');await cosa('hablar','preso');await cosa('agarrar','llave');s=await st();ver('con patita, sí',s.E.inv.includes('llaveDireccion')&&s.E.y>125);await foto('d3');
await cosa(null,'puerta');s=await st();ver('salen los dos, cada uno a lo suyo',s.E.sala==='patio'&&s.E.otros.cieri.sala==='preceptoria');
// con la llave en la mano, se rescata a otro por el conducto
await pasarA('santamaria');await cosa('abrir','puerta',['si']);await pasarA('fridel');await item('llaveDireccion');await cosa(null,'conducto',['santamaria']);await pasarA('santamaria');await usa('llaveDireccion','puerta');s=await st();ver('la llave llega por el conducto',s.E.sala==='computacion'&&s.E.inv.includes('llaveDireccion'));
// si cae el que tiene la llave, la vuelven a colgar
await cosa('usar','impresora');await cosa('usar','pc');s=await st();ver('la llave vuelve a su clavo',s.E.sala==='direccion'&&!s.E.inv.includes('llaveDireccion')&&!s.E.marcas['direccion.llave']);
for(const[q,d]of[['cieri','puerta'],['torriani','puerta'],['larralde','puerta'],['marquevichi','puerta'],['fridel','porton']]){await pasarA(q);await cosa('abrir',d,['si'])}await foto('d5');await cosa('agarrar','llave',['torriani']);await foto('d6');await cosa(null,'puerta');s=await st();ver('si caen los seis, también se sale',!Object.values(s.E.otros).some(o=>o.sala==='direccion')&&s.E.sala==='patio');
// el grito entre todos deja libre el laboratorio, y trae a Ferrando
await cosa('hablar','conducto',['grito']);s=await st();ver('Ferrando sale a buscarlos',s.E.marcas['laboratorio.libre']&&s.E.marcas['patio.ferrando']);await escondo();ver('y no encuentra a nadie',(await st()).E.sala==='patio'&&!await m('patio.ferrando'));
await pasarA('larralde');await cosa('abrir','puerta');s=await st();ver('Larralde llega a computación',s.E.sala==='computacion'&&s.modo==='juego');await foto('g4');await cosa('hablar','companero');
await usa('paquete','fichero');ver('el fichero pide luz',!await m('laboratorio.salvo'));await luz();
await usa('paquete','fichero');s=await st();ver('con los seis a salvo, termina',s.modo==='creditos'&&s.E.marcas['laboratorio.salvo']);
await p.click('#volver');await p.waitForTimeout(150);s=await st();ver('se puede seguir recorriendo',s.modo==='juego'&&!s.ocupado);await pasarA('fridel');s=await st();ver('cada uno sigue en su lugar',s.E.sala==='patio'&&s.E.inv.join()==='llaveDireccion');
await p.evaluate(()=>{Juego.api.creditos()});await p.waitForTimeout(300);s=await st();console.log(s.modo);await p.waitForTimeout(6500);await foto('fin');
require('fs').writeFileSync(__dirname+'/capturas/dialogos.txt',dicho.join('\n'));console.log(dicho.length,'líneas',(Date.now()-t0)/1000,'s');await fin()})().catch(e=>{console.log('FALLO',e);process.exit(1)})
