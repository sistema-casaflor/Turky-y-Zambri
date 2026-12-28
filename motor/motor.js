// Motor de la aventura. No sabe nada de la historia: cada lugar registra lo suyo.
//   Juego.sala(id, datos)       una pantalla
//   Juego.objeto(id, datos)     algo que va al inventario
//   Juego.personaje(id, datos)  alguien que habla
{
const $=i=>document.getElementById(i),{Pincel}=Dibujo;
const VERBOS=[['mirar','Mirar'],['agarrar','Agarrar'],['usar','Usar'],['abrir','Abrir'],['hablar','Hablar a'],['empujar','Empujar']];
const J={salas:{},objetos:{},personajes:{}};
J.sala=(i,d)=>J.salas[i]=d;J.objeto=(i,d)=>J.objetos[i]=d;J.personaje=(i,d)=>J.personajes[i]=d;

const CLAVE='tuky-y-zambri';
// quien: a quién se maneja. otros: dónde quedaron los demás, con sus cosas. grupo: los que se pueden elegir abajo.
// Las marcas son de todos: lo que hace uno, lo saben todos los lugares.
const nuevo=()=>({sala:null,x:0,y:0,dir:1,inv:[],marcas:{},quien:'tuky',otros:{},grupo:null});
let E=nuevo(),verbo=null,item=null,sobre=null,ocupado=false,avanzar=null,habla=null,modo='titulo',fondo=null,claveFondo='',caminando=null,flash=0,cerca=null,corte=0;
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cv=$('escena'),cx=cv.getContext('2d'),g=new Pincel();cv.width=g.c.width;cv.height=g.c.height;
// Reloj del juego: en pausa no corre, así que se congelan animaciones, diálogos y esperas.
let reloj=0,pausa=false,alarmas=[];
const tras=(ms,f)=>{const a={fin:reloj+ms,f};alarmas.push(a);return a};
const cancelar=a=>{alarmas=alarmas.filter(b=>b!==a)};
// ---------- hacer cosas mientras hablan ----------
// Si el jugador hace algo en medio de una charla, lo que falta de la escena pasa de golpe (marca, da y quita todo lo suyo)
// y enseguida se hace lo que pidió. Si la escena llega a una lista de respuestas, se corta ahí.
// Las escenas de la historia no se apuran: empiezan con j.historia().
const CORTE={};                      // lo que «tira» una lista de respuestas para cortar la escena
let pedido=null,historia=false,llegando=false,opciones=null;
const apuros=new Set(),apurado=()=>!!pedido&&!historia;
const espera=ms=>new Promise(r=>{if(apurado())return r();const f=()=>{cancelar(a);apuros.delete(f);r()},a=tras(ms,f);apuros.add(f)});
// espera un toque o, si hay ms, a que pase ese tiempo
const toque=ms=>new Promise(r=>{if(apurado())return r();const f=()=>{if(a)cancelar(a);apuros.delete(f);avanzar=null;r()},a=ms&&tras(ms,f);apuros.add(f);avanzar=f});
let menu=null;                       // null, o el nombre de la página abierta
// la presentación del comienzo: se saltea con un toque o cualquier tecla. Las pruebas automáticas la pasan de largo, salvo con #presentacion
let presenta=null;
const saltear=()=>{if(presenta===null)return false;presenta=null;corte=reloj;vista();return true};
for(const n of['pointerdown','keydown'])addEventListener(n,e=>{if(e.target.closest?.('nav')||menu||!saltear())return;e.stopImmediatePropagation();if(n==='keydown')e.preventDefault()},true);
const congelado=()=>pausa||!!menu||Pantalla.girar;
const pausar=p=>{if(p===pausa||(p&&modo==='titulo'))return;pausa=p;$('pausa').hidden=!p;if(p)ubicarPausa();Sonido.pausar(congelado())};

// La barra de pausa va al medio, o donde no tape un diálogo ni un papel.
// La cámara: un lugar más ancho que la pantalla dice cuánto mide con ancho:800, y se corre siguiendo al que se maneja.
let cam=0,camDe='';
const ancho=()=>modo==='juego'&&J.salas[E.sala]?.ancho||320;
function seguirlo(dt){const va=Math.max(0,Math.min(ancho()-320,E.x-160+(E.dir||1)*24)),de=E.sala+E.quien;if(de!==camDe){camDe=de;cam=va}else if(!J.salas[E.sala].quieta?.())cam+=(va-cam)*Math.min(1,dt*.0045);if(Math.abs(va-cam)<.3)cam=va;return Math.round(cam*Dibujo.K)/Dibujo.K}
const ubicarPausa=()=>{const b=$('pausa'),H=$('teatro').clientHeight,h=b.offsetHeight,R=$('teatro').getBoundingClientRect(),oc=['voz','tarjeta'].filter(i=>!$(i).hidden).map(i=>{const r=$(i).getBoundingClientRect();return[r.top-R.top-6,r.bottom-R.top+10]});
  const tapa=y=>oc.reduce((s,[a,c])=>s+Math.max(0,Math.min(y+h,c)-Math.max(y,a)),0),ys=[.5,.72,.28,1,0].map(f=>8+(H-h-22)*f);
  b.style.top=ys.reduce((m,y)=>tapa(y)<tapa(m)?y:m)+'px'};

// ---------- menú (ESC) ----------
// Para sumar algo (sonido, guardar partida…) alcanza con agregar un renglón a MENU:
//   ['Texto del botón', () => { lo que hace }]      el texto puede ser una función; si no devuelve nada, el botón no aparece
// y si necesita una página propia, sumarla a PAGINAS y abrirla con abrirMenu('nombre').
const MENU=[
  ['Continuar',()=>{abrirMenu(null);if(modo==='titulo'&&leer())$('seguir').click()}],
  ['Atajos',()=>abrirMenu('atajos')],
  [()=>Pantalla.puede?Pantalla.activa?'Salir de pantalla completa':'Pantalla completa':Pantalla.faltaIcono&&'Pantalla completa',()=>{if(Pantalla.faltaIcono)abrirMenu('icono');else{abrirMenu(null);Pantalla.alternar()}}],
  [()=>modo!=='titulo'&&'Poner en pausa',()=>{abrirMenu(null);pausar(true)}],
  [()=>Sonido.activo?'Sonido: sí':'Sonido: no',b=>{$('sonido').click();b.textContent=$('sonido').textContent}],
  [()=>modo!=='titulo'&&'Reiniciar',()=>abrirMenu('reiniciar')],
];
const ATAJOS=[['Punto  ( . )','Pasar rápido el diálogo'],['Espacio','Poner y sacar la pausa'],['Esc','Abrir y cerrar este menú. En pantalla completa, primero sale de ahí'],['F','Entrar y salir de pantalla completa'],['Clic derecho','Mirar algo directamente'],['1 a 6','Cambiar de personaje, cuando se pueda']];
const PAGINAS={
  principal:()=>['Menú',[],MENU],
  icono:()=>['En el iPhone',['Safari no deja que un juego ocupe toda la pantalla. Desde el inicio, sí:','1. Tocá Compartir, el cuadrado con la flecha para arriba.','2. Elegí «Agregar a inicio».','3. Abrilo desde el ícono, con el teléfono acostado.','La partida guardada en Safari queda en Safari: ahí se empieza de nuevo.'].map(t=>{const p=document.createElement('p');p.className='texto';p.textContent=t;return p}),[['Entendido',()=>abrirMenu(null)]]],
  reiniciar:()=>['¿Reiniciar?',[Object.assign(document.createElement('p'),{className:'texto',textContent:'Se borra la partida y se vuelve al comienzo.'})],[['No, seguir jugando',()=>abrirMenu(null)],['Sí, borrar todo',()=>J.volverAlTitulo()]]],
  atajos:()=>['Atajos',ATAJOS.map(([k,t])=>{const d=document.createElement('p'),b=document.createElement('kbd');b.textContent=k;d.append(b,t);return d}),[['Volver',()=>abrirMenu('principal')]]],
};
let focoAntes=null;
function abrirMenu(p){if(!menu&&p)focoAntes=document.activeElement;menu=p;const m=$('menu');m.hidden=!p;if(p){if(pausa)pausar(false);const[t,cuerpo,ops]=PAGINAS[p](),h=document.createElement('h2');h.textContent=t;m.firstElementChild.replaceChildren(h,...cuerpo,...ops.map(([n,f])=>[typeof n==='function'?n():n,f]).filter(([n])=>n).map(([n,f])=>{const b=document.createElement('button');b.textContent=n;b.onclick=()=>f(b);return b}));m.querySelector('button').focus()}else focoAntes?.focus?.();Sonido.pausar(congelado())}
const enMenu=e=>menu&&e.target.closest?.('#menu>div');

addEventListener('keydown',e=>{const frena=()=>{e.preventDefault();e.stopImmediatePropagation()};
  if(e.key==='Escape'){frena();if(!e.repeat)abrirMenu(menu?null:'principal');return}
  if(menu){const bs=[...$('menu').querySelectorAll('button')],i=bs.indexOf(document.activeElement),d={ArrowDown:1,ArrowUp:-1,Tab:e.shiftKey?-1:1}[e.key];if(d){frena();bs[(i+d+bs.length)%bs.length].focus()}else if(e.key===' '||e.key==='Enter'){if(i<0)frena();else e.stopImmediatePropagation()}else e.stopImmediatePropagation();return}
  if(e.key===' '&&modo!=='titulo'){frena();if(!e.repeat)pausar(!pausa)}
  else if(pausa&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/^F\d/.test(e.key))frena()},true);
addEventListener('keyup',e=>{if(e.key===' '&&!menu&&modo!=='titulo')e.preventDefault()},true);
for(const n of['click','pointerdown','pointermove','contextmenu'])addEventListener(n,e=>{if(!congelado()||enMenu(e)||e.target.closest?.('#girar'))return;e.stopImmediatePropagation();e.preventDefault();if(n==='click'){if(menu)abrirMenu(null);else pausar(false)}},true);
$('pausar').onclick=()=>pausar(true);
$('abrir-menu').onclick=()=>abrirMenu('principal');
$('como-icono').onclick=()=>abrirMenu('icono');
$('completa').onclick=()=>Pantalla.alternar();
Pantalla.alCambiar=()=>{Sonido.pausar(congelado());vista()};
addEventListener('keydown',e=>{if(/^f$/i.test(e.key)&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&Pantalla.puede)Pantalla.alternar()});
// La partida se guarda sola: en cada cambio, mientras camina y al irse de la página.
let guardado='',ultimo=0;
const enPartida=()=>(modo==='juego'||modo==='creditos')&&!!E.sala;
const guardar=()=>{if(!enPartida())return;const s=JSON.stringify(E);if(s===guardado)return;try{localStorage.setItem(CLAVE,s);guardado=s}catch{}};
const conocidos=inv=>(inv||[]).filter(o=>J.objetos[o]);
const completar=x=>{const d=J.migrar?J.migrar(x):x;return d&&J.salas[d.sala]?{...nuevo(),...d,inv:conocidos(d.inv),marcas:d.marcas||{},otros:Object.fromEntries(Object.entries(d.otros||{}).map(([k,o])=>[k,{...o,inv:conocidos(o.inv)}]))}:null};
const leer=()=>{for(const c of[CLAVE,'cuatro-del-fondo'])try{const d=completar(JSON.parse(localStorage.getItem(c)));if(d)return d}catch{}return null};
const sePuedeGuardar=()=>{try{localStorage.setItem(CLAVE+'-prueba','1');localStorage.removeItem(CLAVE+'-prueba');return true}catch{return false}};
const borrarPartida=()=>{guardado='';for(const c of[CLAVE,'cuatro-del-fondo'])try{localStorage.removeItem(c)}catch{}};
addEventListener('pagehide',()=>guardar());document.addEventListener('visibilitychange',()=>{if(document.hidden)guardar()});
const sala=()=>J.salas[E.sala];
const val=v=>typeof v==='function'?v(j):v;

const AYUDA=matchMedia('(pointer:coarse)').matches?'Tocá la escena para pasar el diálogo':'Tecla «.» o clic para pasar el diálogo';
const ayuda=()=>frase();
// ---------- lo que usa cada guión ----------
const j={
  get x(){return E.x},
  // ---------- varios personajes ----------
  get quien(){return E.quien},
  // habla el que se está manejando
  yo:t=>j.decir(E.quien,t),
  // ¿está en este lugar? (sirve para el que se maneja y para los demás)
  esta:(q,s=E.sala)=>q===E.quien?E.sala===s:E.otros[q]?.sala===s,
  // le pasa una cosa a otro, si está en ese lugar
  pasar:(o,a,s)=>{if(!E.inv.includes(o)||!j.esta(a,s))return false;E.otros[a].inv.push(o);j.quitar(o);return true},
  // arma el grupo que se puede elegir: {id:{sala,x,y,dir,inv}}
  grupo:g=>{E.otros={...E.otros,...g};E.grupo=Object.keys(g);guardar()},
  // los que se pueden elegir, y mudar a otro sin manejarlo: j.llevar('cieri',{sala,x,y})
  get todos(){return E.grupo||[]},
  llevar:(q,d)=>{if(E.otros[q]){Object.assign(E.otros[q],d);guardar()}},
  // pasa a manejar a otro
  async cambiar(a){if(a===E.quien||!J.salas[E.otros[a]?.sala])return;await j.fundido(()=>{sala().alSalir?.(j);const{sala:s0,x,y,dir,inv}=E,o=E.otros[a];delete E.otros[a];E.otros[E.quien]={sala:s0,x,y,dir,inv};Object.assign(E,{dir:1,inv:[]},o,{quien:a});modo='juego';caminando=null;sobre=null;Sonido.ambiente(val(J.salas[E.sala].ambiente)||{});pintarInv();guardar();vista()});await sala().alEntrar?.(j)},
  marca:m=>!!E.marcas[m],
  marcar:(m,v=true)=>{E.marcas[m]=v;guardar()},
  // suma uno y devuelve cuántas veces pasó
  cuenta:m=>{j.marcar(m,(+E.marcas[m]||0)+1);return E.marcas[m]},
  tiene:o=>E.inv.includes(o),
  dar:(o,fx=true)=>{if(!E.inv.includes(o)){E.inv.push(o);if(fx)j.sonar('agarrar');pintarInv();guardar()}},
  quitar:o=>{E.inv=E.inv.filter(i=>i!==o);pintarInv();guardar()},
  sonar:n=>{if(!apurado())Sonido.fx(n)},
  // Desde acá la escena no se apura aunque toquen otra cosa. j.historia(false) la vuelve a soltar.
  historia:(si=true)=>{historia=si},
  esperar:espera,
  relampago:()=>{if(!quieto)flash=10;Sonido.fx('trueno')},
  mirarA:d=>{E.dir=d},
  // Una línea de diálogo. Se pasa con un clic o sola.
  async decir(quien,texto){if(apurado())return;const p=J.personajes[quien];habla={quien,texto};const d=$('voz');d.textContent=texto;d.style.color=p.color;d.hidden=false;ubicarVoz();
    const t=toque(1500+texto.length*62);ayuda();await t;d.hidden=true;habla=null;await espera(90)},
  // Lista de respuestas. Devuelve la clave elegida.
  elegir(ops){return new Promise((r,no)=>{if(apurado())return no(CORTE);const o=$('opciones'),cierra=()=>{o.hidden=true;$('panel').hidden=false;opciones=null;medir()};o.replaceChildren();ops.filter(Boolean).forEach(([k,t])=>{const b=document.createElement('button');b.textContent=t;b.dataset.k=k;b.onclick=()=>{cierra();r([k,t])};o.append(b)});opciones=()=>{cierra();no(CORTE)};$('panel').hidden=true;o.hidden=false;$('frase').textContent='Elegí qué decir';medir()})},
  async caminar(x,y,corre=false){if(apurado()&&!llegando){E.dir=x<E.x?-1:x>E.x?1:E.dir;E.x=x;E.y=y;return}caminando={x,y,corre};await new Promise(r=>{caminando.fin=r})},
  // lo mismo, pero a la carrera
  correr:(x,y)=>j.caminar(x,y,true),
  // Tarjeta de papel en primer plano
  async tarjeta(clase,html){if(apurado())return;Sonido.fx('papel');const d=$('tarjeta');d.className=clase;d.innerHTML=html;d.hidden=false;await espera(350);await toque();d.hidden=true},
  // Dibujo en primer plano, sobre la sala
  async primerPlano(dibujar,texto){if(apurado())return;cerca=dibujar;corte=reloj;if(texto)await j.narrar(texto);else{await espera(400);await toque()}cerca=null},
  async narrar(texto){if(apurado())return;const d=$('voz');d.textContent=texto;d.style.color='#f3ead2';d.className='narra';d.hidden=false;const t=toque(2200+texto.length*62);ayuda();await t;d.hidden=true;d.className=''},
  async fundido(f){$('telon').classList.add('baja');await espera(quieto?30:450);await f?.();await espera(80);$('telon').classList.remove('baja');await espera(quieto?0:300)},
  async irA(id,x,y,dir=1){await j.fundido(()=>{if(!pedido?.siempre)pedido=null;sala()?.alSalir?.(j);const s=J.salas[id];E.sala=id;[E.x,E.y]=[x??s.inicio[0],y??s.inicio[1]];E.dir=dir;modo='juego';Sonido.ambiente(val(s.ambiente)||{});guardar();vista()});await sala().alEntrar?.(j)},
  async creditos(){await j.fundido(()=>{modo='creditos';corte=reloj;habla=null;Sonido.ambiente({musica:'calle'});E.fin=true;guardar();vista()})},
};
J.api=j;

// ---------- acciones ----------
const NADA={
  mirar:['Para Platón, esto es la copia de una Idea perfecta. Le salió floja la copia.','No le veo nada raro. Eso ya es raro.'],
  agarrar:['Eso es de la cooperadora.','No me entra en el saco.'],
  usar:['No se me ocurre para qué.','Soy de los que rompen las cosas en teoría y en la práctica.'],
  abrir:['No se abre. Está en su derecho.'],
  hablar:['Le hago preguntas, como Sócrates. A él por lo menos le contestaban.','Le hablo. Me presta más atención que mis alumnos.','No contesta. Igual que en los orales.'],
  empujar:['Santo Tomás habla de un primer motor que mueve todo sin moverse. Yo hago fuerza y no muevo nada.','No se mueve. Yo casi sí.','Si lo empujo, se cae. Si se cae, fui yo. Prefiero no empezar.'],
  con:['Aristóteles hizo diez categorías y esto no entra en ninguna.','No. Empédocles decía que las cosas se juntan por amor. Estas dos, no.','Son dos cosas que no se conocen y prefieren seguir así.','Es posible. Pero lo tendría que hacer otro.']
};
// Cada personaje puede tener sus propias respuestas: Juego.respuestas('cieri',{mirar:[...],con:[...]})
const NADAS={};J.respuestas=(q,d)=>NADAS[q]=d;
const nada=v=>NADAS[E.quien]?.[v]||NADA[v];
const vueltas={};
const rotar=(k,a)=>a[(vueltas[k]=(vueltas[k]??-1)+1)%a.length];
const responder=async(k,r)=>{r=Array.isArray(r)?rotar(k,r):r;if(typeof r==='function')await r(j);else await j.yo(r)};
const correr=async f=>{if(ocupado)return;ocupado=true;historia=false;document.body.classList.add('ocupado');
  try{await f()}catch(e){if(e!==CORTE)throw e}finally{ocupado=historia=llegando=false;document.body.classList.remove('ocupado');if(modo==='juego')guardar();
    const p=pedido;pedido=null;frase();if(p&&modo==='juego'&&(p.siempre||p.sala===E.sala&&p.quien===E.quien))correr(p.f)}};
// lo que se abre arriba de la escena: un papel, un acertijo o una revista
const tapado=()=>['tarjeta','mesa','hechos'].some(i=>$(i)&&!$(i).hidden);
// para lo que necesita al jugador, como un acertijo: si pidió otra cosa, la escena se corta ahí
J.cortar=()=>{if(apurado())throw CORTE};
// ¿se puede hacer algo ahora? Sí, salvo en una escena de la historia o con algo tapando la escena
const puede=()=>modo==='juego'&&!(ocupado&&(historia||cerca||tapado()||$('telon').classList.contains('baja')));
// lo que pide el jugador: ahora mismo o, si están hablando, apenas termine de pasar lo que falta
const pedir=(f,siempre)=>{if(!ocupado)return correr(f);if(!puede())return;pedido={f,siempre,sala:E.sala,quien:E.quien};
  for(const a of[...apuros])a();if(opciones)opciones();
  if(caminando?.fin){const c=caminando;caminando=null;if(!llegando){E.x=c.x;E.y=c.y}c.fin()}};
J.correr=correr;
const cosas=()=>Object.entries(sala().cosas).filter(([,c])=>!c.si||c.si(j));
const quitarMarca=()=>{verbo=null;item=null;pintarVerbos()};
async function actuar(id){if(!puede())return;const v=verbo||(sala().cosas[id].salida?'abrir':'mirar'),it=item;quitarMarca();
  await pedir(async()=>{const c=sala().cosas[id];if(!c||c.si&&!c.si(j)||it&&!j.tiene(it))return;
    const s0=E.sala,[px,py]=val(c.pie);llegando=true;await j.caminar(px,py);llegando=false;if(pedido)return;
    const z=val(c.zona);if(Math.abs(z[0]+z[2]/2-E.x)>3)E.dir=z[0]+z[2]/2>E.x?1:-1;
    if(await sala().antes?.(j,id,v,it))return;
    if(it&&c.conTodo&&!c.con?.[it])await c.conTodo(j,it);else if(it)await responder(id+it,c.con?.[it]||J.objetos[it].con?.[id]||J.objetos[it].conNada||nada('con'));
    else await responder(id+v,c[v]||nada(v));
    if(modo==='juego'&&s0===E.sala)await sala().despues?.(j,id,v,it)})}
function tocarItem(id){if(!puede())return;const o=J.objetos[id],con=(k,r)=>pedir(async()=>{if(j.tiene(id))await responder(k,r)});
  if(item&&item!==id){const a=item;quitarMarca();pedir(async()=>{if(j.tiene(a)&&j.tiene(id))await responder(a+id,J.objetos[a].con?.[id]||o.con?.[a]||nada('con'))});return}
  if(verbo&&verbo!=='usar'){const v=verbo;quitarMarca();con(id+v,o[v]||(v==='abrir'?o.mirar:v==='agarrar'?'Ya lo tengo.':nada(v)));return}
  if(item===id){quitarMarca();con(id+'mirar',o.mirar);return}
  verbo='usar';item=id;pintarVerbos()}

// ---------- interfaz ----------
const nombreDe=id=>val(sala().cosas[id].nombre);
function frase(){if(!$('opciones').hidden)return;let t='';if(puede()){const n=sobre&&sala().cosas[sobre]?nombreDe(sobre):'';
  if(item)t=`Usar ${J.objetos[item].nombre} con ${n||'…'}`;else if(verbo)t=`${VERBOS.find(v=>v[0]===verbo)[1]} ${n||'…'}`;else t=n||(ocupado?'':'Tocá algo para mirarlo, o elegí un verbo')}$('frase').textContent=t||(avanzar?AYUDA:'\u00a0')}
function pintarVerbos(){document.querySelectorAll('#verbos button[data-v]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===verbo));document.querySelectorAll('#inv button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.o===item));frase()}
function pintarInv(){const n=$('inv');n.replaceChildren();E.inv.forEach(id=>{const o=J.objetos[id],b=document.createElement('button'),p=new Pincel(24,24);o.icono(p);b.append(p.c);b.dataset.o=id;b.title=o.nombre;b.setAttribute('aria-label',o.nombre);b.onclick=()=>tocarItem(id);b.onpointerenter=()=>{if(puede()&&!item)$('frase').textContent=o.nombre};b.onpointerleave=frase;n.append(b)});pintarVerbos()}
function ubicarVoz(){const d=$('voz');if(!habla)return;const p=J.personajes[habla.quien];let x,y;if(habla.quien===E.quien){x=E.x;y=E.y-p.alto}else{const o=E.otros[habla.quien],q=o?.sala===E.sala?o:sala().gente?.[habla.quien];x=q?q.x:sala().lejos?.x??cam+160;y=q?q.y-p.alto:sala().lejos?.y??40}x-=cam;
  const W=cv.clientWidth,H=cv.clientHeight,w=d.offsetWidth,h=d.offsetHeight,izq=Math.max(6,Math.min(W-w-6,x/320*W-w/2));let arriba=y/160*H-h-4;
  // si abajo del texto queda la cabeza de otro, va más arriba
  for(const[a,b]of cabezas().sort((a,b)=>b[1]-a[1])){const X=a/320*W,Y=b/160*H,m=13/320*W;if(X+m>izq&&X-m<izq+w&&arriba+h>Y-2&&arriba<Y+H*.17)arriba=Y-h-4}
  d.style.left=izq+'px';d.style.top=Math.max(4,arriba)+'px'}
// dónde está la cabeza de cada uno de los que se ven: [x, y]
function cabezas(){if(modo!=='juego')return[];const s=sala(),l=Object.entries(s.gente||{}).filter(([,q])=>!q.si||q.si(j)).map(([id,q])=>[id,q.x,q.y]);
  if(!s.sinTuky?.(j)){l.push([E.quien,E.x,E.y]);for(const q of E.grupo||[])if(E.otros[q]?.sala===E.sala)l.push([q,E.otros[q].x,E.otros[q].y])}
  return l.map(([q,x,y])=>[x-cam,y-J.personajes[q].alto])}
function vista(){const t=modo==='titulo',m=modo==='creditos';$('titulo').hidden=!t||presenta!==null;$('panel').hidden=t||m;$('final').hidden=!m;$('volver').hidden=!m||!E.grupo;$('completa').hidden=!Pantalla.puede;$('completa').textContent=Pantalla.activa?'Salir de pantalla completa':'Pantalla completa';$('como-icono').hidden=!Pantalla.faltaIcono;document.body.dataset.modo=modo;pintarCaras();$('pausar').hidden=$('reiniciar').hidden=t;$('ver').hidden=t||m;if(t||m)$('opciones').hidden=true;$('marcas').hidden=true;frase();medir()}
// El tamaño de la escena. Con el teléfono acostado (clase «lado») va al medio, con los verbos a la izquierda, los objetos a la derecha
// y las caras abajo; en el título ocupa todo. En los demás casos los controles van abajo y crecen con la pantalla (--u).
function medir(){const c=getComputedStyle($('teatro').parentElement),n=k=>parseFloat(c[k])||0,w0=document.documentElement.clientWidth,h0=innerHeight*w0/innerWidth,w=w0-n('paddingLeft')-n('paddingRight'),h=h0-n('paddingTop')-n('paddingBottom'),lado=h0<520&&w>h;
  const caras=!$('caras').hidden,u=lado?1:Math.max(1,Math.min(w/1150,h/780,1.7)),raiz=document.documentElement.style;
  document.body.classList.toggle('lado',lado);raiz.setProperty('--u',u);
  $('pista').textContent=lado?'Pista':E.quien==='tuky'?'Filosofar (pista)':'Investigar (pista)';
  const abajo=lado?0:Math.max(w<600?270:172*u,$('opciones').hidden?0:$('frase').offsetHeight+$('opciones').scrollHeight+$('ver').offsetHeight+16)+(caras?62*u:0)+($('volver').hidden?0:50);
  const W=lado?modo==='titulo'?Math.min(w,h*2):modo==='creditos'?Math.min(w*.56,h*2):Math.min(w-196,(h-(caras?66:26))*2):Math.min(w,(h-abajo)*2);
  raiz.setProperty('--w',Math.floor(Math.max(300,W))+'px');ubicarVoz()}
// Las caras de abajo: se toca una y se pasa a ese personaje. También con las teclas 1 a 6.
const cambiarA=q=>{if(puede()&&q&&q!==E.quien){verbo=null;item=null;$('marcas').hidden=true;pedir(()=>j.cambiar(q),true)}};
function pintarCaras(){const n=$('caras'),g=modo==='juego'&&E.grupo;n.hidden=!g;if(!g)return;n.replaceChildren(...g.map(q=>{const d=J.personajes[q],b=document.createElement('button'),p=Dibujo.figura(q,{t:200}),c=new Pincel(28,24);c.pegar(p,14-Dibujo.PX-1,d.alto-Dibujo.PY+1);b.append(c.c,d.apodo||d.nombre);b.dataset.q=q;b.setAttribute('aria-pressed',q===E.quien);b.onclick=()=>cambiarA(q);return b}))}
$('volver').onclick=()=>{E.fin=false;modo='juego';Sonido.ambiente(val(sala().ambiente)||{});guardar();vista()};
addEventListener('keydown',e=>{if(/^[1-9]$/.test(e.key)&&E.grupo&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey)cambiarA(E.grupo[e.key-1])});
addEventListener('resize',()=>{medir();if(pausa)ubicarPausa()});
let puntero=[160,80];                                       // en la pantalla; J.raton lo da en el lugar
Object.defineProperty(J,'raton',{get:()=>[puntero[0]+cam,puntero[1]]});
const punto=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*320+cam,(e.clientY-r.top)/r.height*160]};
function hallar(x,y,m=0){let mejor=null,d0=1e9;const l=cosas();for(const[id,c]of l){const[a,b,w,h]=val(c.zona),dx=Math.max(a-x,0,x-a-w),dy=Math.max(b-y,0,y-b-h),d=Math.hypot(dx,dy);const s=d*1e4+w*h;if(d<=m&&s<d0){d0=s;mejor=id}}return mejor}
for(const n of['pointermove','pointerdown'])$('teatro').addEventListener(n,e=>{const[x,y]=punto(e);puntero=[x-cam,y]});
cv.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||!puede())return;const s=hallar(...punto(e));if(s!==sobre){sobre=s;cv.style.cursor=s?'pointer':'';if(modo==='juego')frase()}});
cv.addEventListener('pointerleave',()=>{sobre=null;frase()});
$('teatro').addEventListener('click',e=>{if(e.target.closest('button'))return;if(!puede()){avanzar?.();return}
  const[x,y]=punto(e),s=hallar(x,y,e.pointerType==='touch'?7:1);
  // mientras hablan, un toque pasa el diálogo; con un verbo o un objeto elegido, se hace
  if(ocupado&&!llegando&&!opciones&&!(s&&(verbo||item))){avanzar?.();return}
  sobre=s;if(s){actuar(s);return}if(ocupado&&!llegando)return;if(ancho()<=320)quitarMarca();   // en un lugar largo se camina sin soltar el verbo ni el objeto
  const p=sala().piso,va=()=>{caminando={x:Math.max(p[0],Math.min(p[2],x)),y:Math.max(p[1],Math.min(p[3],y)),corre:e.detail>1}};if(ocupado)pedir(va);else va()});
cv.addEventListener('contextmenu',e=>{e.preventDefault();if(!puede())return;const s=hallar(...punto(e));if(s){verbo='mirar';item=null;actuar(s)}});
addEventListener('keydown',e=>{if(e.key==='.'){if(avanzar&&!e.repeat)avanzar();return}if(e.key==='Enter'&&avanzar&&!e.target.closest?.('#opciones')){e.preventDefault();avanzar()}});
VERBOS.forEach(([v,t])=>{const b=document.createElement('button');b.textContent=t;b.dataset.v=v;b.onclick=()=>{if(!puede())return;verbo=verbo===v?null:v;item=null;pintarVerbos()};$('verbos').append(b)});
$('pista').onclick=()=>{if(!puede())return;quitarMarca();pedir(async()=>{await responder('pista'+E.sala,sala().pista)})};
$('ver').onclick=()=>{const m=$('marcas');if(!m.hidden){m.hidden=true;return}if(!puede())return;m.replaceChildren();cosas().map(([id,c])=>[id,c,val(c.zona)]).filter(([,,z])=>z[0]+z[2]>cam+4&&z[0]<cam+316).forEach(([id,c,z])=>{const b=document.createElement('button');b.textContent=val(c.nombre);b.style.left=Math.max(9,Math.min(91,(z[0]+z[2]/2-cam)/3.2))+'%';b.style.top=(z[1]+z[3]/2)/1.6+'%';b.onclick=()=>{m.hidden=true;sobre=id;actuar(id)};m.append(b)});m.hidden=false;[...m.children].forEach(b=>{const w=b.offsetWidth/2+3,h=b.offsetHeight/2+3;b.style.left=Math.max(w,Math.min(m.clientWidth-w,b.offsetLeft))+'px';b.style.top=Math.max(h,Math.min(m.clientHeight-h,b.offsetTop))+'px'});
  const v=[];[...m.children].forEach(b=>{const r={x:b.offsetLeft-b.offsetWidth/2,w:b.offsetWidth,h:b.offsetHeight};let y=b.offsetTop;for(let k=0;k<30&&v.some(o=>r.x<o.x+o.w&&r.x+r.w>o.x&&Math.abs(y-o.y)<r.h);k++)y+=b.offsetTop>m.clientHeight*.7?-6:6;v.push({...r,y});b.style.top=y+'px'})};
$('sonido').onclick=()=>{Sonido.prender();const a=Sonido.alternar();$('sonido').textContent=a?'Sonido: sí':'Sonido: no'};
$('reiniciar').onclick=()=>{const b=$('reiniciar');if(b.dataset.ok){J.volverAlTitulo()}else{b.dataset.ok=1;b.textContent='¿Seguro?';setTimeout(()=>{delete b.dataset.ok;b.textContent='Reiniciar'},2500)}};
J.volverAlTitulo=()=>{E=nuevo();modo='titulo';borrarPartida();location.reload()};

// ---------- dibujo ----------
let ant=0,npaso=0;
function andar(dt){if(!caminando)return;const c=caminando,dx=c.x-E.x,dy=c.y-E.y,d=Math.hypot(dx,dy),v=dt*(c.corre?.13:.062);if(Math.abs(dx)>1)E.dir=dx>0?1:-1;if(d<=v){E.x=c.x;E.y=c.y;caminando=null;c.fin?.();return}E.x+=dx/d*v;E.y+=dy/d*v;const n=Math.floor(reloj/(c.corre?180:300));if(n!==npaso){npaso=n;Sonido.fx('paso')}}
function cuadro(ahora){const real=Math.min(250,ahora-ant),dt=Math.min(60,real);ant=ahora;if(congelado()){requestAnimationFrame(cuadro);return}
  reloj+=real;const t=reloj;for(const a of alarmas.filter(a=>a.fin<=t)){cancelar(a);a.f()}g.limpiar();
  if(modo==='titulo'&&presenta!==null){if(t-presenta>J.duraPresentacion)saltear();else J.dibujarPresentacion(g,t-presenta)}else if(modo==='titulo')J.dibujarTitulo(g,t,t-corte);else if(modo==='creditos')J.dibujarCreditos(g,t-corte);
  else{const s=sala();andar(dt);if(t-ultimo>400){ultimo=t;guardar()}const k=E.sala+JSON.stringify(E.marcas);if(k!==claveFondo){claveFondo=k;fondo=new Pincel(ancho());s.fondo(fondo,j)}
    g.ox=seguirlo(dt);g.x.save();g.x.translate(-g.ox,0);g.pegar(fondo);s.vivo?.(g,t,j);
    const l=Object.entries(s.gente||{}).filter(([,q])=>!q.si||q.si(j)).map(([id,q])=>({id,...q}));if(!s.sinTuky?.(j)){l.push({id:E.quien,x:E.x,y:E.y,dir:E.dir});for(const q of E.grupo||[])if(E.otros[q]?.sala===E.sala)l.push({...E.otros[q],id:q})}l.sort((a,b)=>a.y-b.y);
    for(const q of l){const p=Dibujo.figura(q.id,{t,habla:habla?.quien===q.id&&Math.floor(t/110)%3>0,anda:q.id===E.quien?!!caminando:!!q.anda,corre:q.id===E.quien?!!caminando?.corre:!!q.corre,tentado:q.tentado,codea:q.codea,j});
      // escala: [ancho, alto], para el que está lejos o agachado. marco: el hueco por el que se lo ve
      const poner=()=>q.escala?g.parar(p,q.x,q.y,(q.dir??1)<0,...q.escala):g.pegar(p,q.x-Dibujo.PX,q.y-Dibujo.PY,(q.dir??1)<0);if(q.marco)g.porEl(q.marco,poner);else poner()}
    s.encima?.(g,t,j);g.x.restore();g.ox=0;if(cerca)cerca(g,t-corte);
    if(flash>0){g.x.globalAlpha=flash%4<2?.35:.1;g.r(0,0,320,160,'#dfe6ff');g.x.globalAlpha=1;flash--}if(habla)ubicarVoz()}
  cx.drawImage(g.c,0,0);requestAnimationFrame(cuadro)}

const seguir=async d=>{J.alSeguir?.(d);E=d;if(E.fin){modo='creditos';corte=reloj;pintarInv();Sonido.ambiente({musica:'calle'});vista();return}modo='juego';pintarInv();Sonido.ambiente(val(sala().ambiente)||{});vista();await correr(async()=>{await sala().alEntrar?.(j)})};
J.arrancar=()=>{const g0=leer();$('seguir').hidden=!g0;$('no-guarda').hidden=sePuedeGuardar();const be=$('empezar');if(g0)be.textContent='Empezar de cero';
  be.onclick=()=>{if(leer()&&!be.dataset.ok){be.dataset.ok=1;be.textContent='¿Borrar la partida?';setTimeout(()=>{delete be.dataset.ok;be.textContent='Empezar de cero'},3000);return}Sonido.prender();if(!navigator.webdriver)Pantalla.entrar();borrarPartida();E=nuevo();pintarInv();$('titulo').hidden=true;correr(async()=>{await J.intro(j);vista()})};$('seguir').onclick=()=>{Sonido.prender();if(!navigator.webdriver)Pantalla.entrar();seguir(leer())};
  if(J.dibujarPresentacion&&(!navigator.webdriver||location.hash==='#presentacion'))presenta=0;
  vista();requestAnimationFrame(cuadro);
  const h=window.claude?.hot;h?.snapshot?.(()=>enPartida()?E:null);const vuelve=d=>{d=completar(d);if(d)seguir(d)};h?.ready?h.ready(vuelve):vuelve(h?.data)};
J._=()=>({cam,voz:$('voz').hidden?'':$('voz').textContent,pausa,menu,reloj,E,ocupado,modo,avanzar:!!avanzar});
window.Juego=J;
}
