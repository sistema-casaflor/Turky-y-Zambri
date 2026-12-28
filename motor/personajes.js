// Los que hablan. dibujar(p, {t, habla, anda, j}) pinta mirando a la derecha,
// en un lienzo de 48 x 64 con los pies en (24, 62).
{
const contorno=(p,c)=>{const im=p.x.getImageData(0,0,p.w,p.h),d=im.data,C=Dibujo.rgb(c),q=[];for(let y=0;y<p.h;y++)for(let x=0;x<p.w;x++){const i=(y*p.w+x)*4;if(d[i+3])continue;if([[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>{const X=x+a,Y=y+b;return X>=0&&Y>=0&&X<p.w&&Y<p.h&&d[(Y*p.w+X)*4+3]}))q.push(i)}for(const i of q){d[i]=C[0];d[i+1]=C[1];d[i+2]=C[2];d[i+3]=255}p.x.putImageData(im,0,0)};
Dibujo.contorno=contorno;

Juego.personaje('tuky',{nombre:'Tuky',color:'#ffd98a',alto:57,dibujar(p,{t,habla,anda,j}){
  const f=anda?Math.floor(t/120)%6:-1,b=f===1||f===4?1:0,A=[[0,0],[3,-3],[5,-2],[0,0],[-3,3],[-5,2]][f]||[0,0];
  const pt='#4a5470',ps='#333b55',sa='#9a6238',ss='#6f4226',sl='#c08650',pi='#e9b48b',pp='#c58a68',pe='#3a2620';
  // piernas: pantalón que le queda corto, medias blancas
  const pierna=(x,dx,c)=>{p.poli([[x,40-b],[x+5,40-b],[x+5+dx,56],[x+1+dx,56]],c);p.r(x+1+dx,55,3,4,'#e8e4d8');p.r(x+dx,59,7,3,'#2c1d1c');p.r(x+dx+1,59,4,1,'#5b3c34')};
  pierna(20,A[1],ps);pierna(23,A[0],pt);
  // saco de corderoy
  p.poli([[18,22-b],[29,22-b],[31,43-b],[17,43-b]],sa);p.r(17,30-b,3,13,ss);p.r(20,42-b,11,1,ss);
  p.poli([[24,21-b],[29,21-b],[28,33-b],[26,33-b]],'#e9e4d2');p.r(26,23-b,2,10,'#a8323a');p.r(27,32-b,2,2,'#7d2230');p.p(28,38-b,'#e8c65a');p.p(28,35-b,'#e8c65a');
  p.l(23,22-b,26,33-b,sl);p.l(29,22-b,29,42-b,sl);
  // brazo
  const linterna=j?.marca('entrada.luz');
  if(linterna){p.poli([[20,24-b],[24,24-b],[31,32-b],[30,35-b]],ss);p.r(30,31-b,4,3,pi);p.r(33,31-b,6,3,'#d8d24a');p.r(38,30-b,2,5,'#fff6c0')}
  else if(habla&&Math.floor(t/420)%2){p.poli([[20,24-b],[24,24-b],[31,30-b],[29,33-b]],ss);p.r(30,27-b,3,4,pi);p.p(32,26-b,pi)}
  else{const s=anda?Math.round(A[1]/2):0;p.poli([[20,24-b],[24,24-b],[24+s,38-b],[21+s,38-b]],ss);p.r(21+s,30-b,2,3,'#c79a62');p.r(21+s,38-b,3,3,pi)}
  // cuello, cabeza
  p.r(23,18-b,4,4,pp);
  p.r(20,6-b,10,13,pi);p.r(21,19-b,8,1,pi);p.r(20,8-b,2,10,pp);p.r(19,11-b,2,3,pi);p.p(20,12-b,pp);
  p.r(30,11-b,2,3,pi);p.p(32,12-b,pi);p.r(30,14-b,2,1,pp);
  // pelo con remolino
  p.r(20,4-b,10,3,pe);p.r(19,5-b,2,6,pe);p.r(21,3-b,6,1,pe);p.r(29,5-b,2,2,pe);p.l(22,3-b,20,0-b+1,pe);p.p(24,1-b,pe);p.r(23,4-b,4,1,'#6b4636');
  // anteojos y ojos
  p.r(24,9-b,3,4,'#f7f6ea');p.r(28,9-b,2,4,'#f7f6ea');p.r(21,10-b,3,1,'#1f1a24');p.r(24,8-b,7,1,'#1f1a24');p.r(27,9-b,1,3,'#1f1a24');
  if(t%3700>140){p.r(25,10-b,1,2,'#1f1a24');p.r(29,10-b,1,2,'#1f1a24')}else{p.r(24,11-b,3,1,pp);p.r(28,11-b,2,1,pp)}
  // bigotazo
  p.r(24,15-b,8,2,pe);p.r(23,16-b,2,2,pe);p.p(31,17-b,pe);p.r(26,15-b,3,1,'#6b4636');
  if(habla)p.r(26,17-b,4,2,'#5e1f26');else p.r(27,17-b,3,1,pp);
  contorno(p,'#0c0a18')}});

Juego.personaje('elisa',{nombre:'Elisa',color:'#ff9fa8',alto:49,dibujar(p,{t,habla}){
  const pi='#c98a62',ps='#a0633f',pe='#1d141c',pl='#46303c',ta='#d9c79c',ts='#ab9368',tl='#f0e3bf';
  // piernas y botas altas
  p.r(20,43,3,9,ps);p.r(26,43,3,9,pi);p.r(19,51,5,10,'#3b1c22');p.r(25,51,5,10,'#5c2a30');p.r(25,51,5,1,'#8a4548');p.r(19,51,5,1,'#54262c');p.r(20,61,5,1,'#160c12');p.r(25,61,6,1,'#160c12');
  // piloto con cinturón
  p.poli([[19,28],[29,28],[30,37],[31,46],[18,46],[19,37]],ta);p.r(18,40,3,6,ts);p.r(19,29,2,9,ts);p.l(28,38,29,45,tl);p.r(19,37,11,2,'#7b2a34');p.r(25,37,2,2,'#e8c65a');
  p.poli([[23,27],[28,27],[26,34]],'#a8323a');p.l(22,28,25,35,tl);
  // brazos: cruzados, o uno explicando
  if(habla&&Math.floor(t/500)%2){p.poli([[19,29],[23,29],[23,38],[20,38]],ts);p.poli([[26,31],[29,30],[35,27],[35,30],[29,35]],ta);p.r(35,25,3,4,pi)}
  else{p.poli([[19,29],[22,29],[24,34],[31,33],[31,36],[21,37]],ts);p.r(30,33,3,3,pi);p.r(21,33,8,2,ta)}
  // pelo corto, cara
  p.o(23,18,6,6,pe);p.r(17,18,5,7,pe);p.r(18,25,4,1,pe);p.r(18,17,1,6,pl);
  p.r(23,25,3,3,ps);p.r(22,17,7,8,pi);p.r(23,25,5,1,pi);p.p(29,21,pi);p.r(22,18,1,6,ps);
  p.r(20,13,8,4,pe);p.r(20,16,3,8,pe);p.r(27,15,2,2,pe);p.r(21,14,5,1,pl);
  // anteojos de sol
  p.r(23,18,7,1,'#0a0810');p.r(24,18,3,3,'#0a0810');p.r(28,18,2,3,'#0a0810');p.p(25,19,'#7f86c8');p.p(29,19,'#7f86c8');
  p.r(26,23,3,1,'#d1263c');if(habla)p.r(26,24,2,1,'#8a1626');p.p(21,23,'#e8c65a');
  contorno(p,'#0c0a18')}});

// Los alumnos, en orden. El final y los créditos se acomodan solos a esta lista.
// Para sumar uno: agregarlo acá, dibujarlo abajo con pibe() y nombrarlo en los textos.
Juego.alumnos=[['cieri','Cieri'],['santamaria','Santamaría'],['larralde','Larralde'],['torriani','Torriani'],['fridel','Fridel'],['marquevichi','Marquevichi']];
// Uniforme de camisa celeste y pantalón gris.
// Rasgos: h, cuánto más alto; ancho, cuánto más relleno; ojos, el color; extra, lo que cambia en cada uno.
const pibe=(n,color,rasgos)=>{const {h=0,ancho=0,pelo='#2a1c1c',piel='#e2a880',sombra='#b87e5c',ojos='#4a2c1a',camisa='#74a5dc',mangas=['#5c8bc8','#86b4e6'],extra}=rasgos;Juego.personaje(n,{nombre:n,color,alto:42+h,dibujar(p,{t,habla,anda}){
  const Y=22-h,w=ancho,f=anda?Math.floor(t/90)%4:-1,a=[4,0,-4,0][f]||0;
  const pierna=(x,d,c,z)=>{p.poli([[x,47],[x+5,47],[x+5+d,60],[x+d,60]],c);p.r(x+d-(z==='#e6e6e6'?1:0),60,6,2,z)};
  pierna(20,-a,'#4b5060','#e6e6e6');pierna(25,a,'#5c6274','#f4f4f4');
  p.poli([[19-w,Y+13],[30+w,Y+13],[31+w,49],[18-w,49]],camisa);p.r(18-w,Y+17,3,32-Y,'#5482bd');p.r(24,Y+13,3,2,piel);p.r(28+w,Y+18,1,30-Y,'#97c0ec');
  p.r(17-w,Y+14,3,14,mangas[0]);p.r(17-w-(a?1:0),Y+27,3,3,piel);p.r(29+w,Y+14,3,14,mangas[1]);p.r(29+w+(a?1:0),Y+27,3,3,piel);
  p.r(20,Y+3,10,9,piel);p.r(21,Y+12,8,1,piel);p.r(30,Y+7,1,2,piel);p.r(20,Y+5,2,6,sombra);if(w)p.r(22,Y+12,8,1,piel);
  p.r(20,Y,10,3,pelo);p.r(19,Y+1,2,7,pelo);
  for(const x of[23,27]){p.r(x,Y+5,3,2,'#f7f6ea');p.r(x+1,Y+5,1,2,ojos);p.r(x,Y+4,3,1,'#3a261c')}
  extra?.(p,Y,pelo,piel);p.r(25,Y+10,4,habla?2:1,'#7c2f35');contorno(p,'#0c0a18')}});Juego.personajes[n].apodo=APODOS[n]};
const APODOS={cieri:'Lean',santamaria:'Bato',larralde:'Larry',torriani:'Trobi',fridel:'Marquitos',marquevichi:'Pablo'};
const CELESTE='#2f8fe0';
// Lean: el más alto, rubio, pelo hasta los hombros.
pibe('cieri','#9fe0ff',{h:7,pelo:'#d9b04e',piel:'#ecbb94',ojos:CELESTE,extra:(p,Y,c)=>{p.r(18,Y+1,4,15,c);p.r(17,Y+8,2,7,c);p.r(20,Y-1,9,2,c);p.r(21,Y,6,1,'#f2d684');p.r(19,Y+4,1,11,'#b08a34');p.r(28,Y+1,3,2,c)}});
// Bato: morocho, pelo a medio crecer y camisa afuera.
pibe('santamaria','#b8f08c',{h:4,pelo:'#1c1418',piel:'#dba47c',sombra:'#ac7450',extra:(p,Y,c)=>{p.r(18,Y,4,11,c);p.r(17,Y+4,2,5,c);p.r(20,Y-1,10,3,c);p.l(21,Y-1,19,Y-3,c);p.l(25,Y-1,27,Y-3,c);p.p(30,Y-1,c);p.r(24,Y+2,2,2,c);p.r(28,Y+2,2,1,c);p.r(18,Y+11,1,2,c);p.r(22,49,5,3,'#74a5dc');p.r(28,48,3,2,'#86b4e6');p.r(24,Y+13,2,5,'#dba47c');p.p(27,Y+15,'#e9f2fb')}});
// Larry: alto, flaco, morocho, con rulos.
pibe('larralde','#ffc36b',{h:6,ancho:-1,pelo:'#2a1a18',piel:'#e6b088',ojos:CELESTE,extra:(p,Y,c)=>{for(const[x,y]of[[19,1],[21,-2],[25,-3],[29,-1],[18,5]])p.o(x,Y+y,2,2,c);p.p(21,Y-3,'#5a3a32');p.p(25,Y-4,'#5a3a32');p.p(28,Y-2,'#5a3a32');p.p(18,Y+1,'#5a3a32')}});
// Trobi: rubio oscuro de pelo corto, ojos marrones, gorra para atrás y chaleco de taller.
pibe('torriani','#e6a8ff',{h:4,ancho:2,pelo:'#b5873a',piel:'#e6b088',extra:(p,Y,c)=>{p.r(17,Y+14,6,33-Y+1,'#2f4270');p.r(28,Y+14,5,33-Y+1,'#3d5590');p.r(29,Y+19,3,1,'#e8c65a');p.r(19,Y-2,11,4,'#a8323a');p.r(15,Y+1,6,2,'#7d2230');p.r(21,Y-2,5,1,'#d25a50');p.r(27,Y+2,3,1,c)}});
// Marquitos: rubio claro de pelo corto. Auriculares al cuello.
pibe('fridel','#ff9a7a',{h:6,ancho:1,pelo:'#ecd07e',piel:'#f6d3b8',sombra:'#d2a184',ojos:'#4fa39a',extra:(p,Y,c)=>{p.r(20,Y-1,10,2,c);for(const x of[21,24,27])p.p(x,Y-2,c);p.r(21,Y,6,1,'#fff0b4');p.r(17,Y+11,15,2,'#2b2f42');p.r(15,Y+10,3,5,'#c23b3b');p.r(31,Y+10,3,5,'#c23b3b')}});
// Pablo: aspecto provisorio. Castaño con raya al costado, anteojos y buzo verde sobre los hombros.
pibe('marquevichi','#8fe8c8',{h:3,pelo:'#6a4028',piel:'#ecbe98',ojos:'#3a5a3a',extra:(p,Y,c)=>{p.r(19,Y-1,11,3,c);p.r(18,Y+1,3,8,c);p.r(27,Y+1,4,3,c);p.r(22,Y-2,7,1,c);p.l(22,Y-1,20,Y+2,'#a06a44');
  p.r(22,Y+4,5,1,'#1a1420');p.r(26,Y+4,5,1,'#1a1420');p.r(22,Y+5,1,2,'#1a1420');p.r(30,Y+5,1,2,'#1a1420');p.r(20,Y+5,2,1,'#1a1420');
  p.r(17,Y+12,15,5,'#3f8a5c');p.r(17,Y+12,15,1,'#63b080');p.r(22,Y+16,3,8,'#2f6e48');p.r(26,Y+16,3,7,'#3f8a5c')}});
}
