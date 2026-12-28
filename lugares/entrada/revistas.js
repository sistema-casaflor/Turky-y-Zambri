// El encuentro con los seis, la fuga al patio, la confesión en el auto y la llegada de los profesores.
// Se engancha al final de guion.js.
{
const A=Arte,{Pincel}=Dibujo,G=(j,t)=>j.decir('tuky',t),L=(j,t)=>j.decir('elisa',t);
const m=(j,k)=>j.marca('entrada.'+k);
const hall=Juego.salas.hall,vereda=Juego.salas.vereda;

// ---------- las revistas ----------
// Las páginas de verdad están en lugares/revistas/. Acá va solo el dibujito del inventario: el color del título y el número en puntos.
const TAPAS={1:'#8c84b0',2:'#241440',3:'#5c4490'};
const leerla=n=>j=>Hechos.leer(n);
for(const n of[1,2,3])Juego.objeto('hechos'+n,{nombre:'Hechos n.º '+n,
  icono:p=>{A.pieza(p,[[5,2.6],[19.4,1.6],[19.6,21],[5.4,22]],'#fffae0',1.6);p.poli([[6,4],[18.4,3.2],[18.4,8],[6.2,8.6]],TAPAS[n]);p.v([[8.4,6.2],[16.2,5.7]],1.5,'#fffae0');for(let i=0;i<n;i++)p.e(12.4-(n-1)*2+i*4,11.6,1.3,1.3,'#e8304c');for(let y=0;y<3;y++)p.v([[8,14.8+y*2.3],[16.4-(y*3)%4,14.5+y*2.3]],.9,'#7c6ca0')},
  mirar:leerla(n),abrir:leerla(n),usar:leerla(n),
  conNada:'Prefiero no mezclarla con nada. Es evidencia.'});

// La nota de la página 2, vista por Tuky: la tapa con la mano. Entera se lee abriendo la número 1 desde el inventario.
const CURVA=[[177,107],[181,95],[186,78],[191,60],[196,48],[202,42.4],[209,41],[232,41.6],[224.4,62],[239,63.6],[229,84],[245,85.6],[236,101],[251,102.6],[245,108]],LARGO=CURVA.slice(1).reduce((s,[x,y],i)=>s+Math.hypot(x-CURVA[i][0],y-CURVA[i][1]),0);
const pagina=(g,t)=>{const T='#2b2b38',V='#1f6a48';g.r(0,0,320,160,'#0b0d20');g.r(44,14,232,136,'#05060f');g.r(48,10,112,136,'#e9e4d2');g.r(160,10,112,136,'#f3efe0');g.grad(150,10,10,136,['#d5ceb6','#c2bba2']);
  A.letras(g,'EL ORGASMO',58,18,T);A.letras(g,'COSMICO',58,26,T);g.r(58,35,90,1,T);
  for(let y=41;y<138;y+=4)for(const x of[58,105])g.r(x,y,34+(y*7+x)%9,1,'#8a8f9c');
  // el gráfico, como en la revista: sube, se queda arriba y baja en serrucho hasta el eje. Cada diente es un rato que vuelve para atrás
  g.r(176,24,1,84,T);g.r(176,108,86,1,T);g.poli([[173,27],[176.5,20],[180,27]],T);g.poli([[259,105],[267,108.5],[259,112]],T);A.letras(g,'TIEMPO',226,114,T);
  for(let y=36;y<108;y+=6)g.r(222,y,1,3,'#8a8f9c');
  const n=Math.min(1,t/1500)*LARGO;let l=0;const tr=[CURVA[0]];
  for(let i=1;i<CURVA.length&&l<n;i++){const[a,b]=CURVA[i-1],[c,d]=CURVA[i],h=Math.hypot(c-a,d-b),f=Math.min(1,(n-l)/h);tr.push([a+(c-a)*f,b+(d-b)*f]);l+=h}
  g.v(tr.map(p=>[...p,1]),2.2,V);
  if(t>1500){g.x.save();g.x.translate(204,14);g.x.scale(.92,1);A.letras(g,'RETROCESOS',0,0,'#c8283c');A.letras(g,'TEMPORALES',0,8,'#c8283c');g.x.restore();
    for(const[x,y]of[[240,60],[246,82],[252,99]]){const X=258,Y=32;for(let k=0;k<.9;k+=.16)g.v([[X+(x-X)*k,Y+(y-Y)*k],[X+(x-X)*(k+.07),Y+(y-Y)*(k+.07)]],.8,'#c8283c');g.poli([[x,y+1],[x+1,y-4],[x+4,y-2]],'#c8283c')}}
  for(let y=126;y<140;y+=4)g.r(172,y,78+(y*5)%11,1,'#8a8f9c');
  const y=Math.max(0,150-Math.max(0,t-500)*.16)|0,X=-62;             // sube la mano
  const D=(ps,c,w=5)=>{const q=ps.map(([x,Y,e])=>[x+X,Y+y,e]);g.v([...q,q[0]],w,A.TINTA);g.f(q,c)},pi='#f6bd8c',ps='#d18a6a';
  D([[130,104,1],[208,104,1],[238,190,1],[108,190,1]],'#b5682f');g.f([[190+X,104+y,1],[208+X,104+y,1],[238+X,190+y,1],[210+X,190+y,1]],'#7d3d33');D([[126,97],[168,93],[212,97],[213,110],[168,107],[125,110]],'#fdf6e0');
  for(const[a,b,c,d]of[[139,70,133,36],[157,64,154,26],[176,64,177,24],[194,68,200,34]]){g.v([[a+X,b+y],[c+X,d+y]],19,A.TINTA);g.v([[a+X,b+y],[c+X,d+y]],15,pi)}g.v([[202+X,86+y],[219+X,76+y],[227+X,62+y]],19,A.TINTA);D([[130,64],[168,58],[206,66],[210,86],[198,99],[142,99],[128,84]],pi);g.v([[202+X,86+y],[219+X,76+y],[227+X,62+y]],15,pi);
  for(const[a,b,c,d]of[[139,70,133,36],[157,64,154,26],[176,64,177,24],[194,68,200,34]]){g.v([[a+X,b+y],[c+X,d+y]],15,pi);g.e(c+X,d-2+y,4.6,5,'#ffe4cc')}g.v([[150+X,80+y],[170+X,86+y],[190+X,80+y]],2,ps);g.v([[142+X,92+y],[196+X,92+y]],2,ps)};

// ---------- cómo corren ----------
// Primero los que están más cerca de la arcada. Salen todos al patio, y se los ve alejarse por el hueco.
// Antes salieron de abajo de la escalera, agachados y de a uno.
const ARCO=256,FILA=Juego.alumnos.map(a=>a[0]).sort((a,b)=>Math.abs(hall.gente[a].x-ARCO)-Math.abs(hall.gente[b].x-ARCO));
// el hueco de abajo de la escalera, el piso de adelante, cuánto tarda cada uno en asomar y cada cuánto sale otro
const HUECO=[298,117],AFUERA=[277,124],ASOMA=520,TURNO=430,ORDEN=Juego.alumnos.map(a=>a[0]);
let volvieron=false,sale=null,corre=null,arranca=null,auto=null,subio=false;                     // si ya volvieron del patio; relojes de la salida, de la fuga y del auto, qué hace el auto, y si Tuky ya subió
const ahora=()=>Juego._().reloj;
for(const n of FILA){const q=hall.gente[n],x0=q.x,y0=q.y,i=FILA.indexOf(n),d=Math.abs(x0-ARCO),lado=Math.sign(ARCO-x0)||1;
  const paso=()=>corre===null?0:Math.max(0,ahora()-corre-i*170)*.11,sube=()=>Math.max(0,paso()-d)*.3;
  // la salida: asoma agachado por el hueco, se endereza y camina a su lugar
  const n0=ORDEN.indexOf(n),rato=()=>sale===null?1e9:ahora()-sale-n0*TURNO,largo=Math.hypot(x0-AFUERA[0],y0-AFUERA[1])/.075;
  const donde=()=>{const t=rato(),a=Math.max(0,Math.min(1,t/ASOMA)),b=Math.max(0,Math.min(1,(t-ASOMA)/largo));return b>=1?null:b>0?[AFUERA[0]+(x0-AFUERA[0])*b,AFUERA[1]+(y0-AFUERA[1])*b]:[HUECO[0]+(AFUERA[0]-HUECO[0])*a,HUECO[1]+(AFUERA[1]-HUECO[1])*a]};
  const ver=(k,get)=>Object.defineProperty(q,k,{enumerable:true,configurable:true,get});
  ver('x',()=>donde()?.[0]??x0+lado*Math.min(d,paso()));ver('y',()=>donde()?.[1]??y0-sube());
  ver('dir',()=>corre!==null&&paso()>0?lado:rato()>ASOMA&&donde()&&x0>AFUERA[0]?1:-1);
  ver('anda',()=>paso()>0||!!donde());ver('corre',()=>paso()>0);
  ver('escala',()=>{if(donde()){const k=Math.max(0,Math.min(1,(rato()-ASOMA*.55)/(ASOMA*.6)));return k<1?[1.06-.06*k,.56+.44*k]:null}const l=Math.max(0,y0-sube()<119?119-y0+sube():0);return l?[1-l*.022,1-l*.022]:null});
  ver('marco',()=>donde()&&rato()<ASOMA*.6?[270,60,21,70]:paso()&&y0-sube()<118?[239,60,35,70]:null);
  q.si=j=>m(j,'salieron')&&!m(j,'planearon')&&(!m(j,'corrieron')||m(j,'seFue')&&volvieron)&&y0-sube()>104&&rato()>0}
async function correr(j){sale=null;corre=ahora();for(let i=0;i<13;i++){j.sonar('paso');await j.esperar(170)}}
async function asomar(j){volvieron=true;sale=ahora();j.marcar('entrada.salieron');for(let i=0;i<ORDEN.length;i++){j.sonar('paso');await j.esperar(TURNO)}await j.esperar(900);sale=null}

// ---------- se tientan ----------
// Se aguantan la risa, y cada vez les cuesta más. tentados: quién y con cuánta fuerza, de 1 a 3.
// Un codazo dura medio segundo: el que lo da saca el codo y el de al lado, a la derecha, salta en el lugar.
const tentados=new Map(),codazos=new Map(),CODAZO=520;
const golpe=n=>{const c=codazos.get(n),t=c===undefined?1e9:ahora()-c;return t>=0&&t<CODAZO?t:null};
const antesDe=n=>ORDEN[ORDEN.indexOf(n)-1];
for(const n of ORDEN){const q=hall.gente[n],get=k=>Object.getOwnPropertyDescriptor(q,k).get,x=get('x'),y=get('y'),escala=get('escala'),k=ORDEN.indexOf(n);
  const da=()=>golpe(n),recibe=()=>k?golpe(antesDe(n)):null,salta=()=>{const t=recibe();return t!==null&&t>130&&t<360};
  const ver=(p,g)=>Object.defineProperty(q,p,{enumerable:true,configurable:true,get:g});
  ver('tentado',()=>tentados.get(n)||0);ver('codea',()=>{const t=da();return t!==null&&t>60&&t<330});
  ver('x',()=>x()+(q.codea?3.5:0)+(salta()?4:0));ver('y',()=>y()-(salta()?2.5:0));
  // al tercer ataque, algunos se doblan
  ver('escala',()=>escala()||(q.tentado>2&&k%2===0?[1.03,.93+.03*Math.sin(ahora()/90+k)]:null))}
const serios=()=>{tentados.clear();codazos.clear()};
const tentar=(f,...ns)=>{for(const n of ns)tentados.set(n,f)},codear=(j,n,en=0)=>{codazos.set(n,ahora()+en);j.sonar('tela')};
const uf=(j,n,t)=>{j.sonar('pfff');return j.decir(n,t)};
const RISAS=[
  // la «prueba»
  async j=>{tentar(1,'larralde');await j.esperar(350);tentar(1,'fridel');await uf(j,'fridel','Pfff…');tentar(1,'torriani','marquevichi');await j.decir('cieri','Shhh.');tentar(1,'cieri','santamaria');await j.esperar(800)},
  // «A buscar unas pruebas»
  async j=>{tentar(2,'marquevichi','santamaria');tentar(1,'torriani','fridel');await uf(j,'marquevichi','Jjj… jjj…');codear(j,'fridel');codear(j,'cieri',240);await j.esperar(800)},
  // «Por eso me cuesta encontrarlas»
  async j=>{tentar(2,...ORDEN);await uf(j,'torriani','Pffffjjj…');codear(j,'santamaria');await j.esperar(650)},
  // «Mantenimiento»: los codazos van de punta a punta, y los liga el último
  async j=>{tentar(3,...ORDEN);j.sonar('pfff');await j.esperar(500);ORDEN.slice(0,-1).forEach((n,i)=>codear(j,n,i*210));await j.esperar(210*ORDEN.length+150);await j.decir(ORDEN.at(-1),'¡Ay!');await j.esperar(250)}];
async function tentarse(j,n){await RISAS[n](j)}

// ---------- quién se ve en cada escena ----------
const llegaron=j=>m(j,'planearon')&&!m(j,'escaparon');
const e=hall.gente.elisa;Object.defineProperties(e,{x:{enumerable:true,get:()=>llegaron(Juego.api)?74:30},y:{enumerable:true,get:()=>llegaron(Juego.api)?129:104}});e.dir=1;e.si=llegaron;
[['joan',110,133],['rizo',146,128],['ferrando',182,133]].forEach(([n,x,y])=>hall.gente[n]={x,y,dir:1,si:llegaron});
hall.sinTuky=j=>m(j,'seFue')&&!llegaron(j);
vereda.sinTuky=()=>subio;
vereda.gente.elisa.si=j=>!m(j,'seFue');
for(const c of['elisa','auto'])vereda.cosas[c].si=j=>!m(j,'seFue');
const encima=vereda.encima;
vereda.encima=(g,t,j)=>{if(!m(j,'seFue'))return encima(g,t,j);if(!auto)return;
  const d=arranca===null?0:(ahora()-arranca)/1000,salto=auto==='risa'&&!d?Math.floor(t/110)%2:0;
  g.x.save();g.x.translate(-Math.round(d*d*95),salto);A.auto(g,t,null,()=>A.enAuto(g,subio?['elisa','tuky']:['elisa'],t));g.x.restore()};

// ---------- el encuentro ----------
async function encuentro(j){
  await j.decir('fridel','¿Y usted a qué vino, profe?');
  await G(j,'A buscar unas pruebas.');await tentarse(j,1);
  await j.decir('cieri','Pero creo que usted hace mucho que no toma ninguna prueba, Gerardo.');
  await G(j,'Por eso me cuesta encontrarlas.');await tentarse(j,2);
  await G(j,'¿Y ustedes a qué vienen?');serios();
  await j.decir('larralde','Mantenimiento.');await tentarse(j,3);serios();
  await G(j,'¿Y qué es eso que tienen abajo del brazo?');
  await j.decir('santamaria','El otro brazo, profe.');
  await j.decir('torriani','Un apunte. De conocimiento de los materiales.');
  await j.caminar(206,134);j.mirarA(1);
  j.dar('hechos3');j.sonar('papel');await G(j,'¡La número 3! ¡El rumor era verdad!');
  await G(j,'Son ustedes. Ya lo sospechaba. Cieri, Santamaría, Larralde, Torriani, Fridel… y Marquevichi.');
  await j.decir('marquevichi','Siempre me cuentan último.');
  await j.decir('marquevichi','Ojalá se pudra en el infierno, profe.');
  await G(j,'Denme todas. Todas. ¿Hay más en la escuela?');
  await j.decir('cieri','No.');
  await j.decir('larralde','Ninguna.');
  await j.decir('torriani','Cero.');
  await j.decir('marquevichi','Yo recién llego.');
  await j.decir('fridel','No, profe. Y menos en el taller, el patio, el laboratorio, computación, la preceptoría y el tercer piso que se cae.');
  await j.esperar(700);
  await j.decir('santamaria','Marquitos.');
  await j.decir('fridel','Dije «menos».');
  await G(j,'Sócrates decía que, si uno pregunta bien, la verdad sale sola. Con ustedes sale aunque pregunte mal.');
  await G(j,'¡Que nadie se mueva!');
  await j.decir('cieri','¡Dale, Bato! ¡Corré!');
  await correr(j);j.marcar('entrada.corrieron');corre=null;
  await G(j,'Se movieron.');
  await G(j,'Zenón decía que el movimiento no existe. Estos seis no leyeron a Zenón.');
  await G(j,'Bueno. Se acabó. Le voy a decir la verdad a Elisa.');
  await salir(j)}

async function salir(j){await j.correr(38,132);j.sonar('puerta');await j.irA('vereda',80,124,1)}

// Al irse en el auto se lleva todo lo suyo: los seis arrancan solamente con lo que encuentran.
const vaciar=j=>{for(const o of[...Juego._().E.inv])j.quitar(o)};

// La confesión. Elisa ya sabía todo.
async function avisar(j){
  if(m(j,'seFue'))return j.irA('hall',44,132,1);
  await G(j,'¡Elisa! ¡Elisa!');await j.correr(186,131);j.mirarA(1);
  await L(j,'¿Ya volviste? Te había calculado cinco horas. Estoy impresionada.');
  await G(j,'Te tengo que decir la verdad. No vine a buscar las pruebas.');
  await L(j,'No me digas. ¿Ahora pongo la cara?');
  await G(j,'Vine a sacar una revista. «Hechos», se llama. Los de sexto B la iban a dejar abajo de los pupitres.');
  await L(j,'¿Una revista? ¿En este colegio? Primera noticia.');
  await G(j,'Creo que tenés una dentro del libro de Romero.');
  await L(j,'Emmm… ah, creí que era un señalador…');
  await G(j,'¡Encontré a un montón de alumnos con la número 3 abajo del brazo! ¡Y se me escaparon al patio!');
  await L(j,'¡Qué barbaridad, Gerardo! ¡Odio a Santamaría! ¡Lo odio!');
  await G(j,'Todavía no te dije quiénes eran.');
  await L(j,'Es un odio preventivo. Y tu gráfico, el de la número 1… ¡qué vergüenza!');
  await G(j,'¿Entonces ya conocías las revistas?');
  await L(j,'Todo el colegio conoce las Hechos, amorcito.');
  await G(j,'San Agustín necesitó trece libros para sus Confesiones. A mí me salió en un minuto.');
  await L(j,'Él tenía más para contar.');
  await G(j,'Hay que buscar las copias… Por aquí cerca viven Ferrando, Joan y Rizzo.');
  await G(j,'¿Qué te parece si vamos a buscarlos y les decimos que los chicos entraron al colegio a medianoche?');
  await L(j,'Me parece bien, amor. Por fin ponés mano dura con esos delincuentes menores de edad.');
  await L(j,'Cerrá la puerta, que voy prendiendo el auto.');
  await j.fundido(()=>{auto='quieto';j.marcar('entrada.seFue')});
  await j.caminar(98,124);j.mirarA(-1);
  auto='risa';await L(j,'Jajaja.');
  await L(j,'La mujer intermitente… ¡Jajajaja!');
  await L(j,'No sé si denunciarlos o llenarlos de positivos.');
  await G(j,'Pobre. Se la escucha llorar desde acá.');
  auto='quieto';await j.caminar(200,130);
  await G(j,'¿Estabas llorando?');
  await L(j,'De la bronca. Subí.');
  await j.fundido(()=>{subio=true;vaciar(j)});
  arranca=ahora();j.sonar('auto');await j.esperar(2300);auto=arranca=null;
  await j.irA('hall',44,132,1);subio=false}

// Con el colegio vacío, los seis vuelven a juntarse.
async function plan(j){
  vaciar(j);   // por si la partida se guardó antes
  await asomar(j);
  await j.decir('fridel','Volvimos al mismo lugar.');
  await j.decir('santamaria','Nadie busca dos veces abajo de la misma escalera.');
  await j.decir('larralde','Balance: nos sacó las que teníamos. Quedan las que ya repartimos. Taller, patio, laboratorio, computación, preceptoría y tercer piso.');
  await j.decir('torriani','Gracias, Marquitos.');
  await j.decir('fridel','Dije «menos».');
  await j.decir('cieri','Vuelve con Joan. Si encuentran una sola, repetimos hasta el 2005. Hay que juntarlas todas y no dejar ni una huella.');
  await j.decir('torriani','Cada uno a un lugar, con su linterna. En paralelo. Si se quema uno, los otros siguen andando.');
  await j.decir('marquevichi','El tercer piso lo agarro yo. Total, si se cae, ya estoy arriba.');
  await j.decir('fridel','¿Y si vamos todos juntos?');
  await j.decir('torriani','Eso es en serie, Marquitos. Ya sabés cómo termina.');
  await correr(j);
  await j.fundido(()=>{j.marcar('entrada.planearon');j.marcar('entrada.todoLuz',false)});corre=null;
  await llegada(j)}

// Entran los profesores, a oscuras. Después de esto se elige personaje.
async function llegada(j){
  await j.narrar('Veinte minutos después.');j.sonar('puerta');await j.esperar(400);
  await G(j,'¿Quién apagó la luz?');
  await L(j,'¿Quién podría ser, amorcito? Qué misterio, ¿no?');
  await G(j,'Juro que están por aquí.');
  await G(j,'Yo vine a buscar unas evaluaciones y los encontré con unas revistas debajo de la escalera.');
  await G(j,'No recuerdo quiénes estaban, estoy nervioso.');
  await G(j,'Torriani y Santamaría estaban seguro. Y Leandro Cieri…');
  await G(j,'Y creo que Carabota, o esos chicos nuevos que les dicen «los papis». No recuerdo.');
  await j.decir('joan','Le creemos, Gerardo. Usted sería incapaz de mentir.');
  await L(j,'Sí, es incapaz.');
  await j.decir('rizo','Entonces, a caminar los pasillos. Uno cerca de cada lugar. Y con mucho ruido, así los asustamos.');
  await j.decir('joan','Estoy ansioso de encontrar a cada uno de ellos y dejarlos encerrados en dirección hasta la madrugada.');
  await L(j,'¿Presos? ¡Qué barbaridad! ¿Y si viene un padre?');
  await j.decir('joan','Hasta que venga algún padre, podremos disfrutar del castigo: tengo puesta una cámara oculta.');
  j.marcar('entrada.escaparon');await Juego.repartir(j)}

// Retoma en el punto justo si alguien cerró en el medio.
window.Revistas={encuentro,asomar,tentarse,serios,pagina,mostrar:j=>{j.sonar('papel');return j.primerPlano(pagina,'La puedo mirar solamente así, con la mano adelante.')},
  seguir:j=>j.historia()||m(j,'escaparon')?(vaciar(j),Juego.repartir(j)):m(j,'planearon')?llegada(j):m(j,'seFue')?plan(j):salir(j)};
const entrar=vereda.alEntrar;
vereda.alEntrar=j=>{if(!m(j,'corrieron'))return entrar(j);j.historia();return avisar(j)};
// Acomoda las partidas a medio encuentro y las de versiones anteriores.
Juego.alSeguir=d=>{const k=n=>d.marcas['entrada.'+n],pon=(n,v=true)=>{if(v)d.marcas['entrada.'+n]=v;else delete d.marcas['entrada.'+n]};
  // las partidas de cuando eran cinco suman a Marquevichi, en su lugar
  if(d.grupo){if(!d.grupo.includes('marquevichi')){d.grupo.push('marquevichi');d.otros.marquevichi={sala:'tercero',x:176,y:138,dir:1,inv:[]};d.fin=false}return}
  if(d.fin&&d.sala==='hall')d.fin=false;
  if(k('leyo')&&!k('seFue'))pon('corrieron');                          // antes, después de leerlas salía a avisar
  if(k('pruebas')&&!k('salieron')){pon('copas');pon('ruido')}           // antes había que encontrar unas pruebas
  if(k('salieron')&&!k('corrieron')&&!k('seFue')){for(const n of['salieron','todoLuz','requisa'])pon(n,false);pon('copas');pon('ruido');d.inv=[...d.inv.filter(o=>!/^hechos/.test(o)),'hechos1','hechos2']}};
}
