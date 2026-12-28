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
Juego.alumnos=[['cieri','Cieri'],['santamaria','Santamaría'],['larralde','Larralde'],['torriani','Torriani'],['fridel','Fridel']];
// Uniforme de camisa celeste y pantalón gris.
const pibe=(n,color,rasgos)=>Juego.personaje(n,{nombre:n,color,alto:44,dibujar(p,{t,habla}){
  const {h=0,pelo='#2a1c1c',piel='#e2a880',extra}=rasgos,Y=22-h;
  p.r(20,48,4,12,'#4b5060');p.r(25,48,4,12,'#5c6274');p.r(19,60,5,2,'#e6e6e6');p.r(25,60,6,2,'#f4f4f4');
  p.poli([[19,Y+13],[30,Y+13],[31,49],[18,49]],'#74a5dc');p.r(18,Y+17,3,32-Y+0,'#5482bd');p.r(24,Y+13,3,2,piel);p.r(28,Y+18,1,29-Y+1,'#97c0ec');
  p.r(17,Y+14,3,14,'#5c8bc8');p.r(17,Y+27,3,3,piel);p.r(29,Y+14,3,14,'#86b4e6');p.r(29,Y+27,3,3,piel);
  p.r(20,Y+3,10,9,piel);p.r(21,Y+12,8,1,piel);p.r(30,Y+7,1,2,piel);p.r(20,Y+5,2,6,'#b87e5c');
  p.r(20,Y,10,3,pelo);p.r(19,Y+1,2,7,pelo);p.r(25,Y+6,1,2,'#17121c');p.r(28,Y+6,1,2,'#17121c');
  extra?.(p,Y,pelo);p.r(25,Y+10,4,habla?2:1,'#7c2f35');contorno(p,'#0c0a18')}});
pibe('cieri','#9fe0ff',{h:3,pelo:'#3a261c',extra:(p,Y,c)=>{p.r(19,Y,3,14,c);p.r(22,Y+2,5,2,c)}});                       // pelo largo
pibe('santamaria','#b8f08c',{h:-3,piel:'#c98d62',pelo:'#17121c',extra:(p,Y,c)=>{for(const[x,y]of[[19,0],[22,-2],[26,-2],[29,0],[18,3],[30,2]])p.o(x,Y+y,2,2,c)}}); // rulos
pibe('larralde','#ffc36b',{h:6,pelo:'#6e4422',extra:(p,Y)=>{p.r(24,Y+5,3,1,'#222');p.r(28,Y+5,3,1,'#222');p.p(27,Y+6,'#222');p.r(24,Y+8,3,1,'#222');p.r(28,Y+8,2,1,'#222')}}); // el alto de anteojos
pibe('torriani','#e6a8ff',{h:0,pelo:'#a8323a',piel:'#efbd98',extra:(p,Y)=>{p.r(19,Y-2,11,4,'#a8323a');p.r(15,Y+1,6,2,'#7d2230');p.r(21,Y-2,5,1,'#d25a50')}});           // la gorra para atrás
pibe('fridel','#ff9a7a',{h:2,pelo:'#c9a24e',extra:(p,Y,c)=>{for(const x of[20,23,26,29])p.l(x,Y,x+1,Y-3,c);p.r(20,Y-1,10,2,c);p.r(22,Y,5,1,'#e8cb7c');p.r(18,Y+11,13,2,'#2b2f42');p.r(16,Y+10,3,5,'#c23b3b');p.r(30,Y+10,3,5,'#c23b3b')}}); // pelo parado y auriculares al cuello
}
