// Los que hablan. dibujar(p, {t, habla, anda, j}) pinta mirando a la derecha.
// El (0,0) está entre los pies y para arriba es negativo: una cabeza anda por y = -55.
// Dibujo de historieta: manchas de borde curvo, colores planos y una sola sombra, del lado de atrás.
{
const LINEA='#241436';
// ---------- la corrida ----------
// Cuatro cuadros, bien exagerados: vuela con las piernas abiertas, cae y se aplasta, vuela al revés, cae.
let cuadro=null;
const ZANCADA=[{r:[7,-.62],p:[15,-7],g:-.5},{r:[4,-.5],p:[1,0],g:0},{r:[-3,-.42],p:[-14,-11],g:1.1},{r:[9,-.66],p:[1,-10],g:.5}];
const correr=(p,{t,corre},f)=>{if(!corre)return f();cuadro=Math.floor(t/90)%4;const vuela=cuadro%2===0,x=p.x;
  if(!vuela)for(const[a,b,r]of[[-19,-2.4,3.4],[-25,-4.4,2.6],[-30,-7.4,1.6]])p.e(a,b,r,r*.85,'#e8dcf4');
  x.save();x.translate(0,vuela?-5:0);x.rotate(vuela?.2:.13);x.scale(vuela?.96:1.08,vuela?1.03:.9);try{f()}finally{x.restore();cuadro=null}
  if(vuela)for(const[a,b]of[[-15,-66],[-20,-58]])p.f([[a,b,1],[a-4.4,b-1],[a-4,b+2.4]],'#a8e4ff')};
const piernasCorriendo=(p,{alto,sep=3.4,g=5.6,c,s,pie='#fff',pieS='#b9bdd6',largo=9,media,corto=0,suela,bota})=>{const k=alto/24;
  for(const lado of[1,-1]){const z=ZANCADA[(cuadro+(lado>0?2:0))%4],x0=lado*sep*.6,kx=x0+z.r[0]*k,ky=alto*z.r[1],x1=x0+z.p[0]*k,y1=z.p[1]*k,col=lado>0?s:c,tx=x1-Math.sin(z.g)*2,ty=y1-3-corto*.6;
    if(media)p.v([[(kx+x1)/2,(ky+y1-3)/2],[x1,y1-2.5]],g*.62,media);p.v([[x0,-alto],[kx,ky],[tx,ty]],g,col);if(bota)p.v([[(kx+x1)/2,(ky+y1-3)/2],[x1,y1-3]],g*1.16,lado>0?pieS:pie);
    p.x.save();p.x.translate(x1,y1);p.x.rotate(z.g);zapato(p,0,0,lado>0?pieS:pie,pieS,{largo,suela});p.x.restore()}};
// los brazos: unos reman y otros van para arriba, a los gritos
const brazoCorriendo=(h,adelante,panico)=>{const k=[1,0,-1,0][cuadro]*(adelante?-1:1);
  if(panico){const l=adelante?-1:1,w=cuadro%2?3:-3;return[[h[0]+l*6,h[1]-4],[h[0]+l*7+w,h[1]-15-(cuadro%2?2:0)]]}
  return k>0?[[h[0]+6,h[1]+5],[h[0]+13,h[1]-1]]:k<0?[[h[0]-8,h[1]+3.4],[h[0]-9,h[1]+11.6]]:[[h[0]-3,h[1]+7],[h[0]+5,h[1]+7]]};
const ciclo=(t,anda,ms=85)=>cuadro!==null?cuadro/4*Math.PI*2:anda?Math.floor(t/ms)%8/8*Math.PI*2:null;
// ---------- piezas ----------
const zapato=(p,x,y,c,s,{largo=9,suela}={})=>{const k=largo/9;p.fs([[x-3,y-3.5],[x+1,y-4.6],[x+3.5*k,y-3.6],[x+7*k,y-2.6],[x+8.6*k,y-.8],[x+8*k,y,1],[x-3.2,y,1]],c,s,.6,-1);if(suela)p.v([[x-2.8,y-.4],[x+7.8*k,y-.4]],1,suela)};
// piernas: cadera a la altura alto, separación sep, grosor g
const piernas=(p,f,o)=>{if(cuadro!==null)return piernasCorriendo(p,o);const{alto,sep=3.4,g=5.6,c,s,pie='#fff',pieS='#b9bdd6',largo=9,media,corto=0,suela,paso=8,bota}=o;
  for(const lado of[1,-1]){const F=f===null?null:f+(lado>0?0:Math.PI),dx=F===null?(lado>0?1.4:-1.4):Math.sin(F)*paso,ly=F===null?0:Math.max(0,Math.cos(F))*3.4,x0=lado*sep*.75,x1=lado*sep+dx,y1=-ly;
    const kx=(x0+x1)/2+(F===null?.3:1.6+ly*.5),ky=-alto*.5-ly*.3,col=lado>0?s:c;
    if(media)p.v([[(kx+x1)/2,(ky+y1-3)/2],[x1,y1-2.5]],g*.62,media);
    p.v([[x0,-alto],[kx,ky],[x1-(corto?.2:0),y1-Math.max(3,g/2)-corto]],g,col);if(lado<0)p.v([[x0+1,-alto],[kx+1,ky],[x1+.8,y1-4-corto]],g*.28,aclarar(col,.16));
    if(bota)p.v([[(kx+x1)/2,(ky+y1-3)/2],[x1,y1-3]],g*1.16,lado>0?pieS:pie);
    zapato(p,x1,y1,lado>0?pieS:pie,pieS,{largo,suela})}};
const aclarar=(c,k)=>{const v=Dibujo.rgb(c).map(n=>Math.round(k>0?n+(255-n)*k:n*(1+k)));return`rgb(${v})`};
// filo: color de la sombrita que lo separa del cuerpo.
// brazo: del hombro a la mano, pasando por el codo. manga: hasta dónde llega la tela (1 = entera)
const brazo=(p,h,c,m,{g=4.4,tela,piel,manga=1,puno,filo,panico})=>{if(cuadro!==null)[c,m]=brazoCorriendo(h,!!filo,panico);if(filo){p.v([[h[0]+.7,h[1]+2.4],[c[0]+.7,c[1]+.3],[m[0]+.7,m[1]]],manga<1?g*.72+1.2:g+1.2,filo)}if(manga<1)p.v([h,c,m],g*.72,piel);p.v(manga<1?[h,[h[0]+(c[0]-h[0])*manga*1.5,h[1]+(c[1]-h[1])*manga*1.5]]:[h,c,[c[0]+(m[0]-c[0])*.82,c[1]+(m[1]-c[1])*.82]],g,tela);
  if(puno){const q=[c[0]+(m[0]-c[0])*.8,c[1]+(m[1]-c[1])*.8];p.e(...q,g*.52,g*.52,puno)}p.e(m[0],m[1],2.5,2.7,piel);p.v([[m[0]+.6,m[1]-.6],[m[0]+2.4,m[1]-1.4]],1.5,piel)};
// ojo grande de historieta. parp: 0 abierto, 1 cerrado
const ojo=(p,x,y,rx,ry,iris,{parp=0,piel,mira=.8,pup=1}={})=>{p.e(x,y,rx,ry,'#fffdf2');if(iris)p.e(x+mira,y+.3,1.5*pup,1.7*pup,iris);p.e(x+mira+.2,y+.3,.85*pup,1*pup,'#150c20');
  if(parp>0){const o=[[x-rx-.4,y-ry-.5,1],[x+rx+.4,y-ry-.5,1],[x+rx+.4,y-ry+2*ry*parp],[x-rx-.4,y-ry+2*ry*parp]];p.x.save();p.x.beginPath();p.x.ellipse(x,y,rx+.3,ry+.3,0,0,7);p.x.clip();p.poli(o,piel);p.v([[x-rx,y-ry+2*ry*parp],[x+rx,y-ry+2*ry*parp]],.7,LINEA);p.x.restore()}};
const guino=(t,k=0)=>(t+k*777)%(3300+k*310)<130;
const boca=(p,x,y,habla,{w=4,c='#7c2438',labio}={})=>{if(habla){p.f([[x-w/2,y-.8],[x+w/2,y-1.4],[x+w/2-.4,y+1.8],[x-w/2+1,y+2]],c);p.v([[x-w/2+.8,y-.6],[x+w/2-.8,y-1]],.9,'#fffdf2')}else p.v([[x-w/2,y],[x,y+.6],[x+w/2,y-.7]],labio?1.4:.9,labio||c)};
// la cabeza se inclina apenas al hablar
const cabeza=(p,x,y,{t,habla},f)=>{p.x.save();p.x.translate(x,y);if(habla)p.x.rotate(Math.sin(t/170)*.05);f();p.x.restore()};
window.Cuerpo={LINEA,correr,ciclo,zapato,piernas,brazo,ojo,guino,boca,cabeza,aclarar};

// ---------- Tuky: alto, puro cuello, bigotazo y remolino ----------
Juego.personaje('tuky',{nombre:'Tuky',color:'#ffd98a',alto:79,dibujar(p,{t,habla,anda,j}){
  const f=ciclo(t,anda,95),b=f===null?(Math.sin(t/650)>.4?.5:0):Math.abs(Math.sin(f))*1.6,Y=-b,sw=f===null?0:Math.sin(f)*5;
  const pi='#f6bd8c',ps='#d18a6a',sa='#b5682f',ss='#7d3d33',sl='#d98c45',pe='#4a2430';
  // brazo de atrás
  brazo(p,[5,-43+Y],[8-sw*.5,-34+Y],[8-sw,-25+Y],{tela:ss,piel:ps,panico:true});
  piernas(p,f,{alto:29,sep:3,g:5.4,c:'#5868a8',s:'#3c4580',pie:'#5a3040',pieS:'#3a1e34',largo:12,media:'#f4f0e0',corto:4,paso:9});
  // cuello largo, camisa y corbata
  p.v([[0,-42+Y],[2,-52+Y]],4.6,ps);p.e(3.6,-48+Y,1,1.3,'#e8a57c');
  p.fs([[-5.5,-45+Y],[0,-47+Y],[5.5,-45+Y],[7.5,-37+Y],[8,-22+Y,1],[-8.5,-21+Y,1],[-8,-34+Y]],sa,ss,2.6,-.4);
  p.f([[0,-47+Y,1],[5.4,-45.6+Y,1],[6.6,-35+Y,1],[4.6,-31+Y,1]],'#fdf6e0');p.f([[3,-45.5+Y,1],[4.8,-45.5+Y,1],[6.2,-35+Y],[5.6,-30+Y,1],[4,-34+Y]],'#d8324a');
  p.v([[-.6,-46.6+Y],[1.4,-38+Y],[4.8,-30+Y]],1.7,sl);p.e(4.6,-27+Y,.8,.8,'#ffd45c');p.v([[-4,-27+Y],[-.6,-26.6+Y]],1,ss);
  cabeza(p,2,-50+Y,{t,habla},()=>{
    // cara: pera al revés, con poca pera
    p.e(-6.2,-10,2.2,3,ps);
    p.fs([[-5.5,-4],[-7,-11],[-7,-18],[-3,-22],[3,-22],[6.6,-18],[6.4,-11],[7,-6],[5,-.6],[1,.8],[-3,-.6]],pi,ps,2.4,-.6);
    // pelo
    p.f([[-7.4,-9.5,1],[-8.4,-15],[-7,-20.5],[-2,-23.4],[4,-23],[7,-19.6,1],[2,-20.6],[-2,-19.4],[-4,-16],[-4.8,-10,1]],pe);p.v([[-3,-22],[-5.4,-25.4],[-3.4,-28],[-.4,-26.6]],1.7,pe);p.v([[-1,-22.4],[0,-25],[2.4,-25.6]],1.2,pe);p.v([[-5.6,-19],[-1,-21.8],[3,-21.6]],.8,'#7d4448');
    // anteojos: el vidrio de adelante se sale de la cara
    const ab=guino(t)?1:.12;for(const[x,r]of[[8,3.4],[1.4,4.1]]){p.e(x,-13.6,r+.8,r+1,LINEA);ojo(p,x,-13.6,r,r+.2,null,{parp:ab,piel:pi,mira:x>5?.6:1.2,pup:1.2})}p.v([[-3.2,-14],[-6,-13]],1,LINEA);
    p.v([[-1.6,-19.6],[1.6,-20.4],[4,-19.4]],1.2,pe);p.v([[6.6,-19.2],[8.6,-19.4],[10.2,-18.4]],1.2,pe);
    // boca, bigote y nariz
    if(habla)p.e(6.4,-2.6,2.6,1.9,'#7c2438');else p.v([[4,-2.6],[7.4,-2.8]],.9,ps);
    p.f([[-.6,-3.4],[1.6,-7],[6,-8.4],[10.4,-7.4],[13.2,-3.8],[10,-4.6],[7,-3.8],[3.6,-3.2]],pe);p.v([[2.4,-5.6],[6,-6.8],[9.6,-6]],.9,'#7d4448');
    p.fs([[5,-12],[8,-12.4],[12.4,-9.4],[11.6,-6.8],[8,-6.6],[5.6,-8]],pi,ps,.7,-1)});
  // brazo de adelante
  const m={tela:sa,piel:pi,puno:'#fdf6e0',filo:'#5c2838',panico:true},luz=cuadro===null&&j?.marca('entrada.luz'),h=[-5.4,-42+Y];
  if(luz){p.v([[9,-34+Y],[15,-35+Y]],3,'#ffd23c');p.v([[15.4,-37.6+Y],[15.4,-32.6+Y]],2,'#fffbd0');brazo(p,h,[-3,-32+Y],[8,-33+Y],m)}
  else if(habla&&Math.floor(t/420)%2)brazo(p,h,[-6,-32+Y],[4,-37+Y],m);
  else brazo(p,h,[-8.4+sw*.4,-33+Y],[-6+sw*1.2,-23+Y],m);
  if(cuadro===null)p.e(-7.4+(luz?3.6:sw*.4),-33+Y,1.7,2.2,'#e0a860')}});

// ---------- Elisa: piloto, anteojos negros y botas ----------
Juego.personaje('elisa',{nombre:'Elisa',color:'#ff9fa8',alto:62,dibujar(p,{t,habla,anda}){
  const f=ciclo(t,anda),b=f===null?(Math.sin(t/700)>.4?.4:0):Math.abs(Math.sin(f)),Y=-b;
  const pi='#d99566',ps='#a8604c',pe='#2a1430',pl='#6a3a78',ta='#f0d490',ts='#b98a58',ro='#d8324a',gesto=habla&&Math.floor(t/500)%2;
  if(gesto)brazo(p,[4,-37+Y],[10,-33+Y],[14,-40+Y],{tela:ts,piel:pi,g:3.8});
  piernas(p,f,{alto:22,sep:2.6,g:4.4,c:pi,s:ps,pie:'#a83248',pieS:'#6a1c3c',largo:8,paso:6,bota:f!==null});
  if(f===null)for(const[x,c]of[[4,'#6a1c3c'],[-4,'#a83248']])p.f([[x-2.6,-12,1],[x+2.6,-12,1],[x+2.2,-2],[x-2.4,-2]],c);
  p.v([[0,-38+Y],[.6,-44+Y]],3.4,ps);
  // piloto acampanado
  p.fs([[-5,-39.4+Y],[0,-41+Y],[5,-39.4+Y],[5,-33+Y],[4.2,-28+Y],[6.4,-22+Y],[8.6,-14.6+Y,1],[0,-13.4+Y],[-8.8,-14.6+Y,1],[-6,-22+Y],[-4.8,-28+Y],[-5.6,-34+Y]],ta,ts,2.2,-.3);
  p.v([[2.6,-27+Y],[3.6,-15+Y]],.8,ts);p.v([[-4.6,-28+Y],[0,-27.2+Y],[4.4,-28+Y]],2.6,'#8a2c48');p.e(2.6,-27.6+Y,1.5,1.5,'#ffd45c');
  p.f([[-2.4,-41.4+Y],[1.4,-42.4+Y],[4.6,-41+Y],[4,-37+Y],[2,-34+Y,1],[-1.4,-38+Y]],ro);p.v([[2,-37+Y],[-1,-31+Y]],1.8,ro);
  if(gesto)brazo(p,[-4.4,-37.4+Y],[-8,-30+Y],[-4.6,-25+Y],{tela:ta,piel:pi,g:3.8,filo:'#94643c'});
  else if(f!==null)brazo(p,[-4.4,-37.4+Y],[-6,-31+Y],[-5+Math.sin(f)*4,-23+Y],{tela:ta,piel:pi,g:3.8,filo:'#94643c'});
  else{brazo(p,[4.4,-37.4+Y],[7,-31.6+Y],[-1,-32+Y],{tela:ts,piel:ps,g:3.6});brazo(p,[-4.6,-37.4+Y],[-6.4,-30.6+Y],[4.6,-33+Y],{tela:ta,piel:pi,g:3.8,filo:'#94643c'})}
  cabeza(p,.6,-42.6+Y,{t,habla},()=>{
    p.f([[-5,-1],[-8.6,-4],[-9,-11],[-6,-17],[0,-19],[5.4,-17],[7,-12],[4,-6],[-1,-2]],pe);
    p.fs([[-3.4,-4],[-4,-10],[-2,-14],[4,-14.4],[6.4,-10.6],[6.2,-6],[4.4,-1.8],[1.8,-.2],[-1.6,-1.6]],pi,ps,1.8,-.4);
    p.f([[-4.6,-2.6,1],[-6.6,-8],[-5,-15],[1,-17.6],[6.2,-15.4],[7.6,-11.6,1],[3,-13.8],[-.6,-12],[-2,-8]],pe);p.v([[-5.4,-12],[-2.6,-15.6],[1.4,-16.2]],1,pl);
    p.v([[5.8,-8],[7.6,-6.2],[5.8,-5.6]],1.6,pi);
    // anteojos de sol
    p.f([[-1.6,-11],[3.6,-10.8],[3.4,-7.4],[1,-6],[-1.4,-7.6]],'#120a1c');p.f([[4.2,-10.8],[8,-10.8],[7.8,-7.6],[6,-6.4],[4.4,-7.6]],'#120a1c');p.v([[-3.6,-10.6],[7.6,-10.4]],1,'#120a1c');p.v([[-.2,-9.8],[1.2,-8.4]],.9,'#a09cf0');p.v([[5.2,-9.8],[6.2,-8.6]],.9,'#a09cf0');
    if(habla)p.e(4,-2.9,1.9,1.5,'#7c1430');p.f([[2,-3.4],[3.6,-4.4],[4.4,-4],[5.2,-4.4],[6.4,-3.4],[4.2,habla?-3.2:-2]],'#ee2c50');p.e(-3.4,-4.4,1,1.2,'#ffd45c')})}});

// ---------- los alumnos ----------
// Los alumnos, en orden. El final y los créditos se acomodan solos a esta lista.
// Para sumar uno: agregarlo acá, dibujarlo abajo con pibe() y nombrarlo en los textos.
Juego.alumnos=[['cieri','Cieri'],['santamaria','Santamaría'],['larralde','Larralde'],['torriani','Torriani'],['fridel','Fridel'],['marquevichi','Marquevichi']];
const APODOS={cieri:'Lean',santamaria:'Bato',larralde:'Larry',torriani:'Trobi',fridel:'Marquitos',marquevichi:'Pablo'};
// Uniforme de camisa celeste y pantalón gris.
// largo: de la cadera a los pies. torso: de la cadera al hombro. ancho: hombros. panza: cuánto se infla abajo.
// tentado: se aguanta la risa. Le tiemblan los hombros, aprieta los ojos y, según quién, se tapa la boca o infla los cachetes.
// codea: le da un codazo al que tiene atrás.
// mano: dónde sostiene la linterna. atras y adelante: el pelo, antes y después de la cara. ropa: lo que lleva encima de la camisa.
const pibe=(n,color,d)=>{const {largo=24,torso=16,ancho=5.6,panza=0,piel='#f6bd94',sombra='#cf8470',iris='#6a3a1c',cara,ojos=[0,5.4,-10.6,2.5],nariz=0,ceja='#3a2030',parp=.1,pupila=1,k=0,brazos=3.8,abierto=0,panico=false,atras,adelante,ropa}=d;
Juego.personaje(n,{nombre:n,apodo:APODOS[n],color,alto:largo+torso+24,mano:[8,-largo-torso+11.5],dibujar(p,{t,habla,anda,tentado,codea,j}){
  // la risa viene de a ratos: r es cuánto se le escapa
  const r1=Math.max(0,Math.sin(t/420+k*1.7)+(tentado||0)*.25-.25),r=tentado?(.2+.8*r1)*(.45+tentado*.25):0,tapa=tentado&&k%2===1;if(tentado)p.x.translate(Math.sin(t/28+k)*.5*r,0);
  const f=ciclo(t,anda),b=tentado?-r*.8+Math.abs(Math.sin(t/55+k))*1.7*r:f===null?(Math.sin(t/620+k)>.4?.5:0):Math.abs(Math.sin(f))*1.3,H=-largo-torso-b,C=-largo,sw=f===null?0:Math.sin(f)*5,A=ancho,B=A+panza;
  const ca='#6cb4f4',cs='#3f74c4',m={tela:ca,piel,manga:.5,g:brazos+1,filo:'#2c58a8',panico};
  brazo(p,[A-.8,H+3],[A+2-sw*.3,H+9],[A+1.6-sw,H+17],{...m,tela:cs,piel:sombra,filo:null});
  piernas(p,f,{alto:largo,sep:A*.52,g:A+.2,c:'#75789c',s:'#4e4c78',pie:'#fdfaf0',pieS:'#b4b4d4',largo:9,suela:'#e0506a'});
  p.v([[0,H+2],[1,H-4]],4,sombra);
  p.fs([[-A,H+1.6],[0,H-.4],[A,H+1.6],[A+.6,H+7],[B,C-3],[B-.4,C+(abierto?3:1),1],[1,C+(abierto?4.4:1.4),abierto],[-B+.4,C+(abierto?2:1),1],[-B-.2,C-3],[-A-.8,H+7]],ca,cs,2,-.3);
  p.f([[-1,H-.4,1],[4,H-.2,1],[2.4,H+4.6,1]],piel);p.v([[-1.6,H],[.2,H+3.4],[2.2,H+4]],1.2,'#b8e0ff');p.v([[4.6,H+.2],[4,H+3],[2.6,H+4]],1.2,'#b8e0ff');p.v([[2.6,H+5],[2.6+panza*.4,C]],.7,cs);
  ropa?.(p,H,C,A,B);
  cabeza(p,1,H,{t,habla},()=>{p.x.scale(1.13,1.1);
    atras?.(p);p.e(-5.4,-8,1.8,2.4,sombra);p.fs(cara,piel,sombra,2.2,-.5);
    const[x1,x2,y,r]=ojos,cierra=tentado&&r1>.35,q=guino(t,k)&&!tentado?1:parp;ojo(p,x2,y,r*.84,r*1.12,iris,{parp:q,piel,mira:.6,pup:pupila});ojo(p,x1,y,r,r*1.16,iris,{parp:q,piel,mira:.9,pup:pupila});
    p.v([[x1-r+.2,y-r-1.6],[x1+1,y-r-2.4]],1.2,ceja);p.v([[x2-1,y-r-2.3],[x2+r-.4,y-r-1.8]],1.2,ceja);
    if(tentado){if(cierra)for(const[x,q]of[[x2,r*.84],[x1,r]]){p.e(x,y,q+.5,q*1.16+.5,piel);p.v([[x-q,y+1],[x,y-1.4],[x+q,y+1]],1.2,'#1a1030')}p.e(-.8,-5,2,1.5,'#f0806c');if(!tapa)p.v([[.4,-4.4],[1.6,-2.4-r*.6],[4,-1.8-r*.8],[6,-3.8]],1.3,'#7c2438')}else boca(p,3.6,-3.6,habla,{w:4.6});
    p.fs([[3.4,-9.4],[4.8,-9.6],[7+nariz,-7],[6+nariz,-5.2],[3.4,-5.6]],piel,sombra,.4,-.8);
    adelante?.(p)});
  const h=[-A+.4,H+3];
  if(codea)brazo(p,h,[-A-7,H+7],[-A+2.4,H+11],m);else if(tapa)brazo(p,h,[-A+1,H+11.5],[5,H-3],m);else
  if(cuadro===null&&j?.todos?.includes(n))brazo(p,h,[-A+.6,H+12.4],[7,H+11.5+b],m);else
  if(habla&&Math.floor(t/460)%2)brazo(p,h,[-A-2.4,H+10],[-A+5,H+9],m);else brazo(p,h,[-A-2.2+sw*.3,H+9.6],[-A-1.4+sw,H+17.6],m)}})};
// Lean: el más alto, cara larga, rubio hasta los hombros, ojos celestes.
pibe('cieri','#9fe0ff',{largo:28,torso:17,ancho:5.4,iris:'#2f9cf0',k:1,ceja:'#a87420',cara:[[-4.6,-4],[-5.4,-10],[-4,-17],[1,-19],[6,-17],[6.4,-10],[5.8,-3],[3,.4],[-.6,.2]],ojos:[.2,5.4,-11,2.4],nariz:.6,
  atras:p=>p.fs([[-7,-14],[-3,-20.4],[3,-21],[7,-17],[5,-8],[6,1],[2,2.6],[-4,3.4],[-9,2.4],[-8,-4]],'#f0bc3c','#b87828',1.6,-.4),
  adelante:p=>{p.f([[-7,3,1],[-8.6,-3],[-7.2,-13],[-4,-19.6],[1,-21.6],[6.6,-19],[8,-13.4,1],[4.6,-17],[1.4,-17.4],[-2.4,-13],[-3.4,-6],[-3,2.6,1]],'#f8cc4c');p.v([[-6,0],[-5.8,-10],[-1.6,-18.4]],1.1,'#fff0a0');p.v([[-4,1],[-4.2,-8]],.8,'#b87828');p.v([[1,-20],[5,-18.4]],1,'#fff0a0')}});
// Bato: morocho, despeinado, párpados a media asta y la camisa afuera.
pibe('santamaria','#b8f08c',{largo:24,torso:16.5,ancho:5.4,piel:'#eeb084',sombra:'#b87460',k:2,parp:.36,abierto:1,ceja:'#24122e',cara:[[-4.4,-3],[-5.4,-9],[-4.4,-15],[1,-17],[6,-15],[6.6,-9],[5.6,-3],[2.6,0],[-1.4,-.4]],ojos:[.2,5.5,-9.8,2.5],nariz:1,
  atras:p=>p.f([[-8,-1],[-9,-8],[-7,-15],[0,-19],[6,-16],[0,-6],[-3,0]],'#24122e'),
  adelante:p=>{p.f([[-7.4,0,1],[-8.8,-5],[-8,-13],[-10.4,-16,1],[-6.4,-17.4],[-6,-21.4,1],[-2,-19.6],[1,-22.6,1],[3,-19.6],[8,-20.4,1],[7.4,-16.4],[9,-12.6,1],[5.6,-14],[4.4,-12.4,1],[2.4,-14.6],[.2,-12,1],[-1.4,-14],[-3.4,-9],[-4,-1,1]],'#34183e');p.v([[-6.4,-9],[-5,-15],[-1,-18]],1,'#74488c');p.v([[1.6,-18.4],[4.6,-17.4]],1,'#74488c')},
  ropa:(p,H,C)=>{p.f([[-3,C+1],[1,C+2],[2,C+5.6],[-2,C+5]],'#8cc8fc')}});
// Larry: flaco, morocho, una montaña de rulos y ojos celestes.
pibe('larralde','#ffc36b',{largo:26,torso:16,ancho:4.6,brazos:3.2,piel:'#f2b488',sombra:'#c07c68',iris:'#2f9cf0',k:3,ceja:'#3a1c2c',pupila:.95,cara:[[-4,-4],[-4.6,-9],[-3.6,-15],[1,-16.6],[5.4,-15],[5.8,-9],[4.8,-3],[2.4,.6],[-.6,.2]],ojos:[.2,5.2,-9.8,2.7],nariz:1.6,
  atras:p=>{for(const[x,y,r]of[[-6,-7,3],[-7.6,-12,3.6],[-5,-17.6,4],[0,-20.6,4.2],[5,-18.6,3.6]])p.e(x,y,r,r,'#4a2234')},
  adelante:p=>{for(const[x,y,r]of[[-5.4,-9.6,2.4],[-5.8,-13.6,2.8],[-3,-16.4,3],[.8,-17.8,2.9],[4.4,-16.6,2.5],[7,-15,1.9]]){p.e(x,y,r,r,'#5c2c3c');p.x.lineWidth=.9;p.x.strokeStyle='#96546a';p.x.beginPath();p.x.arc(x,y,r*.55,2.6,5.6);p.x.stroke()}for(const[x,y]of[[-8.4,-14],[-5,-20],[0,-22.6],[5.4,-20.4]]){p.x.strokeStyle='#96546a';p.x.beginPath();p.x.arc(x,y,1.5,2.6,5.6);p.x.stroke()}}});
// Trobi: alto y corpulento, mandíbula cuadrada, rubio de pelo cortito y chaleco de taller.
pibe('torriani','#e6a8ff',{largo:23.5,torso:18,ancho:8.4,panza:1.9,brazos:5.3,piel:'#f4b88c',sombra:'#c67c68',k:4,ceja:'#8a5424',cara:[[-5.4,-2.6],[-5.8,-9],[-5,-14.6],[1,-16],[6.4,-14.6],[7,-9],[7.6,-3],[5,.6],[-2.4,.8]],ojos:[.4,6,-9.4,2.3],nariz:.8,
  atras:p=>p.f([[-6.2,-6],[-7,-11],[-5.4,-16],[-1,-14],[-3,-6]],'#a86c28'),
  adelante:p=>{p.fs([[-5.8,-7,1],[-7.2,-11],[-6.8,-16],[-3.6,-18.8],[1.4,-19.6],[6,-18.4],[8,-15],[7.6,-12.6,1],[5.6,-14.2],[1,-14.8],[-2.6,-13.8],[-4,-11],[-4.2,-7,1]],'#d8a03c','#a86c28',.9,-.9);for(const[x,y]of[[-3.4,-16.6],[0,-17.8],[3.6,-17.4]])p.v([[x,y],[x+1,y+1.6]],.8,'#f8d078');p.v([[-2,-1],[2,.2],[5.4,-1]],.8,'#c67c68')},
  ropa:(p,H,C,A,B)=>{p.fs([[-A,H+1.4],[-2.2,H],[-.6,H+6],[-.6,C+1,1],[-B-.4,C+1,1],[-A-1,H+8]],'#4c5cb4','#30347c',2,0);p.fs([[A,H+1.4],[4.8,H+.4],[4.6,H+7],[5,C+1,1],[B,C+1,1],[A+.8,H+8]],'#5c70cc','#30347c',.6,0);p.v([[-5.4,C-4],[-2.4,C-4]],1,'#30347c');p.v([[-5,H+8],[-3,H+8]],1.4,'#ffd45c')}});
// Marquitos: cara redonda, rubio claro de pelo corto y auriculares al cuello.
pibe('fridel','#ff9a7a',{panico:true,largo:23,torso:16.5,ancho:6.2,panza:.9,brazos:4.2,piel:'#fdd2b4',sombra:'#e09a8c',iris:'#38b0a0',k:5,ceja:'#c89430',pupila:1.05,cara:[[-6,-4.6],[-6.6,-10],[-4,-15.6],[1,-17],[6,-15.4],[7.6,-9.6],[7,-3.6],[3.6,.2],[-2.4,.2]],ojos:[.2,5.8,-9.8,2.7],nariz:0,
  atras:p=>p.f([[-7,-6],[-7.6,-12],[-4,-17],[0,-14],[-3,-6]],'#e0b04c'),
  adelante:p=>{p.fs([[-6.6,-7,1],[-7.8,-13],[-5.6,-17],[-4.4,-20,1],[-2.4,-18],[-.4,-21,1],[1.4,-18.4],[4,-20.4,1],[5,-17.6],[8,-17.4,1],[7.4,-13,1],[3,-14.8],[-2,-14],[-4.4,-11],[-4.8,-7,1]],'#fce484','#e0a840',.9,-.9);p.e(-1.6,-5.4,1.5,1,'#ffb0a0');p.e(-6.6,-1.4,2.6,3.2,'#c02048');p.e(-6,-1.6,1.9,2.6,'#ff5060');p.v([[-5.6,.8],[0,3],[6.6,1]],1.8,'#38345c');p.e(7.4,-.4,1.8,2.8,'#c02048')}});
// Pablo: rubio con raya al costado y jopo, ojos celestes. El buzo verde sobre los hombros es inventado.
pibe('marquevichi','#8fe8c8',{largo:23,torso:15.5,ancho:5,brazos:3.6,piel:'#f8c49c',sombra:'#cc8874',iris:'#2f9cf0',k:6,ceja:'#a06c20',cara:[[-4.6,-4],[-5.6,-10],[-4.6,-16],[1,-17.6],[6,-16],[6.6,-10],[5,-3],[2.4,.6],[-1.4,-.2]],ojos:[.2,5.8,-9.8,2.3],nariz:.9,
  atras:p=>p.f([[-6.4,-4],[-7,-11],[-4,-16],[0,-13],[-3,-5]],'#a86c28'),
  adelante:p=>{p.fs([[-5.8,-5.4,1],[-7.6,-11],[-6.6,-17],[-2.6,-20.4],[2,-19.4,1],[6.6,-20],[9,-16.4],[7.4,-13.2,1],[5,-15.8],[.6,-16.4],[-2.8,-13.8],[-4,-9],[-4,-5.4,1]],'#e8b040','#a86c28',1,-.7);p.v([[1.8,-19],[-1.4,-17],[-3.6,-13]],.9,'#ffe08c');p.v([[2.6,-18.4],[6,-18.4],[7.8,-16.6]],.9,'#ffe08c');},
  ropa:(p,H,C,A)=>{p.f([[-A-1,H+2],[0,H-1.2],[A+1,H+2],[A,H+5.4],[1.6,H+5],[-A-.8,H+6.6]],'#2c9c64');p.v([[-A,H+5.8],[0,H+4.4]],.9,'#186c54');p.v([[1,H+5],[-.4,H+12]],2.8,'#186c54');p.v([[2.4,H+5],[3.4,H+11.4]],2.8,'#38b878');p.v([[-A+.6,H+1.8],[0,H],[A-.4,H+1.8]],.9,'#7ce0a0')}});
}
