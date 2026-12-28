// Juega como una persona. Está en partes, para que corran a la vez:
//   entrada (hasta que se elige personaje), mirar1 y mirar2 (miran y escuchan todo) acertijos (de los cinco lugares sin computación) y
//   direccion (sigue de ahí: dirección, computación y el Leprus) y final (la llave, los gritos y los créditos)
//   node pruebas/jugar.cjs 960x680 acertijos
const {abrir,acercar}=require('./ver.cjs');const PARTE=process.argv[3]||'acertijos',vp=process.argv[2]?process.argv[2].split('x').map(Number):[960,680];
(async()=>{const{p,fin}=await abrir({width:vp[0],height:vp[1]});const t0=Date.now();let dicho=[];
const st=()=>p.evaluate(()=>({...Juego._(),op:!document.getElementById('opciones').hidden,voz:document.getElementById('voz').hidden?'':document.getElementById('voz').textContent}));
const foto=n=>p.screenshot({path:`${__dirname}/capturas/${n}_${vp[0]}.png`});
const leidas=[],libre=async(pick,max=60000)=>{const a=Date.now();for(;;){const re=await p.evaluate(()=>Hechos._().abierta&&Hechos._().numero);if(re){leidas.push(re);await foto('hallada'+re);await p.keyboard.press('Escape');await p.waitForTimeout(60);continue}const s=await st();if(s.voz&&dicho.at(-1)!==s.voz){if(dicho.length===4||s.voz.startsWith('¡Suelten')||s.voz.startsWith('La puedo mirar'))await foto('voz'+dicho.length);dicho.push(s.voz);const o=await p.evaluate(()=>{const v=document.getElementById('voz').getBoundingClientRect(),c=document.getElementById('teatro').getBoundingClientRect();return v.left<c.left-1||v.right>c.right+1||v.top<c.top-1||v.bottom>c.bottom+1});if(o)process.exitCode=1,console.log('SE SALE:',s.voz);
 const tp=await p.evaluate(()=>{const k=x=>dispatchEvent(new KeyboardEvent('keydown',{key:x,cancelable:true}));k(' ');const r=i=>document.getElementById(i).getBoundingClientRect(),a=r('pausa'),b=r('voz'),t=r('teatro'),vis=!document.getElementById('voz').hidden&&Juego._().pausa;const m=vis&&(Math.min(a.bottom,b.bottom)>Math.max(a.top,b.top)||a.top<t.top||a.bottom>t.bottom);k(' ');return m});if(tp)process.exitCode=1,console.log('PAUSA TAPA:',s.voz)}
 if(s.op){const al=await p.evaluate(()=>document.documentElement.scrollHeight-innerHeight);if(al>0)process.exitCode=1,console.log('desborda',al);if(!globalThis.op1){globalThis.op1=1;await foto('op1')}if(!pick?.length)throw'opciones';await foto('op');;await p.click(`#opciones button[data-k=${pick.shift()}]`)}else if(s.avanzar)await p.keyboard.press('.');else if(!s.ocupado)return s;if(Date.now()-a>max)throw'colgado '+JSON.stringify(s);await p.waitForTimeout(60)}};
const cosa=async(v,id,pick)=>{await acercar(p,id);if(v)await p.click(`[data-v=${v}]`);const r=await p.evaluate(id=>{const z=Juego.salas[Juego._().E.sala].cosas[id].zona,c=typeof z==='function'?z(Juego.api):z,b=document.getElementById('escena').getBoundingClientRect();return[b.left+(c[0]+c[2]/2-Juego._().cam)/320*b.width,b.top+(c[1]+c[3]/2)/160*b.height]},id);await p.mouse.click(...r);await p.waitForTimeout(100);return libre(pick)};
const item=(id)=>p.click(`#inv [data-o=${id}]`);
let s;if(PARTE==='entrada'){await foto('t');await p.click('#empezar');await p.waitForTimeout(400);await libre();await foto('j1');
await cosa('abrir','puerta');await cosa('agarrar','antenaAuto');
await cosa('hablar','elisa',['historia','calzoncillo','cuatro','filo','miedo','fe','chau']);const ops=await p.evaluate(()=>[...document.querySelectorAll('#opciones button')].map(b=>b.dataset.k));if(ops.includes('chicle')||ops.includes('luz'))process.exitCode=1,console.log('MAL adelanta la solución');
for(const _ of [2,3,4])await cosa('hablar','elisa',['chau']);await cosa('agarrar','rejilla');await cosa('hablar','elisa',['chicle','chau']);await cosa('agarrar','antenaAuto');
await p.click('[data-v=abrir]');await item('walkman');await libre();
await item('chicle');await item('antena');await libre();
await p.click('#pista');await libre();
await item('cana');await cosa(null,'rejilla');await cosa(null,'luz');await foto('j2');
await foto('j3');
await cosa(null,'puerta');await cosa('hablar','elisa',['luz','sombrero','chau']);await item('pilas');await item('linterna');await libre();
await cosa(null,'puerta');
s=await st();console.log(s.E.sala);
const b=await p.evaluate(()=>{const b=document.getElementById('escena').getBoundingClientRect();return[b.left,b.top,b.width]});
await p.mouse.move(b[0]+b[2]*.42,b[1]+b[2]*.2);await p.waitForTimeout(200);await foto('h1');
await cosa(null,'salida');await cosa(null,'copas');for(const c of['cartelera','direccion','patio','escalera','escalera2','fondo'])await cosa('mirar',c);await p.click('#pista');await libre();
await cosa('agarrar','copas');s=await st();if(!s.E.marcas['entrada.ruido']){process.exitCode=1;console.log('MAL no hubo ruido')}
await p.mouse.move(b[0]+b[2]*.6,b[1]+b[2]*.3);await p.waitForTimeout(200);await foto('h3');await p.click('#pista');await libre();
// el encuentro y todo lo que sigue, con una foto en las escenas principales
const q=cosa(null,'fondo'),hechas=new Set();let listo=false;q.finally(()=>listo=true);const escenas={'El otro brazo, profe.':'r1','¡Que nadie se mueva!':'r2','De la bronca. Subí.':'r3','¿Quién apagó la luz?':'r4','¿Presos? ¡Qué barbaridad! ¿Y si viene un padre?':'r5'};
while(!listo){const v=(await st()).voz,n=escenas[v];if(n&&!hechas.has(n)){hechas.add(n);await foto(n)}await p.waitForTimeout(25)}await q;
}
else{await p.evaluate(()=>localStorage.setItem('tuky-y-zambri',JSON.stringify({sala:'hall',x:44,y:132,dir:1,inv:[],marcas:Object.fromEntries(['cayo','luz','objetivo','copas','ruido','salieron','todoLuz','requisa','leyo','corrieron','seFue'].map(k=>['entrada.'+k,true]))})));await p.reload();await p.evaluate(async()=>{const d=JSON.parse(localStorage.getItem('tuky-y-zambri'));Object.assign(Juego._().E,d)});await p.evaluate(()=>{Juego.correr(()=>Juego.repartir(Juego.api))});await p.waitForTimeout(300);await libre()}
// los seis en paralelo: el fusible va del laboratorio al taller
const pasarA=async q=>{await p.click(`#caras [data-q=${q}]`);await p.waitForTimeout(150);await libre()},ver=(n,c)=>{if(!c){process.exitCode=1;console.log('MAL',n)}};
s=await st();ver('después de la fuga se elige personaje',s.E.quien==='larralde'&&s.E.grupo?.length===6);await foto('g1');
if(PARTE.startsWith('mirar')){
for(const q of PARTE==='mirar1'?['larralde','torriani','cieri']:['santamaria','fridel','marquevichi']){if(q!=='larralde')await pasarA(q);await p.click('#pista');await libre();const ids=await p.evaluate(()=>{const s=Juego.salas[Juego._().E.sala];return Object.keys(s.cosas).filter(c=>!s.cosas[c].si||s.cosas[c].si(Juego.api))});for(const c of ids){await cosa('mirar',c);await cosa('hablar',c,c==='conducto'?['estan']:[])}await foto('g_'+q)}}
if(['acertijos','direccion','final'].includes(PARTE)){
if(PARTE==='acertijos')await pasarA('fridel');
// cada uno salva su paquete
const usa=async(o,c)=>{await item(o);await cosa(null,c)},junta=async(a,b)=>{await item(a);await item(b);await p.waitForTimeout(80);await libre()},salvo=async n=>{s=await st();ver('a salvo: '+n,s.E.marcas[n+'.salvo']&&!s.E.inv.includes('paquete'));await foto('s_'+n)};
// los acertijos de cerca: toca cada cosa en orden. Un número se espera
const mesa=async(...ids)=>{await p.waitForFunction(()=>Mesa._(),null,{timeout:4000});await foto('m_'+(await p.evaluate(()=>Mesa._().titulo)).replace(/\W+/g,'_'));for(const z of ids){if(z==='dejar')await p.click('#mesa .dejar');else await p.click(`#mesa [data-z=${z}]`);await p.waitForFunction(()=>!Mesa._()?.ocupada,null,{timeout:9000})}
 const abierta=await p.evaluate(()=>!!Mesa._());ver('el acertijo se cerró',!abierta);return libre()};
// abre la mesa sin esperar a que termine la escena
const toca=async(v,id)=>{if(v)await acercar(p,id);if(v)await p.click(`[data-v=${v}]`);const c=await p.evaluate(id=>{const z=Juego.salas[Juego._().E.sala].cosas[id].zona,b=document.getElementById('escena').getBoundingClientRect();return[b.left+(z[0]+z[2]/2-Juego._().cam)/320*b.width,b.top+(z[1]+z[3]/2)/160*b.height]},id);await p.mouse.click(...c);for(let i=0;i<300&&!await p.evaluate(()=>!!Mesa._());i++){if((await st()).avanzar)await p.keyboard.press('.');await p.waitForTimeout(40)}};
const leo=async(c,n)=>{s=await st();ver('encuentra '+c+' en '+s.E.sala,s.E.inv.includes(c)&&leidas.includes(n));await p.click('[data-v=mirar]');await item(c);await p.waitForFunction(()=>Hechos._().abierta);ver('y la puede leer',await p.evaluate(()=>Hechos._().numero)===n);await p.keyboard.press('Escape');await libre()};
const m=async k=>(await st()).E.marcas[k],luz=()=>cosa(null,'luz'),escondo=()=>cosa(null,'escondite');
if(PARTE==='acertijos'){
// patio: sin luz no hay nudo; con luz viene Rizzo, y escondido no te ve
await cosa('agarrar','hueco');ver('en el hueco ya no está',!(await st()).E.inv.length);await toca('abrir','kiosco');await mesa('mas0','menos1','menos1','menos1','mas2','dejar');ver('sin el número no abre',!await m('patio.kiosco'));await toca('abrir','kiosco');await mesa('mas0','menos1','menos1','menos1','mas2','mas2');ver('el kiosco tenía la pila y la tarjeta',(await st()).E.inv.join()==='pila,tarjeta');await item('pila');await cosa(null,'conducto',['larralde']);await item('tarjeta');await cosa(null,'conducto',['santamaria']);
await cosa('abrir','kiosco');ver('estaba en la heladera, y se abre sola',(await st()).E.inv.join()==='paquete'&&leidas.join()==='3');await p.click('[data-v=abrir]');await item('paquete');await p.waitForTimeout(150);await libre();ver('se vuelve a leer cuando uno quiere',leidas.join()==='3,3');await cosa('agarrar','pelota');await usa('pelota','soga');await usa('paquete','soga');await usa('pelota','soga');ver('a oscuras no se hace el nudo',!await m('patio.salvo'));
await luz();ver('prender la luz acerca al docente',await m('patio.pasos')===1);await foto('luz');await cosa('mirar','aro');ver('mirar no cuenta',await m('patio.pasos')===1);await usa('pelota','soga');await salvo('patio');ver('ya está en la puerta',await m('patio.pasos')===2);await foto('puerta');
await escondo();s=await st();ver('escondido no te ven y apagan la luz',s.E.sala==='patio'&&!s.E.marcas['patio.luz']&&!s.E.marcas['patio.pasos']);
// preceptoría: apagar a tiempo también sirve
await pasarA('cieri');await toca('agarrar','archivo');await mesa('b0','b1','b3','b4','b6','abrir');ver('el legajo se abre en binario',(await st()).E.inv.includes('paquete'));await cosa('agarrar','teclado');await usa('teclado','conducto');ver('el teclado no pasa por el conducto',(await st()).E.inv.includes('teclado'));await usa('paquete','archivo');await cosa('agarrar','sello');await junta('sello','paquete');await usa('paquete','archivo');ver('a oscuras no se archiva',!await m('preceptoria.salvo'));await luz();await usa('paquete','archivo');await salvo('preceptoria');await luz();ver('apagada, se va',!await m('preceptoria.pasos'));
// el timbre hace ruido: hay que esconderse. Cambiar de personaje también deja todo en calma
await cosa('usar','timbre');ver('el ruido lo trae',await m('preceptoria.pasos')===2);await escondo();ver('y se va',!await m('preceptoria.pasos'));
// taller sin luz: el fusible está en el laboratorio
await pasarA('torriani');await cosa('agarrar','banco');ver('el cajón está trabado',!(await st()).E.inv.length);await cosa('usar','banco');await cosa('abrir','banco');ver('y con la morsa corrida sale',(await st()).E.inv.join()==='paquete');await cosa('agarrar','pupitre');ver('la cuña no sale sin reemplazo',!(await st()).E.inv.includes('hechos1'));await cosa('agarrar','banco');await usa('remaches','pared');await usa('paquete','pared');await foto('g2');await usa('remaches','pared');await luz();ver('sin fusible no hay luz',!await m('taller.luz'));
await p.keyboard.press('1');await p.waitForTimeout(150);await libre();
await cosa('abrir','puerta',['no']);s=await st();ver('se queda si no abre',s.E.sala==='laboratorio');
await cosa('abrir','fuente');ver('la fuente está atornillada',!(await st()).E.inv.includes('hechos2'));await cosa('agarrar','pecera');ver('la pecera está trabada',!(await st()).E.inv.includes('paquete'));await cosa('usar','osciloscopio');await toca('usar','leds');await mesa('probar','r1','probar','r2','probar','r3','led','probar','led','probar');await usa('pila','leds');ver('el led queda con la pila',(await st()).E.inv.includes('lamparita'));await cosa('agarrar','pecera');await usa('paquete','conducto');ver('el paquete no se manda',(await st()).E.inv.includes('paquete'));
await cosa('abrir','cajonera');ver('con el led no hace falta prender la luz',(await st()).E.inv.includes('fusible')&&!await m('laboratorio.pasos'));
await usa('destornillador','fuente');await leo('hechos2',2);await item('hechos2');await cosa(null,'conducto',['fridel']);ver('la revista se puede pasar',(await st()).E.otros.fridel.inv.includes('hechos2'));
await item('fusible');await cosa(null,'conducto',['torriani']);s=await st();ver('el fusible llegó',!s.E.inv.includes('fusible')&&s.E.otros.torriani.inv.includes('fusible'));
await cosa('hablar','conducto',['grito']);ver('desde el laboratorio no sirve gritar',!await m('laboratorio.libre'));
await pasarA('torriani');await cosa('usar','torno');await usa('fusible','tablero');await usa('remaches','pared');ver('sin el torno se escucharía',!await m('taller.salvo'));await cosa('usar','torno');ver('gira al revés',!await m('taller.torno'));await toca('usar','tablero');await mesa('c0','general','general','general','c0','c2','general');await cosa('usar','torno');await usa('remaches','pupitre');await leo('hechos1',1);await luz();ver('Tuky está distraído',!await m('taller.pasos'));await usa('remaches','pared');await salvo('taller');await foto('g3');
// tercer piso: el tablón, la luz para cruzar y la bolsa de cemento
await pasarA('marquevichi');await cosa('agarrar','revistas');await cosa('agarrar','tablon');await usa('tablon','hueco');await cosa('agarrar','revistas');ver('a oscuras no se cruza',!(await st()).E.inv.includes('paquete'));await luz();ver('sin conectar no prende',!await m('tercero.luz'));await toca('usar','tendido');await mesa('pF','pa','pb','pN','on');await luz();ver('a pleno, Rizzo la ve',await m('tercero.pasos')===1);await luz();await toca('usar','tendido');await mesa('pF','pN','on','sacar','pF','pa','pb','pc','pd','pN','on');await luz();ver('en serie, no la ve',await m('tercero.luz')&&!await m('tercero.pasos'));await foto('serie');await cosa('agarrar','revistas');ver('con luz, sí',(await st()).E.inv.includes('paquete'));await luz();await usa('paquete','bolsas');await cosa('agarrar','vacia');await junta('bolsa','paquete');await usa('paquete','bolsas');await salvo('tercero');
}else{
// como queda todo al terminar la parte de los acertijos
await p.evaluate(()=>{const E=Juego._().E,o=E.otros;for(const k of['patio.paquete','patio.pelota','patio.kiosco','patio.tarjeta','patio.nota','patio.salvo','laboratorio.hechos2','taller.hechos1','taller.morsa','preceptoria.paquete','preceptoria.teclado','preceptoria.salvo','taller.paquete','taller.fusible','taller.fases','taller.torno','taller.salvo','tercero.puente','tercero.paquete','tercero.salvo','laboratorio.led','laboratorio.paquete','laboratorio.cajon'])E.marcas[k]=true;E.marcas['tercero.lampara']='suave';
E.inv=['hechos2','lamparita','paquete'];o.cieri.inv=['hechos2','teclado'];o.fridel.inv=['hechos2'];o.santamaria.inv=['tarjeta']});
if(PARTE==='direccion'){
// caer solo: con la luz prendida, a la segunda cosa entra Joan. Solo no se llega a la llave
await pasarA('cieri');await luz();await cosa('usar','telefono');await cosa('usar','telefono');s=await st();ver('el que se deja ver va a dirección',s.E.sala==='direccion'&&!s.E.marcas['preceptoria.luz']);await foto('d1');
for(const c of['puerta','escritorio','banco','retrato','faltas','ventana'])await cosa('mirar',c);await cosa('abrir','puerta');await cosa('agarrar','llave');await p.click('#pista');await libre();ver('solo no llega',!(await st()).E.inv.includes('llaveDireccion'));await cosa('hablar','conducto',['estan']);
// otro se deja atrapar, patita y salen los dos
await pasarA('fridel');await cosa('abrir','porton',['si']);s=await st();ver('se dejó atrapar',s.E.sala==='direccion');await foto('d2');await cosa('hablar','preso',['cosas']);await usa('hechos2','preso');ver('no se repite lo que ya tiene',(await st()).E.inv.includes('hechos2'));await pasarA('santamaria');await cosa('abrir','puerta',['si']);await pasarA('cieri');await item('teclado');await cosa(null,'preso',['santamaria']);s=await st();ver('en dirección se pasan cosas',!s.E.inv.includes('teclado')&&s.E.otros.santamaria.inv.includes('teclado'));await pasarA('fridel');await cosa('agarrar','llave',['cieri']);s=await st();ver('con patita, sí',s.E.inv.includes('llaveDireccion')&&s.E.y>125);await foto('d3');
await cosa(null,'puerta');s=await st();ver('salen los tres, cada uno a lo suyo',s.E.sala==='patio'&&s.E.otros.cieri.sala==='preceptoria'&&s.E.otros.santamaria.sala==='computacion');
// computación: el armario con la tarjeta, la PC con el teclado y el regalo griego
await pasarA('santamaria');await cosa('usar','pc');await cosa('agarrar','armario');ver('el armario tiene llave',!(await st()).E.inv.includes('paquete'));await usa('tarjeta','armario');ver('la tarjeta lo abre',(await st()).E.inv.includes('paquete'));
await usa('paquete','puerta');ver('sin disfraz no se deja',(await st()).E.inv.includes('paquete'));await cosa('agarrar','estante');await usa('teclado','pc');await foto('teclado');
await toca('usar','pc');await mesa('tecla','disquetera','dejar');s=await st();ver('sale el Leprus',s.E.inv.includes('leprus')&&!s.E.marcas['computacion.arranco']);await usa('leprus','pc');
await toca('usar','pc');await mesa('tecla','imprimir','times','imprimir','symbol','imprimir');s=await st();ver('sale en griego y hace ruido',s.E.inv.includes('tapa')&&s.E.marcas['computacion.pasos']===2);await escondo();ver('sin regalo, Elisa se va',!await m('computacion.salvo'));
await junta('paquete','tapa');await usa('paquete','puerta');await foto('regalo');await cosa('agarrar','regalo');await usa('paquete','puerta');await luz();await escondo();await salvo('computacion');
// con el Leprus en el patio, Rizzo no ve la luz
await item('leprus');await toca(null,'pc');await mesa('patio');await pasarA('fridel');await luz();ver('el Leprus distrae a Rizzo',await m('patio.luz')&&!await m('patio.pasos'));await luz();
}else{
await p.evaluate(()=>{const E=Juego._().E;for(const k of['computacion.paquete','computacion.salvo','direccion.llave'])E.marcas[k]=true;E.inv=['hechos2','paquete'];E.otros.fridel.inv.push('llaveDireccion')});
// con la llave en la mano, se rescata a otro por el conducto
await pasarA('santamaria');await cosa('abrir','puerta',['si']);await pasarA('fridel');await item('llaveDireccion');await cosa(null,'conducto',['santamaria']);await pasarA('santamaria');await usa('llaveDireccion','puerta');s=await st();ver('la llave llega por el conducto',s.E.sala==='computacion'&&s.E.inv.includes('llaveDireccion'));
// si cae el que tiene la llave, la vuelven a colgar
await cosa('usar','impresora');await cosa('usar','estante');s=await st();ver('la llave vuelve a su clavo',s.E.sala==='direccion'&&!s.E.inv.includes('llaveDireccion')&&!s.E.marcas['direccion.llave']);
for(const[q,d]of[['cieri','puerta'],['torriani','puerta'],['larralde','puerta'],['marquevichi','puerta'],['fridel','porton']]){await pasarA(q);await cosa('abrir',d,['si'])}await foto('d5');await cosa('agarrar','llave',['torriani']);await foto('d6');await cosa(null,'puerta');s=await st();ver('si caen los seis, también se sale',!Object.values(s.E.otros).some(o=>o.sala==='direccion')&&s.E.sala==='patio');
// el grito entre todos deja libre el laboratorio, y trae a Ferrando
await cosa('hablar','conducto',['grito']);s=await st();ver('Ferrando sale a buscarlos',s.E.marcas['laboratorio.libre']&&s.E.marcas['patio.ferrando']);await escondo();ver('y no encuentra a nadie',(await st()).E.sala==='patio'&&!await m('patio.ferrando'));
// tres presos que gritan a la vez: Ferrando les abre
for(const q of['cieri','torriani','marquevichi']){await pasarA(q);await cosa('abrir','puerta',['si'])}await cosa('hablar','preso',['grito']);s=await st();ver('con tres gritando, se escapan',s.E.sala==='tercero'&&!Object.values(s.E.otros).some(o=>o.sala==='direccion'));
await pasarA('larralde');await cosa('abrir','puerta');s=await st();ver('Larralde llega a computación',s.E.sala==='computacion'&&s.modo==='juego');await foto('g4');await cosa('hablar','companero');
await usa('paquete','fichero');ver('el fichero pide luz',!await m('laboratorio.salvo'));await luz();
await usa('paquete','fichero');s=await st();ver('con los seis a salvo, termina',s.modo==='creditos'&&s.E.marcas['laboratorio.salvo']);
await p.click('#volver');await p.waitForTimeout(150);s=await st();ver('se puede seguir recorriendo',s.modo==='juego'&&!s.ocupado);await pasarA('fridel');s=await st();ver('cada uno sigue en su lugar',s.E.sala==='patio'&&s.E.inv.join()==='hechos2,llaveDireccion');
await p.evaluate(()=>{Juego.api.creditos()});await p.waitForTimeout(300);s=await st();console.log(s.modo);await p.waitForTimeout(6500);await foto('fin');
}}}
require('fs').writeFileSync(`${__dirname}/capturas/dialogos_${PARTE}.txt`,dicho.join('\n'));console.log(dicho.length,'líneas',(Date.now()-t0)/1000,'s');await fin()})().catch(e=>{console.log('FALLO',e);process.exit(1)})
