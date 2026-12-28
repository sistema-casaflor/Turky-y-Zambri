// Las revistas «Hechos» de verdad, para abrir, pasar de página y leer con zoom.
//   await Hechos.leer(1)      abre la número 1 por la tapa y sigue cuando se cierra
//   await Hechos.leer(1, 2)   la abre en la página 2
// Va antes del motor en index.html: así, con una revista abierta, el teclado es de la revista.
{
const PAGINAS=4,ANCHO=1240,ALTO=1800,MAX=5;
const ruta=(n,p)=>`lugares/revistas/paginas/${n}-${p}.webp`;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
const boton=(c,t,titulo,f)=>{const b=el('button',c,t);b.type='button';b.setAttribute('aria-label',titulo);b.title=titulo;b.onclick=f;return b};

const caja=el('div'),mesa=el('div','mesa'),pliego=el('div','pliego'),barra=el('div','barra'),donde=el('p','donde');
caja.id='hechos';caja.hidden=true;caja.setAttribute('role','dialog');caja.setAttribute('aria-modal','true');donde.setAttribute('aria-live','polite');
const antes=boton('antes','‹','Página anterior',()=>pasar(-1)),sigue=boton('sigue','›','Página siguiente',()=>pasar(1)),
  menos=boton('menos','−','Alejar',()=>acercar(1/1.5)),mas=boton('mas','+','Acercar',()=>acercar(1.5)),cierra=boton('cierra','Cerrar','Cerrar la revista',()=>cerrar());
mesa.append(pliego);barra.append(antes,donde,sigue,menos,mas,cierra);caja.append(mesa,barra);document.body.append(caja);

let fin=null,numero=1,pagina=1,z=1,x=0,y=0,base=1,foco=null;
const abierta=()=>!!fin;
// En pantalla ancha, las del medio van juntas como en la revista abierta.
const doble=()=>mesa.clientWidth>mesa.clientHeight*1.1;
const vista=()=>doble()&&(pagina===2||pagina===3)?[2,3]:[pagina];

function pintar(){const v=vista();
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
function pasar(d){const v=vista(),p=d<0?v[0]-1:v.at(-1)+1;if(p<1||p>PAGINAS)return;pagina=p;x=y=8;pintar();window.Sonido?.fx?.('papel')}
function cerrar(){if(!fin)return;const f=fin;fin=null;caja.hidden=true;dedos.clear();document.querySelector('main').inert=false;foco?.focus?.();f()}

// ---------- mouse y dedos ----------
const dedos=new Map();let inicio=null,toque=0;
const lugar=e=>{const r=mesa.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
const centro=()=>{const[a,b]=[...dedos.values()];return[(a[0]+b[0])/2,(a[1]+b[1])/2,Math.hypot(a[0]-b[0],a[1]-b[1])||1]};
mesa.addEventListener('pointerdown',e=>{if(e.button)return;mesa.setPointerCapture(e.pointerId);const p=lugar(e);dedos.set(e.pointerId,p);inicio=dedos.size===1?{p,t:e.timeStamp,solo:true}:{...inicio,solo:false}});
mesa.addEventListener('pointermove',e=>{const a=dedos.get(e.pointerId);if(!a)return;const p=lugar(e);
  if(dedos.size===2){const[ax,ay,ad]=centro();dedos.set(e.pointerId,p);const[bx,by,bd]=centro();x+=bx-ax;y+=by-ay;acercar(bd/ad,bx,by);return}
  dedos.set(e.pointerId,p);if(z>1){x+=p[0]-a[0];y+=p[1]-a[1];ubicar()}});
const soltar=e=>{const p=dedos.get(e.pointerId);if(!p)return;dedos.delete(e.pointerId);if(dedos.size||!inicio?.solo||e.type!=='pointerup')return;
  const dx=p[0]-inicio.p[0],dy=p[1]-inicio.p[1];
  if(Math.hypot(dx,dy)<10){if(e.timeStamp-toque<350){toque=0;acercar(z>1?1/z:deLectura(),...p)}else toque=e.timeStamp}
  else if(z===1&&Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)pasar(dx<0?1:-1)};
mesa.addEventListener('pointerup',soltar);mesa.addEventListener('pointercancel',soltar);
mesa.addEventListener('wheel',e=>{e.preventDefault();acercar(Math.exp(-Math.max(-120,Math.min(120,e.deltaY))/(e.ctrlKey?100:400)),...lugar(e))},{passive:false});
new ResizeObserver(()=>{if(abierta())pintar()}).observe(mesa);

// ---------- teclado ----------
addEventListener('keydown',e=>{if(!abierta()||e.ctrlKey||e.metaKey||e.altKey)return;
  e.stopImmediatePropagation();const k=e.key,lejos=mesa.clientHeight*.8;
  if(k==='Tab'){const b=[...barra.querySelectorAll('button:not(:disabled)')],i=b.indexOf(document.activeElement);e.preventDefault();b[(i+(e.shiftKey?-1:1)+b.length)%b.length].focus();return}
  if(k==='Enter'||k===' '&&document.activeElement?.closest?.('#hechos button'))return;
  const f={Escape:cerrar,ArrowRight:()=>pasar(1),ArrowLeft:()=>pasar(-1),PageDown:()=>pasar(1),PageUp:()=>pasar(-1),ArrowDown:()=>{y-=60;ubicar()},ArrowUp:()=>{y+=60;ubicar()},' ':()=>{y-=lejos;ubicar()},'+':()=>acercar(1.5),'=':()=>acercar(1.5),'-':()=>acercar(1/1.5),'0':()=>acercar(1/z)}[k];
  if(f){e.preventDefault();if(k!=='Escape'||!e.repeat)f()}},true);

window.Hechos={ruta,
  leer(n,p=1){if(abierta())cerrar();numero=n;pagina=p;z=1;x=y=0;foco=document.activeElement;caja.hidden=false;caja.setAttribute('aria-label',`Revista Hechos número ${n}`);document.querySelector('main').inert=true;
    return new Promise(r=>{fin=r;pintar();window.Sonido?.fx?.('papel');cierra.focus({preventScroll:true})})},
  _:()=>({abierta:abierta(),numero,vista:vista(),z,x,y})};
}
