// Guión de la entrada. Texto suelto = lo dice Tuky. Lista = va rotando. Función = escena.
{
const A=Arte,G=(j,t)=>j.decir('tuky',t),L=(j,t)=>j.decir('elisa',t);

Juego.dibujarTitulo=A.titulo;
Juego.intro=async j=>{
  await j.fundido(()=>{});
  await j.irA('vereda',34,128,1);
};

// ---------- objetos ----------
Juego.objeto('walkman',{nombre:'walkman',icono:p=>{A.pieza(p,[[3.4,3.6],[20,2.6],[20.6,21],[4,21.6]],'#ffd23c',1.6);p.v([[5,4.8],[18.6,4]],1,'#fffbc0');A.pieza(p,[[6,7],[18,6.4],[18.2,14.6],[6.4,15]],'#3c2c78',1.2);for(const x of[9.4,14.8]){p.e(x,10.8,2,2,'#fffae0');p.e(x,10.8,.7,.7,A.TINTA)}p.v([[7.4,18.4],[9.4,18.3]],2,'#e8304c');p.v([[12.4,18.2],[14.4,18.1]],2,'#5c4490')},
  mirar:j=>G(j,j.marca('entrada.sinPilas')?'Un walkman sin pilas. Por fin está relajado de verdad.':'Mi walkman. Adentro hay un casete de relajación y dos pilas doble A que ya se relajaron bastante.'),
  usar:'«Respire hondo. Usted es una pradera.» Ahora no. Tengo que ser un profesor.',
  abrir:async j=>{if(j.marca('entrada.sinPilas'))return G(j,'Ya le saqué las pilas. No tiene más nada para dar.');j.marcar('entrada.sinPilas');j.dar('pilas');await G(j,'Le saco las pilas. La señora de la relajación dijo «suelteee…» y se fue apagando. Me dio pena.')}});
Juego.objeto('pilas',{nombre:'dos pilas',icono:p=>{for(const[x,k]of[[4,.6],[12.6,-.6]]){A.pieza(p,[[x+2+k,2.6],[x+5+k,2.6],[x+5+k,5],[x+2+k,5]],'#d0c8f0',1.1);A.pieza(p,[[x+k,5],[x+7+k,5],[x+7-k,21],[x-k,21]],'#4c3c98',1.4);p.poli([[x+k,5.4],[x+7+k,5.4],[x+7+k*.4,10.6],[x+k*.4,10.6]],'#ff9838');p.v([[x+1.8,7],[x+1.6,19]],1,'#ffffff90')}},mirar:'Dos pilas. Una positiva y una negativa. Heráclito decía que los contrarios se necesitan. Él no tenía linterna.',
  con:{linterna:j=>armar(j)}});
const armar=async j=>{j.quitar('pilas');j.marcar('entrada.conPilas');j.sonar('agarrar');await G(j,'Al revés no. Al revés tampoco. ¿Cuántos reveses tiene una pila?');await G(j,'Listo. Prometo nunca más darle las pilas al kiosquero. ¡Que compre unas si necesita! Que para eso tiene un kiosco, ¿no?');if(j.esta('tuky','vereda'))await L(j,'Ajam. Sos un genio, amor.')};
Juego.objeto('linterna',{nombre:'linterna',icono:p=>{A.pieza(p,[[2.6,15.6],[13.4,9],[16.4,14],[5.6,20.6]],'#ffd23c',1.6);p.v([[4.6,16],[12.6,11.2]],1.1,'#fffbc0');A.pieza(p,[[12.4,8],[17.4,3.4],[22,11],[16,14.6]],'#e8304c',1.6);A.pieza(p,[[17.4,3.4],[19.4,2.4],[23,9.6],[22,11]],'#fffbd0',1.2);p.v([[9,14.6],[11,13.4]],2,'#e8304c')},
  mirar:j=>G(j,j.marca('entrada.conPilas')?'Alumbra. Más de lo que puedo decir de varios colegas.':'Una linterna sin pilas. Una metáfora de la educación, pero ahora no tengo tiempo.'),
  usar:j=>G(j,j.marca('entrada.conPilas')?'La guardo para adentro.':'No prende. Le faltan pilas.'),abrir:j=>G(j,j.marca('entrada.conPilas')?'Está bien así. No la toco más.':'El compartimiento está vacío. Dos doble A.')});
// Tuky dice en voz alta lo que le hace falta, y recién ahí se lo puede pedir a Elisa
const falta=(j,t)=>{j.marcar('entrada.pegajoso');return G(j,t||'Necesito algo largo y fino, con algo pegajoso en la punta.')};
Juego.objeto('chicle',{nombre:'chicle',icono:p=>{for(const[a,b]of[[[3.6,9],[.8,6]],[[3.6,15],[.8,18.4]],[[20.4,8.6],[23.2,5.6]],[[20.4,14.6],[23.2,18]]])A.pieza(p,[[a[0],11],b,[a[0],13]],'#5cb0ff',1.2);A.pieza(p,[[3.4,8],[20.4,7],[20.8,16],[3.8,16.8]],'#ff7cb4',1.6);p.v([[5,9.6],[19,8.8]],1.3,'#ffd0e4');p.e(12,12.8,4.4,2.4,'#e8307c')},mirar:'Chicle de frutilla. Epicuro decía que el placer es el principio de la vida feliz. No aclaraba el gusto.',
  usar:'Lo mastico un poco. Listo: ahora es un adhesivo con pensamiento propio.',con:{antena:j=>pegar(j)}});
Juego.objeto('antena',{nombre:'antena',icono:p=>{p.v([[4,20],[20,4]],3.4,A.TINTA);p.v([[4,20],[12,12]],2.1,'#d8d0f8');p.v([[12,12],[20,4]],1.2,'#fff');p.e(20.4,3.6,1.9,1.9,A.TINTA);p.e(20.4,3.6,1,1,'#fff');p.e(4,20,3.2,3.2,A.TINTA);p.e(4,20,1.8,1.8,'#7c5cb8')},mirar:'La antena del auto. ¿Es una antena o es la idea de una antena? Platón diría una cosa. Elisa me la va a cobrar igual.',conNada:j=>falta(j,'Muy larga, muy fina y no agarra nada. Le falta algo pegajoso en la punta.')});
const pegar=async j=>{j.quitar('chicle');j.quitar('antena');j.dar('cana');await G(j,'Mastico el chicle, lo pego en la punta y…');await G(j,'…y en el bigote. Bien. Pero sobre todo en la punta.')};
Juego.objeto('cana',{nombre:'antena con chicle',icono:p=>{p.v([[4,20],[19,5]],3.4,A.TINTA);p.v([[4,20],[12,12]],2.1,'#d8d0f8');p.v([[12,12],[19,5]],1.2,'#fff');p.e(4,20,3.2,3.2,A.TINTA);p.e(4,20,1.8,1.8,'#7c5cb8');A.pieza(p,[[15.6,5],[18,1.8],[22,2.4],[22.8,6.4],[20,9],[16.6,8.4]],'#ff7cb4',1.4,true);p.e(18.8,4.2,1.2,.9,'#ffe0ee')},mirar:'Una caña de pescar llaves. Lo mío es la filosofía aplicada.'});
Juego.objeto('llave',{nombre:'llave del colegio',icono:p=>{const L=(c,w)=>{p.v([[10,12],[21,12]],w,c);p.v([[17.4,12],[17.4,16.4]],w,c);p.v([[20.8,12],[20.8,15.6]],w,c)};L(A.TINTA,4.4);p.e(7,12,5.8,5.8,A.TINTA);L('#ffc02c',2.4);p.e(7,12,4.8,4.8,'#ffc02c');p.e(7,12,2.1,2.1,A.TINTA);p.v([[4,9.6],[6.4,8.2]],1.1,'#fffbd0');p.e(5,16,2.2,1.6,'#ff7cb4',.4)},mirar:'La llave del colegio. Me la confiaron en marzo. En abril me la pidieron de vuelta, pero pensé que era un chiste.'});

// A Elisa le dice que va por «las pruebas». Es una excusa: no hay ninguna. Va a sacar la Hechos número 3, y lo confiesa apenas entra.
// ---------- la vereda ----------
const pasado=j=>j.marca('entrada.cayo');
Juego.sala('vereda',{
  inicio:[34,128],piso:[14,122,194,134],ambiente:{musica:'calle',lluvia:0},
  gente:{elisa:{x:216,y:135,dir:-1}},
  fondo:A.calle,vivo:A.calleViva,
  delante:[{y:138,forma:A.arbolVereda}],
  encima:(g,t,j)=>A.auto(g,t,j.marca('entrada.antena')?null:j.marca('entrada.radioOff')?'si':'radio'),
  async alEntrar(j){
    if(pasado(j))return;
    await j.narrar('Ramos Mejía, 1998. Un martes, a las doce menos cuarto de la noche.');
    await j.caminar(88,126);
    await G(j,'Acá estamos. Entro, agarro las pruebas de sexto B y salgo. Dos minutos.');
    await L(j,'¿Qué pruebas?');
    await G(j,'Las pruebas. Pruebas en el sentido… amplio de la palabra. Dos minutos.');
    await L(j,'Confío plenamente en vos, Gerardo. Pero no recuerdo que hayas tomado evaluaciones.');
    await G(j,'Gracias, mi amor. Un año de casados y ya confiamos plenamente el uno en el otro.');
    await L(j,'Ejemmm… emmm… Sí, mi amor. Tal cual.');
    await j.caminar(156,130);
    j.historia();await G(j,'Mirá, tengo la llave. La saco con cuidado y…');
    j.sonar('agarrar');await j.esperar(350);j.sonar('tornillo');j.marcar('entrada.cayo');j.dar('walkman',false);
    await G(j,'…y se cayó por la rejilla.');
    await L(j,'Ay, Gerardito, Gerardito… Y bue, lo hiciste con mucha seguridad, eso lo valoro, amor.');
  },
  // Cada pista pasa por un filósofo: la idea es de verdad, el uso es de Tuky.
  pista:async j=>{const m=k=>j.marca('entrada.'+k);
    if(j.tiene('pilas')&&j.tiene('linterna'))return G(j,'Santo Tomás decía que la fe y la razón no se pelean. La linterna y las pilas, tampoco. Hay que juntarlas.');
    if(j.tiene('llave')){
      if(!j.tiene('linterna')&&m('oscuro'))return G(j,'Adentro está oscuro, como la caverna de Platón. Y de la caverna se sale con luz. Elisa tiene de todo en la guantera.');
      if(j.tiene('linterna')&&!m('conPilas'))return G(j,'San Agustín decía que el mal es ausencia de bien. Esta linterna es ausencia de pilas. ¿Qué cosa mía funciona a pilas?');
      return G(j,'Aristóteles distinguía la potencia y el acto. Con esta llave ya entré al colegio, pero en potencia. Falta usarla en la puerta.')}
    if(j.tiene('cana'))return G(j,'Silogismo, como Aristóteles. Lo pegajoso agarra cosas. Mi antena es pegajosa. Luego, mi antena agarra la llave de la rejilla.');
    if(!m('chicle')&&!m('pegajoso'))return G(j,'Tales de Mileto caminaba mirando las estrellas y se cayó en un pozo. A mí se me cayó la llave. Voy a meter la mano en la rejilla, a ver hasta dónde llego.');
    if(!m('chicle'))return G(j,'Sócrates solo sabía que no sabía nada. Yo tampoco, pero tengo a Elisa. Le pregunto a ella si tiene algo pegajoso.');
    if(!m('radioOff')&&!m('antenaNo'))return G(j,'Aristóteles decía que todos los hombres, por naturaleza, desean saber. Yo, por naturaleza, deseo la antena del auto. Es larga y es fina.');
    if(!m('radioOff'))return G(j,'Santo Tomás buscaba la causa primera. La causa de que yo no tenga esa antena es la radio. Si le pregunto a Elisa por los griegos, seguro la apaga.');
    if(!m('antena'))return G(j,'San Agustín escuchó una voz que le decía «toma y lee». Con la radio apagada, yo escucho «toma la antena».');
    return G(j,'Aristóteles: todas las cosas son materia y forma. El chicle es la materia, la antena es la forma. Hay que juntarlos.')},
  cosas:{
    puerta:{nombre:'puerta del colegio',zona:[59,42,36,76],pie:[77,123],salida:true,
      mirar:'Puertas verdes, dos hojas. Entré por acá todos los días de mi vida. De día, y casi siempre tarde.',
      abrir:j=>j.tiene('llave')?abrir(j):G(j,'Cerrada con llave. Y la llave está cerrada con rejilla.'),
      empujar:'Pone «tire». Tiro. Pone «empuje». Es una contradicción, y Aristóteles las prohibía. No conocía esta puerta.',usar:j=>j.tiene('llave')?abrir(j):G(j,'Sin la llave no hay nada que hacer.'),
      hablar:'Toc, toc. ¿Y qué siente la puerta cuando la golpean? …Se cierra. Lógico.',
      con:{llave:j=>abrir(j),antena:'No soy un ladrón. Un ladrón ya habría entrado.',cana:'Para la puerta no. Para la rejilla.'}},
    rejilla:{nombre:'rejilla',zona:[159,124,28,12],pie:[156,131],
      mirar:j=>G(j,j.tiene('llave')?'Ahora solo quedan hojas y un boleto de colectivo de 1986.':'Veo la llave, allá abajo. Brilla. No la culpo. Se sintió soltada.'),
      agarrar:async j=>{await G(j,j.marca('entrada.pegajoso')?'Aristóteles decía que la virtud está en el término medio. Mi mano está en el extremo gordo.':'No me entra la mano. Me entra un dedo, y después no me sale.');await falta(j)},abrir:'Está amurada. Es inamovible, como el motor de Aristóteles. Pero más sucia.',usar:falta,empujar:'Empujar no. Acompañar.',hablar:'¡Llave! …No sube.',
      con:{chicle:'Si lo tiro solo, tengo una llave con chicle, allá abajo.',antena:j=>falta(j,'Llego a tocarla, pero no la agarro. Le falta algo pegajoso en la punta.'),linterna:'Ya la veo. Verla no es el problema.',
        cana:async j=>{await G(j,'Despacio. Despacio. Respiro hondo. Soy una pradera.');j.sonar('tornillo');await j.esperar(900);j.quitar('cana');j.dar('llave');j.sonar('hallazgo');await G(j,'¡La tengo! ¡Elisa, la tengo!');await L(j,'Extraordinario, amor. Te felicito. Ahora alejate de la rejilla, por favor.')}}},
    luz:{nombre:'luz en el segundo piso',zona:[146,0,166,12],pie:[150,124],
      mirar:async j=>{j.marcar('entrada.vioLuz');await G(j,'Hay una luz que camina por el segundo piso. ¡Son ellos!');await L(j,'¿Quiénes?');await G(j,'Los… porteros. El portero.');await L(j,'El portero se jubiló en agosto.');await G(j,'Pobre. No pudo soltar.')},hablar:'¡Hola! …Se apagó. Volvió. Es tímida, hay que darle tiempo.'},
    cartel:{nombre:'cartel del colegio',zona:[173,14,145,13],pie:[170,124],mirar:'«Colegio Parroquial Juan XXIII». Nunca se me cayó una letra encima. Todavía.'},
    telefono:{nombre:'teléfono público',zona:[1,52,24,38],pie:[26,123],mirar:'Un teléfono público. Se come los cospeles y no da llamada. Epicteto diría que eso no depende de mí. El cospel, tampoco.',usar:'¿A quién llamo? Mi mamá ya duerme y Elisa está acá.',agarrar:'Lo descuelgo. Tiene tono. Nos miramos. Lo cuelgo.',hablar:'Hola. Sí. No, equivocado. …Era yo.'},
    afiche:{nombre:'afiche de Turismo Patri',zona:[188,41,41,50],pie:[186,124],mirar:'«Turismo Patri. Viajes de egresados. Bariloche, nieve y seis cuotas.» Sexto B ya tiene la seña puesta. Fui una vez de coordinador. Volvieron todos menos yo; me encontraron el jueves.',agarrar:'No tengo edad. Ni rodillas.'},
    arbol:{nombre:'plátano',zona:[122,58,22,78],pie:[112,130],mirar:['Un plátano que no da plátanos. Se llama igual que Platón y tampoco contesta.','Para Aristóteles, una semilla es un árbol en potencia. Yo soy un hombre puntual en potencia.'],empujar:'No se mueve. Tiene raíces muy profundas, como todos.',hablar:'Este árbol escuchó más confesiones que la parroquia.',agarrar:'Me llevo una hoja. Me hace estornudar. La devuelvo.'},
    antenaAuto:{si:j=>!j.marca('entrada.antena'),nombre:'antena del auto',zona:[232,102,14,20],pie:[192,131],mirar:'La antena. Larga, fina y desmontable. Lo sé porque ya la desmonté dos veces sin querer.',
      agarrar:async j=>{if(!j.marca('entrada.radioOff')){await L(j,'Ni se te ocurra. Estoy escuchando la radio.');await L(j,'Están hablando de los griegos y quiero saber en qué se equivocan.');j.marcar('entrada.antenaNo');return G(j,'Cuando ella habla de los griegos, apaga lo que sea. Una vez apagó el horno.')}
        j.marcar('entrada.antena');j.dar('antena');await L(j,'Querías la antena, ¿no? Me di cuenta enseguida. Tu estrategia fue muy… visible.');await G(j,'¿Y por qué me contestaste?');await L(j,'Porque nadie me pregunta por los griegos. Olvidate de que te ponga un positivo por esto.');await L(j,'Llevala, y devolvela en la menor cantidad de partes posible.')},usar:'Primero la tengo que agarrar.',empujar:'Hace «boing». Muy lindo. Pero no me acerca a la llave.'},
    auto:{nombre:'auto',zona:[222,104,96,46],pie:[192,131],mirar:['Nuestro auto. Arranca en bajada y con fe.','San Agustín pedía ser bueno, «pero todavía no». Este auto pide lo mismo cada vez que le doy arranque.'],abrir:async j=>{await L(j,'¿Qué buscás?');await G(j,'Todavía no sé.');await L(j,'Tomate tu tiempo. Yo también miro cosas sin entenderlas. En los museos.')},empujar:'Ya lo empujé hoy. Desde Haedo.',usar:'Maneja Elisa. Lo decidimos entre los tres, con el seguro.'},
    elisa:{nombre:'Elisa',zona:[206,74,20,61],pie:[190,131],mirar:['Elisa, mi mujer. Profesora de historia. Le puso un cuatro a un mapa de Grecia, por impreciso. En los pasillos le dicen Zambri, pero bajito.','Lee la Odisea. Una edición rara: es finita y está remachada.','No sospecha nada. Si me pregunta otra vez qué pruebas, me desmayo.'],agarrar:'Un año de casados y todavía le pido permiso para darle la mano.',empujar:'No. Aprecio mi vida.',usar:'Elisa no se usa. Se consulta, con turno.',hablar:charla,abrir:'Es muy reservada. Lo digo como filósofo: hay cosas que no se pueden conocer.'}
  }});
async function charla(j){
  const n=+(j.cuenta('entrada.charlas'));
  if(n===1){await L(j,'¿Ya está? Ah, no. Seguís afuera. Bueno, vas muy bien.');await L(j,'¿Eran pruebas escritas u orales?');await G(j,'Impresas. Digo… escritas. Muy escritas.')}
  else if(n===2){await G(j,'¿Qué hacés con un mapa del tesoro?');await L(j,'Es la guía de calles.');await G(j,'Tiene una calavera.');await L(j,'Es Ciudadela.')}
  else if(n===3){await G(j,'¿Por qué tenés una antorcha?');await L(j,'Se quemó la luz del auto.');await G(j,'¡Qué práctica sos!')}
  else if(n===4){await G(j,'¿Quiénes eran esos señores que salieron corriendo?');await L(j,'Contrabandistas de reliquias. Preguntaban la hora.');await G(j,'Qué amables.')}
  else await L(j,'Acá, todo tranquilo. No mires el baúl.');
  for(;;){
    const m=k=>j.marca('entrada.'+k);
    const [k,t]=await j.elegir([
      m('pegajoso')&&!m('chicle')&&['chicle','¿Tenés algo pegajoso?'],
      m('oscuro')&&!m('pidioLuz')&&['luz','¿Hay una linterna en la guantera?'],
      m('antenaNo')&&!m('radioOff')&&['historia','¿Cómo entraron los griegos en Troya?'],
      !m('calzoncillo')&&['calzoncillo','¿Y ese calzoncillo que tenés en la cartera?'],
      !m('cuatro')&&['cuatro','¿Qué opinás de los de sexto B?'],
      m('pidioLuz')&&['sombrero','¿De quién es el sombrero de la guantera?'],
      ['filo','¿Vos sos más de Platón o de Aristóteles?'],
      ['miedo','¿Te da miedo quedarte sola?'],
      ['fe','¿Vos confiás en mí?'],
      ['chau','Vuelvo en dos minutos.']]);
    await G(j,t);
    if(k==='chicle'){await L(j,'¿Algo pegajoso cómo qué? Mejor no digo nada, es una forma de respetarte.');await j.esperar(1100);await L(j,'Esperá… Tengo un chicle. De frutilla. Tomá.');await L(j,'Ojo con el bigote, Gerardo.');j.marcar('entrada.chicle');j.dar('chicle')}
    if(k==='luz'){await L(j,'Hay linterna. Las pilas las sacaste vos: te las pidió el kiosquero de la esquina de casa.');j.marcar('entrada.pidioLuz');j.dar('linterna');}
    if(k==='historia'){await L(j,'Esperá que apago la radio. Eso no se contesta con ruido.');j.marcar('entrada.radioOff');j.sonar('papel');await L(j,'Diez años golpeando la puerta. Y una noche los de adentro abrieron solos, para entrar un caballo de madera.');await G(j,'Qué lindo gesto, regalar un caballo.');await L(j,'Al que abrió la puerta, no sé por qué, siempre me lo imagino con bigotes.')}
    if(k==='cuatro'){j.marcar('entrada.cuatro');await L(j,'¿Los de sexto B? Un desastre. Irrecuperables. Les puse tres negativos a cada uno esta semana y me quedé corta.')}
    if(k==='calzoncillo'){j.marcar('entrada.calzoncillo');await L(j,'Es tuyo, Gerardo. Lo traje por si te asustás.');await G(j,'No recuerdo ese calzoncillo.')}
    if(k==='sombrero'){await L(j,'Mío. Es para el sol.');await G(j,'Son las doce de la noche.');await L(j,'Por eso está guardado.');await L(j,'Algún día un templo griego, Gerardo. Un avión a hélice. Un mapa. Lejos de Ramos Mejía.');await G(j,'¡Qué lindo! ¿Y yo qué hago?');await L(j,'Vos cuidás el campamento. Desde Ramos Mejía.')}
    if(k==='filo'){await L(j,'Platón quería echar a los poetas de su república. Yo empezaría por sexto B.');await G(j,'Pero Aristóteles fue maestro de Alejandro Magno.');await L(j,'Claro. A él le tocó Alejandro. A mí me tocó Santamaría.')}
    if(k==='miedo'){await L(j,'Gerardo, me casé con vos. Ya no me asusta nada.');await G(j,'¡Qué lindo lo que dijiste!');await L(j,'Además, soy una aventurera nomás.');await G(j,'Jajaja. Abrigate.')}
    if(k==='fe'){await L(j,'Muchísimo. Lo digo siempre, delante de gente.');await G(j,'¿Y cuando no hay gente?');await L(j,'Cuando no hay gente traigo la frazada.');await G(j,'¿Y si te dijera que vine por otra cosa?');await L(j,'Me sorprendería muchísimo. Avisame antes, así pongo la cara.')}
    if(k==='chau'){await L(j,'Por supuesto. Tomate cinco horas.');return}
  }}
async function abrir(j){
  if(!j.tiene('linterna')){j.marcar('entrada.oscuro');await G(j,'Abro y… negro. Negro absoluto. Necesito una linterna.');return G(j,'Elisa debe tener una. Elisa tiene de todo.')}
  if(!j.marca('entrada.conPilas')){await G(j,'Adentro no se ve nada y la linterna no tiene pilas.');return G(j,'Algo mío tiene pilas. Seguro. Lo tengo en el bolsillo.')}
  await G(j,'Entra. Gira. Abre. Es la primera vez que me salen las tres.');j.sonar('puerta');
  await L(j,'¡Dos minutos, Gerardito! ¡Yo te espero hasta mañana, tranquilo!');
  j.historia();j.quitar('llave');await j.irA('hall',44,132,1)}

// ---------- el hall ----------
const P=Juego.alumnos.map(a=>a[0]),M=(j,k)=>j.marca('entrada.'+k);
Juego.sala('hall',{
  inicio:[44,132],piso:[20,126,300,150],ambiente:{musica:'biblioteca',lluvia:0},
  // Los seis salen de abajo de la escalera. Cómo corren está en revistas.js.
  gente:{elisa:{x:30,y:104,si:()=>false},...Object.fromEntries(P.map((n,i)=>[n,{x:Math.round(218+i*88/(P.length-1)),y:i%2?133:128,dir:-1,si:j=>M(j,'salieron')}]))},
  fondo:(g,j)=>A.hall(g,M(j,'copas')),
  encima(g,t,j){
    if(M(j,'salieron')&&!j.tiene('hechos3')&&!M(j,'seFue'))for(const n of['santamaria','torriani']){const q=this.gente[n];if(q.anda)continue;g.poli([[q.x-14,q.y-37],[q.x-3,q.y-39],[q.x-1,q.y-24],[q.x-12,q.y-22]],'#1a1030');g.poli([[q.x-13,q.y-36],[q.x-4,q.y-37.8],[q.x-2,q.y-25],[q.x-11,q.y-23]],'#fffae0');g.v([[q.x-11,q.y-33.6],[q.x-5,q.y-34.6]],1.8,'#403058');g.v([[q.x-10,q.y-29.6],[q.x-4.4,q.y-30.4]],.8,'#9c8cb8')}
    if(M(j,'todoLuz'))return;
    const llegan=M(j,'planearon'),l=llegan?[120,100]:M(j,'salieron')?[272,106]:M(j,'luz')?Juego.raton:null;
    A.noche(g,llegan?[50,104]:[j.x,104],l,llegan?82:M(j,'salieron')?64:31)},
  async alEntrar(j){
    if(M(j,'corrieron')||M(j,'seFue')||M(j,'escaparon'))return Revistas.seguir(j); // cerró en el medio
    if(M(j,'copas')&&!M(j,'ruido'))return ruido(j);
    if(M(j,'objetivo')||M(j,'ruido')||M(j,'salieron'))return;
    j.historia();
    if(!M(j,'luz')){await G(j,'No veo nada. No es miedo: es una respuesta evolutiva.');j.marcar('entrada.luz');j.sonar('agarrar');await j.esperar(500);
      await G(j,'¡Ah! El hall. Oscuridad, sombras en la pared… Es la caverna de Platón, pero con cartelera.')}
    await G(j,'Bueno. Estoy solo. Ya lo puedo decir: no vine a buscar ninguna prueba.');
    await G(j,'Vine a retirar el tercer número de la Hechos.');
    await G(j,'Hay un rumor. Los chicos la van a dejar esta noche en las aulas, abajo de los pupitres. Y eso no puede pasar. No después de lo que pasó con la primera.');
    j.historia(false);j.dar('hechos1',false);j.dar('hechos2',false);await G(j,'Acá la tengo. Número 1, página dos: «El orgasmo cósmico».');
    await Revistas.mostrar(j);
    await G(j,'Leo una y otra vez y no entiendo por qué está mal el gráfico.');
    await G(j,'Uno se empeña en enseñarles las grandes verdades de la vida a estos mocosos, y luego te pagan así…');
    await G(j,'¡Qué bronca! ¡Tengo que quemar esas malditas revistas!');
    await G(j,'San Agustín no pudo explicar qué es el tiempo. Yo por lo menos lo dibujé.');
    await G(j,'A Elisa le dije «las pruebas». Santo Tomás decía que mentir está mal siempre. Pero esto prueba que se burlan de mí. No mentí: fui impreciso.');
    j.marcar('entrada.objetivo');
    await G(j,'Ahora, a buscar la 3. Si yo fuera una revista contra mí, ¿dónde estaría?')},
  pista:async j=>G(j,M(j,'ruido')?'Santo Tomás iba del efecto a la causa. El efecto dijo «yo no fui», abajo de la escalera. La causa debe tener unos diecisiete años.':'Aristóteles decía que el alma no piensa nunca sin una imagen. Yo me imagino la número 3 atrás de algo que brilla. Un trofeo, por ejemplo.'),
  cosas:{
    salida:{nombre:'puerta de calle',zona:[1,27,39,91],pie:[36,130],mirar:'La puerta de calle. Del otro lado está Elisa, leyendo con la frazada puesta.',abrir:async j=>{j.sonar('trueno');await L(j,'¡Suelten esa ánfora, que es del siglo quinto antes de Cristo!');await G(j,'¿Todo bien, mi amor?');await L(j,'¡Todo tranquilo, amor! ¿Encontraste las pruebas?');await G(j,'¡Casi! ¡Digo, sí! ¡Digo, casi!')},salida:true},
    cartelera:{nombre:'cartelera',zona:[47,42,46,40],pie:[72,128],mirar:['Avisos de sexto B. Ninguna revista. Reviso atrás. Tampoco.','«Se perdió una campera azul.» «Se encontró una campera azul.» Están una al lado de la otra. Hace meses.','«Charla de Filosofía: no se suspende por falta de público.» Fue un éxito. Vine yo.'],agarrar:'Si saco una chinche se cae todo el sistema.'},
    copas:{nombre:'vitrina de trofeos',zona:[98,60,58,58],pie:[96,128],mirar:j=>G(j,M(j,'copas')?'Trofeos. Más horizontales que antes. Y ninguna Hechos.':'Copas intercolegiales. Ninguna de filosofía. Atrás de la más grande asoma un papel. Si muevo un trofeo, uno solo…'),abrir:mover,agarrar:mover,empujar:mover,usar:mover,con:{linterna:'Alumbro. Atrás de la copa grande asoma un papel.'}},
    direccion:{nombre:'dirección',zona:[161,31,35,87],pie:[180,128],mirar:'La dirección. Acá Joan decide quién llegó tarde. Figuro en el primer puesto, y soy profesor.',abrir:'Cerrada. Joan guarda los partes de amonestaciones como si fueran el Santo Grial.',hablar:'Permiso, ¿puedo pasar? …Me salió solo.',empujar:'No cede. Joan tampoco.'},
    timbre:{nombre:'timbre',zona:[170,2,20,16],pie:[180,128],mirar:['San Agustín decía que sabía qué es el tiempo, siempre que nadie se lo preguntara. Para mí el tiempo es este timbre.','El timbre. Suena y salen todos corriendo. Aristóteles lo llamaba causa eficiente.'],usar:'No llego. Y a esta hora sería una declaración de guerra.'},
    escudo:{nombre:'escudo',zona:[143,30,17,20],pie:[152,128],mirar:'El escudo del colegio, con dos llaves cruzadas. Dos. Yo no puedo con una.'},
    patio:{nombre:'arcada al patio',zona:[238,58,36,60],pie:[250,126],mirar:'La arcada, y del otro lado el patio techado, enorme y a oscuras. Hay una pelota quieta en el medio. No estaba quieta hasta que miré.',abrir:'Está siempre abierta. Es la única salida que no me discute.',usar:'De noche, al patio no salgo. Tiene eco, y el eco me corrige.',hablar:'¡Hola! …«Hola.» Me contestó en otro tono.'},
    escalera:{nombre:'escalera izquierda',zona:[196,40,38,78],pie:[212,126],mirar:'Una de las dos escaleras. Suben separadas y se juntan en el primer piso. Hegel, pero con baranda.',usar:'No subo. Vine por dos minutos y ya van seis.'},
    escalera2:{nombre:'escalera derecha',zona:[292,40,28,78],pie:[286,130],mirar:'La otra escalera. Llega al mismo lugar que la primera. No sé qué quiso demostrar el arquitecto.',usar:'Si subo por esta, después no sé si bajé por la otra.'},
    fondo:{si:j=>!M(j,'salieron'),nombre:'hueco de la escalera',zona:[275,84,17,34],pie:[212,133],
      mirar:j=>M(j,'ruido')?final(j):G(j,'Un hueco oscuro, abajo de la escalera. Muy oscuro para revisarlo solo. Digo, para revisarlo ahora.'),
      hablar:j=>M(j,'ruido')?final(j):G(j,'¿Hola? …Nada. Una nada bastante atenta.'),usar:final,abrir:final,empujar:final,agarrar:final,con:{linterna:final}}
  }});
// Mueve un trofeo para buscar la revista y se rompe el vidrio.
async function mover(j){
  if(M(j,'copas'))return G(j,'No toco nada más. Lo que quedaba por romper ya lo rompí.');
  await G(j,'Corro un trofeo. Uno solo. Despacito…');j.marcar('entrada.copas');j.sonar('puerta');j.sonar('trueno');await j.esperar(700);
  await G(j,'Heráclito decía que todo fluye. La vitrina también.');
  await ruido(j)}
async function ruido(j){
  j.historia();
  await G(j,'¿Y el papel? A ver… Es la garantía de la vitrina.');
  j.sonar('tornillo');await j.esperar(400);
  await j.decir('fridel','¡Yo no fui!');
  await j.decir('cieri','¡Shhh!');
  j.marcar('entrada.ruido');
  await G(j,'Eso vino de abajo de la escalera. Y una escalera nunca niega nada.')}

// El encuentro: Tuky los descubre, les saca las revistas y se le escapan. Termina en revistas.js.
async function final(j){
  if(!M(j,'ruido'))return M(j,'copas')?ruido(j):G(j,'Meto la mano y… No. Primero reviso donde hay luz.');
  j.historia();await G(j,'¿Quién anda ahí? Les aviso que soy filósofo y puedo hacer preguntas toda la noche.');
  j.sonar('hallazgo');await j.caminar(190,136);j.mirarA(1);await Revistas.asomar(j);
  await j.decir('cieri','Tuky… digo, profe. No es lo que parece.');
  await G(j,'¿Y a ustedes qué les parece que parece?');
  await j.decir('santamaria','¿Eso entra en la "prueba"?');
  await Revistas.tentarse(j,0);
  await G(j,'Un momento. Prendo la luz, así me indigno mejor.');
  j.sonar('agarrar');j.marcar('entrada.todoLuz');Revistas.serios();await j.esperar(500);
  await Revistas.encuentro(j)}
}
