// El taller. Empieza acá Torriani. Tuky da vueltas del otro lado de la puerta.
{
const A=Arte,gira=j=>j.marca('taller.torno');
Juego.objeto('remaches',{nombre:'puñado de remaches',icono:p=>{for(const[x,y,k]of[[5,5,.5],[14,4,-.5],[8,13,-.3],[17,13,.6]]){p.v([[x+1,y+2],[x+1+k*2,y+7]],3.8,A.TINTA);p.v([[x+1,y+2],[x+1+k*2,y+7]],2.3,'#b8b0e4');p.e(x+1,y+1,4,2.2,A.TINTA);p.e(x+1,y+.9,3.1,1.4,'#f0ecff')}},mirar:'Remaches de aluminio. Con estos encuadernamos la Hechos. Mismo largo, misma cabeza. Son una huella.',conNada:'Se puede remachar. La pregunta es si se debe.'});
Juego.sala('taller',{
  inicio:[120,138],piso:[20,126,262,150],ambiente:{musica:'taller',lluvia:0},
  fondo(g,j){const {pieza,caja,TINTA}=A,m=k=>j.marca('taller.'+k);
    A.muro(g,{alto:['#c4c05c','#e0d878','#90984c','#586450'],bajo:['#4c9478','#347068'],zocalo:'#2c3c60',filo:'#6c94a8',lx:120});A.piedra(g,'#8c84a4','#a09ab8','#544c7c');
    Aula.conducto(g,26,24);Aula.puerta(g,284,false);
    // tablero de herramientas, con las siluetas de las que faltan
    pieza(g,[[64.6,20.6],[131,18],[130,56],[66,57.4]],'#d87838',1.6);g.v([[66.6,22],[129.6,19.4]],.9,'#ffb070');
    const he=[p=>{g.v([[72,31],[72,49]],3.6,p?'#e8304c':0);pieza(g,[[67.6,26],[76.6,25],[77,31],[68,32]],'#c8c0f0',1.2)},p=>g.f([[81,26,1],[86,26,1],[85,36],[87,50],[80,50],[82,36]],'#a04c38'),p=>{g.v([[94,34],[94,50]],3.6,TINTA);g.v([[94,34],[94,50]],2.2,'#ffd45c');g.v([[94,25],[94,34]],2.2,TINTA);g.v([[94,25],[94,33]],1.1,'#e8e4ff')},p=>g.f([[100,25,1],[108,25,1],[106,31],[105.6,50],[102.4,50],[102,31]],'#a04c38'),p=>{g.v([[111,25],[114,36],[111,49]],3.2,TINTA);g.v([[118,25],[114,36],[117.6,49]],3.2,TINTA);g.v([[111,25],[114,36]],1.8,'#e8e4ff');g.v([[118,25],[114,36]],1.8,'#e8e4ff');g.v([[114,36],[111,49]],2,'#3c8cdc');g.v([[114,36],[117.6,49]],2,'#3c8cdc')},p=>g.f([[122,24],[127,24],[126,30],[126.4,46],[123,49],[122.4,30]],'#a04c38')];g.v([[72,31],[72,49]],3.6,TINTA);he[0]();g.v([[72,33],[72,48.6]],2.2,'#e8304c');for(const f of he.slice(1))f();
    // tablero eléctrico
    caja(g,142,26,30,38,'#a4b0e0',{s:'#7480c0',l:'#e0e8ff',i:1.4});for(let i=0;i<3;i++){const no=i===1&&!m('fusible');pieza(g,[[146.6+i*7,31.6],[151.6+i*7,31.4],[151.6+i*7,43],[146.6+i*7,43]],no?'#180c30':'#fffae0',1.1);if(!no)g.v([[149.1+i*7,34.6],[149.1+i*7,38]],2.2,'#e8304c')}A.letras(g,'380',149,47.6,'#c01c44');g.f([[157.6,53.6,1],[153.6,58.8,1],[156.4,58.8,1],[155,63,1],[160.6,57,1],[157.6,57,1],[159.6,53.6,1]],'#ffd45c');
    // torno
    for(const x of[95,163])pieza(g,[[x,93],[x+16,93],[x+18,119],[x-2,119]],'#1c7c80',1.4),g.poli([[x+11,93.6],[x+15.6,93.6],[x+17,118.4],[x+11.6,118.4]],'#145c6c');pieza(g,[[89,84.6],[186,83.4],[185,94],[90.4,94.6]],'#2cae90',1.5);g.v([[91,86.2],[184.4,85]],1,'#90f0c8');
    pieza(g,[[91,66],[96,62.6],[116,62.4],[119,66],[118.4,86.4],[91.6,86.6]],'#3cc8a0',1.5,false);g.poli([[112,63.4],[116,63.4],[118.4,66.6],[117.8,85.8],[112,86]],'#1f8c7c');g.e(99,71,3,3,TINTA);g.e(99,70.7,2.2,2.2,'#e8304c');g.e(107,71,3,3,TINTA);g.e(107,70.7,2.2,2.2,'#7cf070');g.v([[97,79],[109,78.8]],1.4,'#1f8c7c');
    g.e(122.6,77,5,7.6,TINTA);g.e(122.4,77,4,6.6,'#e0dcf8');g.e(122.8,77,1.6,2.4,'#6c60a8');g.v([[126,77.4],[161,77.4]],5,TINTA);g.v([[126,77.4],[161,77.4]],3.6,'#ffb43c');g.v([[127,76.6],[160,76.6]],.8,'#fff0a0');pieza(g,[[160,71.6],[174,71],[178,85],[159,85.4]],'#3cc8a0',1.4);g.v([[175.6,74],[182,70]],1.8,TINTA);g.e(183,69.6,2,2,'#e8304c');pieza(g,[[139,80],[149.6,80],[151,86],[138,86]],'#a89cd8',1.1);
    // banco con morsa
A.agrandar(g,45,1.15,1.15,()=>{    Aula.mesa(g,20,92.6,50,21,'#d87838','#7c3850');{const q=m('paquete')?2.4:0;pieza(g,[[29,97-q*.2],[45,96.6-q*.2],[45,103+q],[29,103.4+q]],'#b85c34',1.1);g.e(37,100+q*.6,1.3,1.1,'#ffd45c')}pieza(g,[[30,83],[42,82.6],[43,92.4],[29,92.6]],'#3c6cdc',1.3);pieza(g,[[42.6,84],[50,83.8],[50,88.6],[42.8,89]],'#c8c0f0',1.1);g.v([[50,86.2],[54.6,86]],1.5,TINTA);g.v([[54.8,83],[54.8,89.4]],1.5,TINTA);for(let i=0;i<4;i++){g.v([[58+i*2.4,91.6],[58.2+i*2.4,88.6]],1.1,'#e8e4ff');g.e(58.2+i*2.4,88,1.3,.8,'#fff')}},118.4);
    // el banco escolar
A.agrandar(g,212,1.15,1.15,()=>{    g.v([[202,102],[203,121.6]],2.8,TINTA);g.v([[222,102],[221,121.6]],2.8,TINTA);g.v([[202,102],[203,121.4]],1.4,'#8c78d0');g.v([[222,102],[221,121.4]],1.4,'#8c78d0');pieza(g,[[200.6,97],[223.4,96.6],[222.6,104],[201.4,104]],'#c05838',1.1);pieza(g,[[197.6,93.6],[226,92.4],[225.4,97],[198.4,97.6]],'#ffa850',1.3);g.v([[199.6,94.8],[224,93.8]],.8,'#ffe0a0');},121.6);
    if(!m('hechos1'))A.agrandar(g,212,1.15,1.15,()=>pieza(g,[[216.6,119.4],[224.4,119],[225,122],[216,122.2]],'#fffae0',.9),121.6);
    // pared de cartón
    pieza(g,[[232.6,40.6],[271,38.6],[270,84],[234,85.4]],'#e8b070',1.6);for(let x=237;x<269;x+=3.2)g.v([[x,41.6],[x+.3,83]],.9,'#c88850');g.v([[234,41.8],[269.6,39.8]],1,'#ffdca0');g.v([[234,48],[239,41]],3.4,'#fff0cc');g.v([[264,84],[270,76]],3.4,'#fff0cc');
    if(m('salvo')){caja(g,243.6,54.6,17,15,'#c8c0f0',{s:'#9488cc',i:.8});for(const[x,y]of[[246,57],[258,56.6],[246.4,67],[258,66.8]])g.e(x,y,1.2,1.2,'#5c4c98')}else{g.f([[245,56,1],[250,57],[253,53,1],[256,57],[260,58,1],[258,63],[260,69,1],[254,67.6],[250,71,1],[248,66],[244,65,1],[246.6,61]],TINTA);g.f([[247,58],[253,56],[257.6,60],[257,66],[250,68.4],[247.6,63]],'#24307c');if(m('pared'))pieza(g,[[248,59.6],[257,59],[257.4,66],[248.6,66.4]],'#fffae0',.9)}
    Aula.noche(g,[[124,60,80,'#ffe0a0',.5]])},
  vivo(g,t,j){if(gira(j)){for(let i=0;i<4;i++)g.r(126,75+(Math.floor(t/40)+i*2)%5,34,1,i%2?'#ffd88a':'#a8742a');for(let i=0;i<5;i++){const k=(t/9+i*13)%30;g.p(142+k*.6,80+k*k/40-6,'#ffe9a0')}}},
  async alEntrar(j){if(!await Juego.expediente(j,'taller',9,'el taller','Torriani'))return;
    await j.decir('tuky','Kant salía a caminar siempre a la misma hora. Yo voy y vengo a cualquiera.');
    await j.decir('torriani','Lo que nos sacó lo dejó en la sala de profesores, bajo llave. Lo dijo en voz alta, tres veces. La Hechos de acá está en el cajón del banco. El cajón no abre. Es el mejor escondite del taller: lo hizo el taller.');await j.decir('torriani','Y no hay luz: le falta un fusible al tablero. Lo que tenga que hacer, que sea con linterna.')},
  pista:async j=>{
    if(!j.marca('taller.paquete'))return j.yo(j.marca('taller.morsa')?'El cajón del banco ya está libre. Falta abrirlo.':'La revista está en el cajón del banco, y el cajón está trabado. Algo que cuelga adelante no lo deja salir.');
    if(!j.marca('taller.pared'))return j.yo('El agujero de la pared tiene la medida justa de una revista. No es casualidad: es cartón.');
    if(j.marca('taller.salvo'))return j.yo('Lo mío está a salvo, y el torno sigue girando. Por el conducto puedo preguntar quién necesita algo.');
    if(!j.tiene('remaches'))return j.yo('Hay que cerrar el agujero de la pared. En el banco hay remaches.');
    if(j.tiene('fusible'))return j.yo('Este fusible va en el tablero eléctrico. El hueco del medio.');
    if(!j.marca('taller.fusible'))return j.yo('Para remachar hace falta luz, y acá falta un fusible. En el laboratorio hay. Larry está del otro lado del conducto.');
    if(j.marca('taller.alreves')&&!j.marca('taller.fases'))return j.yo('El torno gira al revés. En la tapa del tablero dice qué hacer: cortar la llave general y cambiar dos cables entre sí.');
    if(!gira(j))return j.yo('Ya hay corriente. Pero los remaches hacen ruido. Si algo hiciera más ruido que yo… Algo grande, que gire.');
    return j.yo('Tuky está embobado con el torno. Prendo la luz y cierro el agujero, tranquilo.')},
  cosas:{
    tuky:{nombre:'ruidos del otro lado',zona:[287,37,20,28],pie:[262,136],mirar:j=>j.yo(gira(j)?'Silencio. Tiene la oreja pegada a la puerta. Está escuchando el torno.':'No se ve a nadie. Se escuchan pasos largos y una voz que se contesta sola. Es Tuky.'),empujar:'Empujar un ruido es trabajo al vicio.',agarrar:'No tiene de dónde.',usar:'No viene con manual.'},
    puerta:{nombre:'puerta del taller',zona:[278,26,40,92],pie:[258,136],salida:true,mirar:'La puerta. Cierra casi siempre.'},
    conducto:{zona:[26,24,26,16],pie:[40,130]},
    tablero:{nombre:'tablero eléctrico',zona:[142,26,30,38],pie:[156,130],mirar:j=>j.yo(j.marca('taller.fusible')?'Los tres fusibles en su lugar. Trescientos ochenta volts. Se siente en los dientes.':'Faltan fusibles: uno. Sin ese, el torno es una mesa carísima.'),
      usar:tablero,abrir:tablero,agarrar:'La primera lección del taller es no hacer eso.',
      con:{fusible:async j=>{j.marcar('taller.fusible');j.quitar('fusible');j.sonar('tornillo');await j.yo('Fusible colocado. Hay tensión. En el tablero, y en general.');await j.yo('Ahora anda la luz. El torno, hay que probarlo.')},remaches:'Remachar un tablero con tensión. Así empiezan las leyendas.'}},
    torno:{nombre:'torno',zona:[92,66,92,52],pie:[136,130],mirar:'El torno. Gira para un solo lado. Se lo tendrían que mostrar a Tuky.',usar:prender,abrir:prender,empujar:'Seiscientos kilos. Es lo único del edificio que está bien apoyado.',agarrar:'Es de la cooperadora. Y pesa como la cooperadora.'},
    banco:{nombre:'banco de trabajo',zona:[16,75,59,43],pie:[52,132],mirar:j=>j.yo(j.marca('taller.paquete')?'La morsa, unos remaches y una planilla de uso del torno. Está en blanco. Nadie la llenó nunca.':j.marca('taller.morsa')?'La morsa quedó derecha y el cajón, libre.':'El banco, la morsa y un cajón. La manija de la morsa cuelga justo adelante del cajón. No es un diseño. Es una costumbre.'),
      agarrar:async j=>{if(!j.marca('taller.paquete'))return banco(j);if(j.tiene('remaches')||j.marca('taller.remaches')&&j.marca('taller.hechos1'))return j.yo('La morsa no. La necesito de testigo.');j.marcar('taller.remaches');j.dar('remaches');await j.yo('Me llevo unos remaches. Son evidencia. Y son lindos.')},abrir:banco,usar:morsa,empujar:morsa},
    herramientas:{nombre:'tablero de herramientas',zona:[66,20,64,36],pie:[98,130],mirar:'Las siluetas marcan dónde va cada herramienta. Faltan la mitad. Quedaron muy buenas siluetas.'},
    pupitre:{nombre:'banco escolar',zona:[195,87,33,34],pie:[212,136],mirar:j=>j.yo('Un banco escolar que vino a reparación. Tiene una pata más corta que las otras tres, y ninguna se hace cargo.'+(j.marca('taller.hechos1')?' Ahora la calzan dos remaches.':' Abajo de la corta alguien puso un papel doblado, bien gordo.')),empujar:cuna,agarrar:cuna,abrir:cuna,con:{remaches:cuna},usar:'Me siento. Es de los que hacen ruido. No me muevo.'},
    pared:{nombre:'pared nueva',zona:[234,40,36,44],pie:[230,136],mirar:'Pared moderna y resistente. Dos kilos de cartón, cinco centavos. El agujero es de un solo golpe.',empujar:'No. Es una pared portante. Porta el tercer piso que no terminaron.',usar:'Se ve el pasillo por el agujero. Hay otro agujero enfrente.',con:{
      paquete:async j=>{j.marcar('taller.pared');j.quitar('paquete');j.sonar('papel');await j.yo('Entra justo entre los dos cartones. Pero se ve por el agujero. Hay que cerrarlo.')},
      remaches:async j=>{if(!j.marca('taller.pared'))return j.yo('¿Cerrar el agujero? Todavía no. Un agujero de esta medida sirve para algo.');if(!gira(j))return j.yo('Cada remache suena como un martillazo. Tuky está ahí afuera. Tendría que haber un ruido más grande que este.');if(!await Ronda.hayLuz(j,'Remachar con linterna es remacharse un dedo. Necesito la luz.'))return;j.sonar('tornillo');await Juego.salvar(j,'taller','Listo. Es el primer arreglo que recibe esta pared.','Ni una huella. Salvo que alguien se pregunte quién arregla paredes a la una de la mañana.');j.quitar('remaches')}}}
  }});
// La manija de la morsa cuelga adelante del cajón: con media vuelta, el cajón sale
async function morsa(j){if(j.marca('taller.morsa'))return j.yo('Ajusto la morsa. No hacía falta, pero me ordena.');j.marcar('taller.morsa');j.sonar('tornillo');await j.yo('Media vuelta a la morsa. La manija queda de costado y ya no tapa el cajón.')}
async function banco(j){if(j.marca('taller.paquete'))return j.yo('En el cajón quedan remaches y una planilla en blanco.');
  if(!j.marca('taller.morsa'))return j.yo('Tiro del cajón. Sale un centímetro y choca con la manija de la morsa. Si tiro más fuerte, se viene el banco y viene Tuky.');
  j.sonar('puerta');await Juego.sacarPaquete(j,'taller','El cajón salió. Abajo de la planilla del torno, que está en blanco, la número 3.')}
// Abajo de la pata corta del banco escolar, de cuña, hay una Hechos 1
async function cuna(j){if(j.marca('taller.hechos1'))return j.yo('No se mueve. Quedó mejor que cuando era nuevo.');
  if(!j.tiene('remaches'))return j.yo('Si saco el papel, el banco se viene abajo y lo escucha Tuky. Tendría que poner otra cosa de la misma altura. Algo de metal.');
  await j.yo('Levanto la pata. Dos remaches abajo. Saco el papel.');j.sonar('papel');
  await Juego.hallarHechos(j,'taller',1,'No rengueó. Y el papel es una Hechos número 1. Sostenía más que varias columnas de acá.')}
// Las tres fases del torno: si gira al revés, se cambian dos entre sí
async function tablero(j){if(!j.marca('taller.fusible'))return j.yo('Podría hacer un puente con un alambre. Pero después hay que explicarlo.');if(j.marca('taller.fases'))return j.yo('Ya está. No hay que tocar lo que anda.');
  if(!await Tecnica.fases())return j.yo('Cierro la tapa. El torno puede esperar. Para atrás, incluso.');j.marcar('taller.fases');await j.yo('Dos cables cambiados, y el torno volvió a ir para adelante. Ahora sí lo puedo prender.')}
async function prender(j){
  if(gira(j))return j.yo('Que siga girando. Mientras gire, Tuky no entra y nadie escucha nada.');
  if(!j.marca('taller.fusible'))return j.yo('No prende. Falta un fusible en el tablero. Se lo llevó el presupuesto.');
  if(!j.marca('taller.fases')){if(!j.marca('taller.alreves')){j.marcar('taller.alreves');j.sonar('torno');await j.esperar(900);await j.yo('Gira para atrás. Un retroceso temporal, como los de la Hechos 1.');await j.yo('Lo paro. Así no tornea nada. Alguien conectó mal el tablero.')}else await j.yo('Sigue girando al revés. Es cosa del tablero.');return}
  await j.yo('Velocidad: media. Avance: automático. Planilla: ninguna.');
  j.marcar('taller.torno');j.sonar('torno');await j.esperar(1500);
  await j.decir('tuky','¡Se prendió solo! ¡Aristóteles! ¡Todo lo que se mueve es movido por otro!');
  await j.decir('tuky','No entro. Si entro, se corta la magia.');
  j.marcar('taller.pasos',false);
  await j.yo('Tiene la oreja pegada a la puerta. Ahora puedo hacer ruido y prender la luz.')}
Ronda.armar('taller',{puerta:'puerta',oye:'Se escucha a alguien discutir solo, y perder. Es Tuky, pegado a la puerta. No abro.',quieto:gira,luzNo:j=>!j.marca('taller.fusible')&&'No prende. Falta un fusible en el tablero.',
  entrada:[266,131,-1],vidrio:[287,37,20,28],abierta:g=>Aula.puerta(g,284,true),luz:[265,89],pieLuz:[262,134],
  escondite:{nombre:'atrás del torno',zona:[112,96,50,22],pie:[136,132],mirar:'Entre las dos patas del torno entra uno. Entra más si no come.'}});
}
