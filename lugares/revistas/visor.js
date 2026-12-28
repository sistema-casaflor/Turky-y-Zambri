// Las revistas «Hechos» de verdad, para abrir, pasar de página y leer con zoom.
//   await Hechos.leer(1)      abre la número 1 por la tapa y sigue cuando se cierra
//   await Hechos.leer(1, 2)   la abre en la página 2
// Se abre en letra grande, de a un artículo (los textos están en textos.js). El botón «Original» muestra la hoja escaneada, con zoom.
// Va antes del motor en index.html: así, con una revista abierta, el teclado es de la revista.
{
const PAGINAS=4,ANCHO=1240,ALTO=1800,MAX=5;
const ruta=(n,p)=>`lugares/revistas/paginas/${n}-${p}.webp`;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
const boton=(c,t,titulo,f)=>{const b=el('button',c,t);b.type='button';b.setAttribute('aria-label',titulo);b.title=titulo;b.onclick=f;return b};

const caja=el('div'),mesa=el('div','mesa'),pliego=el('div','pliego'),barra=el('div','barra'),donde=el('p','donde');
caja.id='hechos';caja.hidden=true;caja.setAttribute('role','dialog');caja.setAttribute('aria-modal','true');donde.setAttribute('aria-live','polite');
const antes=boton('antes','‹','Página anterior',()=>pasar(-1)),sigue=boton('sigue','›','Página siguiente',()=>pasar(1)),
  menos=boton('menos','−','Alejar',()=>tam(-1)),mas=boton('mas','+','Acercar',()=>tam(1)),otra=boton('otra','Original','Ver la hoja original',()=>cambiar()),cierra=boton('cierra','Cerrar','Cerrar la revista',()=>cerrar());
mesa.append(pliego);barra.append(antes,donde,sigue,menos,mas,otra,cierra);caja.append(mesa,barra);document.body.append(caja);

let modo='texto',hojas=[],hoja=0,letra=1,medida='';
let fin=null,numero=1,pagina=1,z=1,x=0,y=0,base=1,foco=null;
const abierta=()=>!!fin;
// En pantalla ancha, las del medio van juntas como en la revista abierta.
const doble=()=>mesa.clientWidth>mesa.clientHeight*1.1;
const vista=()=>doble()&&(pagina===2||pagina===3)?[2,3]:[pagina];

// ---------- letra grande ----------
// Reparte cada artículo en hojas según lo que entra en la pantalla: el tamaño de la letra manda.
const DIBUJOS={grafico:'<svg viewBox="0 0 300 118" role="img" aria-label="Una curva que sube y después baja en serrucho, con retrocesos en el tiempo"><g fill="none" stroke="#1c1830" stroke-width="2.4" stroke-linejoin="round"><path d="M20 104V8M14 98H232M226 93l8 5-8 5M15 15l5-8 5 8"/><path stroke="#1f6a48" stroke-width="3.4" d="M20 98C36 84 40 44 62 40H142L124 56H156L132 70H170L148 84H184L168 98"/><path stroke-dasharray="3 5" stroke-width="1.6" d="M122 34V98"/><path stroke="#b0243c" stroke-width="1.6" d="M206 34L152 58M212 38L166 72M218 40L180 86"/></g><g font-family="Georgia,serif" font-size="13" fill="#1c1830"><text x="240" y="102">tiempo</text><text x="196" y="16" fill="#b0243c" font-weight="bold">¡¡RETROCESOS</text><text x="196" y="30" fill="#b0243c" font-weight="bold">TEMPORALES!!</text></g></svg>',clave:'<div class="clave" role="img" aria-label="Un mensaje escrito con dibujitos: manos, velas, cruces y caritas"></div>'};
const bloque=x=>{const e=el(typeof x==='string'?'p':'div');if(typeof x==='string')e.innerHTML=x;else if(x.lapiz){e.className='lapiz';e.innerHTML=`<small>En el margen, en lápiz:</small> ${x.lapiz}`}else if(x.verso){e.className='verso';e.append(...x.verso.map(t=>el('span','',t)))}else{e.className='dibujo';e.innerHTML=DIBUJOS[x.dibujo]}return e};
function componer(){const W=mesa.clientWidth,H=mesa.clientHeight,k=[numero,W,H,letra].join();if(k===medida)return;medida=k;
  const donde=hojas[hoja],px=Math.max(21,Math.min(W/26,H/13,34))*letra;pliego.className='papel';pliego.dataset.v='';pliego.style.cssText=`font-size:${px}px`;hojas=[];
  const nueva=(a,i)=>{const h=el('div','hoja');if(i>=0)h.append(el('h2','',HechosTextos[numero][a][1]));pliego.replaceChildren(h);const o={a,pag:HechosTextos[numero][a][0],h};hojas.push(o);return h};
  // si algo no entra ni solo en una hoja (letra muy grande, pantalla baja), esa hoja va con letra apenas más chica
  const achicar=h=>{for(let q=px;!entra(h)&&q>12;)h.style.fontSize=(q*=.93)+'px'};
  const entra=h=>h.scrollHeight<=h.clientHeight+1;
  HechosTextos[numero].forEach(([,,...p],a)=>{let h=nueva(a,0);
    for(const x of p){let b=bloque(x);h.append(b);if(entra(h))continue;
      if(typeof x!=='string'){b.remove();if(h.children.length>1||!h.querySelector('h2'))h=nueva(a,-1);h.append(b);achicar(h);continue}
      // un párrafo largo se corta entre frases
      b.innerHTML='';let va='';for(const f of x.split(/(?<=[.,;:?!…»]) (?=[^<>]*(?:<[^/]|$))/)){b.innerHTML=va?va+' '+f:f;if(entra(h)||!va&&h.children.length===1&&!h.querySelector('h2'))va=b.innerHTML;
        else{if(va)b.innerHTML=va;else b.remove();h=nueva(a,-1);b=el('p');h.append(b);b.innerHTML=va=f;achicar(h)}}}});
  // si cambió el tamaño, sigue en el mismo artículo
  hoja=donde?Math.max(0,hojas.findIndex(o=>o.a===donde.a)):Math.max(0,hojas.findIndex(o=>o.pag>=pagina))}
function escribir(){componer();hoja=Math.min(hoja,hojas.length-1);const o=hojas[hoja];pagina=o.pag;pliego.replaceChildren(o.h);
  donde.innerHTML=`<i>N.º ${numero} · </i>${hoja+1} de ${hojas.length}`;antes.disabled=!hoja;sigue.disabled=hoja===hojas.length-1;menos.disabled=letra<=.8;mas.disabled=letra>=1.7}
const tam=d=>{if(modo!=='texto')return acercar(d>0?1.5:1/1.5);const n=Math.min(1.75,Math.max(.75,letra*(d>0?1.2:1/1.2)));if(Math.abs(n-letra)>.01){letra=n;escribir()}};
function cambiar(){modo=modo==='texto'?'hoja':'texto';medida='';hojas=[];z=1;x=y=0;pliego.dataset.v='';pliego.className='pliego';pliego.style.cssText='';pintar()}
function rotular(){const t=modo==='texto';caja.classList.toggle('texto',t);otra.textContent=t?'Original':'Letra grande';otra.title=t?'Ver la hoja original':'Leer en letra grande';otra.setAttribute('aria-label',otra.title);menos.textContent=t?'A−':'−';mas.textContent=t?'A+':'+';for(const[b,a,c]of[[menos,'Achicar la letra','Alejar'],[mas,'Agrandar la letra','Acercar']]){b.title=t?a:c;b.setAttribute('aria-label',b.title)}}

function pintar(){rotular();if(modo==='texto')return escribir();const v=vista();
  if(pliego.dataset.v!==numero+':'+v){pliego.dataset.v=numero+':'+v;pliego.replaceChildren(...v.map(p=>{const i=el('img');i.alt=`Hechos número ${numero}, página ${p}`;i.width=ANCHO;i.height=ALTO;i.draggable=false;i.src=ruta(numero,p);return i}));
    for(const p of[v[0]-1,v.at(-1)+1])if(p>0&&p<=PAGINAS)new Image().src=ruta(numero,p)}
  donde.textContent=`N.º ${numero} · `+(v.length>1?'págs. 2 y 3':v[0]===1?'tapa':v[0]===PAGINAS?'contratapa':'pág. '+v[0]);
  antes.disabled=v[0]===1;sigue.disabled=v.at(-1)===PAGINAS;ubicar()}
const ancho=()=>ANCHO*vista().length;
function ubicar(){const W=mesa.clientWidth,H=mesa.clientHeight,A=ancho();base=Math.min((W-16)/A,(H-16)/ALTO);
  const e=base*z,w=A*e,h=ALTO*e,borde=(v,t,m)=>t<=m?(m-t)/2:Math.min(8,Math.max(m-t-8,v));
  x=borde(x,w,W);y=borde(y,h,H);pliego.style.width=w+'px';pliego.style.height=h+'px';pliego.style.transform=`translate(${x}px,${y}px)`;
  menos.disabled=z<=1;mas.disabled=z>=MAX;mesa.classList.toggle('cerca',z>1)}
// Acerca o aleja sin mover el punto que se está mirando.
function acercar(f,cx=mesa.clientWidth/2,cy=mesa.clientHeight/2){const n=Math.min(MAX,Math.max(1,z*f)),k=n/z;x=cx-(cx-x)*k;y=cy-(cy-y)*k;z=n;ubicar()}
// Zoom de lectura: la hoja a todo el ancho o, si la pantalla es angosta, letra de tamaño cómodo.
const deLectura=()=>Math.min(MAX,Math.max(1.6,Math.min(1000,Math.max(mesa.clientWidth-16,740))*vista().length/(ancho()*base)));
function pasar(d){if(modo==='texto'){if(!hojas[hoja+d])return;hoja+=d;escribir();window.Sonido?.fx?.('papel');return}const v=vista(),p=d<0?v[0]-1:v.at(-1)+1;if(p<1||p>PAGINAS)return;pagina=p;x=y=8;pintar();window.Sonido?.fx?.('papel')}
function cerrar(){if(!fin)return;const f=fin;fin=null;caja.hidden=true;dedos.clear();document.querySelector('main').inert=false;foco?.focus?.();f()}

// ---------- mouse y dedos ----------
const dedos=new Map();let inicio=null,toque=0;const enTexto=()=>modo==='texto';
const lugar=e=>{const r=mesa.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
const centro=()=>{const[a,b]=[...dedos.values()];return[(a[0]+b[0])/2,(a[1]+b[1])/2,Math.hypot(a[0]-b[0],a[1]-b[1])||1]};
mesa.addEventListener('pointerdown',e=>{if(e.button)return;mesa.setPointerCapture(e.pointerId);const p=lugar(e);dedos.set(e.pointerId,p);inicio=dedos.size===1?{p,t:e.timeStamp,solo:true}:{...inicio,solo:false}});
mesa.addEventListener('pointermove',e=>{const a=dedos.get(e.pointerId);if(!a||enTexto())return;const p=lugar(e);
  if(dedos.size===2){const[ax,ay,ad]=centro();dedos.set(e.pointerId,p);const[bx,by,bd]=centro();x+=bx-ax;y+=by-ay;acercar(bd/ad,bx,by);return}
  dedos.set(e.pointerId,p);if(z>1){x+=p[0]-a[0];y+=p[1]-a[1];ubicar()}});
const soltar=e=>{const p=dedos.get(e.pointerId);if(!p)return;dedos.delete(e.pointerId);if(dedos.size||!inicio?.solo||e.type!=='pointerup')return;
  const dx=p[0]-inicio.p[0],dy=p[1]-inicio.p[1];
  if(enTexto()){if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)pasar(dx<0?1:-1);else if(Math.hypot(dx,dy)<10)pasar(p[0]<mesa.clientWidth*.35?-1:1);return}
  if(Math.hypot(dx,dy)<10){if(e.timeStamp-toque<350){toque=0;acercar(z>1?1/z:deLectura(),...p)}else toque=e.timeStamp}
  else if(z===1&&Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)pasar(dx<0?1:-1)};
mesa.addEventListener('pointerup',soltar);mesa.addEventListener('pointercancel',soltar);
mesa.addEventListener('wheel',e=>{e.preventDefault();if(enTexto())return;acercar(Math.exp(-Math.max(-120,Math.min(120,e.deltaY))/(e.ctrlKey?100:400)),...lugar(e))},{passive:false});
new ResizeObserver(()=>{if(abierta())pintar()}).observe(mesa);

// ---------- teclado ----------
addEventListener('keydown',e=>{if(!abierta()||e.ctrlKey||e.metaKey||e.altKey)return;
  e.stopImmediatePropagation();const k=e.key,lejos=mesa.clientHeight*.8;
  if(k==='Tab'){const b=[...barra.querySelectorAll('button:not(:disabled)')],i=b.indexOf(document.activeElement);e.preventDefault();b[(i+(e.shiftKey?-1:1)+b.length)%b.length].focus();return}
  if(k==='Enter'||k===' '&&document.activeElement?.closest?.('#hechos button'))return;
  const f={Escape:cerrar,ArrowRight:()=>pasar(1),ArrowLeft:()=>pasar(-1),PageDown:()=>pasar(1),PageUp:()=>pasar(-1),ArrowDown:()=>enTexto()?pasar(1):(y-=60,ubicar()),ArrowUp:()=>enTexto()?pasar(-1):(y+=60,ubicar()),' ':()=>enTexto()?pasar(1):(y-=lejos,ubicar()),'+':()=>tam(1),'=':()=>tam(1),'-':()=>tam(-1),'0':()=>{if(!enTexto())acercar(1/z)}}[k];
  if(f){e.preventDefault();if(k!=='Escape'||!e.repeat)f()}},true);

window.Hechos={ruta,
  leer(n,p=1){if(abierta())cerrar();numero=n;pagina=p;z=1;x=y=0;modo=window.HechosTextos?.[n]?'texto':'hoja';medida='';hojas=[];hoja=0;pliego.dataset.v='';pliego.className='pliego';pliego.style.cssText='';foco=document.activeElement;caja.hidden=false;caja.setAttribute('aria-label',`Revista Hechos número ${n}`);document.querySelector('main').inert=true;
    return new Promise(r=>{fin=r;pintar();window.Sonido?.fx?.('papel');cierra.focus({preventScroll:true})})},
  _:()=>({abierta:abierta(),numero,vista:vista(),z,x,y,modo,hoja,hojas:hojas.length,articulo:hojas[hoja]&&HechosTextos[numero][hojas[hoja].a][1]})};
}
