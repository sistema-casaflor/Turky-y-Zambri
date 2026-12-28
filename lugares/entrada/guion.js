// Guión de la entrada. Texto suelto = lo dice Tuky. Lista = va rotando. Función = escena.
{
const A=Arte,G=(j,t)=>j.decir('tuky',t),L=(j,t)=>j.decir('elisa',t);

Juego.dibujarTitulo=A.titulo;
Juego.intro=async j=>{
  await j.fundido(()=>{});
  await j.irA('vereda',34,128,1);
};

// ---------- objetos ----------
Juego.objeto('walkman',{nombre:'walkman',icono:p=>{p.r(4,3,16,18,'#e2b93a');p.r(4,3,16,1,'#fff0a0');p.r(6,6,12,8,'#28304e');p.r(8,9,2,2,'#e8e8ee');p.r(14,9,2,2,'#e8e8ee');p.r(6,17,3,2,'#a8323a');p.r(11,17,3,2,'#555')},
  mirar:j=>G(j,j.marca('entrada.sinPilas')?'Un walkman sin pilas. Por fin está relajado de verdad.':'Mi walkman. Adentro hay un casete de relajación y dos pilas doble A que ya se relajaron bastante.'),
  usar:'«Respire hondo. Usted es una pradera.» Ahora no. Tengo que ser un profesor.',
  abrir:async j=>{if(j.marca('entrada.sinPilas'))return G(j,'Ya le saqué las pilas. No tiene más nada para dar.');j.marcar('entrada.sinPilas');j.dar('pilas');await G(j,'Le saco las pilas. La señora de la relajación dijo «suelteee…» y se fue apagando. Me dio pena.')}});
Juego.objeto('pilas',{nombre:'dos pilas',icono:p=>{for(const x of[5,13]){p.r(x,5,6,15,'#23283c');p.r(x,5,6,5,'#d89a3a');p.r(x+2,3,2,2,'#c9ced8');p.r(x+1,6,1,13,'#7a86a8')}},mirar:'Dos pilas. Una positiva y una negativa. Heráclito decía que los contrarios se necesitan. Él no tenía linterna.',
  con:{linterna:j=>armar(j)}});
const armar=async j=>{j.quitar('pilas');j.marcar('entrada.conPilas');j.sonar('agarrar');await G(j,'Al revés no. Al revés tampoco. ¿Cuántos reveses tiene una pila?');await G(j,'¡Prendió! ¡Hágase la luz! Eso no es de un filósofo, pero vale.')};
Juego.objeto('linterna',{nombre:'linterna',icono:p=>{p.poli([[3,14],[14,8],[17,13],[6,19]],'#d8c83a');p.poli([[14,6],[19,4],[22,12],[17,14]],'#f2e78a');p.r(9,11,3,2,'#a8323a')},
  mirar:j=>G(j,j.marca('entrada.conPilas')?'Alumbra. Más de lo que puedo decir de varios colegas.':'Una linterna sin pilas. Una metáfora de la educación, pero ahora no tengo tiempo.'),
  usar:j=>G(j,j.marca('entrada.conPilas')?'La guardo para adentro.':'No prende. Le faltan pilas.'),abrir:j=>G(j,j.marca('entrada.conPilas')?'Está bien así. No la toco más.':'El compartimiento está vacío. Dos doble A.')});
Juego.objeto('chicle',{nombre:'chicle',icono:p=>{p.r(4,8,16,9,'#ef8fb0');p.r(4,8,16,2,'#ffc6d8');p.r(2,9,2,7,'#5b86cf');p.r(20,9,2,7,'#5b86cf');p.r(9,11,6,3,'#c04a78')},mirar:'Chicle de frutilla. Epicuro decía que el placer es el principio de la vida feliz. No aclaraba el gusto.',
  usar:'Lo mastico un poco. Listo: ahora es un adhesivo con pensamiento propio.',con:{antena:j=>pegar(j)}});
Juego.objeto('antena',{nombre:'antena',icono:p=>{p.l(4,20,19,5,'#c9ced8');p.l(4,21,19,6,'#7f88a4');p.o(19,4,1,1,'#fff');p.r(2,19,4,4,'#23283c')},mirar:'La antena del auto. ¿Es una antena o es la idea de una antena? Platón diría una cosa. Elisa me la va a cobrar igual.',conNada:'Muy larga, muy fina y no agarra nada. Le falta algo pegajoso en la punta.'});
const pegar=async j=>{j.quitar('chicle');j.quitar('antena');j.dar('cana');await G(j,'Mastico el chicle, lo pego en la punta y…');await G(j,'…y en el bigote. Bien. Pero sobre todo en la punta.')};
Juego.objeto('cana',{nombre:'antena con chicle',icono:p=>{p.l(4,20,19,5,'#c9ced8');p.l(4,21,19,6,'#7f88a4');p.o(19,5,3,3,'#ef8fb0');p.p(18,4,'#ffe0ea');p.r(2,19,4,4,'#23283c')},mirar:'Una caña de pescar llaves. Lo mío es la filosofía aplicada.'});
Juego.objeto('llave',{nombre:'llave del colegio',icono:p=>{p.o(7,12,5,5,'#e2b93a');p.o(7,12,2,2,'#1e1835');p.r(12,11,10,3,'#e2b93a');p.r(17,14,2,4,'#e2b93a');p.r(20,14,2,3,'#e2b93a');p.r(12,11,10,1,'#fff0a0');p.r(3,15,4,2,'#ef8fb0')},mirar:'La llave del colegio. Me la confiaron en marzo. En abril me la pidieron de vuelta, pero pensé que era un chiste.'});
Juego.objeto('pruebas',{nombre:'pruebas de sexto',icono:p=>{p.r(3,5,18,15,'#c9ad5e');p.r(3,3,8,3,'#c9ad5e');p.r(5,4,14,3,'#f3f1e4');p.r(3,8,18,12,'#dcc27a');p.r(11,5,2,15,'#a8323a')},mirar:j=>j.tarjeta('pruebas',PRUEBAS)});
// Los cinco citaron una revista que todavía no salió. Así se da cuenta Tuky de que ya la tienen.
const PRUEBAS=Juego.alumnos.map(([,n])=>`<div>${n}. ¿Qué es el tiempo?<b>Ver Hechos n.º 3</b></div>`).join('');

// Lo que le dice a Elisa es que va por «las pruebas». La verdad, que se le escapa hablando solo, es que va a sacar las revistas.
// ---------- la vereda ----------
const pasado=j=>j.marca('entrada.cayo');
Juego.sala('vereda',{
  inicio:[34,128],piso:[14,122,214,134],ambiente:{musica:'calle',lluvia:0},
  gente:{elisa:{x:216,y:135,dir:-1}},
  fondo:A.calle,vivo:A.calleViva,
  encima:(g,t,j)=>A.auto(g,t,j.marca('entrada.antena')?null:j.marca('entrada.radioOff')?'si':'radio'),
  async alEntrar(j){
    if(pasado(j))return;
    await j.narrar('Ramos Mejía, 1998. Un martes, a las doce menos cuarto de la noche.');
    await j.caminar(88,126);
    await G(j,'Acá estamos. Entro, agarro las pruebas de sexto y salgo. Dos minutos.');
    await L(j,'¿Qué pruebas?');
    await G(j,'Las pruebas. Pruebas en el sentido… amplio de la palabra. Dos minutos.');
    await L(j,'Confío plenamente en vos, Tuky. Por eso traje un libro y una frazada.');
    await G(j,'¡Gracias, mi amor! Un año de casados y ya me conocés.');
    await j.caminar(156,130);
    await G(j,'Mirá, tengo la llave. La saco con cuidado y…');
    j.sonar('agarrar');await j.esperar(350);j.sonar('tornillo');j.marcar('entrada.cayo');j.dar('walkman',false);
    await G(j,'…y se cayó por la rejilla.');
    await L(j,'No pasa nada. Lo hiciste con mucha seguridad, eso lo valoro.');
  },
  // Cada pista pasa por un filósofo: la idea es de verdad, el uso es de Tuky.
  pista:async j=>{const m=k=>j.marca('entrada.'+k);
    if(j.tiene('pilas')&&j.tiene('linterna'))return G(j,'Santo Tomás decía que la fe y la razón no se pelean. La linterna y las pilas, tampoco. Hay que juntarlas.');
    if(j.tiene('llave')){
      if(!j.tiene('linterna'))return G(j,'Adentro está oscuro, como la caverna de Platón. Y de la caverna se sale con luz. Elisa tiene de todo en la guantera.');
      if(!m('conPilas'))return G(j,'San Agustín decía que el mal es ausencia de bien. Esta linterna es ausencia de pilas. ¿Qué cosa mía funciona a pilas?');
      return G(j,'Aristóteles distinguía la potencia y el acto. Con esta llave ya entré al colegio, pero en potencia. Falta usarla en la puerta.')}
    if(j.tiene('cana'))return G(j,'Silogismo, como Aristóteles. Lo pegajoso agarra cosas. Mi antena es pegajosa. Luego, mi antena agarra la llave de la rejilla.');
    if(!m('chicle'))return G(j,'Sócrates solo sabía que no sabía nada. Yo tampoco, pero tengo a Elisa. Le pregunto a ella si tiene algo pegajoso.');
    if(!m('radioOff'))return G(j,'Santo Tomás buscaba la causa primera. La causa de que yo no tenga esa antena es la radio. Si le pregunto a Elisa por los griegos, seguro la apaga.');
    if(!m('antena'))return G(j,'San Agustín escuchó una voz que le decía «toma y lee». Con la radio apagada, yo escucho «toma la antena».');
    return G(j,'Aristóteles: todas las cosas son materia y forma. El chicle es la materia, la antena es la forma. Hay que juntarlos.')},
  cosas:{
    puerta:{nombre:'puerta del colegio',zona:[62,72,34,45],pie:[80,123],salida:true,
      mirar:'Puertas verdes, dos hojas. Entré por acá todos los días de mi vida. De día, y casi siempre tarde.',
      abrir:j=>j.tiene('llave')?abrir(j):G(j,'Cerrada con llave. Y la llave está cerrada con rejilla.'),
      empujar:'Pone «tire». Tiro. Pone «empuje». Es una contradicción, y Aristóteles las prohibía. No conocía esta puerta.',usar:j=>j.tiene('llave')?abrir(j):G(j,'Sin la llave no hay nada que hacer.'),
      hablar:'Toc, toc. ¿Y qué siente la puerta cuando la golpean? …Se cierra. Lógico.',
      con:{llave:j=>abrir(j),antena:'No soy un ladrón. Un ladrón ya habría entrado.',cana:'Para la puerta no. Para la rejilla.'}},
    rejilla:{nombre:'rejilla',zona:[159,124,28,12],pie:[156,131],
      mirar:j=>G(j,j.tiene('llave')?'Ahora solo quedan hojas y un boleto de colectivo de 1986.':'Veo la llave, allá abajo. Brilla. No la culpo. Se sintió soltada.'),
      agarrar:['No me entra la mano. Me entra un dedo, y después no me sale.','Aristóteles decía que la virtud está en el término medio. Mi mano está en el extremo gordo.'],abrir:'Está amurada. Es inamovible, como el motor de Aristóteles. Pero más sucia.',usar:'Necesito algo largo y fino, con algo pegajoso en la punta.',empujar:'Empujar no. Acompañar.',hablar:'¡Llave! …No sube.',
      con:{chicle:'Si lo tiro solo, tengo una llave con chicle, allá abajo.',antena:'Llego a tocarla, pero no la agarro. Le falta algo pegajoso en la punta.',linterna:'Ya la veo. Verla no es el problema.',
        cana:async j=>{await G(j,'Despacio. Despacio. Respiro hondo. Soy una pradera.');j.sonar('tornillo');await j.esperar(900);j.quitar('cana');j.dar('llave');j.sonar('hallazgo');await G(j,'¡La tengo! ¡Elisa, la tengo!');await L(j,'Extraordinario, Tuky. Te felicito. Ahora alejate de la rejilla, por favor.')}}},
    luz:{nombre:'luz en el segundo piso',zona:[150,20,150,23],pie:[150,124],
      mirar:async j=>{j.marcar('entrada.vioLuz');await G(j,'Hay una luz que camina por el segundo piso. ¡Son ellos!');await L(j,'¿Quiénes?');await G(j,'Los… porteros. El portero.');await L(j,'El portero se jubiló en agosto.');await G(j,'Pobre. No pudo soltar.')},hablar:'¡Hola! …Se apagó. Volvió. Es tímida, hay que darle tiempo.'},
    cartel:{nombre:'cartel del colegio',zona:[145,42,168,9],pie:[170,124],mirar:'«Colegio Parroquial Juan XXIII». Nunca se me cayó una letra encima. Todavía.'},
    telefono:{nombre:'teléfono público',zona:[15,65,19,28],pie:[34,123],mirar:'Un teléfono público. Se come los cospeles y no da llamada. Epicteto diría que eso no depende de mí. El cospel, tampoco.',usar:'¿A quién llamo? Mi mamá ya duerme y Elisa está acá.',agarrar:'Lo descuelgo. Tiene tono. Nos miramos. Lo cuelgo.',hablar:'Hola. Sí. No, equivocado. …Era yo.'},
    afiche:{nombre:'afiche',zona:[202,71,21,28],pie:[204,123],mirar:'«Bariloche 98. Viaje de egresados.» Fui una vez de coordinador. Volvieron todos menos yo; me encontraron el jueves.',agarrar:'No tengo edad. Ni rodillas.'},
    arbol:{nombre:'plátano',zona:[122,58,22,78],pie:[112,130],mirar:['Un plátano que no da plátanos. Se llama igual que Platón y tampoco contesta.','Para Aristóteles, una semilla es un árbol en potencia. Yo soy un hombre puntual en potencia.'],empujar:'No se mueve. Tiene raíces muy profundas, como todos.',hablar:'Este árbol escuchó más confesiones que la parroquia.',agarrar:'Me llevo una hoja. Me hace estornudar. La devuelvo.'},
    antenaAuto:{si:j=>!j.marca('entrada.antena'),nombre:'antena del auto',zona:[232,102,14,20],pie:[212,131],mirar:'La antena. Larga, fina y desmontable. Lo sé porque ya la desmonté dos veces sin querer.',
      agarrar:async j=>{if(!j.marca('entrada.radioOff')){await L(j,'Ni se te ocurra. Estoy escuchando la radio.');return L(j,'Están hablando de los griegos y quiero saber en qué se equivocan.')}
        j.marcar('entrada.antena');j.dar('antena');await L(j,'Querías la antena, ¿no? Me di cuenta enseguida. Tu estrategia fue muy… visible.');await G(j,'¿Y por qué me contestaste?');await L(j,'Porque nadie me pregunta por los griegos. Llevala, y devolvela en la menor cantidad de partes posible.')},usar:'Primero la tengo que agarrar.',empujar:'Hace «boing». Muy lindo. Pero no me acerca a la llave.'},
    auto:{nombre:'auto',zona:[222,118,96,30],pie:[212,131],mirar:['Nuestro auto. Arranca en bajada y con fe.','San Agustín pedía ser bueno, «pero todavía no». Este auto pide lo mismo cada vez que le doy arranque.'],abrir:async j=>{await L(j,'¿Qué buscás?');await G(j,'Todavía no sé.');await L(j,'Tomate tu tiempo. Yo también miro cosas sin entenderlas. En los museos.')},empujar:'Ya lo empujé hoy. Desde Haedo.',usar:'Maneja Elisa. Lo decidimos entre los tres, con el seguro.'},
    elisa:{nombre:'Elisa',zona:[206,87,18,48],pie:[190,131],mirar:['Elisa, mi mujer. Profesora de historia. Le puso un cuatro a un mapa de Grecia, por impreciso. En los pasillos le dicen Zambri, pero bajito.','Lee la Odisea. Una edición rara: es finita y está remachada.','No sospecha nada. Si me pregunta otra vez qué pruebas, me desmayo.'],agarrar:'Un año de casados y todavía le pido permiso para darle la mano.',empujar:'No. Aprecio mi vida.',usar:'Elisa no se usa. Se consulta, con turno.',hablar:charla,abrir:'Es muy reservada. Lo digo como filósofo: hay cosas que no se pueden conocer.'}
  }});
async function charla(j){
  const n=+(j.cuenta('entrada.charlas'));
  if(n===1){await L(j,'¿Ya está? Ah, no. Seguís afuera. Bueno, vas muy bien.');await L(j,'¿Eran pruebas escritas u orales?');await G(j,'Impresas. Digo… escritas. Muy escritas.')}
  else if(n===2){await G(j,'¿Qué hacés con un mapa del tesoro?');await L(j,'Es la guía de calles.');await G(j,'Tiene una calavera.');await L(j,'Es Haedo.')}
  else if(n===3){await G(j,'¿Por qué tenés una antorcha?');await L(j,'Se quemó la luz del auto.');await G(j,'¡Qué práctica sos!')}
  else if(n===4){await G(j,'¿Quiénes eran esos señores que salieron corriendo?');await L(j,'Contrabandistas de reliquias. Preguntaban la hora.');await G(j,'Qué amables.')}
  else await L(j,'Acá, todo tranquilo. No mires el baúl.');
  for(;;){
    const m=k=>j.marca('entrada.'+k);
    const [k,t]=await j.elegir([
      !m('chicle')&&['chicle','¿Tenés algo pegajoso?'],
      !m('pidioLuz')&&['luz','¿Hay una linterna en la guantera?'],
      !m('radioOff')&&['historia','¿Cómo entraron los griegos en Troya?'],
      ['cuatro',m('cuatro')?'¿Y esa prueba que tenés en la cartera?':'¿Qué opinás de los de sexto?'],
      m('pidioLuz')&&['sombrero','¿De quién es el sombrero de la guantera?'],
      ['filo','¿Vos sos más de Platón o de Aristóteles?'],
      ['miedo','¿Te da miedo quedarte sola?'],
      ['fe','¿Vos confiás en mí?'],
      ['chau','Vuelvo en dos minutos.']]);
    await G(j,t);
    if(k==='chicle'){await L(j,'No voy a preguntar para qué. Es una forma de respetarte.');await L(j,'Tomá, chicle de frutilla. No es para el bigote.');j.marcar('entrada.chicle');j.dar('chicle')}
    if(k==='luz'){await L(j,'Hay linterna. Las pilas las usaste vos, para la señora que te dice que sos una pradera.');j.marcar('entrada.pidioLuz');j.dar('linterna');await G(j,'Me hace muy bien.');await L(j,'Se te nota, Tuky. Estás muy… verde.')}
    if(k==='historia'){await L(j,'Esperá que apago la radio. Eso no se contesta con ruido.');j.marcar('entrada.radioOff');j.sonar('papel');await L(j,'Diez años golpeando la puerta. Y una noche los de adentro abrieron solos, para entrar un caballo de madera.');await G(j,'Qué lindo gesto, regalar un caballo.');await L(j,'Al que abrió la puerta, no sé por qué, siempre me lo imagino con bigotes.')}
    if(k==='cuatro'&&!m('cuatro')){j.marcar('entrada.cuatro');await L(j,'¿Cieri, Santamaría, Larralde, Torriani y Fridel? Un desastre. Irrecuperables. Les puse un uno a cada uno y me quedé corta.');await L(j,'Torriani hizo un machete en el torno. De bronce. Con toda la guerra del Peloponeso grabada.');await G(j,'¿Y se lo sacaste?');await L(j,'No vi nada. Tenía los anteojos puestos.');await G(j,'¿Te estás riendo?');await L(j,'Es alergia.')}
    else if(k==='cuatro'){await L(j,'Es evidencia.');await G(j,'Está plastificada.');await L(j,'Es evidencia que quiero conservar. Y si les contás que me hacen reír, lo niego y les tomo la Ilíada, verso por verso.')}
    if(k==='sombrero'){await L(j,'Mío. Es para el sol.');await G(j,'Son las doce de la noche.');await L(j,'Por eso está guardado.');await L(j,'Algún día un templo griego, Tuky. Un avión a hélice. Un mapa. Lejos de Ramos Mejía.');await G(j,'¡Qué lindo! ¿Y yo qué hago?');await L(j,'Vos cuidás el campamento. Desde Ramos Mejía.')}
    if(k==='filo'){await L(j,'Platón quería echar a los poetas de su república. Yo empezaría por sexto año.');await G(j,'Pero Aristóteles fue maestro de Alejandro Magno.');await L(j,'Claro. A él le tocó Alejandro. A mí me tocó Torriani.')}
    if(k==='miedo'){await L(j,'Tuky, me casé con vos. Ya no me asusta nada.');await G(j,'¡Qué lindo lo que dijiste!');await L(j,'Además, soy una aventurera. En lo que tardás en abrir una puerta, yo descubro una estatua griega, me la roban y la recupero.');await G(j,'Jajaja. Abrigate.')}
    if(k==='fe'){await L(j,'Muchísimo. Lo digo siempre, delante de gente.');await G(j,'¿Y cuando no hay gente?');await L(j,'Cuando no hay gente traigo la frazada.');await G(j,'¿Y si te dijera que vine por otra cosa?');await L(j,'Me sorprendería muchísimo. Avisame antes, así pongo la cara.')}
    if(k==='chau'){await L(j,'Por supuesto. Tomate cinco horas.');return}
  }}
async function abrir(j){
  if(!j.tiene('linterna')){await G(j,'Abro y… negro. Negro absoluto. Necesito una linterna.');return G(j,'Elisa debe tener una. Elisa tiene de todo.')}
  if(!j.marca('entrada.conPilas')){await G(j,'Adentro no se ve nada y la linterna no tiene pilas.');return G(j,'Algo mío tiene pilas. Seguro. Lo tengo en el bolsillo.')}
  await G(j,'Entra. Gira. Abre. Es la primera vez que me salen las tres.');j.sonar('puerta');
  await L(j,'¡Dos minutos, Tuky! ¡Yo te espero hasta mañana, tranquilo!');
  j.quitar('llave');await j.irA('hall',44,132,1)}

// ---------- el hall ----------
const P=Juego.alumnos.map(a=>a[0]),ojos=[[284,106],[295,100],[304,108],[311,97],[275,99],[270,108]].slice(0,P.length);
Juego.sala('hall',{
  inicio:[44,132],piso:[20,126,300,150],ambiente:{musica:'biblioteca',lluvia:0},
  gente:{elisa:{x:30,y:104,si:()=>false},...Object.fromEntries(P.map((n,i)=>[n,{x:Math.round(252+i*56/(P.length-1)),y:i%2?131:127,dir:-1,si:j=>j.marca('entrada.salieron')}]))},
  fondo:(g,j)=>A.hall(g,j.marca('entrada.copas'),!j.marca('entrada.pruebas')),
  encima(g,t,j){const prendida=j.marca('entrada.todoLuz');if(prendida)return;
    let l=j.marca('entrada.luz')?Juego.raton:null;if(l&&j.marca('entrada.salieron'))l=[278,104];
    A.noche(g,[j.x,104],l,j.marca('entrada.salieron')?44:31);
    if(j.marca('entrada.pruebas')&&!j.marca('entrada.salieron'))ojos.forEach(([x,y],i)=>{if((t+i*900)%3400>220){g.r(x,y,2,2,'#f4f0c0');g.r(x+4,y,2,2,'#f4f0c0')}})},
  async alEntrar(j){if(j.marca('entrada.salieron'))return j.marca('entrada.requisa')?Revistas.seguir(j):final(j); // cerró en el medio
    if(j.marca('entrada.luz'))return;
    await G(j,'No veo nada. No es miedo: es una respuesta evolutiva.');j.marcar('entrada.luz');j.sonar('agarrar');await j.esperar(500);
    await G(j,'¡Ah! El hall. Oscuridad, sombras en la pared… Es la caverna de Platón, pero con cartelera.');
    await G(j,'Bueno. Estoy solo. Puedo decirlo: no vine por las pruebas. Vine a sacar las revistas.');
    await G(j,'Santo Tomás decía que mentir está mal siempre. Pero una revista contra mí es una prueba. No mentí: fui impreciso.');
    await G(j,'La número 3 sale mañana. Tiene que estar acá adentro. Y si de paso encuentro las otras pruebas, las de papel, tengo coartada.')},
  pista:async j=>G(j,j.marca('entrada.pruebas')?'En la caverna de Platón había sombras en la pared. Acá hay ojos abajo de la escalera. Diez. Habría que alumbrarlos.':'Platón decía que aprender es recordar. A ver si recuerdo: las pruebas de verdad las dejé arriba de algo con vidrio y copas. Primero la coartada. Después las revistas.'),
  cosas:{
    salida:{nombre:'puerta de calle',zona:[4,46,34,72],pie:[36,130],mirar:'La puerta de calle. Del otro lado está Elisa, leyendo con la frazada puesta.',abrir:async j=>{j.sonar('trueno');await L(j,'¡Suelten esa ánfora, que es del siglo quinto antes de Cristo!');await G(j,'¿Todo bien, mi amor?');await L(j,'¡Todo tranquilo, Tuky! ¡Estoy leyendo!');await G(j,j.marca('entrada.pruebas')?'Cómo se mete en los libros. Ahora, eso que se movió abajo de la escalera…':'Cómo se mete en los libros. Sigo buscando las revistas. Las pruebas. ¡Las pruebas!')},salida:true},
    cartelera:{nombre:'cartelera',zona:[47,42,46,40],pie:[72,128],mirar:['Avisos de sexto. Ninguna revista. Digo, ninguna prueba. ¿Por qué me corrijo, si estoy solo?','«Se perdió una campera azul.» «Se encontró una campera azul.» Están una al lado de la otra. Hace meses.','«Charla de Filosofía: no se suspende por falta de público.» Fue un éxito. Vine yo.','«Taller de 6to: se ruega devolver el soldador. Y la puerta del taller.»'],agarrar:'Si saco una chinche se cae todo el sistema.'},
    copas:{nombre:'vitrina de trofeos',zona:[103,68,48,50],pie:[96,128],mirar:j=>G(j,j.marca('entrada.copas')?'Trofeos. Más horizontales que antes.':'Copas intercolegiales. Ninguna de filosofía. Los estoicos decían que no hay que desear lo que no depende de uno. Yo la copa la quiero igual.'),abrir:'Elisa me pidió, con mucho respeto, que no tocara nada de vidrio.',agarrar:'No gané ninguna. Sería deshonesto y, además, pesado.',empujar:'No. Me conozco.'},
    carpeta:{si:j=>!j.marca('entrada.pruebas'),nombre:'carpeta con las pruebas',zona:[116,59,24,8],pie:[112,127],mirar:'¡Las pruebas de sexto, las de verdad! Las apoyé un segundo. En octubre. Si salgo con esto en la mano, todo lo que le dije a Elisa es cierto.',
      agarrar:tomar,usar:tomar,abrir:tomar,empujar:tomar},
    preceptoria:{nombre:'preceptoría',zona:[163,44,32,74],pie:[180,128],mirar:'La preceptoría. Ahí se decide quién llegó tarde. Figuro en el primer puesto, y soy profesor.',abrir:'Cerrada. Guardan los partes de amonestaciones como si fueran el Santo Grial.',hablar:'Permiso, ¿puedo pasar? …Me salió solo.',empujar:'No cede. Los preceptores tampoco.'},
    timbre:{nombre:'timbre',zona:[170,21,18,17],pie:[180,128],mirar:['San Agustín decía que sabía qué es el tiempo, siempre que nadie se lo preguntara. Para mí el tiempo es este timbre.','El timbre. Suena y salen todos corriendo. Aristóteles lo llamaba causa eficiente.'],usar:'No llego. Y a esta hora sería una declaración de guerra.'},
    escudo:{nombre:'escudo',zona:[143,39,17,20],pie:[152,128],mirar:'El escudo del colegio, con dos llaves cruzadas. Dos. Yo no puedo con una.'},
    patio:{nombre:'ventana al patio',zona:[203,33,36,50],pie:[220,128],mirar:'El patio, con luna. Hay una pelota quieta en el medio. No estaba quieta hasta que miré.',abrir:'Tiene reja. Una reja muy linda, para que uno se quede con gusto.'},
    escalera:{nombre:'escalera',zona:[246,10,74,72],pie:[244,130],mirar:'Sube al primer piso, al segundo, y según los de sexto, a un gimnasio que no figura en los planos.',usar:'No subo. Vine por dos minutos y ya van seis.'},
    fondo:{nombre:j=>j.marca('entrada.pruebas')?'¿ojos?':'hueco de la escalera',zona:[268,84,52,34],pie:[238,131],
      mirar:j=>j.marca('entrada.pruebas')?final(j):G(j,'Un hueco oscuro. Buen lugar para esconder una revista. O para esconder a cinco personas, pero no exageremos.'),
      hablar:j=>j.marca('entrada.pruebas')?final(j):G(j,'¿Hola? …Nada. Una nada bastante atenta.'),usar:j=>final(j,1),abrir:j=>final(j,1),empujar:j=>final(j,1),agarrar:j=>final(j,1),con:{linterna:j=>final(j,1)}}
  }});
async function tomar(j){
  await G(j,'Estiro el brazo, sin tocar la vitrina, y…');j.marcar('entrada.copas');j.sonar('puerta');j.sonar('trueno');await j.esperar(700);
  await G(j,'Heráclito decía que todo fluye. La vitrina también.');
  j.marcar('entrada.pruebas');j.dar('pruebas');
  await G(j,'Pero las tengo. A ver si están todas… Un momento.');
  await j.tarjeta('pruebas',PRUEBAS);
  await G(j,'Pregunté qué es el tiempo. San Agustín no supo contestar. Y los cinco pusieron lo mismo: «Ver Hechos, n.º 3».');
  await G(j,'Pero la número 3 todavía no salió. Sale mañana. Por eso vine.');
  await G(j,'Si la citan, la leyeron. Si la leyeron, la tienen. Aristóteles estaría orgulloso. Yo estoy asustado.');
  await G(j,'Cieri, Santamaría, Larralde, Torriani y Fridel. Sexto año, industrial. Los que me soldaron la silla al piso.');
  await G(j,'¿Qué fue eso? Hay algo abajo de la escalera.')}
async function final(j,forzado){
  if(!j.marca('entrada.pruebas'))return G(j,'Primero las pruebas. Después el abismo.');
  await G(j,'¿Quién anda ahí? Les aviso que soy filósofo y puedo hacer preguntas toda la noche.');
  j.sonar('hallazgo');j.marcar('entrada.salieron');await j.esperar(900);
  await j.decir('cieri','Tuky… digo, profe. No es lo que parece.');
  await G(j,'¿Y a ustedes qué les parece que parece?');
  await j.decir('santamaria','¿Eso entra en la prueba?');
  await G(j,'¡Es medianoche! ¡Sexto año! ¿Qué hacen acá? ¡Si ni de día vienen!');
  await j.decir('larralde','Repartir. Digo… nada. Vinimos a repartir nada.');
  await j.decir('torriani','Cinco paquetes de nada, profe.');
  await j.decir('fridel','¿Y usted a qué vino?');
  await G(j,'A buscar las revistas. ¡Las pruebas! Dije las pruebas.');
  await j.decir('cieri','¿Qué revistas?');
  await G(j,'¿Quién habló de revistas?');
  await j.decir('santamaria','Usted.');
  j.sonar('timbre');j.marcar('entrada.todoLuz');await j.esperar(1900);
  await j.decir('santamaria','Ese timbre lo arreglamos nosotros en el taller.');
  await G(j,'¿Y?');
  await j.decir('larralde','Y que entonces no puede andar.');
  await j.decir('cieri','Pero estamos todos acá.');
  await G(j,'¿Y Elisa?');
  await j.decir('larralde','¿Zambri está acá? Nos vio entrar. Miró para otro lado y dijo «qué linda noche».');
  await G(j,'Santo Tomás decía que todo lo que se mueve, alguien lo mueve. Entonces…');
  await G(j,'…¿quién lo tocó?');
  await Revistas.aparecen(j)}
}
