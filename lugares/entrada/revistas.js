// Segunda parte de la entrada: las tres revistas, el enojo de Tuky y la fuga.
// Se engancha después de «¿quién lo tocó?», al final de guion.js.
{
const A=Arte,{Pincel}=Dibujo,G=(j,t)=>j.decir('tuky',t),L=(j,t)=>j.decir('elisa',t);
const m=(j,k)=>j.marca('entrada.'+k);
const hall=Juego.salas.hall,vereda=Juego.salas.vereda;

// ---------- las tapas ----------
// Son provisorias: solo la tapa, dibujada acá. Para poner otra, cambiar el dibujo de su número.
const TAPAS={
  1:{papel:'#e9e4d2',tinta:'#2b2b38',dibujo:(p,c)=>{p.poli([[18,86],[26,92],[54,58],[49,54]],c);p.l(52,55,62,42,c);p.l(53,56,63,43,c);p.r(14,88,9,9,c);for(let i=0;i<14;i++)p.r(62+Math.sin(i*.9)*3,39-i,2,1,c)}},          // soldador
  2:{papel:'#f0d9a0',tinta:'#5a2f22',dibujo:(p,c)=>{for(let i=0;i<10;i++){const a=i*Math.PI/5;p.o(40+Math.cos(a)*21,66+Math.sin(a)*21,4,4,c)}p.o(40,66,19,19,c);p.o(40,66,8,8,'#f0d9a0');p.o(40,66,3,3,c)}},             // engranaje
  3:{papel:'#bcd6e6',tinta:'#1f2f5c',dibujo:(p,c)=>{for(let x=8;x<72;x++){const y=66-Math.round(Math.sin(x*.28)*16);p.r(x,y,2,3,c)}p.r(8,66,64,1,c);p.r(8,40,1,52,c)}},                                                        // osciloscopio
};
const TAPA=n=>{const t=TAPAS[n],p=new Pincel(80,112);p.r(0,0,80,112,t.papel);for(let i=0;i<70;i++)p.p((i*37)%80,(i*53)%112,'#00000022');
  p.r(5,5,70,22,t.tinta);let x=7;for(const l of'HECHOS'){const q=new Pincel(6,8);A.letras(q,l,0,0,t.papel);p.x.drawImage(q.c,x,9,12,16);x+=11}
  A.letras(p,'N '+n,8,31,t.tinta);t.dibujo(p,t.tinta);A.letras(p,'SEXTO',8,101,t.tinta);A.letras(p,n+' DE 3',45,101,t.tinta);
  p.r(1,26,1,7,'#8a8f9c');p.r(1,78,1,7,'#8a8f9c');p.r(0,0,1,112,'#00000033');return p};
const img=n=>`<img alt="Tapa de la revista Hechos, número ${n}" src="${TAPA(n).c.toDataURL()}">`;
for(const n of[1,2,3])Juego.objeto('hechos'+n,{nombre:'Hechos n.º '+n,
  icono:p=>{const t=TAPAS[n];p.r(5,3,14,19,t.papel);p.r(5,3,14,1,'#ffffff');p.r(6,5,12,4,t.tinta);p.r(8,6,8,1,t.papel);p.o(12,14,3,3,t.tinta);p.r(5,22,14,1,'#0b0817')},
  mirar:j=>j.tarjeta('revista',img(n)),
  abrir:'Primero las encuentro todas. Después me indigno, en orden.',usar:'No sé usarla. Creo que se lee.',
  conNada:'Prefiero no mezclarla con nada. Es evidencia.'});

// La nota central. Por ahora van solo el título y el gráfico: el texto llega con la revista de verdad,
// y mientras tanto Tuky lo tapa con la mano.
const pagina=(g,t)=>{const T='#2b2b38',V='#1f6a48';g.r(0,0,320,160,'#0b0d20');g.r(44,14,232,136,'#05060f');g.r(48,10,112,136,'#e9e4d2');g.r(160,10,112,136,'#f3efe0');g.grad(150,10,10,136,['#d5ceb6','#c2bba2']);
  A.letras(g,'EL ORGASMO',58,18,T);A.letras(g,'COSMICO',58,26,T);g.r(58,35,90,1,T);
  for(let y=41;y<138;y+=4)for(const x of[58,105])g.r(x,y,34+(y*7+x)%9,1,'#8a8f9c');
  // el gráfico: la curva sube, llega arriba y vuelve para atrás en el tiempo
  g.r(176,24,1,84,T);g.r(176,108,86,1,T);g.poli([[173,27],[176.5,20],[180,27]],T);g.poli([[259,105],[267,108.5],[259,112]],T);A.letras(g,'TIEMPO',226,114,T);
  const c=k=>k<.6?[178+k/.6*64,106-Math.pow(k/.6,2.2)*70]:[242-Math.sin((k-.6)/.4*1.75)*50+4*Math.sin((k-.6)/.4*3.1),36+Math.pow((k-.6)/.4,1.5)*40];
  const n=Math.min(1,t/900);for(let k=0;k<n;k+=.004){const[x,y]=c(k);g.r(x,y,2,2,V)}
  if(n===1){const[x,y]=c(1);g.poli([[x-6,y+1],[x+2,y-4],[x+2,y+6]],V)}
  for(let y=126;y<140;y+=4)g.r(172,y,78+(y*5)%11,1,'#8a8f9c');
  const y=Math.max(0,150-Math.max(0,t-500)*.16)|0,X=-62;             // sube la mano
  g.poli([[132+X,106+y],[206+X,106+y],[236+X,180+y],[116+X,180+y]],'#9a6238');g.r(130+X,100+y,78,8,'#e9e4d2');g.o(168+X,78+y,40,28,'#0c0a18');g.o(168+X,78+y,38,26,'#e9b48b');
  [[136,48],[154,40],[173,38],[192,46]].forEach(([x,Y])=>{g.o(x+X,Y+8+y,9,17,'#0c0a18');g.o(x+X,Y+8+y,7,15,'#e9b48b');g.r(x+X-3,Y-4+y,6,5,'#f6d2b4')});g.o(212+X,74+y,15,8,'#0c0a18');g.o(211+X,74+y,13,6,'#e9b48b')};

// ---------- dónde está cada uno ----------
// Al principio, amontonados bajo la escalera (guion.js). Después, en fila por orden alfabético.
const FILA=['cieri','fridel','larralde','santamaria','torriani'],enFila=n=>172+FILA.indexOf(n)*26;
const SUBE=['cieri','larralde'];                                       // los que escapan por la escalera
let corre=null,arranca=null,auto=null;                                 // reloj de la fuga y del auto, y qué hace el auto
const ahora=()=>Juego._().reloj;
for(const n of FILA){const q=hall.gente[n],x0=q.x,y0=q.y,i=FILA.indexOf(n);
  const paso=()=>corre===null?0:Math.max(0,ahora()-corre-(4-i)*170)*.085;
  Object.defineProperties(q,{
    x:{enumerable:true,get:()=>Juego.api.marca('entrada.requisa')?enFila(n)+paso():x0},
    y:{enumerable:true,get:()=>{if(!Juego.api.marca('entrada.requisa'))return y0;const x=enFila(n)+paso();return SUBE.includes(n)?129-Math.max(0,x-244):129+Math.min(12,paso()/5)}},
    dir:{enumerable:true,get:()=>corre===null?-1:1},anda:{enumerable:true,get:()=>paso()>0}});
  q.si=j=>m(j,'salieron')&&!m(j,'escaparon')}
hall.sinTuky=j=>m(j,'seFue');
hall.cosas.fondo.si=j=>!m(j,'salieron');
vereda.gente.elisa.si=j=>!m(j,'seFue');
for(const c of['elisa','auto'])vereda.cosas[c].si=j=>!m(j,'seFue');
const encima=vereda.encima;
vereda.encima=(g,t,j)=>{if(!m(j,'seFue'))return encima(g,t,j);if(!auto)return;
  const d=arranca===null?0:(ahora()-arranca)/1000,salto=auto==='risa'&&!d?Math.floor(t/110)%2:0;
  g.x.save();g.x.translate(-Math.round(d*d*95),salto);encima(g,t,j);
  g.o(260,125,4,4,'#1d141c');g.r(256,124,5,5,'#c98a62');g.r(255,125,5,2,'#0a0810');g.r(256,128,3,1,'#d1263c');g.x.restore()};

// ---------- la requisa ----------
const fondo=hall.fondo;
hall.fondo=(g,j)=>{fondo(g,j);if(m(j,'requisa')&&!j.tiene('hechos3')){g.r(57,52,28,20,'#1d4a34');g.r(56,51,28,20,'#fff6c8');g.r(56,51,28,3,'#c0392f');A.letras(g,'NO',64,58,'#c0392f');g.r(60,67,20,1,'#6a6a74');g.p(69,52,'#fff')}};
const pista=hall.pista;
hall.pista=async j=>{if(!m(j,'requisa'))return pista(j);
  if(!j.tiene('hechos2'))return G(j,'Aristóteles decía que la naturaleza no hace nada en vano. Una gorra con esquinas, tampoco.');
  return G(j,'Platón desconfiaba de las apariencias. Yo desconfío de un cartel nuevo que me pide que no mire atrás.')};
hall.antes=async(j,id,v,it)=>{
  if(!m(j,'requisa'))return false;
  if(id==='salida'){await G(j,'No me voy sin las tres. Si las dejo, para mañana son seis.');return true}
  if(id==='cartelera'&&!j.tiene('hechos3')){
    await G(j,'Este cartel es nuevo. «Taller: prohibido mirar atrás de este cartel».');
    if(v==='mirar'&&!it&&!m(j,'vioCartel')){j.marcar('entrada.vioCartel');await G(j,'Qué raro. Me dieron unas ganas bárbaras.');return true}
    j.dar('hechos3');j.sonar('papel');await G(j,'¡Atrás del cartel! ¡La número 3!');
    await j.decir('larralde','Te dije que no pusieras el cartel, Bato.');
    await j.decir('santamaria','Si no lo ponía, ¿cómo se iban a enterar de que estaba prohibido?');
    await yaEstan(j);return true}
  return false};
const gorra=async j=>{
  if(j.tiene('hechos2'))return G(j,'Ya le revisé la gorra. Ahora es solo una gorra.');
  await G(j,'Con permiso.');j.sonar('papel');j.dar('hechos2');await G(j,'¡La número 2! ¡Adentro de la gorra!');
  await j.decir('torriani','Es para que no pierda la forma, profe.');await j.decir('larralde','La gorra tampoco.');await yaEstan(j)};
const NO='No. Soy docente. Yo agarro ideas.';
const alumno=(n,nombre,mirar,hablar,mas={})=>{const x=enFila(n);hall.cosas[n]={si:j=>m(j,'requisa')&&!m(j,'leyo'),nombre,zona:[x-8,84,16,44],pie:[x-22,140],mirar,hablar,agarrar:NO,empujar:'Está nervioso. Si lo empujo, confiesa cualquier cosa.',usar:'En sexto dicen que yo los uso de público.',abrir:'Se cierra. A esa edad es normal.',...mas}};
alumno('cieri','Cieri','Cieri. Alto, rubio, pelo hasta los hombros. Le pedí que se lo cortara. Me contestó que ya está corto, pero en potencia.',async j=>{
  await j.decir('cieri','Nosotros no pusimos ningún cartel nuevo en la cartelera, profe.');await G(j,'¿Qué cartel?');await j.decir('cieri','Ninguno. Por eso le digo.')});
alumno('fridel','Fridel','Fridel. Tiene los auriculares puestos, pero el cable no llega a ningún lado. Como mis clases, dirían ellos.',async j=>{
  await j.decir('fridel','Yo no escuché nada, profe. Tenía los auriculares.');await G(j,'No están enchufados.');await j.decir('fridel','Por eso escuché todo. Digo, nada.')});
alumno('larralde','Larralde','Larralde. Alto, flaco, y con esos rulos. De lejos parece una bobina.',async j=>{
  await j.decir('larralde','Trobi anduvo estudiando mucho, profe. Se le nota en la cabeza.');await G(j,'¿En qué?');await j.decir('larralde','En que tiene como treinta páginas.')});
alumno('santamaria','Santamaría','Santamaría. La camisa afuera y el pelo como quiere. Diógenes vivía en un barril y se lo veía más planchado.',async j=>{
  await G(j,'¿Quién hace esta revista?');await j.decir('santamaria','No se sabe, profe. Aparece. Remachada.');await G(j,'¿Remachada?');await j.decir('santamaria','El que la hace es de una escuela técnica. Eso achica la búsqueda a todos nosotros.')});
alumno('torriani','Torriani','Torriani. La gorra le queda rara. Tiene ángulos.',async j=>{
  await j.decir('torriani','La gorra no me la puedo sacar, profe. Está conectada en serie.');await G(j,'¿Y qué pasa si se la saca?');await j.decir('torriani','Se apagan los demás.')});
hall.cosas.gorra={si:j=>m(j,'requisa')&&!m(j,'leyo'),nombre:'gorra de Torriani',zona:[enFila('torriani')-10,82,20,9],pie:[enFila('torriani')-22,140],mirar:j=>G(j,j.tiene('hechos2')?'Una gorra. Recuperó la redondez.':'Una gorra rectangular. En matemática lo habrían aplaudido.'),agarrar:gorra,empujar:gorra,abrir:gorra,usar:gorra,hablar:'La gorra no contesta. Torriani, tampoco.'};

const yaEstan=j=>j.tiene('hechos2')&&j.tiene('hechos3')?leer(j):null;

async function aparecen(j){
  j.sonar('papel');await j.esperar(500);
  await j.decir('cieri','Bato. Se te cayó algo.');
  await j.decir('santamaria','A mí no se me cayó nada.');
  await j.decir('cieri','Se te está cayendo otra vez.');
  await G(j,'¿Qué es eso?');
  await j.decir('torriani','Un apunte, profe. De conocimiento de los materiales.');
  j.dar('hechos1');await G(j,'Acá dice «Hechos».');
  await j.decir('larralde','Materiales hechos.');
  await G(j,'«Número 1 de 3». Santo Tomás tenía cinco vías para probar que Dios existe. Para probar que hay dos revistas más, a mí me alcanza con restar.');
  await G(j,'¡Todos en fila! ¡Por orden alfabético!');
  await j.decir('santamaria','¿Por apellido o por apodo?');
  await j.fundido(()=>j.marcar('entrada.requisa'));
  await j.caminar(138,140);
  await G(j,'Faltan dos. Y no me voy hasta encontrarlas.')}

async function leer(j){
  await j.caminar(130,140);j.mirarA(1);
  await G(j,'Uno, dos y tres. La colección completa. A ver de qué se trata.');
  await j.tarjeta('revista',[1,2,3].map(img).join(''));
  await G(j,'Buen papel. Buenos remaches. Estoy casi orgulloso.');
  await G(j,'Nota central: «El orgasmo cósmico». Mirá qué interesante. Citan mi clase sobre…');
  j.sonar('papel');await j.primerPlano(pagina,'Página doce. Con gráfico y todo.');
  await G(j,'¡No se lee más! ¡Ese gráfico es MÍO!');
  await j.decir('larralde','Tal cual estaba en el pizarrón, profe. No le tocamos nada.');
  await j.decir('cieri','La curva sube, llega arriba y vuelve para atrás.');
  await j.decir('fridel','Y abajo dice «tiempo». O sea que a las diez y cinco eran las diez menos cuarto.');
  await G(j,'San Agustín no pudo explicar qué es el tiempo. ¡Yo por lo menos lo dibujé!');
  await j.decir('santamaria','Al revés.');
  await j.decir('torriani','Un industrial perdona todo, profe. Menos un eje X mal puesto.');
  await G(j,'¿Y quién firma esto? «Los Profetas». ¿Quiénes son Los Profetas?');
  await j.decir('cieri','Nadie lo sabe, profe. Es el misterio más grande del colegio.');
  await j.decir('larralde','Después del gimnasio del tercer piso.');
  await G(j,'¡Me las llevo! ¡Las tres! ¡Y voy a averiguar quién las hace!');
  await j.decir('santamaria','Profe, son las únicas que hay.');
  await G(j,'¡Mejor! Que nadie se mueva. Esto lo tiene que saber Elisa. ¡Y el Dire! ¡Y todos!');
  j.marcar('entrada.leyo');await salir(j)}

async function salir(j){await j.caminar(38,132);j.sonar('puerta');await j.irA('vereda',80,124,1)}

async function avisar(j){
  if(m(j,'seFue'))return j.irA('hall',44,132,1);
  await G(j,'¡Elisa! ¡Elisa!');await j.caminar(186,131);j.mirarA(1);
  await L(j,'¿Ya volviste? Te había calculado cinco horas. Estoy impresionada.');
  await G(j,'¡Están los cinco de sexto ahí adentro! ¡Con una revista!');
  await L(j,'¿Cuál de los números?');
  await G(j,'¿Cómo?');
  await L(j,'¡Qué barbaridad, Tuky! ¡Odio a Santamaría! ¡Lo odio!');
  await G(j,'Todavía no te dije quién fue.');
  await L(j,'Es un odio preventivo.');
  await G(j,'¡Se burlan de un gráfico mío!');
  await L(j,'¿Está bien hecho?');
  await G(j,'El de ellos, sí.');
  await G(j,'Hay que buscar al Dire. Y a Bit, el de técnicas digitales. Y a Amén, el de catequesis.');
  await L(j,'Es medianoche, Tuky. Amén está rezando y Bit está apagado.');
  await G(j,'¡Que lo reinicien!');
  await L(j,'Tranquilo, los traigo yo. Voy por el camino corto: Haedo, Morón y Troya.');
  await G(j,'¿Eso no es dar una vuelta?');
  await L(j,'Ulises tardó diez años en volver. Yo calculo veinte minutos.');
  await L(j,'Vos cuidá esta puerta. De frente. Y no te des vuelta por nada, aunque escuches correr.');
  await j.fundido(()=>{auto='quieto';j.marcar('entrada.seFue')});
  await j.caminar(98,124);j.mirarA(-1);
  auto='risa';await L(j,'Jajaja.');
  await L(j,'El tiempo… para atrás… ¡Jajajaja!');
  await L(j,'Ay, Bato. No sé si aplazarte o ponerte un diez.');
  await G(j,'Pobre. Se la escucha llorar desde acá.');
  arranca=ahora();j.sonar('auto');await j.esperar(2300);auto=arranca=null;
  await j.irA('hall',44,132,1)}

async function fuga(j){
  await j.esperar(400);
  await j.decir('cieri','¿Se fue?');
  await j.decir('larralde','Dijo que nadie se mueva.');
  await j.decir('torriani','No dijo hasta cuándo.');
  await j.decir('santamaria','Se llevó las tres. No hay copias. Y ahora quiere saber quién las hace.');
  await j.decir('fridel','Pedimos cinco fotocopias por lector.');
  await j.decir('santamaria','No cumplió nadie. Por eso nos pasan estas cosas.');
  await j.decir('cieri','Si las lee el Dire, repetimos hasta el 2005.');
  await j.decir('larralde','Hay que recuperarlas antes de que Zambri vuelva con los demás.');
  await j.decir('torriani','Cada uno por su lado. En paralelo. Si se quema uno, los otros siguen andando.');
  await j.decir('fridel','¿Y si vamos todos juntos?');
  await j.decir('torriani','Eso es en serie, Marquitos. Ya sabés cómo termina.');
  await j.decir('cieri','¡Dale, Bato! ¡Corré!');
  corre=ahora();for(let i=0;i<9;i++){j.sonar('paso');await j.esperar(260)}
  await j.narrar('Cinco alumnos sueltos. Tres revistas. Cuatro profesores en camino.');
  j.marcar('entrada.escaparon');corre=null;await Juego.repartir(j)}

// Retoma en el punto justo si alguien cerró en el medio.
window.Revistas={aparecen,seguir:j=>m(j,'escaparon')?Juego.repartir(j):m(j,'seFue')?fuga(j):m(j,'leyo')?salir(j):j.tiene('hechos2')&&j.tiene('hechos3')?leer(j):null};
const entrar=vereda.alEntrar;
vereda.alEntrar=j=>m(j,'leyo')?avisar(j):entrar(j);
// Quien ya había terminado una versión anterior sigue desde donde acababa.
Juego.alSeguir=d=>{if(d.fin&&!d.grupo&&d.sala==='hall')d.fin=false};
}
