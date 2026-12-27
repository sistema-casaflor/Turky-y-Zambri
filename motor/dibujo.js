// Caja de herramientas de pixel art. Todo se dibuja en un lienzo de 320 x 160.
{
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const rgb=h=>{h=h.slice(1);if(h.length===3)h=[...h].map(c=>c+c).join('');const n=parseInt(h,16);return[n>>16,n>>8&255,n&255]};
const bay=(x,y)=>(BAYER[(y&3)*4+(x&3)]+.5)/16;

class Pincel{
  constructor(w=320,h=160){this.c=document.createElement('canvas');this.c.width=w;this.c.height=h;this.x=this.c.getContext('2d',{willReadFrequently:true});this.x.imageSmoothingEnabled=false;this.w=w;this.h=h}
  limpiar(){this.x.clearRect(0,0,this.w,this.h)}
  // rectángulo
  r(x,y,w,h,c){this.x.fillStyle=c;this.x.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));return this}
  // punto
  p(x,y,c){return this.r(x,y,1,1,c)}
  // línea sin suavizado
  l(x0,y0,x1,y1,c){x0|=0;y0|=0;x1|=0;y1|=0;const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy;this.x.fillStyle=c;for(;;){this.x.fillRect(x0,y0,1,1);if(x0===x1&&y0===y1)break;const d=2*e;if(d>=dy){e+=dy;x0+=sx}if(d<=dx){e+=dx;y0+=sy}}return this}
  // elipse rellena
  o(cx,cy,rx,ry,c){this.x.fillStyle=c;for(let y=-ry;y<=ry;y++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-(y*y)/((ry+.4)*(ry+.4)))));this.x.fillRect(Math.round(cx-w),Math.round(cy+y),w*2+1,1)}return this}
  // polígono relleno: [[x,y],...]
  poli(ps,c){this.x.fillStyle=c;const ys=ps.map(p=>p[1]),a=Math.floor(Math.min(...ys)),b=Math.ceil(Math.max(...ys));for(let y=a;y<b;y++){const xs=[];ps.forEach((p,i)=>{const q=ps[(i+1)%ps.length],Y=y+.5;if((p[1]<=Y)!==(q[1]<=Y))xs.push(p[0]+(Y-p[1])*(q[0]-p[0])/(q[1]-p[1]))});xs.sort((m,n)=>m-n);for(let i=0;i<xs.length;i+=2){const u=Math.round(xs[i]);this.x.fillRect(u,y,Math.round(xs[i+1])-u,1)}}return this}
  // degradé vertical con tramado
  grad(x,y,w,h,cs){const im=this.x.getImageData(x,y,w,h),d=im.data,C=cs.map(rgb),n=C.length-1;for(let j=0;j<h;j++){const f=j/Math.max(1,h-1)*n;for(let i=0;i<w;i++){const k=Math.min(n,Math.floor(f+bay(x+i,y+j))),q=(j*w+i)*4;d[q]=C[k][0];d[q+1]=C[k][1];d[q+2]=C[k][2];d[q+3]=255}}this.x.putImageData(im,x,y);return this}
  // luz tramada que se suma a lo ya dibujado
  luz(cx,cy,r,c,f=1,ay=1,pasos=7){const x0=Math.max(0,cx-r|0),y0=Math.max(0,cy-r*ay|0),x1=Math.min(this.w,cx+r|0),y1=Math.min(this.h,cy+r*ay|0),im=this.x.getImageData(x0,y0,x1-x0,y1-y0),d=im.data,C=rgb(c),w=x1-x0;for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const D=Math.hypot(x-cx,(y-cy)/ay)/r;if(D>=1)continue;const v=Math.floor((1-D)*(1-D)*f*pasos+bay(x,y))/pasos;if(v<=0)continue;const q=((y-y0)*w+x-x0)*4;if(!d[q+3])continue;for(let k=0;k<3;k++)d[q+k]=Math.min(255,d[q+k]+C[k]*v*(.35+d[q+k]/200))}this.x.putImageData(im,x0,y0);return this}
  // oscurece los bordes
  vineta(f=.5){const im=this.x.getImageData(0,0,this.w,this.h),d=im.data;for(let y=0;y<this.h;y++)for(let x=0;x<this.w;x++){const D=Math.hypot((x/this.w-.5)*1.5,(y/this.h-.5)*1.3),v=1-Math.floor(Math.max(0,D-.45)*f*2*8+bay(x,y))/8,q=(y*this.w+x)*4;for(let k=0;k<3;k++)d[q+k]*=v}this.x.putImageData(im,0,0);return this}
  pegar(p,x=0,y=0,espejo=false){if(!espejo)this.x.drawImage(p.c,Math.round(x),Math.round(y));else{this.x.save();this.x.translate(Math.round(x)+p.w,Math.round(y));this.x.scale(-1,1);this.x.drawImage(p.c,0,0);this.x.restore()}return this}
}
// azar repetible, para que el fondo salga siempre igual
const azar=s=>()=>((s=Math.imul(s^s>>>15,1|s)+0x6D2B79F5|0,(s^s>>>14)>>>0)/4294967296);
window.Dibujo={Pincel,azar,rgb,bay};
}
