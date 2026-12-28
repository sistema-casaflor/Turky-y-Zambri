// Un acertijo en primer plano: cables, perillas y teclas que se tocan de cerca.
//   const r=await Mesa.abrir({titulo, estado, dibujar, zonas, tocar, texto})
//   estado    lo que cambia mientras se juega: {digitos:[0,0]}. No se guarda; lo que se logra se anota con j.marcar
//   dibujar   (g,t,e)=>…  la escena mide 320 × 160. Abajo, desde 126, va el texto
//   zonas     e=>[[id,'nombre',x,y,ancho,alto],…]  lo que se puede tocar
//   tocar     async (id,e,m)=>…  m.di('texto'), m.esperar(ms), m.fin(resultado)
// Devuelve lo que se pasó a m.fin, o null si se cerró con «Dejar».
{
const el=(t,c)=>{const e=document.createElement(t);if(c)e.className=c;return e};
const caja=el('div'),lienzo=el('div','lienzo'),capa=el('div','zonas'),pie=el('p'),titulo=el('b'),dejar=el('button','dejar');
caja.id='mesa';caja.hidden=true;caja.setAttribute('role','dialog');pie.setAttribute('aria-live','polite');dejar.type='button';dejar.textContent='Dejar';
caja.append(lienzo,capa,titulo,dejar,pie);document.getElementById('voz').before(caja);
let g=null,actual=null;

function zonas(){const a=actual,l=a.zonas(a.e),firma=JSON.stringify(l);if(firma===a.firma)return;a.firma=firma;
  const foco=document.activeElement?.dataset?.z;
  capa.replaceChildren(...l.map(([id,nombre,x,y,w,h])=>{const b=el('button');b.type='button';b.dataset.z=id;b.title=nombre;b.setAttribute('aria-label',nombre);
    Object.assign(b.style,{left:x/3.2+'%',top:y/1.6+'%',width:w/3.2+'%',height:h/1.6+'%'});b.onclick=()=>tocar(id);return b}));
  if(foco)capa.querySelector(`[data-z="${foco}"]`)?.focus({preventScroll:true})}
async function tocar(id){const a=actual;if(!a||a.ocupada)return;a.ocupada=true;caja.classList.add('espera');
  try{await a.tocar(id,a.e,a.m)}finally{a.ocupada=false;if(actual===a){caja.classList.remove('espera');zonas()}}}
function cuadro(){const a=actual;if(!a)return;const{reloj,pausa,menu}=Juego._();if(!pausa&&!menu){g.limpiar();a.dibujar(g,reloj,a.e)}requestAnimationFrame(cuadro)}
dejar.onclick=()=>{if(!actual?.ocupada)actual?.m.fin(null)};

window.Mesa={
  abrir(d){Juego.cortar();return new Promise(r=>{if(!g){g=new Dibujo.Pincel();lienzo.append(g.c)}
    const antes=document.activeElement;
    const a=actual={...d,e:d.estado||{},firma:'',ocupada:false,m:{di:t=>{pie.textContent=t},esperar:ms=>Juego.api.esperar(ms),
      fin:v=>{if(actual!==a)return;actual=null;caja.hidden=true;caja.classList.remove('espera');antes?.focus?.({preventScroll:true});r(v)}}};
    titulo.textContent=d.titulo;caja.setAttribute('aria-label',d.titulo);pie.textContent=d.texto||'';caja.hidden=false;zonas();cuadro();dejar.focus({preventScroll:true})})},
  // para las pruebas
  _:()=>actual&&{titulo:actual.titulo,e:actual.e,ocupada:actual.ocupada,texto:pie.textContent},
  // texto legible sobre el dibujo. Los números van en otra letra: en la del juego, el 2 y el 5 se confunden
  letra(g,t,x,y,tam,color='#fffae0',lado='center'){const c=g.x;c.font=/\d/.test(t)?`700 ${tam*.92}px Verdana,'DejaVu Sans',sans-serif`:`600 ${tam}px 'Pixelify Sans','Courier New',monospace`;c.textAlign=lado;c.textBaseline='middle';c.fillStyle=color;c.fillText(t,x,y)},
};
}
