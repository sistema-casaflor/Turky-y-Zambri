// Pantalla completa, teléfono acostado y el cartel para girarlo
const {abrir}=require('./ver.cjs');const eq=(n,c)=>{console.log(c?'ok ':'MAL',n);if(!c)process.exitCode=1};
const ANDROID={isMobile:true,userAgent:'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36'};
const IPHONE={isMobile:true,userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1'};
const G=['larralde','torriani','cieri','santamaria','fridel','marquevichi'],LUGAR=['laboratorio','taller','preceptoria','computacion','patio','tercero'];
const partida=(mas={})=>({sala:'patio',x:150,y:138,dir:1,inv:['linterna','hechos1','hechos2','pelota','tablon','fusible','llave','walkman','tarjeta'],quien:'fridel',fin:false,grupo:G,otros:Object.fromEntries(G.map((q,i)=>[q,{sala:LUGAR[i],x:150,y:136,dir:1,inv:[]}]).filter(([q])=>q!=='fridel')),marcas:Object.fromEntries(['entrada.cayo','entrada.escaparon',...LUGAR.map(s=>s+'.visto')].map(m=>[m,true])),...mas});
const cargar=async(p,d)=>{await p.evaluate(d=>localStorage.setItem('tuky-y-zambri',JSON.stringify(d)),d);await p.addInitScript(()=>addEventListener('pagehide',e=>e.stopImmediatePropagation(),true));const u=p.url();await p.goto('about:blank');await p.goto(u);await p.click('#seguir');await p.waitForTimeout(700)};
// lo que se ve y se puede tocar: todo adentro de la pantalla y con lugar para el dedo
const mal=p=>p.evaluate(()=>[...document.querySelectorAll('#teatro,#verbos button,#caras button,nav button,#opciones button,#frase')].filter(b=>b.offsetParent).filter(b=>{const r=b.getBoundingClientRect();return r.left<-1||r.top<-1||r.right>innerWidth+1||r.bottom>innerHeight+1||b.tagName==='BUTTON'&&(r.height<39||r.width<44)}).map(b=>b.id||b.textContent||b.dataset.q));
const foto=(p,n)=>p.screenshot({path:`${__dirname}/capturas/pantalla-${n}.png`});
(async()=>{
{ // teléfono parado: el cartel. Se puede seguir igual
  const{p,fin}=await abrir({width:390,height:760},true,ANDROID);eq('parado: pide girar',await p.isVisible('#girar'));await foto(p,'girar');
  const r=()=>p.evaluate(()=>Juego._().reloj),a=await r();await p.waitForTimeout(400);eq('con el cartel no corre nada',a===await r());
  await p.setViewportSize({width:760,height:340});await p.waitForTimeout(300);eq('acostado: se va solo',!await p.isVisible('#girar'));
  await p.setViewportSize({width:390,height:760});await p.waitForTimeout(300);eq('parado otra vez: vuelve',await p.isVisible('#girar'));
  await p.tap('.parado');eq('se puede jugar parado',!await p.isVisible('#girar'));await p.tap('#empezar');await p.waitForTimeout(900);eq('y arranca',await p.evaluate(()=>Juego._().ocupado));
  const son=()=>p.evaluate(()=>Sonido._().estado);eq('suena con el primer toque',await son()==='running');
  // otra app corta el audio: vuelve con el toque siguiente
  await p.evaluate(()=>{const d=Object.getOwnPropertyDescriptor(Document.prototype,'hidden');Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'));Object.defineProperty(document,'hidden',d)});await p.waitForTimeout(300);const cortado=await son();
  await p.tap('#escena');await p.waitForTimeout(300);eq('y vuelve después de otra app',cortado==='suspended'&&await son()==='running');await fin()}
for(const[w,h]of[[844,390],[667,331],[640,320],[932,430]]){ // acostado
  const{p,fin}=await abrir({width:w,height:h},true,ANDROID),n=w+'x'+h;let m=await mal(p);eq(n+' título '+m,!m.length);
  await cargar(p,partida());m=await mal(p);eq(n+' jugando '+m,!m.length);await foto(p,n);
  const e=await p.evaluate(()=>{const r=document.getElementById('escena').getBoundingClientRect();return[r.width/r.height,r.width/innerWidth]});eq(n+' la escena no se deforma y es lo más grande',Math.abs(e[0]-2)<.02&&e[1]>.6);
  await p.tap('[data-v=mirar]');eq(n+' verbo con el dedo',await p.getAttribute('[data-v=mirar]','aria-pressed')==='true');
  await p.tap('#abrir-menu');eq(n+' menú entero',await p.evaluate(()=>{const r=document.querySelector('#menu>div').getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight}));await foto(p,'menu-'+n);
  await p.tap('#menu button');await p.evaluate(()=>{Juego.correr(()=>Juego.api.elegir([['a','Una respuesta larga, de las que ocupan dos renglones enteros'],['b','Otra'],['c','Y otra más'],['d','Ninguna']]).then(r=>window.eligio=r[0]))});await p.waitForTimeout(200);
  m=await mal(p);eq(n+' respuestas '+m,!m.length);await foto(p,'elegir-'+n);await p.tap('[data-k=c]');eq(n+' elige',await p.evaluate(()=>window.eligio)==='c');
  await cargar(p,partida({fin:true}));m=await mal(p);eq(n+' créditos '+m,!m.length);await foto(p,'final-'+n);await fin()}
{ // iPhone: no hay pantalla completa para una página, se explica cómo agregarla al inicio
  const{p,fin}=await abrir({width:750,height:340},true,IPHONE);await p.addInitScript(()=>{delete Element.prototype.requestFullscreen;delete Element.prototype.webkitRequestFullscreen});await p.reload();await p.waitForTimeout(600);
  await foto(p,'iphone');await p.tap('#como-icono');eq('iPhone: explica el ícono',(await p.textContent('#menu')).includes('Agregar a inicio'));await foto(p,'iphone-ayuda');await fin()}
{ // compu
  const{p,fin}=await abrir({width:1100,height:700});const llena=()=>p.evaluate(()=>!!document.fullscreenElement);await cargar(p,partida());
  await p.click('#completa');await p.waitForTimeout(500);eq('botón: entra',await llena());const x=await p.evaluate(()=>Juego._().E.x);
  await p.evaluate(()=>document.exitFullscreen());await p.waitForTimeout(400);eq('sale y sigue todo igual',!await llena()&&await p.evaluate(()=>Juego._().modo==='juego'&&Juego._().E.sala==='patio')&&x===await p.evaluate(()=>Juego._().E.x));
  await p.keyboard.press('f');await p.waitForTimeout(400);eq('tecla F',await llena());await p.keyboard.press('f');await p.waitForTimeout(400);eq('F otra vez, sale',!await llena());
  const d=await p.evaluate(async()=>{const m=await(await fetch('manifest.webmanifest')).json();return Promise.all(m.icons.map(async i=>(await fetch(i.src)).ok))});eq('están los íconos',d.length&&d.every(Boolean));await fin()}
})()
