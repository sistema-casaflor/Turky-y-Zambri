// Dibujos de la entrada: la vereda de 9 de Julio y el hall.
// La fachada sigue fotos actuales. El hall es imaginado.
{
const {azar,Pincel}=Dibujo,A=window.Arte={};
const F={M:'10001 11011 10101 10001 10001',8:'01110 10001 01110 10001 01110',F:'11111 10000 11110 10000 10000',A:'01110 10001 11111 10001 10001',C:'01111 10000 10000 10000 01111',E:'11111 10000 11110 10000 11111',G:'01111 10000 10011 10001 01111',I:'111 010 010 010 111',J:'00111 00010 00010 10010 01100',L:'10000 10000 10000 10000 11111',N:'10001 11001 10101 10011 10001',O:'01110 10001 10001 10001 01110',P:'11110 10001 11110 10000 10000',Q:'01110 10001 10101 10010 01101',R:'11110 10001 11110 10010 10001',U:'10001 10001 10001 10001 01110',X:'10001 01010 00100 01010 10001',H:'10001 10001 11111 10001 10001',1:'010 110 010 010 111',2:'11110 00001 01110 10000 11111',3:'11110 00001 01110 00001 11110',T:'11111 00100 00100 00100 00100',S:'01111 10000 01110 00001 11110',D:'11110 10001 10001 10001 11110',B:'11110 10001 11110 10001 11110',V:'10001 10001 10001 01010 00100',0:'01110 10001 10001 10001 01110',4:'10010 10010 11111 00010 00010',5:'11111 10000 11110 00001 11110',6:'01110 10000 11110 10001 01110','=':'000 111 000 111 000',9:'01110 10001 01111 00001 01110',7:'11111 00010 00100 01000 01000'};
A.letras=(g,t,x,y,c,s)=>{for(const l of t){if(!F[l]){x+=4;continue}const f=F[l].split(' ');f.forEach((r,j)=>[...r].forEach((b,i)=>{if(b==='1'){if(s)g.p(x+i+1,y+j+1,s);g.p(x+i,y+j,c)}}));x+=f[0].length+1}return x};
// ventana con reja
const ventana=(g,x,y,w,h,luz,reja='v')=>{g.r(x-1,y-1,w+2,h+2,'#4b4258');g.r(x,y,w,h,luz?'#f3c566':'#141a36');if(!luz){g.poli([[x+w*.55,y],[x+w*.8,y],[x+w*.35,y+h],[x+w*.1,y+h]],'#1f2a52')}else g.r(x,y+h-3,w,3,'#c98838');g.r(x+w/2|0,y,1,h,'#8a90a8');for(let i=2;i<w;i+=3)g.r(x+i,y,1,h,luz?'#7d5630':'#5a6284');if(reja==='c')for(let j=3;j<h;j+=4)g.r(x,y+j,w,1,luz?'#7d5630':'#5a6284');g.r(x-2,y+h+1,w+4,2,'#a08a90');g.r(x-2,y+h+3,w+4,1,'#4b4258')};
// plátano: tronco manchado que se abre en dos
A.platano=(g,x,base,k,alto)=>{const R=azar(7),T='#7d7a72',S='#4c4a54',L='#aba68f';
  const rama=(x0,y0,x1,y1,w0,w1)=>{const n=Math.hypot(x1-x0,y1-y0)|0;for(let i=0;i<=n;i++){const f=i/n,w=w0+(w1-w0)*f,X=x0+(x1-x0)*f+Math.sin(f*7+x1)*1.3*k,Y=y0+(y1-y0)*f;g.r(X-w/2,Y,w,2,T);g.r(X-w/2,Y,Math.max(1,w*.35),2,S);if(w>2)g.r(X+w/2-1,Y,1,2,L);if(w>4&&R()<.35)g.r(X-w/2+R()*w*.8,Y,2*k+1,1+R()*2,R()<.5?'#b7ae8c':'#5c5a5c')}};
  const y1=base-alto*.36;g.o(x,base,9*k,2,'#15131f');rama(x,base,x-1,y1,13*k,11*k);rama(x-2*k,y1+3,x-17*k,base-alto*.72,8*k,5*k);rama(x+2*k,y1+3,x+15*k,base-alto*.75,8*k,5*k);
  rama(x-17*k,base-alto*.72,x-12*k,base-alto*1.05,5*k,3*k);rama(x-17*k,base-alto*.7,x-34*k,base-alto*.9,3*k,1);rama(x+15*k,base-alto*.75,x+10*k,base-alto*1.1,5*k,3*k);rama(x+15*k,base-alto*.75,x+36*k,base-alto*1,4*k,1);rama(x+9*k,base-alto*.6,x+30*k,base-alto*.68,2*k,1);rama(x-12*k,base-alto*.6,x-28*k,base-alto*.62,2*k,1);
  for(let i=0;i<46*k;i++){const a=R()*6.3,r=R();g.r(x+Math.cos(a)*38*k*r,base-alto*.95+Math.sin(a)*alto*.22*r,2,1,R()<.5?'#a86a2c':'#7a4a2a')}};
const puerta=(g,x,y,w,h,ab)=>{g.r(x,y,w,h,'#2d6a5c');g.r(x,y,1,h,'#5fa58c');g.r(x+w-1,y,1,h,'#173b3c');for(let j=0;j<3;j++){const a=y+3+j*((h-4)/3|0),k=((h-4)/3|0)-3;g.r(x+3,a,w-6,k,'#235548');g.r(x+3,a,w-6,1,'#173b3c');g.r(x+3,a+k-1,w-6,1,'#5fa58c')}};
const baldosas=(g,y0,y1,c1,c2,junta,vx=160)=>{g.grad(0,y0,320,y1-y0,[c1,c2]);for(let i=-26;i<=26;i++)g.l(vx+i*13,y0,vx+i*21,y1-1,junta);for(let y=y0,k=2;y<y1;y+=k,k+=1.1)g.r(0,y,320,1,junta)};
A.baldosas=baldosas;
A.escudo=(g,x,y)=>{g.poli([[x,y],[x+15,y],[x+15,y+9],[x+7.5,y+18],[x,y+9]],'#e8e8ee');g.poli([[x,y+4],[x+8,y+4],[x+8,y+18],[x,y+9]],'#4d86c4');g.r(x,y,15,4,'#c0392f');g.l(x+3,y+7,x+12,y+13,'#1b1b2a');g.l(x+12,y+7,x+3,y+13,'#1b1b2a')};

// ---------- la vereda ----------
A.calle=g=>{const R=azar(3);
  g.r(0,0,320,56,'#8f6f78');g.grad(0,0,320,56,['#6d5a78','#8b6c7a','#a07a7c']);
  for(let i=0;i<120;i++){const x=R()*320,y=R()*50;g.r(x,y,1+R()*5,1,R()<.5?'#7a6074':'#ab8684')}
  for(let i=0;i<14;i++)g.r(R()*320,18,1,4+R()*12,'#6a5570');
  g.r(0,14,320,2,'#b5908c');g.r(0,16,320,1,'#54466a');
  [[8],[42],[84],[118],[160],[196],[232],[276]].forEach(([x],i)=>{ventana(g,x,-8,26,18,0,'c');ventana(g,x,22,26,20,0,i%3?'v':'c')});
  [116,190,268].forEach(x=>{g.r(x-3,0,2,50,'#a88488');g.r(x-1,0,1,50,'#5d4c6c')});
  // planta baja celeste
  g.grad(0,56,320,62,['#7d8fb4','#6b7da6','#5a6a94']);for(let i=0;i<70;i++)g.r(R()*320,60+R()*56,2+R()*9,1,R()<.5?'#8b9cc0':'#50608a');g.r(0,112,320,6,'#48557c');
  // losa y cartel
  g.r(0,50,320,6,'#8d93a8');g.r(0,50,320,1,'#c0c4d2');g.r(0,56,320,3,'#363d60');
  // entrada
  g.r(40,60,78,58,'#28304e');g.r(40,60,78,1,'#1a203a');
  g.r(46,63,66,9,'#141a36');[57,80,101].forEach(x=>g.r(x,63,1,9,'#8a95b8'));g.r(46,72,66,2,'#97a5c6');
  puerta(g,46,74,14,42);puerta(g,98,74,14,42);
  puerta(g,66,74,13,42);puerta(g,79,74,13,42);g.r(76,96,2,4,'#e6c45c');g.r(81,96,2,4,'#e6c45c');
  [[40,6],[60,6],[92,6],[112,6]].forEach(([x,w])=>{g.r(x,60,w,57,'#93a4c8');g.r(x,60,1,57,'#b9c6e0');g.r(x+w-1,60,1,57,'#55638c')});
  g.r(36,116,86,3,'#30344e');g.r(36,116,86,1,'#70789a');
  // ventanas bajas
  [[130,30],[168,30],[228,30],[268,30]].forEach(([x,w])=>ventana(g,x,70,w,20,0));
  // afiche y teléfono público
  g.r(203,72,19,26,'#e9d77c');g.r(205,74,15,9,'#3f78b8');g.poli([[205,83],[210,76],[214,80],[217,77],[220,83]],'#f2f4fa');A.letras(g,'98',207,86,'#b02f35');g.r(206,93,13,1,'#6b5a30');g.r(206,95,10,1,'#6b5a30');
  g.r(16,66,17,24,'#1f3f7e');g.r(16,66,17,1,'#5b86cf');g.r(18,69,13,18,'#c9ced8');g.r(20,71,3,13,'#23232f');g.r(25,71,5,3,'#6d9a62');for(let j=0;j<3;j++)for(let i=0;i<3;i++)g.p(25+i*2,77+j*2,'#23232f');g.r(24,90,1,28,'#39405e');
  // vereda y calle
  baldosas(g,118,142,'#575873','#77748a','#494a64');g.r(0,142,320,2,'#a5a3b0');g.r(0,144,320,3,'#3b3a50');
  g.grad(0,147,320,13,['#22223a','#191930']);for(let i=0;i<60;i++)g.r(R()*320,148+R()*12,3+R()*5,1,'#2d2d48');
  // cantero, hojas, rejilla
  g.poli([[116,134],[150,134],[154,141],[112,141]],'#2e2430');A.platano(g,133,138,1,135);
  for(let i=0;i<45;i++)g.r(86+R()*110,126+R()*20,2,1,R()<.5?'#a8662c':'#6d4128');
  g.poli([[162,126],[182,126],[185,134],[161,134]],'#12121f');for(let i=0;i<6;i++)g.l(164+i*3.4,126,163+i*4,133,'#666a86');g.r(161,134,25,1,'#8d8fa6');
  // farol de sodio, a la izquierda, fuera de cuadro
  g.x.globalCompositeOperation='multiply';g.r(0,0,320,160,'#7f86bd');g.x.globalCompositeOperation='source-over';
  g.luz(30,58,130,'#ff9a3c',.8,1,14);g.luz(70,134,130,'#ff9a3c',.7,.3,12);g.luz(300,120,90,'#5068d0',.3,.8,8);g.vineta(.42);A.letras(g,'COLEGIO PARROQUIAL JUAN XXIII',151,43,'#dfe4f4','#1c1838')};
// el auto: un sedán cuadradito de la época
A.auto=(g,t,antena)=>{const x=222,y=118;g.o(x+46,y+30,50,3,'#0b0b18');
  const c='#a63a42',s='#6e2233',l='#d8706a';
  g.poli([[x,y+14],[x+20,y+12],[x+31,y+1],[x+64,y+1],[x+74,y+11],[x+92,y+12],[x+93,y+25],[x,y+26]],c);g.r(x+1,y+19,92,7,s);g.r(x+2,y+14,88,1,l);g.r(x+32,y+1,31,1,l);
  g.poli([[x+23,y+12],[x+33,y+3],[x+46,y+3],[x+46,y+12]],'#1b2546');g.poli([[x+49,y+3],[x+62,y+3],[x+70,y+12],[x+49,y+12]],'#1b2546');g.l(x+28,y+11,x+36,y+4,'#5a74b4');g.l(x+53,y+11,x+58,y+4,'#5a74b4');
  g.r(x+47,y+12,1,13,s);g.r(x+42,y+15,4,1,'#ddd');g.r(x+66,y+15,4,1,'#ddd');g.r(x-1,y+22,96,2,'#26222f');g.r(x,y+15,4,4,'#f6edc0');g.r(x+90,y+14,3,5,'#e0483a');
  for(const X of[x+17,x+76]){g.o(X,y+26,7,6,'#0e0c16');g.o(X,y+26,4,3,'#a8adbb');g.o(X,y+26,1,1,'#33364a')}
  if(antena)g.l(x+22,y+12,x+14,y-14,'#d5d9e6');if(antena==='radio'&&Math.floor(t/400)%2){g.r(x+36,y+8,3,2,'#8ff0a0')}};
const hojas=[...Array(6)].map((_,i)=>({x:90+i*37,f:i*1700}));
A.calleViva=(g,t)=>{// hojas que caen y alguien que pasa con una luz por el segundo piso
  for(const h of hojas){const k=(t+h.f)%9000/9000;g.r(h.x+Math.sin(k*14)*9-k*24,k*134,2,1,'#c07a34')}
  const k=t%15000;if(k<4200){const x=125+k/4200*150;[[118],[160],[196],[232],[276]].forEach(([w])=>{const a=Math.max(w,x-9),b=Math.min(w+26,x+9);if(b>a)for(let y=22;y<42;y++)for(let X=a|0;X<b;X++)if(Math.hypot(X-x,y-32)<9&&(X-w)%3!==2)g.p(X,y,Math.hypot(X-x,y-32)<5?'#fff2b0':'#c9a24c')})}};

// ---------- el hall ----------
A.hall=(g,cayeron)=>{const R=azar(11);
  g.r(0,0,320,118,'#cdbb94');g.grad(0,0,320,66,['#a8987c','#c3b18c','#d3c199']);g.grad(0,66,320,52,['#8aa6cc','#7a96c0']);g.r(0,64,320,3,'#e6e2d2');g.r(0,67,320,1,'#51658e');g.r(0,112,320,6,'#4a5474');
  for(let i=0;i<60;i++)g.r(R()*320,R()*62,2+R()*6,1,'#bba981');
  // piso de granito brilloso
  baldosas(g,118,160,'#70757c','#a2a5a6','#585e6a');for(let i=0;i<420;i++)g.p(R()*320,119+R()*41,['#4c525c','#c8cac6','#8d6f62'][R()*3|0]);
  // puerta de calle
  g.r(4,46,34,72,'#3c4662');puerta(g,7,50,14,68);puerta(g,21,50,14,68);g.r(19,86,1,5,'#e6c45c');g.r(22,86,1,5,'#e6c45c');
  // cartelera
  g.r(47,42,46,40,'#6a4428');g.r(47,42,46,1,'#a8703e');g.r(49,44,42,36,'#2f6a4a');[[51,47,11,14,'#f3efdc'],[65,46,14,9,'#f0d468'],[82,48,7,11,'#f0b0b0'],[53,65,14,11,'#cfe2f4'],[70,59,17,17,'#f3efdc']].forEach(([x,y,w,h,c])=>{g.r(x+1,y+1,w,h,'#1d4a34');g.r(x,y,w,h,c);for(let j=3;j<h-1;j+=2)g.r(x+2,y+j,w-4-(j%4),1,'#8a8a94');g.p(x+w/2,y+1,'#c0392f')});
  // vitrina de trofeos
  g.r(103,66,48,52,'#5a3622');g.r(103,66,48,2,'#9a6238');g.r(106,70,42,40,'#26334e');g.r(106,89,42,2,'#8d5c34');
  const copa=(x,y,k=1)=>{g.poli([[x,y],[x+7*k,y],[x+5*k,y+6*k],[x+2*k,y+6*k]],'#e8b83e');g.r(x+3*k,y+6*k,1,3*k,'#b07f22');g.r(x+1,y+9*k,5*k,2,'#3a2620');g.p(x+1,y+1,'#fff2b0')};
  if(cayeron){g.r(110,86,9,3,'#e8b83e');g.r(126,86,8,3,'#c9ced8');copa(112,77,.8);g.r(134,107,9,3,'#e8b83e');g.r(118,107,6,3,'#e8b83e')}else{copa(109,77);copa(121,74,1.2);copa(135,78);copa(113,97);copa(131,97)}
  g.r(106,70,1,40,'#7f98c4');g.l(140,71,128,109,'#40557e');g.l(142,71,130,109,'#40557e');
  if(cayeron){for(const[x,y]of[[112,119],[121,121],[129,118],[138,122],[146,120],[117,123],[133,124]]){g.poli([[x,y],[x+4,y-1],[x+2,y+2]],'#cfe2f4');g.p(x+1,y,'#fff')}g.poli([[106,70],[116,70],[109,80],[112,88],[106,94]],'#9fb6dc');g.poli([[148,70],[139,70],[144,82],[141,90],[148,98]],'#9fb6dc')}
  // preceptoría y timbre
  g.r(163,44,32,74,'#4b5878');g.r(166,48,26,70,'#7f5a3c');g.r(166,48,1,70,'#ad8056');g.r(170,52,18,22,'#3b4a68');g.l(174,73,184,53,'#7088b4');g.r(170,80,18,30,'#6b4930');g.r(187,84,3,2,'#e6c45c');
  g.r(168,40,22,5,'#e8e6da');g.r(170,42,18,1,'#4a5474');g.o(179,30,6,6,'#a8323a');g.o(178,29,3,3,'#e0705c');g.r(178,22,2,3,'#555b70');
  // escudo
  A.escudo(g,144,40);
  // la arcada: del otro lado se ve el patio
  const px=256;g.r(236,56,40,62,'#e2d6b8');g.grad(239,60,34,44,['#141c48','#2c3a78','#4a5698']);g.o(266,67,3,3,'#f3ecc8');for(const[x,y]of[[245,66],[251,72],[259,64]])g.p(x,y,'#c8d0f0');
  g.r(239,86,34,18,'#5b5578');for(let i=0;i<4;i++)g.r(242+i*8,90,5,6,'#1a2046');g.grad(239,104,34,14,['#6b6480','#8c84a0']);g.r(250,80,1,25,'#c9ced8');g.r(246,76,9,7,'#e8e8ee');g.r(248,79,5,3,'#c0392f');g.o(262,111,2,2,'#d9722e');
  for(let y=0;y<18;y++){const h=Math.round(17-Math.sqrt(Math.max(0,289-(17-y)*(17-y))));g.r(239,58+y,h,1,'#cdbb94');g.r(273-h,58+y,h,1,'#cdbb94');g.p(239+h,58+y,'#fff3d2');g.p(272-h,58+y,'#a8906a')}
  g.r(236,75,3,43,'#e2d6b8');g.r(273,75,3,43,'#e2d6b8');g.r(235,74,5,2,'#fff3d2');g.r(272,74,5,2,'#fff3d2');
  // el hueco de abajo de la escalera
  g.r(276,82,15,36,'#a08c68');g.r(278,86,13,32,'#0c0e1c');g.r(279,85,12,1,'#0c0e1c');g.r(278,117,13,1,'#23263a');
  // las dos escaleras, de frente
  const tramo=(x,y,w,n,alto,d)=>{for(let i=0;i<n;i++){const X=Math.round(x+i*d),W=Math.round(w-i*d*2),Y=y-(i+1)*alto,k=i/n;g.r(X,Y,W,alto,k<.35?'#b9b2a4':k<.7?'#a8a194':'#989286');g.r(X,Y,W,2,'#f0ebde');g.r(X,Y+2,W,1,'#857f78')}
    for(const s of[0,1]){const a=s?x+w:x-1,b=s?x+w-n*d:x-1+n*d;for(let i=0;i<=n;i++)g.r(Math.round(a+(b-a)*i/n),y-i*alto-10,1,10,'#3b4562');g.l(a,y-10,b,y-n*alto-10,'#8c5a34');g.l(a,y-9,b,y-n*alto-9,'#5a3622')}};
  // arriba: el descanso y el tramo del medio
  g.r(196,48,124,2,'#8d7a5c');g.r(234,4,44,46,'#7d6e58');tramo(236,50,40,6,7,1);g.r(242,0,28,8,'#1a1c30');
  g.r(194,50,126,6,'#d8d0be');g.r(194,50,126,1,'#fff8e6');g.r(194,55,126,1,'#7d7a80');
  for(let x=197;x<233;x+=4)g.r(x,40,1,10,'#3b4562');g.r(196,39,38,2,'#8c5a34');for(let x=280;x<320;x+=4)g.r(x,40,1,10,'#3b4562');g.r(278,39,42,2,'#8c5a34');
  tramo(197,118,37,9,7,.6);tramo(292,118,37,9,7,.6);g.r(195,107,3,11,'#8c5a34');g.r(234,107,2,11,'#8c5a34');g.r(290,107,3,11,'#8c5a34');
  // luz de la calle
  g.luz(20,120,60,'#ffb060',.5,.5,6)};
// Oscuridad con linterna. luz=[x,y] o null.
const N=new Pincel();
A.noche=(g,desde,luz,r=30,{calle=true,color='rgba(6,8,26,.9)'}={})=>{const x=N.x;N.limpiar();x.globalCompositeOperation='source-over';x.fillStyle=color;x.fillRect(0,0,320,160);x.globalCompositeOperation='destination-out';
  if(luz){const[a,b]=luz,[c,d]=desde,an=Math.atan2(b-d,a-c)+Math.PI/2;x.globalAlpha=.22;N.poli([[c,d],[a+Math.cos(an)*r*.8,b+Math.sin(an)*r*.8],[a-Math.cos(an)*r*.8,b-Math.sin(an)*r*.8]],'#000');[[1.25,.25],[1,.55],[.8,.7],[.6,.9]].forEach(([k,f])=>{x.globalAlpha=f;N.o(Math.round(a),Math.round(b),Math.round(r*k),Math.round(r*k*.92),'#000')})}
  x.globalAlpha=.35;N.o(desde[0],desde[1]+4,26,32,'#000');if(calle){x.globalAlpha=.3;N.poli([[36,50],[96,160],[8,160],[4,50]],'#000')}x.globalAlpha=1;x.globalCompositeOperation='source-over';g.pegar(N);if(luz)g.luz(luz[0]|0,luz[1]|0,r+4|0,'#ffe08a',.35,.92,5)};

// ---------- título: la cuadra entera ----------
let T,TA;
A.titulo=(g,t)=>{if(!T){T=new Pincel();const q=T,R=azar(5);q.grad(0,0,320,140,['#0a0f2c','#141c48','#28306a','#4a4480','#7a5a80']);for(let i=0;i<60;i++)q.p(R()*320,R()*60,R()<.3?'#fff':'#8d9ad0');
  q.o(276,56,11,11,'#f3ecc8');q.o(272,53,3,2,'#d9cfa6');q.o(280,60,2,2,'#d9cfa6');q.luz(276,56,46,'#a8a0e0',.6);
  // la aguja de la parroquia y los edificios de atrás
  q.r(0,84,42,60,'#1b2148');q.r(10,70,20,20,'#1b2148');q.poli([[296,56],[303,96],[289,96]],'#141a3c');q.r(290,94,13,40,'#141a3c');q.r(296,51,1,6,'#141a3c');q.r(294,53,5,1,'#141a3c');q.r(262,96,58,40,'#1a2046');for(let i=0;i<14;i++)q.r(4+R()*30,90+R()*30,2,2,'#c9964c');
  // fachada
  const X=40,W=224;q.r(X+58,64,130,12,'#53486a');q.r(X+58,64,130,1,'#8a7888');q.r(X,75,W,36,'#8a6a76');q.r(X,75,W,1,'#b99490');q.r(X,93,W,1,'#5d4c68');for(let i=0;i<80;i++)q.r(X+R()*W,77+R()*32,3,1,R()<.5?'#785c70':'#a07c80');
  const v=(x,y,w,h,l)=>{q.r(x,y,w,h,l?'#ffd070':'#161c3c');for(let i=2;i<w;i+=3)q.r(x+i,y,1,h,l?'#a86c30':'#4b527a');q.r(x-1,y+h,w+2,1,'#b0909a')};
  for(let i=0;i<8;i++)v(X+63+i*15.5|0,67,11,6);for(let i=0;i<14;i++){v(X+5+i*15.7|0,79,11,10,i===9);v(X+5+i*15.7|0,97,11,10)}
  q.r(X-2,111,W+4,3,'#a5aabd');q.r(X-2,114,W+4,1,'#2a3054');q.grad(X,115,W,23,['#7488b2','#566a98']);
  for(const e of[X+34,X+168]){q.r(e,115,30,23,'#93a4c8');[0,10,20].forEach(d=>{q.r(e+2+d,117,7,3,'#161c3c');q.r(e+2+d,121,7,17,'#2d6a5c');q.r(e+5+d,121,1,17,'#173b3c')})}[8,76,94,112,130,148,206].forEach(d=>v(X+d,119,d<10||d>200?16:14,8));
  baldosas(q,138,150,'#4c4d6a','#6c6a82','#40415c');q.r(0,150,320,1,'#a5a3b0');q.r(0,151,320,9,'#17172c');
  q.r(24,60,2,88,'#0e1022');q.r(24,59,14,2,'#0e1022');q.r(34,61,6,2,'#ffe2a0');q.luz(40,66,70,'#ff9a3c',1,1,9);q.luz(50,146,90,'#ff9a3c',.7,.2,8);q.vineta(.3);TA=new Pincel();A.platano(TA,128,147,.62,92)}
  g.pegar(T);const k=t%9000;if(k<5200){const x=40+k/5200*224,i=Math.floor((x-45)/15.7);if(i>=0&&i<14){const a=45+i*15.7|0;g.r(a,97,11,10,'#ffe9a0');for(let n=2;n<11;n+=3)g.r(a+n,97,1,10,'#a88440')}}g.pegar(TA);
  const p=new Pincel(48,64);Juego.personajes.tuky.dibujar(p,{t});g.pegar(p,196,96);const q=new Pincel(48,64);Juego.personajes.elisa.dibujar(q,{t});g.pegar(q,224,97,true)};
}
