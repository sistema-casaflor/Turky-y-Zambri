// Caja de herramientas para dibujar. La escena mide 320 x 160 puntos.
{
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const rgb=h=>{h=h.slice(1);if(h.length===3)h=[...h].map(c=>c+c).join('');const n=parseInt(h,16);return[n>>16,n>>8&255,n&255]};
const bay=(x,y)=>(BAYER[(y&3)*4+(x&3)]+.5)/16;

// Se dibuja en puntos de escena (320 x 160), pero cada punto tiene K x K puntitos reales: así las curvas salen redondas.
const K=2;
// curva suave que pasa por los puntos. [x,y,1] marca una esquina.
const curva=(x,ps,cerrada=true)=>{const n=ps.length,P=i=>cerrada?ps[(i+n)%n]:ps[Math.max(0,Math.min(n-1,i))];x.moveTo(ps[0][0],ps[0][1]);
  for(let i=0;i<(cerrada?n:n-1);i++){const a=P(i-1),b=P(i),c=P(i+1),d=P(i+2),u=b[2]?0:1/6,v=c[2]?0:1/6;x.bezierCurveTo(b[0]+(c[0]-a[0])*u,b[1]+(c[1]-a[1])*u,c[0]-(d[0]-b[0])*v,c[1]-(d[1]-b[1])*v,c[0],c[1])}if(cerrada)x.closePath()};
class Pincel{
  constructor(w=320,h=160){this.c=document.createElement('canvas');this.c.width=w*K;this.c.height=h*K;this.x=this.c.getContext('2d',{willReadFrequently:true});this.x.scale(K,K);this.x.lineCap=this.x.lineJoin='round';this.w=w;this.h=h;this.ox=0}   // ox: cuánto se corrió la cámara
  limpiar(){this.x.clearRect(0,0,this.w,this.h)}
  // rectángulo
  r(x,y,w,h,c){this.x.fillStyle=c;this.x.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));return this}
  // punto
  p(x,y,c){return this.r(x,y,1,1,c)}
  // línea derecha
  l(x0,y0,x1,y1,c,w=1){const x=this.x;x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(x0+.5,y0+.5);x.lineTo(x1+.5,y1+.5);x.stroke();return this}
  // elipse rellena
  o(cx,cy,rx,ry,c){return this.e(Math.round(cx)+.5,Math.round(cy)+.5,rx+.5,ry+.5,c)}
  // polígono relleno: [[x,y],...]
  poli(ps,c){const x=this.x;x.fillStyle=c;x.beginPath();ps.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.fill();return this}

  // ---------- trazo de historieta ----------
  // mancha de borde curvo que pasa por los puntos. [x,y,1] es una esquina
  f(ps,c){const x=this.x;x.fillStyle=c;x.beginPath();curva(x,ps);x.fill();return this}
  // lo mismo, con una sombra plana del lado contrario a la luz. dx,dy: cuánto se corre la parte iluminada
  fs(ps,c,sombra,dx=2,dy=-.5){const x=this.x;this.f(ps,sombra);x.save();x.beginPath();curva(x,ps);x.clip();x.translate(dx,dy);this.f(ps,c);x.restore();return this}
  // dibuja solo adentro de una mancha
  en(ps,f){const x=this.x;x.save();x.beginPath();curva(x,ps);x.clip();f(this);x.restore();return this}
  // trazo curvo de punta redonda: brazos, piernas, cables, pelos
  v(ps,w,c){const x=this.x;x.strokeStyle=c;x.lineWidth=w;x.beginPath();curva(x,ps,false);x.stroke();return this}
  // elipse sin redondear, inclinada si hace falta
  e(cx,cy,rx,ry,c,giro=0){const x=this.x;x.fillStyle=c;x.beginPath();x.ellipse(cx,cy,rx,ry,giro,0,7);x.fill();return this}

  // trabaja sobre los puntitos reales de un rectángulo
  puntos(x,y,w,h,f){x-=this.ox;const X=Math.max(0,Math.round(x*K)),Y=Math.max(0,Math.round(y*K)),W=Math.min(this.c.width,Math.round((x+w)*K))-X,H=Math.min(this.c.height,Math.round((y+h)*K))-Y;if(W<=0||H<=0)return this;const im=this.x.getImageData(X,Y,W,H);f(im.data,X,Y,W,H);this.x.putImageData(im,X,Y);return this}
  // degradé vertical con tramado
  grad(x,y,w,h,cs){const C=cs.map(rgb),n=C.length-1;return this.puntos(x,y,w,h,(d,X,Y,W,H)=>{for(let j=0;j<H;j++){const f=(Y+j-y*K)/Math.max(1,h*K-1)*n;for(let i=0;i<W;i++){const k=Math.min(n,Math.floor(f+bay(X+i,Y+j))),q=(j*W+i)*4;d[q]=C[k][0];d[q+1]=C[k][1];d[q+2]=C[k][2];d[q+3]=255}}})}
  // luz tramada que se suma a lo ya dibujado
  luz(cx,cy,r,c,f=1,ay=1,pasos=7){const C=rgb(c);return this.puntos(cx-r,cy-r*ay,2*r,2*r*ay,(d,X,Y,W,H)=>{const X0=cx-this.ox;for(let j=0;j<H;j++)for(let i=0;i<W;i++){const D=Math.hypot((X+i)/K-X0,((Y+j)/K-cy)/ay)/r;if(D>=1)continue;const v=Math.floor((1-D)*(1-D)*f*pasos+bay(X+i,Y+j))/pasos;if(v<=0)continue;const q=(j*W+i)*4;if(!d[q+3])continue;for(let k=0;k<3;k++)d[q+k]=Math.min(255,d[q+k]+C[k]*v*(.35+d[q+k]/200))}})}
  // oscurece los bordes
  vineta(f=.5){return this.puntos(0,0,this.w,this.h,(d,X,Y,W,H)=>{for(let y=0;y<H;y++)for(let x=0;x<W;x++){const D=Math.hypot((x/W-.5)*1.5,(y/H-.5)*1.3),v=1-Math.floor(Math.max(0,D-.45)*f*2*8+bay(x,y))/8,q=(y*W+x)*4;for(let k=0;k<3;k++)d[q+k]*=v}})}
  // bordes netos y contorno de medio punto, para que la figura se recorte del fondo
  contorno(c){const C=rgb(c);return this.puntos(0,0,this.w,this.h,(d,X,Y,W,H)=>{const n=W*H,lleno=new Uint8Array(n);for(let i=0;i<n;i++)lleno[i]=d[i*4+3]>110?1:0;
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,q=i*4;if(lleno[i]){d[q+3]=255;continue}if((x&&lleno[i-1])||(x<W-1&&lleno[i+1])||(y&&lleno[i-W])||(y<H-1&&lleno[i+W])){d[q]=C[0];d[q+1]=C[1];d[q+2]=C[2];d[q+3]=255}else d[q+3]=0}})}
  // lo que se ve por un hueco: marco es [x,y,ancho,alto]
  porEl(marco,f){const x=this.x;x.save();x.beginPath();x.rect(...marco);x.clip();f(this);x.restore();return this}
  // una figura parada en x,y, más chica o agachada
  parar(p,x,y,espejo,ex=1,ey=ex){const c=this.x;c.save();c.imageSmoothingEnabled=false;c.translate(x,y);c.scale(espejo?-ex:ex,ey);c.drawImage(p.c,-PX,-PY,p.w,p.h);c.restore();return this}
  pegar(p,x=0,y=0,espejo=false){const M=v=>Math.round(v*K)/K;this.x.imageSmoothingEnabled=false;if(!espejo)this.x.drawImage(p.c,M(x),M(y),p.w,p.h);else{this.x.save();this.x.translate(M(x)+p.w,M(y));this.x.scale(-1,1);this.x.drawImage(p.c,0,0,p.w,p.h);this.x.restore()}return this}
}
// La figura de un personaje, con los pies en (PX,PY) de su lienzo. Mira a la derecha. Con corre:true va corriendo.
const AN=88,AL=100,PX=44,PY=94;
const figura=(id,estado={})=>{const p=new Pincel(AN,AL);p.x.save();p.x.translate(PX,PY);const e={t:0,...estado};Cuerpo.correr(p,e,()=>Juego.personajes[id].dibujar(p,e));p.x.restore();return p.contorno('#1a1030')};
// azar repetible, para que el fondo salga siempre igual
const azar=s=>()=>((s=Math.imul(s^s>>>15,1|s)+0x6D2B79F5|0,(s^s>>>14)>>>0)/4294967296);
window.Dibujo={Pincel,azar,rgb,bay,K,figura,AN,AL,PX,PY};
}
