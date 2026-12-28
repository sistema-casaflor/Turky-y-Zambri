// El aula de computación, en el segundo piso. Empieza acá Santamaría. Elisa cuida del otro lado de la puerta, a su manera.
// Ocupa el lugar que tenía la biblioteca: las partidas viejas se pasan solas (Juego.migrar, en lugares/comun.js).
{
const A=Arte,{azar}=Dibujo,falta=j=>j.marca('computacion.regalo')&&!j.marca('computacion.salvo');
// Lo que puede hacer el Leprus. Cada renglón es un lugar: el botón y lo que pasa allá. Para sumar un efecto, sumar un renglón.
const LEPRUS={
  laboratorio:{nombre:'LABORATORIO',pasa:'En el laboratorio, los displays empezaron a contar para atrás. Ferrando los está retando de a uno.'},
  taller:{nombre:'TALLER',pasa:'En el taller, la máquina del pañol contesta «una cosa es una cosa». Tuky le dijo «y otra cosa es otra cosa». Van a estar un rato.'},
  preceptoria:{nombre:'PRECEPTORIA',pasa:'En preceptoría, la cuota de equipamiento figura en cero pesos. Joan la está corrigiendo a mano, alumno por alumno.'},
  patio:{nombre:'PATIO',pasa:'En el patio, el parlante toca la marcha nupcial cada cuatro segundos. Rizzo busca a los novios.'},
  tercero:{nombre:'TERCER PISO',pasa:'En la obra, un cartel luminoso avisa que el tercer piso se inaugura mañana. Rizzo está dando las gracias.'}};
// una computadora de 1998: monitor de tubo y teclado
const Puesto=(g,x,y,k)=>{const {pieza,TINTA}=A,P=l=>l.map(([a,b,c])=>[x+a*k,y+b*k,c]);pieza(g,P([[8,24],[20,24],[23,31],[5,31]]),'#b8ac9c',1.2);pieza(g,P([[0,1],[27,0],[27.6,24],[.6,25]]),'#e8e0d0',1.5);g.poli(P([[23,.6],[27,.2],[27.4,23.6],[23.4,24]]),'#b8ac9c');
  const v=P([[3,4],[21.6,3.4],[21.6,19],[3.4,19.6]]).map(p=>[p[0],p[1],1]);pieza(g,v,'#1c3468',1.2);g.en(v,()=>g.poli(P([[13,2],[18,2],[9,21],[4,21]]),'#34549c'));g.e(x+24.6*k,y+21*k,.9,.9,'#2cd070')};
Juego.objeto('iliada',{nombre:'Ilíada multimedia',icono:p=>{A.pieza(p,[[4,3.4],[19,2.2],[19.6,20],[4.6,21.4]],'#e8304c',1.6);p.poli([[4,3.4],[7,3.1],[7.4,21],[4.6,21.4]],'#a01c4c');p.v([[9.6,6.4],[16.6,5.9]],1.4,'#ffd45c');A.pieza(p,[[9.4,10],[17,9.6],[17.2,17.4],[9.6,17.8]],'#3c3c9c',1);p.r(11,14,4,4,'#fffae0');p.r(12,10,3,2,'#c8c0f0')},mirar:'La Ilíada multimedia. Viene en cuarenta disquetes. En el treinta y nueve recién llegan a Troya.',abrir:'La caja está vacía. Los disquetes se usaron para pasar jueguitos.',conNada:'Una enciclopedia resuelve casi todo. Esto, no.'});
Juego.sala('computacion',{
  inicio:[170,136],piso:[56,126,300,150],ambiente:{musica:'biblioteca',lluvia:0},
  brillos:()=>[[160,44,40,'#8fa4ff',.45,1,6]],
  fondo(g,j){const {pieza,caja,TINTA}=A,R=azar(21);
    A.muro(g,{alto:['#5c8cd8','#78a8f0','#4464b0','#343c80'],bajo:['#4c4c98','#38387c'],zocalo:'#241c54',filo:'#7c84d8',moldura:'#ffe4b0',lx:160});A.damero(g,'#8c88c8','#a8a8e0','#4c4890');
    Aula.puerta(g,6,false);Aula.puerta(g,286,'der',1);
    // estante de programas: cajas, carpetas y disquetes
    pieza(g,[[51,18],[103,16.6],[102,118.6],[52.6,118.6]],'#a85038',1.6);pieza(g,[[49,14.6],[105,13],[104,19],[50.4,20]],'#d87848',1.4);g.v([[51,16],[103,14.6]],.9,'#ffb070');
    for(let e=0;e<5;e++){const y=22+e*19;g.poli([[55.6,y],[99,y-.4],[99,y+15],[55.6,y+15]],'#48184c');for(let X=56.6;X<94;){const a=5+R()*3.6,h=9+R()*4.6,c=['#e8304c','#3c8cdc','#2cae90','#ffc02c','#b48cf0','#ff7c2c','#fffae0'][R()*7|0];if(X+a>98.6)break;pieza(g,[[X,y+15-h],[X+a,y+14.6-h],[X+a,y+15],[X,y+15]],c,.8);g.r(X+1.4,y+18-h,a-2.6,2,'#fffae0');g.v([[X+1.6,y+13],[X+a-1.6,y+13]],.8,'#00000050');X+=a+.6}pieza(g,[[53.6,y+15],[101,y+14.6],[101,y+17.8],[53.6,y+18]],'#d87848',1)}
    Aula.ventana(g,142,24,36,34);
    // impresora de matriz de puntos, con el papel continuo
    pieza(g,[[106,99],[132,98.4],[131,118.6],[107,118.6]],'#7c4490',1.3);g.poli([[109,102],[129,101.6],[128.4,118],[109.4,118]],'#48205c');g.f([[112,84,1],[126,83.6,1],[127,70],[123,66],[113,67],[110.6,72]],'#fffae0');for(let i=0;i<5;i++){g.v([[114,71+i*2.8],[124,70.8+i*2.8]],.8,'#7c6ca0');g.e(111.8,70.6+i*3,.5,.5,TINTA);g.e(126,70.4+i*3,.5,.5,TINTA)}pieza(g,[[104.6,85],[133.6,84],[134,98],[104,98.6]],'#e8e0d0',1.4);g.poli([[107,88],[131,87.4],[131,91],[107,91.4]],'#48405c');g.e(108.6,95,1.1,1.1,'#2cd070');g.e(112.4,95,1.1,1.1,'#ffc02c');for(let i=0;i<4;i++)g.v([[118+i*3.4,93.4],[118+i*3.4,96.6]],1,'#a89c90');
    // la mesa del medio, con la PC grande
A.agrandar(g,165,1.12,1.12,()=>{    Aula.mesa(g,137,99,56,17,'#e8a058','#7c3c58');Puesto(g,143,64,1.12);caja(g,176,76,13,23,'#e8e0d0',{s:'#b8ac9c',l:'#fff',i:.6,b:1.2});g.r(178.6,80,7,1.6,'#48405c');g.r(178.6,83.4,7,1.6,'#48405c');g.e(180,93,1.2,1.2,'#2cd070');g.e(184,93,1.2,1.2,'#a89c90');},118.4);
    A.agrandar(g,165,1.12,1.12,()=>{if(j.marca('computacion.teclado')){pieza(g,[[143,96.4],[171,95.6],[173,100.6],[142,101.4]],'#e8dcb8',1.2);for(let y=0;y<2;y++)for(let x=0;x<8;x++)g.r(145+x*3.2,97.2+y*1.9-x*.1,2.2,1.2,(x+y*3)%5?'#fffdf2':'#a898d8')}});
    // armario de chapa, con el manual de LOGO arriba
    pieza(g,[[199,24],[235,22.6],[234,118.6],[200,118.6]],'#8ca4d0',1.6);g.v([[200.6,25.6],[233.4,24.2]],.9,'#e0ecff');g.poli([[229,23.4],[234.6,23],[233.8,118],[229,118]],'#6478b0');g.v([[217,24],[217,118]],1.4,TINTA);for(const x of[203,220.6])for(let i=0;i<3;i++)g.v([[x,32+i*3],[x+9,31.8+i*3]],1,'#5c70a8');g.v([[213.6,68],[213.6,76]],2.4,TINTA);g.v([[213.6,68],[213.6,76]],1.2,'#ffd45c');g.v([[220.4,68],[220.4,76]],2.4,TINTA);g.v([[220.4,68],[220.4,76]],1.2,'#ffd45c');Aula.cartel(g,217,50,'LOGO','#ffd45c','#7c2c44');pieza(g,[[204,17.4],[222,16.6],[222,22.6],[204,23.4]],'#2cae90',1.1);g.v([[206.6,20.4],[216,20]],1.2,'#fffae0');
    // los puestos del fondo
A.agrandar(g,254,1.1,1.1,()=>{    Aula.mesa(g,238,97,33,18,'#e8a058','#7c3c58');Puesto(g,242,69,.86);},118.4);
    // fichero de disquetes
    caja(g,273,84,13,34,'#d87848',{s:'#a84c40',i:.6,l:'#ffb070'});for(let i=0;i<4;i++){caja(g,274.8,87.6+i*7.6,8.8,5.6,'#ffb868',{i:.3,b:1});g.e(279.2,90.6+i*7.6,1,1,'#7c2c44')}
    if(falta(j))Aula.paquete(g,39,108);
    Aula.noche(g,[[160,80,60,'#b0c8ff',.5],[160,40,40,'#a8b8f0',.3]])},
  async alEntrar(j){
    if(!j.marca('laboratorio.salio')&&j.esta('larralde')&&j.esta('santamaria'))return encuentro(j);
    if(j.quien!=='santamaria'||!await Juego.expediente(j,'computacion',10,'el aula de computación','Santamaría'))return;
    await j.decir('santamaria','Las copias de acá las dejé en el armario, atrás del manual de LOGO. Después alguien le puso llave. Y Zambri está del otro lado de la puerta.');
    await j.decir('elisa','No hay nadie. Lo digo en voz alta, por si alguien pregunta.')},
  pista:async j=>j.yo(j.quien==='larralde'?(j.marca('laboratorio.salvo')?'Mi paquete está fichado. Más oficial que eso, no hay.':'El fichero de disquetes no lo abre nadie. Mi paquete va ahí, pero con luz: hay que leer las letras.'):pistaBato(j)),
  cosas:{
    elisa:{nombre:'ruidos del otro lado',zona:[9,37,20,28],pie:[62,134],mirar:'No se ve a nadie. Se escucha pasar una página, y después una tos muy educada. Es Zambri.',con:{paquete:dejar},empujar:'Ni en un cuento fantástico.',agarrar:'Un ruido no se agarra. Se escucha.',usar:'Zambri no se usa. Se cita, con fecha.'},
    puerta:{nombre:'puerta de computación',zona:[0,26,38,92],pie:[72,132],salida:true,mirar:'La puerta principal. Del otro lado hay una profesora de historia. O sea, siglos de vigilancia.',con:{paquete:dejar}},
    regalo:{si:falta,nombre:'el regalo',zona:[36,102,22,20],pie:[70,132],mirar:'Un paquete contra la puerta, con tapa en griego. Si fuera Zambri, no me podría resistir.',agarrar:async j=>{if(j.quien!=='santamaria')return j.yo('Es la trampa de Bato. No la toco.');j.marcar('computacion.regalo',false);j.dar('paquete');await j.yo('Me lo llevo de vuelta. Un narrador también se arrepiente.')}},
    pasillo:{nombre:'puerta al laboratorio',zona:[284,26,34,92],pie:[288,134],salida:true,mirar:'Comunica con el laboratorio, por adentro. Compartían un cable.',abrir:async j=>{if(!j.marca('laboratorio.libre'))return j.yo('Por ahí anda Ferrando, contando en voz alta. Va por once mil. En binario, es menos.');if(j.quien!=='larralde'&&!j.marca('laboratorio.salio'))return j.yo('Ferrando se fue. Espero acá: el que tiene que llegar es Larry. Es lo que pide el capítulo.');j.sonar('puerta');await j.irA('laboratorio',258,134,-1)}},
    estante:{nombre:'estante de programas',zona:[50,14,54,72],pie:[84,130],mirar:'Tercer estante: Atlas, Atlas, un curso de mecanografía, Atlas y la Ilíada multimedia, en cuarenta disquetes. En el treinta y nueve recién llegan a Troya.',agarrar:libro,abrir:libro,usar:libro},
    armario:{nombre:'armario',zona:[198,16,37,102],pie:[218,130],mirar:['Un armario de chapa. Arriba está el manual de LOGO. Es el libro más moderno del aula.','Adentro del manual había un papel con dibujitos: una mano, una vela, una cruz. Estoy seguro de que significa algo. Las instrucciones dicen «pasar a otra letra», pero no dicen a cuál.'],agarrar:armario,abrir:armario,con:{tarjeta},usar:'Capítulo uno: la tortuga. Capítulo dos: la tortuga gira.'},
    impresora:{nombre:'impresora',zona:[104,66,30,52],pie:[118,132],mirar:'Una impresora de agujas. En el papel quedó una carta de agradecimiento al colegio. Muy sentida. Si uno se saltea un renglón de cada dos, cambia bastante.',agarrar:'El papel es continuo. Si me llevo una hoja, me llevo todas.',usar:async j=>{await j.yo('Una página de prueba. Cortita.');j.sonar('torno');await j.yo('Hace el ruido de un tren que pide perdón.');await Ronda.ruido(j)}},
    pc:{nombre:'computadora',zona:[139,55,54,43],pie:[164,132],mirar:j=>j.yo(j.marca('computacion.arranco')?'Arrancó. El único documento es el de la Hechos 2, el que está todo en dibujitos.':j.marca('computacion.teclado')?'Una 486, ahora con teclado. En el gabinete dice «turbo». Nadie se animó a averiguar qué hace.':'Una 486 sin teclado. En la mesa quedó la marca, y un papel: «secuestrado, preguntar en preceptoría».'),
      usar:compu,abrir:compu,agarrar:'Pesa como un compañero. Se queda.',con:{teclado,leprus}},
    puestos:{nombre:'computadora del fondo',zona:[237,62,36,54],pie:[250,132],mirar:'La del fondo. Tiene pegado un cartel: «No anda». Abajo, otro: «Anda, pero no quiere».',usar:'Pide un disquete de arranque. Se lo pide a cualquiera que pase.',con:{leprus:'Esta ya tiene algo peor.'}},
    fichero:{nombre:'fichero de disquetes',zona:[272,84,15,34],pie:[270,134],mirar:'Buscar un disquete lleva veinte minutos. Que después ande, no se sabe.',abrir:'Letra H: «Hechos». La ficha dice «autor: Los Profetas». Abajo, en lápiz: «averiguar quiénes». La doy vuelta.',con:{paquete:async j=>{if(j.quien!=='larralde')return j.yo('Ahí va el de Larry. Dos paquetes en un fichero ya es una colección.');if(!await Ronda.hayLuz(j,'La letra H y la letra N, con linterna, son la misma. Hace falta luz.'))return;await Juego.salvar(j,'laboratorio','Letra H, «Hechos». Cuarenta fichas nuevas. Nadie busca algo en el lugar que le corresponde.')}}},
    ventana:{nombre:'ventana',zona:[139,19,42,46],pie:[160,130],mirar:'Se ve la luna. El patio no, porque es techado, pero se escucha. Marquitos le habla a la puerta. La puerta contesta siempre lo mismo.'},
    companero:{si:j=>j.esta('larralde')&&j.esta('santamaria'),nombre:j=>j.quien==='santamaria'?'Larry':'Bato',zona:j=>{const o=Juego._().E.otros[j.quien==='santamaria'?'larralde':'santamaria'];return o?[o.x-9,o.y-60,18,60]:[0,0,1,1]},pie:j=>{const o=Juego._().E.otros[j.quien==='santamaria'?'larralde':'santamaria'];return[o.x+(o.x>170?-24:24),o.y]},
      mirar:j=>j.yo(j.quien==='santamaria'?'Larry. Llegó por la puerta. En esta historia, eso ya es raro.':'Bato. Cuarenta minutos entre computadoras y ya habla con sangría.'),
      hablar:async j=>{await j.decir('larralde','¿Avanzaste?');await j.decir('santamaria','Tengo el principio y el final. Me falta cómo salimos.')}}
  }});
const pistaBato=j=>{const m=k=>j.marca('computacion.'+k);
  if(m('salvo'))return j.tiene('leprus')?'Lo mío está a salvo. Me queda el Leprus: desde la PC puedo tener ocupado a un docente. A uno por vez.':'Lo mío está a salvo. Por el conducto se puede saber qué le falta a cada uno.';
  if(m('regalo'))return'El regalo está contra la puerta. Falta que Zambri entre y a mí no me vea: prendo la luz, para que se acerque, y me escondo.';
  if(!m('paquete'))return j.tiene('tarjeta')?'La tarjeta Juan 23. En la Hechos 2, página 2, dice para qué sirve de verdad.':'El armario tiene llave. En la Hechos 2, página 2, dice con qué tarjeta se abren los armarios. Marquitos está al lado del kiosco: ahí dejan de todo en garantía.';
  if(m('disfraz'))return'Ya parece un clásico griego. Se lo dejo a Zambri contra la puerta.';
  if(j.tiene('tapa'))return'Tengo la hoja en griego. Falta ponérsela de tapa al paquete.';
  if(m('teclado'))return'El mensaje en clave de la Hechos 2 está en esta PC. Con otra letra, capaz que parece griego.';
  return j.tiene('teclado')?'Tengo el teclado. Lo enchufo en la PC grande.':'Zambri se lleva cualquier cosa que esté en griego. Se la puedo imprimir, pero la PC no tiene teclado. Lo secuestraron en preceptoría, y por el conducto no entra. Lean me lo tiene que dar en mano. En dirección siempre hay lugar.'};
// La PC: sin teclado no arranca. Con el teclado sale el Leprus y se imprime la hoja en griego.
async function compu(j){const m=k=>j.marca('computacion.'+k);
  if(!m('teclado')){await j.yo('La prendo. Dice: «Falta el teclado. Presione F1 para continuar».');return j.yo('Si tuviera dónde presionar F1, no faltaría el teclado.')}
  if(j.quien!=='santamaria')return j.yo('Es la PC de Bato. Si la toco, me contagio algo.');
  const r=await Tecnica.pc({disquete:!m('disquete'),arranco:m('arranco')},q=>{j.marcar('computacion.'+q);if(q==='disquete')j.dar('leprus')});
  if(r!=='griego')return j.yo('La dejo prendida. Total, la luz la paga la cuota.');
  if(m('disfraz')||j.tiene('tapa'))return j.yo('Otra igual. Con una tapa alcanza. Esta la hago un bollo.');
  j.dar('tapa');await j.yo('Una hoja en griego. Que nadie la traduzca.');await Ronda.ruido(j)}
async function teclado(j){j.marcar('computacion.teclado');j.quitar('teclado');j.sonar('tornillo');await j.yo('Enchufado. Le faltan tres teclas. Para lo que hay que escribir, sobran.')}
async function leprus(j){if(!j.marca('computacion.arranco'))return j.yo('Con el Leprus adentro no arranca. Primero tiene que arrancar sola.');
  if(j.quien!=='santamaria')return j.yo('El Leprus lo maneja Bato. Yo no quiero saber cómo se contagia.');
  const l=await Tecnica.leprus(LEPRUS,Juego._().E.marcas.leprus);if(!l)return j.yo('Mejor no. Hoy.');
  j.marcar('leprus',l);j.sonar('torno');await j.narrar(LEPRUS[l].pasa);await j.yo('El Leprus funciona. En la escuela es lo primero que funciona.')}
// Un regalo griego: se deja contra la puerta y Elisa se lo lleva sola. Bato mira, escondido.
async function dejar(j){
  if(j.quien!=='santamaria')return j.yo('Lo de Zambri es cosa de Bato. Yo tengo otro lugar en mente.');
  if(!j.marca('computacion.disfraz'))return j.yo('Así se ve que son revistas. Zambri solo levanta cosas griegas.');
  j.marcar('computacion.regalo');j.quitar('paquete');j.sonar('papel');await j.yo('Lo dejo contra la puerta, bien a la vista.');await j.yo('Ahora falta que Zambri entre. Y que a mí no me encuentre.')}
async function visita(j,d){if(d!=='elisa'||!falta(j))return;
  await j.decir('elisa','¿Y esto? …Está en griego.');await j.decir('elisa','«Soy tan repe…». Qué dialecto raro. Debe ser del norte.');await j.decir('elisa','Un regalo griego. Sé perfectamente cómo termina esto. Me lo llevo igual.');
  return()=>Juego.salvar(j,'computacion','La guardó en la cartera. Es la única que nadie va a revisar.')}
const tapar=(o,texto)=>async j=>{if(j.quien!=='santamaria')return j.yo('Esa idea es de Bato. Yo no me meto.');j.marcar('computacion.disfraz');j.quitar(o);j.sonar('papel');await j.yo(texto)};
Juego.objetos.paquete.con={tapa:tapar('tapa','La hoja en griego queda de tapa. De afuera, un clásico. De adentro, nosotros.'),iliada:tapar('iliada','Meto el paquete en la caja de la Ilíada multimedia. De afuera, Homero. De adentro, nosotros.')};   // la caja: solo en partidas viejas
function libro(j){return j.yo(j.quien==='santamaria'?'La Ilíada multimedia. Zambri ya la tiene: le tocó revisar los cuarenta disquetes. Tiene que ser un griego que no haya visto nunca.':'Los programas son cosa de Bato. Yo leo planos.')}
async function armario(j){if(j.marca('computacion.paquete'))return j.yo('El manual de LOGO se queda. Es patrimonio.');return j.yo(j.quien==='santamaria'?'Con llave. Cuando dejé el paquete, estaba abierto. Alguien ordenó.':'Con llave. Adentro está lo de Bato.')}
async function tarjeta(j){if(j.quien!=='santamaria')return j.yo('El armario es de Bato. Que lo abra Bato, que tiene experiencia.');if(j.marca('computacion.paquete'))return j.yo('Ya está abierto. La tarjeta quedó un poco doblada.');
  j.sonar('tornillo');await j.yo('La paso por la ranura y hago fuerza. Hay cosas que el dinero no puede comprar. Para los armarios, está Juan 23.');j.quitar('tarjeta');await Juego.sacarPaquete(j,'computacion','Acá está. Atrás del manual de LOGO, sin un solo rasguño. Ni el manual.')}
Juego.revista('computacion',2,{x:248,y:44,pie:[250,132],nombre:'una Hechos en la pared',mirar:'Una Hechos número 2, pegada en la pared, abierta en el mensaje en clave. Alguien lo quiso descifrar y se cansó en la segunda manito.',hallar:'La despego. El mensaje en clave está en la página 2.'});
// La primera reunión: Larralde salió gracias a Torriani.
async function encuentro(j){
  await j.caminar(212,136);j.mirarA(-1);
  await j.decir('larralde','Bato. Soy el 00000101.');
  await j.decir('santamaria','¿Cómo saliste?');
  await j.decir('larralde','Gritaron «¡Ferrando!» entre todos. Salió a buscar a alguien. Nunca se acuerda de a quién.');
  await j.decir('santamaria','Primer pasillo libre. ¿Y tu paquete?');
  await j.decir('larralde','Acá. Va al fichero, en la letra H.');
  await j.decir('elisa','Qué noche silenciosa. Casi demasiado.');
  j.marcar('laboratorio.salio')}
Ronda.armar('computacion',{visita,puerta:'puerta',oye:'Alguien tose del otro lado. Tose fuerte, para que se note. Es Zambri: me está avisando.',
  entrada:[50,131,1],vidrio:[9,37,20,28],abierta:g=>Aula.puerta(g,6,true),luz:[43,78],pieLuz:[66,132],
  escondite:{nombre:'abajo de la mesa',zona:[137,101,58,17],pie:[164,132],mirar:'Abajo de la mesa, entre los cables. Hay uno que no va a ningún lado. Lo entiendo.'},
  dibujaConducto:[147,1],conducto:{zona:[147,1,26,16],pie:[160,130]}});
}
