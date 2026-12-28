// Continuar tiene que volver exactamente a donde quedó, se cierre cuando se cierre.
const {abrir,acercar}=require('./ver.cjs');
(async()=>{const{p,fin}=await abrir();const cx=p.context(),url=p.url();let q=p;
const st=()=>q.evaluate(()=>({...Juego._(),seguir:!document.getElementById('seguir').hidden}));
const eq=(n,c)=>{console.log(c?'ok ':'MAL',n);if(!c)process.exitCode=1};
const cerrarYabrir=async()=>{const n=await cx.newPage();await q.close({runBeforeUnload:true});q=n;await q.goto(url);await q.waitForSelector('#titulo:visible')};
const avanza=async h=>{for(let i=0;i<500;i++){const s=await st();if(await q.evaluate(()=>Hechos._().abierta)){await q.keyboard.press('Escape');continue}if(h?h(s):!s.ocupado)return s;if(s.avanzar)await q.keyboard.press('.');await q.waitForTimeout(30)}throw Error('colgado')};
const tocar=async id=>{await acercar(q,id);const r=await q.evaluate(id=>{const c=Juego.salas[Juego._().E.sala].cosas[id].zona,b=document.getElementById('escena').getBoundingClientRect();return[b.left+(c[0]+c[2]/2-Juego._().cam)/320*b.width,b.top+(c[1]+c[3]/2)/160*b.height]},id);await q.mouse.click(...r)};
const poner=async d=>{await q.evaluate(d=>localStorage.setItem('tuky-y-zambri',JSON.stringify(d)),d);await q.goto('about:blank');await q.goto(url);await q.waitForSelector('#seguir:visible')};
const M=(...m)=>Object.fromEntries(m.map(k=>['entrada.'+k,true]));
eq('sin partida no hay Continuar',!(await st()).seguir);
await q.click('#empezar');await q.waitForTimeout(300);await avanza();
// caminar sin hacer nada más, y cerrar
await q.mouse.click(300,450);await q.waitForTimeout(1500);const a=(await st()).E;await cerrarYabrir();await q.click('#seguir');await q.waitForTimeout(200);let b=(await st()).E;
eq('misma posición, objetos y marcas',Math.abs(a.x-b.x)<8&&Math.abs(a.y-b.y)<4&&b.inv.join()===a.inv.join()&&JSON.stringify(b.marcas)===JSON.stringify(a.marcas));
// cerrar en medio de una caminata
await q.mouse.click(700,450);await q.waitForTimeout(700);const c=(await st()).E.x;await cerrarYabrir();
// Continuar del menú de la portada
await q.keyboard.press('Escape');await q.click('#menu button');await q.waitForTimeout(200);let s=await st();eq('Continuar del menú retoma, a mitad de caminata',s.modo==='juego'&&Math.abs(s.E.x-c)<12);
// empezar de cero pide confirmación
await cerrarYabrir();await q.click('#empezar');s=await st();eq('no borra sin confirmar',s.modo==='titulo'&&!!await q.evaluate(()=>localStorage.getItem('tuky-y-zambri')));
// cerrar mientras se abre la puerta: la llave no se pierde
await poner({sala:'vereda',x:80,y:123,dir:1,inv:['walkman','linterna','llave'],marcas:M('cayo','conPilas','chicle','antena','radioOff')});await q.click('#seguir');await q.waitForTimeout(150);await tocar('puerta');await avanza(s=>s.voz?.startsWith('¡Dos minutos'));await cerrarYabrir();await q.click('#seguir');await q.waitForTimeout(200);await tocar('puerta');await avanza();eq('la puerta se puede volver a abrir',(await st()).E.sala==='hall');
// después de pasar al hall
await cerrarYabrir();await q.click('#seguir');await q.waitForTimeout(200);s=await st();eq('vuelve al hall con sus objetos',s.E.sala==='hall'&&s.E.inv.join()==='walkman,linterna,hechos1,hechos2'&&!s.ocupado);
// en medio de decir a qué vino de verdad
await cerrarYabrir();await poner({sala:'hall',x:44,y:132,dir:1,inv:['walkman','linterna'],marcas:M('cayo','luz')});await q.click('#seguir');await avanza(s=>s.voz?.startsWith('Hay un rumor'));await cerrarYabrir();await q.click('#seguir');await q.waitForTimeout(200);await avanza();s=await st();eq('retoma la confesión y tiene las dos primeras',!!s.E.marcas['entrada.objetivo']&&s.E.inv.includes('hechos1')&&s.E.inv.includes('hechos2'));
// en medio de romper la vitrina
await q.click('[data-v=agarrar]');await tocar('copas');await q.waitForTimeout(100);await avanza(s=>s.E.marcas['entrada.copas']);await cerrarYabrir();await q.click('#seguir');await q.waitForTimeout(200);await avanza();eq('retoma el ruido de abajo de la escalera',!!(await st()).E.marcas['entrada.ruido']);
// en medio del encuentro, la fuga, la confesión y la llegada
const corta=async t=>{await avanza(s=>s.voz?.startsWith(t));await cerrarYabrir();await q.click('#seguir');await q.waitForTimeout(200)};
await tocar('fondo');await q.waitForTimeout(100);
await corta('Son ustedes');eq('vuelve al hueco de la escalera',!(await st()).ocupado);await tocar('fondo');await q.waitForTimeout(100);await corta('Zenón');await corta('Emmm');await corta('Pobre');await corta('Nadie busca');await corta('Sí, es incapaz');await avanza(s=>s.E.grupo&&!s.ocupado);eq('retoma el encuentro, la confesión y la llegada, y se elige personaje',(await st()).E.quien==='larralde');
// los cinco: cada uno vuelve a su lugar con sus cosas
const seguir=async()=>{await cerrarYabrir();await q.click('#seguir');await q.waitForTimeout(200);await avanza()},elegir=async n=>{await q.click(`#caras [data-q=${n}]`);await q.waitForTimeout(150);await avanza()};
await tocar('luz');await q.waitForTimeout(100);await avanza();await q.click('[data-v=abrir]');await tocar('cajonera');await q.waitForTimeout(100);await avanza();await elegir('fridel');await q.click('[data-v=agarrar]');await tocar('pelota');await q.waitForTimeout(100);await avanza();const g=(await st()).E;await seguir();s=await st();
eq('recuerda a quién se manejaba, dónde y con qué',s.E.quien==='fridel'&&s.E.sala==='patio'&&s.E.inv.join()==='pelota'&&Math.abs(s.E.x-g.x)<4);
eq('recuerda a los otros',JSON.stringify(s.E.otros)===JSON.stringify(g.otros)&&s.E.otros.larralde.inv.join()==='fusible,destornillador'&&!s.E.otros.tuky.inv.length);
await elegir('larralde');eq('y se puede volver a ellos',(await st()).E.sala==='laboratorio');
// a mitad de cambiar de personaje
await q.click('#caras [data-q=cieri]');await q.waitForTimeout(120);await seguir();s=await st();eq('cerrar mientras cambia no pierde a nadie',Object.keys(s.E.otros).length===6&&!s.E.otros[s.E.quien]&&s.E.grupo.length===6);
// cerrar mientras lo llevan a dirección, y mientras le hacen patita
await elegir('cieri');await q.evaluate(()=>{Juego.api.marcar('preceptoria.luz');Juego.api.marcar('preceptoria.pasos',2)});await q.click('[data-v=usar]');await tocar('telefono');await q.waitForTimeout(100);await avanza(s=>s.voz?.startsWith('Muy bien. A dir'));await seguir();s=await st();eq('si cerró antes de caer, sigue donde estaba',s.E.sala==='preceptoria'&&s.E.marcas['preceptoria.luz']);
await q.click('[data-v=usar]');await tocar('telefono');await q.waitForTimeout(100);await avanza();eq('y cae',(await st()).E.sala==='direccion');await elegir('fridel');await q.evaluate(()=>{Juego.correr(async()=>{Juego.api.marcar('volver.fridel','patio');await Juego.api.irA('direccion')})});await q.waitForTimeout(200);await avanza();
await q.click('[data-v=agarrar]');await tocar('llave');await avanza(s=>s.voz?.startsWith('Esto consta'));await seguir();s=await st();eq('cerrar arriba de los hombros no lo deja colgado',s.E.sala==='direccion'&&s.E.y>125&&!s.E.marcas['direccion.llave']);
await q.click('[data-v=agarrar]');await tocar('llave');await q.waitForTimeout(100);await avanza();await tocar('puerta');await avanza(s=>s.voz?.startsWith('Salen'));await seguir();s=await st();eq('cerrar mientras salen no encierra a nadie',s.E.inv.includes('llaveDireccion'));if(s.E.sala==='direccion'){await tocar('puerta');await q.waitForTimeout(100);await avanza()}s=await st();eq('y salen los dos',s.E.sala==='patio'&&s.E.otros.cieri.sala==='preceptoria');
// en medio de la reunión en computación
if(s.E.quien!=='larralde')await elegir('larralde');await q.evaluate(()=>{Juego.api.marcar('laboratorio.led');Juego.api.marcar('laboratorio.libre')});await q.click('[data-v=agarrar]');await tocar('pecera');await q.waitForTimeout(100);await avanza();await q.click('[data-v=abrir]');await tocar('puerta');await avanza(s=>s.voz?.startsWith('¿Cómo saliste'));await seguir();s=await st();eq('retoma la reunión',!!s.E.marcas['laboratorio.salio']&&s.E.inv.includes('paquete'));
// en medio de salvar el último paquete
await q.evaluate(()=>{for(const l of['taller','patio','computacion','preceptoria','tercero'])Juego.api.marcar(l+'.salvo')});await q.evaluate(()=>Juego.api.marcar('computacion.luz'));await q.click('#inv [data-o=paquete]');await tocar('fichero');await avanza(s=>s.voz?.startsWith('Letra H'));await seguir();eq('el paquete no se pierde',(await st()).E.inv.includes('paquete'));await q.click('#inv [data-o=paquete]');await tocar('fichero');await avanza(s=>s.modo==='creditos');eq('y llega a los créditos',true);
await q.waitForTimeout(700);await cerrarYabrir();eq('terminado: sigue habiendo Continuar',(await st()).seguir);await q.click('#seguir');eq('y muestra los créditos',(await st()).modo==='creditos');
await q.click('#volver');await q.waitForTimeout(200);eq('desde los créditos se puede seguir',(await st()).modo==='juego');
// quien terminó cuando el juego acababa en la fuga sigue con los seis
await poner({sala:'hall',x:44,y:132,dir:1,inv:['linterna','pruebas','hechos1','hechos2','hechos3'],fin:true,marcas:M('cayo','luz','copas','pruebas','salieron','todoLuz','requisa','leyo','seFue','escaparon')});await q.click('#seguir');await q.waitForTimeout(200);await avanza();s=await st();eq('el final de la fuga sigue con los seis',s.E.grupo?.length===6&&!s.E.otros.tuky.inv.includes('linterna'));
// quien jugaba cuando eran cinco suma al sexto, sin perder nada
await poner({sala:'patio',x:130,y:138,dir:1,inv:['pelota'],quien:'fridel',fin:true,grupo:['larralde','torriani','cieri','santamaria','fridel'],otros:Object.fromEntries([['larralde','biblioteca'],['torriani','taller'],['cieri','preceptoria'],['santamaria','biblioteca']].map(([q,s])=>[q,{sala:s,x:150,y:136,dir:1,inv:[]}])),marcas:{'patio.visto':true,'patio.salvo':true}});await q.click('#seguir');await q.waitForTimeout(200);await avanza();s=await st();eq('la biblioteca vieja pasa a ser computación',s.E.otros.santamaria.sala==='computacion');eq('una partida de cinco suma al sexto',s.modo==='juego'&&s.E.grupo.length===6&&s.E.inv.join()==='pelota');await elegir('marquevichi');eq('y se lo puede manejar',(await st()).E.sala==='tercero');
// el gimnasio pasó a ser el tercer piso
await poner({sala:'gimnasio',x:176,y:138,dir:1,inv:['tablon'],quien:'marquevichi',fin:true,grupo:['larralde','torriani','cieri','santamaria','fridel','marquevichi'],otros:Object.fromEntries([['larralde','laboratorio'],['torriani','gimnasio'],['cieri','preceptoria'],['santamaria','computacion'],['fridel','patio']].map(([q,s])=>[q,{sala:s,x:150,y:136,dir:1,inv:[]}])),marcas:{'gimnasio.visto':true,'gimnasio.tablon':true,'gimnasio.lampara':'suave',leprus:'gimnasio'}});await q.click('#seguir');await q.waitForTimeout(200);await avanza();s=await st();eq('una partida en el gimnasio sigue en el tercer piso',s.E.sala==='tercero'&&s.E.otros.torriani.sala==='tercero'&&s.E.inv.join()==='tablon'&&s.E.marcas['tercero.tablon']&&s.E.marcas['tercero.lampara']==='suave'&&s.E.marcas.leprus==='tercero'&&!Object.keys(s.E.marcas).some(k=>k.startsWith('gimnasio')));await cerrarYabrir();
// quien estaba en la versión anterior: con las pruebas en la mano, en la fila, o saliendo a avisar
const viejo=async(n,inv,m,t)=>{await poner({sala:'hall',x:138,y:140,dir:1,inv,marcas:M('cayo','luz','copas','pruebas',...m)});await q.click('#seguir');await q.waitForTimeout(200);if(!(await st()).ocupado){await tocar('fondo');await q.waitForTimeout(100)}await avanza(s=>s.voz?.startsWith(t));s=await st();eq(n,!s.E.inv.includes('pruebas'));await cerrarYabrir()};
await viejo('con las pruebas sigue en la escalera',['linterna','pruebas'],[],'¿Quién anda');await viejo('la fila sigue en el encuentro',['linterna','pruebas','hechos1'],['salieron','todoLuz','requisa'],'¿Quién anda');await viejo('leídas las revistas, sale a avisar',['linterna','pruebas','hechos1','hechos2','hechos3'],['salieron','todoLuz','requisa','leyo'],'¿Ya volviste');
// quien terminó cuando el juego acababa en el timbre sigue con las revistas
await cerrarYabrir();await poner({sala:'hall',x:238,y:131,dir:1,inv:['linterna','pruebas'],fin:true,marcas:M('cayo','luz','copas','pruebas','salieron','todoLuz')});await q.click('#seguir');await q.waitForTimeout(200);eq('el final viejo sigue con lo nuevo',(await st()).modo==='juego');await tocar('fondo');await q.waitForTimeout(100);await avanza(s=>s.voz?.startsWith('Un momento'));eq('y llega al encuentro',true);
// partida vieja, de una versión anterior
await q.goto('about:blank');await q.goto(url);await q.evaluate(()=>{localStorage.clear();localStorage.setItem('cuatro-del-fondo',JSON.stringify({sala:'vereda',x:150,y:130,inv:['walkman','cosa-que-ya-no-existe'],marcas:{'entrada.cayo':true}}))});await q.goto('about:blank');await q.goto(url);await q.click('#seguir');s=await st();eq('acepta partidas de versiones anteriores',s.E.x===150&&s.E.inv.join()==='walkman');
// navegador que no deja guardar
await q.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw new Error('bloqueado')}}));await q.goto(url);eq('avisa si no se puede guardar',await q.isVisible('#no-guarda'));await q.click('#empezar');await q.waitForTimeout(300);await avanza();eq('y se juega igual',(await st()).modo==='juego');
await fin()})().catch(e=>{console.log('FALLO',e);process.exit(1)})
