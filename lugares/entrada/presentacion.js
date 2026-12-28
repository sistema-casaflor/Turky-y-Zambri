// Lo que se ve al abrir el juego: el logo de Los Profetas de TecniMan y, después, el título con las letras torcidas.
// El logo es un muñeco hecho con las letras de la escuela técnica: la T son los brazos, la M las piernas y la cabeza, una lamparita.
{
const {azar,Pincel}=Dibujo,A=Arte,TINTA=A.TINTA;
const lim=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),paso=(t,a,b)=>lim((t-a)/(b-a)),frena=k=>1-(1-k)**3,rebota=k=>k>=1?1:1-Math.cos(k*Math.PI*2.6)*(1-k)**2;

// ---------- letras de trazo gordo, que se afinan y se tuercen ----------
// cada trazo: [puntos, ancho al empezar, ancho al terminar]. Miden 10 de alto, con la base en y = 10
const L={
  T:[12,[[[0,1.3],[6,.6],[12.4,1.7]],3.4,2.7],[[[6.4,1],[5.8,5],[6.6,10]],3.8,2.5]],
  U:[11,[[[1.6,.4],[1.5,5],[2.6,8.6],[5.6,9.4],[8.4,7.6],[9,4],[8.8,.2]],3.8,2.6]],
  K:[11,[[[2,0],[2.4,5],[1.6,10]],3.9,3],[[[9.6,.2],[6.6,3.4],[3.4,5.2]],2.6,3.2],[[[4.4,4.8],[7,7],[10.4,10]],2.6,3.8]],
  Y:[11,[[[.8,.2],[3,3.6],[5.8,5.4]],3.7,2.8],[[[10.6,-.2],[8,4.6],[5,10.2]],2.8,3.6]],
  Z:[11,[[[.8,1.4],[5,.9],[10,1.2]],3.2,2.8],[[[9.4,1.6],[5.6,5],[1.4,8.8]],2.8,3.4],[[[1,8.8],[6,8.6],[11,9.2]],3.3,2.7]],
  A:[11.4,[[[5.8,.4],[3.4,5],[.9,10]],2.8,3.7],[[[5.6,.2],[8.2,5],[10.6,10]],3.4,3.2],[[[3.2,6.8],[8.4,6.5]],2,1.8]],
  M:[14,[[[2.6,.4],[2.2,5],[1,10]],3.3,3.2],[[[2.8,.8],[5,4],[7,6.8]],3,2.2],[[[11.2,.2],[9.4,3.6],[7,6.8]],3,2.2],[[[11.2,.4],[12,5],[13,10]],3.3,3.7]],
  B:[10.6,[[[2,0],[2.2,5],[1.6,10]],3.7,3.7],[[[2.4,.9],[7.2,.7],[7.4,4],[3,4.9]],2.4,2.2],[[[3,5],[9,4.8],[9,9],[2.4,9.1]],2.4,3.1]],
  R:[11,[[[2.2,0],[2.4,5],[1.6,10]],3.8,3.2],[[[2.4,.9],[8.6,.6],[8.4,5],[3.2,5.4]],2.6,2.4],[[[5,5.2],[7.2,7.4],[10.6,10]],2.6,3.8]],
  I:[5,[[[2.4,0],[2.9,5],[2.2,10]],3.7,3.4]],
  y:[8.6,[[[1,3],[2.6,6],[4.6,7.4]],2.4,2],[[[8.2,2.8],[6.4,7],[3,11.4]],2,2.6]]};
const curva=(ps,n=9)=>{const o=[],P=i=>ps[lim(i,0,ps.length-1)];for(let i=0;i<ps.length-1;i++){const[a,b,c,d]=[P(i-1),P(i),P(i+1),P(i+2)];for(let k=0;k<n;k++){const t=k/n,f=q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t*t+(3*b[q]-a[q]-3*c[q]+d[q])*t**3);o.push([f(0),f(1)])}}o.push(ps.at(-1));return o};
// contorno de un trazo que cambia de ancho
const trazo=([ps,a,b],mas=0)=>{const c=curva(ps),n=c.length-1,I=[],D=[];c.forEach(([x,y],i)=>{const p=c[Math.max(0,i-1)],q=c[Math.min(n,i+1)],l=Math.hypot(q[0]-p[0],q[1]-p[1])||1,ux=(q[0]-p[0])/l,uy=(q[1]-p[1])/l,w=(a+(b-a)*i/n)/2+mas,e=i===0?-mas:i===n?mas:0;I.push([x-uy*w+ux*e,y+ux*w+uy*e]);D.unshift([x+uy*w+ux*e,y-ux*w+uy*e])});return[...I,...D]};
// dibuja una letra con su base en (x,y): k tamaño, giro y torcido
const letra=(g,l,x,y,k,giro,tor=0,c=['#ffd23c','#ff8a2c','#fff6b8'])=>{const[w,...t]=L[l],X=g.x;X.save();X.translate(x,y);X.rotate(giro);X.transform(1,0,tor,1,0,0);X.scale(k,k);X.translate(-w/2,-10);
  const pinta=(col,mas,dx=0,dy=0)=>{X.fillStyle=col;for(const s of t){X.beginPath();trazo(s,mas).forEach(([a,b],i)=>i?X.lineTo(a+dx,b+dy):X.moveTo(a+dx,b+dy));X.closePath();X.fill()}};
  pinta('#120828',.62,.5,.95);pinta('#8c1c50',.34,.3,.62);pinta(TINTA,.5);pinta(c[0],0);
  X.save();X.beginPath();for(const s of t){trazo(s).forEach(([a,b],i)=>i?X.lineTo(a,b):X.moveTo(a,b));X.closePath()}X.clip();X.fillStyle=c[1];X.beginPath();X.moveTo(-3,6.8);X.quadraticCurveTo(w/2,5,w+3,7.4);X.lineTo(w+3,14);X.lineTo(-3,14);X.fill();X.fillStyle=c[2];X.beginPath();X.moveTo(-3,-2);X.lineTo(w+3,-2);X.lineTo(w+3,.5);X.quadraticCurveTo(w/2,1.5,-3,.3);X.fill();X.restore();X.restore()};

// ---------- el título ----------
// letra, x, base, tamaño, giro, torcido
const TITULO=[['T',72,37,3.5,-.17,.1],['U',108,33,2.7,.08,-.12],['K',141,34,3,-.07,.14],['Y',176,33,2.9,.13,-.1],['y',207,32,2.1,-.14,0],
  ['Z',63,70,3.3,-.13,.16],['A',99,65,2.7,.07,-.1],['M',137,64,2.8,-.05,.1],['B',176,64.6,2.9,.09,-.12],['R',210,66,2.8,-.06,.14],['I',233,69,3.1,.17,-.1]];
A.letrasTitulo=(g,t)=>TITULO.forEach(([l,x,y,k,r,s],i)=>{const q=paso(t,i*85,i*85+620);if(q<=0)return;const b=rebota(q),v=Math.sin(t/900+i*1.3)*.012;
  g.x.globalAlpha=lim(q*4);letra(g,l,x,y+3.6-(1-b)*46,k*.95,r+(1-b)*.5*(i&1?1:-1)+v,s,i===4?['#5ce0c0','#2c9cb0','#d8fff0']:undefined);g.x.globalAlpha=1});

// ---------- el logo ----------
const DURA=6600;let P,R;
// pistas de plaqueta: arrancan en un borde y terminan en el muñeco
const PISTAS=[[[-4,30],[60,30],[84,54],[118,54]],[[-4,58],[40,58],[66,84],[112,84]],[[-4,112],[70,112],[86,96],[122,96]],[[324,22],[262,22],[232,52],[202,52]],[[324,70],[280,70],[262,88],[206,88]],[[324,104],[250,104],[236,96],[198,96]],[[92,-4],[92,20],[118,46]],[[236,-4],[236,14],[204,44]]];
const parte=(ps,k)=>{let l=0;const d=ps.slice(1).map((p,i)=>Math.hypot(p[0]-ps[i][0],p[1]-ps[i][1])),T=d.reduce((a,b)=>a+b)*k,o=[ps[0]];for(let i=0;i<d.length;i++){if(l+d[i]>=T){const f=(T-l)/d[i];o.push([ps[i][0]+(ps[i+1][0]-ps[i][0])*f,ps[i][1]+(ps[i+1][1]-ps[i][1])*f]);return o}l+=d[i];o.push(ps[i+1])}return o};
const recta=(g,ps,w,c)=>g.v(ps.map(p=>[p[0],p[1],1]),w,c);
const ORO=['#ffd84c','#e8903c','#fff8c8'];
Juego.dibujarPresentacion=(g,t)=>{
  if(!P){P=new Pincel();const q=P;R=azar(11);q.r(0,0,320,160,'#06121c');q.f([[60,-4,1],[260,-4,1],[300,60],[270,164,1],[50,164,1],[20,60]],'#0a2028');q.f([[100,-4,1],[220,-4,1],[250,70],[216,150],[104,150],[70,70]],'#0e2c34');for(let x=6;x<320;x+=10)for(let y=6;y<160;y+=10)q.e(x,y,.5,.5,'#184850')}
  g.pegar(P);const x=g.x,vivo=t>2900,lat=vivo?.75+.25*Math.sin(t/90):0;
  // las pistas avanzan solas, con la corriente adelante
  PISTAS.forEach((p,i)=>{const k=frena(paso(t,300+i*90,1700+i*90));if(k<=0)return;const s=parte(p,k),f=s.at(-1);recta(g,s,3.2,'#0c4038');recta(g,s,1.8,vivo?'#e8b84c':'#2c9c78');if(k<1){g.e(f[0],f[1],2.6,2.6,'#8cffd0');g.e(f[0],f[1],1.3,1.3,'#fff')}else{g.e(f[0],f[1],3,3,vivo?'#ffd84c':'#2c9c78');g.e(f[0],f[1],1.2,1.2,'#06121c')}
    if(vivo){const c=parte(p,((t+i*300)%1100)/1100).at(-1);g.e(c[0],c[1],1.6,1.6,'#fffbd0')}});
  if(vivo)g.luz(160,48,74,'#ffc45c',.34*lat,1,8);
  // la M sube, la T baja, y se sueldan
  const m=rebota(paso(t,1500,2150)),c=rebota(paso(t,1950,2600));
  if(t>1500)letra(g,'M',160,113+(1-m)*60,3.7,0,0,ORO);
  const yT=78-(1-c)*96;
  if(t>1950){letra(g,'T',160,yT+2,3.3,0,0,ORO);for(const s of[-1,1]){g.e(160+s*22,yT-27,4,4,TINTA);g.e(160+s*22,yT-27,3,3,'#ffd84c')}}
  if(t>2550&&t<2950){const r=azar(t/50|0);for(let i=0;i<12;i++){const a=r()*6.3,d=6+r()*20;g.v([[160+Math.cos(a)*4,78+Math.sin(a)*3],[160+Math.cos(a)*d,78+Math.sin(a)*d*.7]],.9,r()<.5?'#fff':'#ffd84c')}}
  // la cabeza: una lamparita que se prende
  const h=frena(paso(t,2350,2700));if(h>0){const y=yT-47+(1-h)*-30;if(vivo){g.x.globalAlpha=.25*lat;g.e(160,y,17,17,'#ffe98c');g.x.globalAlpha=1}
    A.pieza(g,[[155.4,y+9],[164.6,y+9],[164,y+16],[156,y+16]],'#a8b0d0',1.1);g.v([[156,y+11.4],[164,y+10.8]],.8,'#5c6488');g.v([[156,y+14],[164,y+13.4]],.8,'#5c6488');g.e(160,y,11,11.4,TINTA);g.e(160,y,9.8,10.2,vivo?'#fff2a0':'#50708c');g.e(156.6,y-4,2.6,3.4,vivo?'#fff':'#86a8c0',-.5);
    if(vivo){const p=t%2100<130;for(const s of[-1,1]){if(p)g.v([[160+s*3.8-2,y],[160+s*3.8+2,y]],1,TINTA);else{g.e(160+s*3.8,y,2.9,3.3,TINTA);g.e(160+s*3.8,y,2.2,2.6,'#fff');g.e(160+s*3.8+Math.sin(t/260)*.9,y+.2,1.1,1.3,TINTA)}}g.v([[155.6,y+5],[160,y+7.2],[164.6,y+4.8]],1.2,'#a83c40')}
    else g.v([[157,y+6],[158,y-1],[160,y+2],[162,y-1],[163,y+6]],.8,'#24384c')}
  // el arco entre las manos
  if(t>3000){const r=azar(t/60|0),n=11,ps=[];for(let i=0;i<=n;i++){const k=i/n;ps.push([138+44*k,yT-28-Math.sin(k*Math.PI)*38+(i&&i<n?(r()-.5)*7:0),1])}g.x.globalAlpha=.5;g.v(ps,3.4,'#4c8cff');g.x.globalAlpha=1;g.v(ps,1.3,'#dff4ff')}
  // el nombre, que se escribe como en una impresora
  const n1='LOS PROFETAS DE',n2='TECNIMAN',k1=lim((t-3300)/45|0,0,n1.length),k2=lim((t-4000)/80|0,0,n2.length);
  A.letras(g,n1.slice(0,k1),160-42,121,'#8ce8d0','#04181c');
  x.save();x.translate(160-67,131);x.scale(2.72,2.72);A.letras(g,n2.slice(0,k2),0,0,'#ffd84c','#7c1840');x.restore();
  if(t>2880&&t<3060){x.globalAlpha=1-(t-2880)/180;g.r(0,0,320,160,'#fff8d8');x.globalAlpha=1}
  const cierra=paso(t,DURA-450,DURA);if(cierra||t<250){x.globalAlpha=cierra||1-t/250;g.r(0,0,320,160,'#07050f');x.globalAlpha=1}};
Juego.duraPresentacion=DURA;
}
