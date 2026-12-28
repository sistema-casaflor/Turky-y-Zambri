// Segunda parte de la entrada: las tres revistas, el enojo de Tuky, la fuga y la confesión en el auto.
// Se engancha después de «¿quién lo tocó?», al final de guion.js.
{
const A=Arte,{Pincel}=Dibujo,G=(j,t)=>j.decir('tuky',t),L=(j,t)=>j.decir('elisa',t);
const m=(j,k)=>j.marca('entrada.'+k);
const hall=Juego.salas.hall,vereda=Juego.salas.vereda;

// ---------- las revistas ----------
// Las páginas de verdad están en lugares/revistas/. Acá va solo el dibujito del inventario: el color del título y el número en puntos.
const TAPAS={1:'#8a8a90',2:'#17171c',3:'#4a4a55'};
const img=n=>`<img alt="Tapa de la revista Hechos, número ${n}" src="${Hechos.ruta(n,1)}">`;
const leerla=n=>j=>Hechos.leer(n);
for(const n of[1,2,3])Juego.objeto('hechos'+n,{nombre:'Hechos n.º '+n,
  icono:p=>{p.r(5,2,14,20,'#ececec');p.r(5,2,14,1,'#ffffff');p.r(6,4,12,4,TAPAS[n]);p.r(8,5,8,1,'#ececec');for(let i=0;i<n;i++)p.r(13-n*2+i*4,10,2,2,'#a8323a');for(let y=14;y<21;y+=2)p.r(7,y,10-(y*3)%4,1,'#8a8f9c');p.r(5,22,14,1,'#0b0817')},
  mirar:leerla(n),abrir:leerla(n),usar:leerla(n),
  conNada:'Prefiero no mezclarla con nada. Es evidencia.'});

// La nota de la página 2, vista por Tuky: la tapa con la mano. Entera se lee abriendo la número 1 desde el inventario.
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
// Corren dos veces: cuando se le escapan a Tuky y cuando cada uno va a su escondite.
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
  q.si=j=>m(j,'salieron')&&!m(j,'escaparon')&&(!m(j,'corrieron')||m(j,'seFue'))}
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
hall.fondo=(g,j)=>{fondo(g,j);if(m(j,'requisa')&&!j.tiene('hechos1')){g.r(57,52,28,20,'#1d4a34');g.r(56,51,28,20,'#fff6c8');g.r(56,51,28,3,'#c0392f');A.letras(g,'NO',64,58,'#c0392f');g.r(60,67,20,1,'#6a6a74');g.p(69,52,'#fff')}};
const pista=hall.pista;
hall.pista=async j=>{if(!m(j,'requisa'))return pista(j);
  if(!j.tiene('hechos2'))return G(j,'Aristóteles decía que la naturaleza no hace nada en vano. Una gorra con esquinas, tampoco.');
  return G(j,'Platón desconfiaba de las apariencias. Yo desconfío de un cartel nuevo que me pide que no mire atrás.')};
hall.antes=async(j,id,v,it)=>{
  if(!m(j,'requisa'))return false;
  if(id==='salida'){await G(j,'No me voy sin las tres. Si las dejo, para mañana son seis.');return true}
  if(id==='cartelera'&&!j.tiene('hechos1')){
    await G(j,'Este cartel es nuevo. «Taller: prohibido mirar atrás de este cartel».');
    if(v==='mirar'&&!it&&!m(j,'vioCartel')){j.marcar('entrada.vioCartel');await G(j,'Qué raro. Me dieron unas ganas bárbaras.');return true}
    j.dar('hechos1');j.sonar('papel');await G(j,'¡Atrás del cartel! ¡La número 1!');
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

const yaEstan=j=>j.tiene('hechos1')&&j.tiene('hechos2')?leer(j):null;

async function aparecen(j){
  j.sonar('papel');await j.esperar(500);
  await j.decir('cieri','Bato. Se te cayó algo.');
  await j.decir('santamaria','A mí no se me cayó nada.');
  await j.decir('cieri','Se te está cayendo otra vez.');
  await G(j,'¿Qué es eso?');
  await j.decir('torriani','Un apunte, profe. De conocimiento de los materiales.');
  j.dar('hechos3');await G(j,'¡La número 3! ¡La que sale mañana! ¡Lo sabía!');
  await j.decir('larralde','¿Cómo que lo sabía?');
  await G(j,'Digo… qué sorpresa. Una revista. Quién iba a decir.');
  await G(j,'Y donde hay una 3, hubo una 1 y una 2. Eso no es filosofía: es contar. ¡Todos en fila! ¡Por orden alfabético!');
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
  j.sonar('papel');await j.primerPlano(pagina,'Página dos. Con gráfico y todo.');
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
  await j.decir('santamaria','Profe, son los originales.');
  await j.decir('torriani','Tranquilo, Bato. Los cinco paquetes ya están esco…');
  await j.decir('cieri','Trobi.');
  await j.decir('torriani','…esco… larizados.');
  await G(j,'¿Hay MÁS? ¡Que nadie se mueva!');
  j.marcar('entrada.leyo');await escape(j)}

// Todos corren. pasos: cuánto se los oye.
async function correr(j,pasos){corre=ahora();for(let i=0;i<pasos;i++){j.sonar('paso');await j.esperar(260)}}

async function escape(j){
  await j.decir('cieri','¡Dale, Bato! ¡Corré!');
  await correr(j,9);j.marcar('entrada.corrieron');corre=null;
  await G(j,'Se movieron.');
  await G(j,'Zenón decía que el movimiento no existe. Estos cinco no leyeron a Zenón.');
  await G(j,'Bueno. Se acabó. Le voy a decir la verdad a Elisa.');
  await salir(j)}

async function salir(j){await j.caminar(38,132);j.sonar('puerta');await j.irA('vereda',80,124,1)}

// La confesión. Elisa ya sabía todo.
async function avisar(j){
  if(m(j,'seFue'))return j.irA('hall',44,132,1);
  await G(j,'¡Elisa! ¡Elisa!');await j.caminar(186,131);j.mirarA(1);
  await L(j,'¿Ya volviste? Te había calculado cinco horas. Estoy impresionada.');
  await G(j,'Te tengo que decir la verdad. No vine a buscar las pruebas.');
  await L(j,'No me digas. ¿Ahora pongo la cara?');
  await G(j,'Vine a sacar unas revistas. «Hechos», se llaman. Las tiene sexto. ¡Se burlan de un gráfico mío!');
  await L(j,'¿Una revista? ¿En este colegio? Primera noticia.');
  await G(j,'Tenés una adentro de la Odisea.');
  await L(j,'Es un señalador.');
  await G(j,'¡Los encontré repartiendo la número 3! ¡Y se me escaparon los cinco!');
  await L(j,'¡Qué barbaridad, Tuky! ¡Odio a Santamaría! ¡Lo odio!');
  await G(j,'Todavía no te dije quiénes eran.');
  await L(j,'Es un odio preventivo. Y el gráfico, ¿está bien hecho?');
  await G(j,'El de ellos, sí.');
  await G(j,'San Agustín necesitó trece libros para sus Confesiones. A mí me salió en un minuto.');
  await L(j,'Él tenía más para contar.');
  await G(j,'¡Escondieron cinco paquetes por todo el colegio! Hay que traer al Dire. Y a Bit, el de técnicas digitales. Y a Amén, el de catequesis.');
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

// Con Tuky afuera, los cinco se juntan y cada uno va a cuidar su escondite.
async function plan(j){
  await j.esperar(400);
  await j.decir('fridel','Volvimos al mismo lugar.');
  await j.decir('santamaria','Nadie busca dos veces abajo de la misma escalera.');
  await j.decir('larralde','Balance: perdimos los tres originales. Quedan los cinco paquetes de la número 3, uno en cada lugar del colegio.');
  await j.decir('cieri','Si llegan enteros a las siete y media, mañana la lee todo el mundo. Si los encuentra el Dire, repetimos hasta el 2005.');
  await j.decir('torriani','Cada uno salva el suyo. En paralelo. Si se quema uno, los otros siguen andando.');
  await j.decir('fridel','¿Y si vamos todos juntos?');
  await j.decir('torriani','Eso es en serie, Marquitos. Ya sabés cómo termina.');
  await correr(j,9);
  await j.narrar('Cinco alumnos. Cinco escondites. Cuatro profesores en camino.');
  j.marcar('entrada.escaparon');corre=null;await Juego.repartir(j)}

// Retoma en el punto justo si alguien cerró en el medio.
window.Revistas={aparecen,seguir:j=>m(j,'escaparon')?Juego.repartir(j):m(j,'seFue')?plan(j):m(j,'corrieron')?salir(j):m(j,'leyo')?escape(j):j.tiene('hechos1')&&j.tiene('hechos2')?leer(j):null};
const entrar=vereda.alEntrar;
vereda.alEntrar=j=>m(j,'leyo')?avisar(j):entrar(j);
// Quien ya había terminado una versión anterior sigue desde donde acababa.
Juego.alSeguir=d=>{if(d.fin&&!d.grupo&&d.sala==='hall')d.fin=false;
  // Antes la primera que aparecía era la número 1. Ahora es la 3.
  if(d.marcas['entrada.requisa']&&!d.inv.includes('hechos3')&&!d.grupo)d.inv=d.inv.map(o=>o==='hechos1'?'hechos3':o)};
}
