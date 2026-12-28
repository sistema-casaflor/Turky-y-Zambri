// La biblioteca. Empieza acá Santamaría. Elisa cuida del otro lado de la puerta, a su manera.
{
const A=Arte,{azar}=Dibujo;
Juego.objeto('iliada',{nombre:'Ilíada',icono:p=>{A.pieza(p,[[5,3.6],[19.6,2.4],[20,20],[5.6,21.6]],'#fffae0',1.6);A.pieza(p,[[4,3.4],[18,2.2],[18,19.6],[4.4,21]],'#e8304c',1.6);p.poli([[4,3.4],[7.4,3.1],[7.6,20.7],[4.4,21]],'#a01c4c');p.v([[10,7],[15.6,6.6]],1.3,'#ffd45c');p.v([[10,9.6],[15.6,9.2]],1.3,'#ffd45c');p.e(13,15,2.6,2.6,'#ffd45c')},mirar:'La Ilíada. Alguien subrayó «puerta» cada vez que aparece. Y al costado anotó «¡abrir!».',abrir:'«Canta, oh diosa, la cólera…». La de Tuky ya está cantada.',conNada:'Un libro resuelve casi todo. Esto, no.'});
Juego.sala('biblioteca',{
  inicio:[170,136],piso:[56,126,300,150],ambiente:{musica:'biblioteca',lluvia:0},
  brillos:()=>[[160,44,40,'#8fa4ff',.45,1,6]],
  fondo(g,j){const {pieza,caja,TINTA}=A,R=azar(21);
    A.muro(g,{alto:['#c85c5c','#e87c64','#943c60','#5c2454'],bajo:['#8c3c5c','#682850'],zocalo:'#40184c',filo:'#a85c90',moldura:'#ffc890',lx:160});A.tablas(g,'#c87850','#d88c5c','#8c4448');
    Aula.puerta(g,6,false);Aula.puerta(g,286,'der');
    // estantes panzones, con los libros a la que te criaste
    for(const[x,w]of[[52,72],[196,72]]){pieza(g,[[x-1,16],[x+w+1,14.6],[x+w-.6,118.6],[x+.8,118.6]],'#a85038',1.6);pieza(g,[[x-3,12.6],[x+w/2,10.6],[x+w+3,12],[x+w+1.6,18],[x-1.6,18.6]],'#d87848',1.4);g.v([[x-1,14.2],[x+w/2,12.4],[x+w+1,13.6]],.9,'#ffb070');
      for(let e=0;e<5;e++){const y=21+e*19;g.poli([[x+4,y],[x+w-4,y-.4],[x+w-4,y+15],[x+4,y+15]],'#48184c');for(let X=x+5;X<x+w-9;){const a=2.6+R()*3,h=9+R()*4.6,c=['#e8304c','#3c8cdc','#2cae90','#ffc02c','#b48cf0','#ff7c2c','#fffae0'][R()*7|0],k=R()<.14?2.6:0;pieza(g,[[X+k,y+15-h],[X+a+k,y+15-h-(k?-.8:0)],[X+a,y+15],[X,y+15]],c,.8);if(a>3.4)g.v([[X+a/2+k*.8,y+18-h],[X+a/2+k*.7,y+20.4-h]],a*.4,'#ffffff90');X+=a+.5+(k?2.8:R()<.1?5:0)}pieza(g,[[x+2,y+15],[x+w-2,y+14.6],[x+w-2,y+17.8],[x+2,y+18]],'#d87848',1)}}
    Aula.ventana(g,142,24,36,34);
    // mesa con lámpara
    Aula.mesa(g,132,97,58,19,'#d87848','#7c2c50');g.v([[160,96],[160.4,84]],3,TINTA);g.v([[160,96],[160.4,84]],1.7,'#ffd45c');pieza(g,[[155,95],[165,95],[166,97],[154,97]],'#ffd45c',1);pieza(g,[[148.6,84],[153,75],[165,74.6],[170,83.6]],'#2cae70',1.4);g.poli([[162,75.4],[165,75.2],[169.4,83.2],[163.6,83.4]],'#1c7c60');g.v([[150.4,84.6],[168.6,84.4]],1.5,'#fff2b0');
    g.f([[136,96,1],[139,92.6],[144,95,1],[149,92.4],[151.6,95.8,1]],TINTA);g.f([[137.2,95.2,1],[139.6,93.6],[143.6,95.6,1],[143.6,96,1]],'#fffae0');g.f([[144.4,95.6,1],[148.6,93.4],[150.6,95.2,1],[144.4,96,1]],'#fffae0');pieza(g,[[172,93.4],[183,93],[183,96],[172,96.4]],'#e8304c',.9);
    // fichero
    caja(g,271,84,15,34,'#d87848',{s:'#a84c40',i:.6,l:'#ffb070'});for(let i=0;i<4;i++){caja(g,273,87.6+i*7.6,10.4,5.6,'#ffb868',{i:.3,b:1});g.e(278.2,90.6+i*7.6,1,1,'#7c2c44')}
    // fotocopiadora
    caja(g,104,94,24,25,'#c8c0f0',{s:'#9488cc',i:1});pieza(g,[[102.6,90.6],[129,89.4],[129,94.6],[103,95]],'#f0ecff',1.3);pieza(g,[[107,100],[121,99.8],[121,103],[107,103]],'#4c3c88',.9);g.poli([[109,101.4],[119,101.2],[120,106],[108,106.2]],'#fffae0');g.e(124.6,99,1.2,1.2,'#2cd070');g.e(124.6,102.6,1.2,1.2,'#e8304c');
    Aula.noche(g,[[160,84,70,'#ffdf90',.7],[160,40,40,'#a8b8f0',.3]])},
  async alEntrar(j){
    if(!j.marca('laboratorio.salio')&&j.esta('larralde')&&j.esta('santamaria'))return encuentro(j);
    if(j.quien!=='santamaria'||!await Juego.expediente(j,'biblioteca',10,'la biblioteca','Santamaría'))return;
    await j.decir('santamaria','Las copias de acá las dejé atrás del manual de LOGO, en el estante de computación. Nadie lo abre desde el 86. Pero Zambri está del otro lado de la puerta.');
    await j.decir('elisa','No vi a nadie.')},
  pista:async j=>j.yo(j.quien==='larralde'?(j.marca('laboratorio.salvo')?'Mi paquete está fichado. Más oficial que eso, no hay.':'El fichero no lo abre nadie. Mi paquete va ahí, pero con luz: hay que leer las letras.'):j.marca('biblioteca.salvo')?'Lo mío está a salvo. Por el conducto se puede saber qué le falta a cada uno.':!j.marca('biblioteca.paquete')?'El paquete está atrás del manual de LOGO, en el estante de computación.':!j.marca('biblioteca.disfraz')?'Necesito que cuarenta revistas parezcan otra cosa. A los troyanos les pasó con un caballo. En el estante de historia está el libro. Con linterna no se leen los lomos.':'Ya parece la Ilíada. A Zambri le interesa cualquier cosa griega. Es cuestión de pasárselo por la puerta.'),
  cosas:{
    elisa:{nombre:'Elisa, del otro lado',zona:[10,53,18,22],pie:[62,134],mirar:'Zambri. Vigila el pasillo con un libro abierto. En el libro hay una lupa, y en la lupa, un mapa. No pregunto.',
      hablar:async j=>{const n=j.cuenta('biblioteca.elisa');
        if(n%2){await j.yo('(desde adentro) Señora, busco un libro.');await j.decir('elisa','No veo a nadie, así que no puedo contestarle. ¿Cuál?');await j.yo('La Ilíada.');await j.decir('elisa','Tercer estante. Y si lo ve a Santamaría, dígale que lo odio.');if(j.quien==='santamaria')await j.yo('Se lo digo.');else await j.yo('Está enterado.');return}
        await j.yo('¿Y si alguien necesitara salir por esa puerta?');await j.decir('elisa','Lo tendría que mandar a dirección. Le prometí a mi marido que iba a cuidar, y yo cumplo.');await j.decir('elisa','Salvo que pase algo griego. En ese caso, no respondo de mí.')},
      con:{paquete:darle,iliada:async j=>{await j.decir('elisa','La Ilíada. No la necesito: la sé. Dejala por ahí, a la vista de nadie.')}},empujar:'Ni en un cuento fantástico.',agarrar:'No.',usar:'Zambri no se usa. Se cita, con fecha.'},
    puerta:{nombre:'puerta de la biblioteca',zona:[2,46,34,72],pie:[72,132],salida:true,mirar:'La puerta principal. Del otro lado hay una profesora de historia. O sea, siglos de vigilancia.'},
    pasillo:{nombre:'pasillo al laboratorio',zona:[284,46,34,72],pie:[288,134],salida:true,mirar:'Da al laboratorio.',abrir:async j=>{if(!j.marca('laboratorio.libre'))return j.yo('Por ahí anda Ferrando, contando en voz alta. Va por once mil. En binario, es menos.');if(j.quien!=='larralde'&&!j.marca('laboratorio.salio'))return j.yo('Ferrando se fue. Espero acá: el que tiene que llegar es Larry. Es lo que pide el capítulo.');j.sonar('puerta');await j.irA('laboratorio',258,134,-1)}},
    estante:{nombre:'estante de historia',zona:[52,16,72,72],pie:[96,130],mirar:'Tercer estante: Grecia, Grecia, Grecia, un atlas de Haedo, Grecia.',agarrar:libro,abrir:libro,usar:libro},
    estante2:{nombre:'estante de computación',zona:[196,16,72,100],pie:[232,130],mirar:['Un manual de LOGO. Es el libro más moderno de la colección.','Adentro del manual había un papel con dibujitos: una mano, una vela, una cruz. Estoy seguro de que significa algo. Las instrucciones dicen «pasar a otra letra», pero no dicen a cuál.'],agarrar:async j=>{if(j.quien==='santamaria'&&!j.marca('biblioteca.paquete'))return Juego.sacarPaquete(j,'biblioteca','Acá está. Atrás del manual de LOGO, sin un solo rasguño. Ni el manual.');return j.yo('El manual de LOGO se queda. Es patrimonio.')},abrir:'Capítulo uno: la tortuga. Capítulo dos: la tortuga gira.'},
    fotocopiadora:{nombre:'fotocopiadora',zona:[104,92,24,26],pie:[116,132],mirar:'La fotocopiadora. En la bandeja quedó una hoja en blanco, con marca de remache. Es una huella nuestra. Me la guardo en el bolsillo.',usar:async j=>{await j.yo('Pide una moneda y la cuota al día. Tengo la moneda.');j.sonar('torno');await j.yo('Hace el ruido de un tren que no llega.');await Ronda.ruido(j)}},
    mesa:{nombre:'mesa de lectura',zona:[132,74,58,42],pie:[160,132],mirar:'Hay una carta de agradecimiento al colegio. Muy sentida. Si uno se saltea un renglón de cada dos, cambia bastante.',usar:'Me siento a leer. Pasan veinte páginas. La persecución sigue igual.'},
    fichero:{nombre:'fichero',zona:[271,84,16,34],pie:[270,134],mirar:'Buscar un libro lleva veinte minutos. Encontrar el libro equivocado, dos.',abrir:'Letra H: «Hechos». La ficha dice «autor: Los Profetas». Abajo, en lápiz: «averiguar quiénes». La doy vuelta.',con:{paquete:async j=>{if(j.quien!=='larralde')return j.yo('Ahí va el de Larry. Dos paquetes en un fichero ya es una colección.');if(!await Ronda.hayLuz(j,'La letra H y la letra N, con linterna, son la misma. Hace falta luz.'))return;await Juego.salvar(j,'laboratorio','Letra H, «Hechos». Cuarenta fichas nuevas. Nadie busca algo en el lugar que le corresponde.')}}},
    ventana:{nombre:'ventana',zona:[139,19,42,46],pie:[160,130],mirar:'Se ve la luna. El patio no, porque es techado, pero se escucha. Marquitos le habla a la puerta. La puerta contesta siempre lo mismo.'},
    companero:{si:j=>j.esta('larralde')&&j.esta('santamaria'),nombre:j=>j.quien==='santamaria'?'Larry':'Bato',zona:j=>{const o=Juego._().E.otros[j.quien==='santamaria'?'larralde':'santamaria'];return o?[o.x-9,o.y-60,18,60]:[0,0,1,1]},pie:j=>{const o=Juego._().E.otros[j.quien==='santamaria'?'larralde':'santamaria'];return[o.x+(o.x>170?-24:24),o.y]},
      mirar:j=>j.yo(j.quien==='santamaria'?'Larry. Llegó por la puerta. En esta historia, eso ya es raro.':'Bato. Cuarenta minutos en una biblioteca y ya escribe como prólogo.'),
      hablar:async j=>{await j.decir('larralde','¿Avanzaste?');await j.decir('santamaria','Tengo el principio y el final. Me falta cómo salimos.')}}
  }});
// Un regalo griego.
async function darle(j){
  if(j.quien!=='santamaria')return j.yo('A Zambri que le escriba Bato. Yo tengo otro lugar en mente.');
  if(!j.marca('biblioteca.disfraz')){await j.decir('elisa','Santamaría, eso que no estoy viendo es una revista. Tráigame algo griego y ahí hablamos.');return}
  await j.yo('(por la puerta entreabierta) Señora, le devuelvo la Ilíada.');
  await j.decir('elisa','Pesa como cuarenta Ilíadas.');
  await j.yo('Es la edición anotada.');
  await j.decir('elisa','Un regalo griego. Yo sé cómo termina esto. La dejo entrar igual.');
  await Juego.salvar(j,'biblioteca','La guardó en la cartera. Es la única que nadie va a revisar.')}
Juego.objetos.paquete.con={iliada:async j=>{if(j.quien!=='santamaria')return j.yo('Esa idea es de Bato. No le toco los libros.');j.marcar('biblioteca.disfraz');j.quitar('iliada');j.sonar('papel');await j.yo('Le pongo las tapas de la Ilíada al paquete. De afuera, Homero. De adentro, nosotros.')}};
async function libro(j){if(j.quien!=='santamaria')return j.yo('Los libros son cosa de Bato. Yo leo planos.');if(j.marca('biblioteca.iliada'))return j.yo('Lo que queda es Grecia, pero en menor cantidad.');if(!await Ronda.hayLuz(j,'Con la linterna, todos los lomos dicen «Grecia». Hay que prender la luz.'))return;j.marcar('biblioteca.iliada');j.dar('iliada');await j.yo('La Ilíada. Edición escolar: sin los dioses y con cuestionario.')}
// La primera reunión: Larralde salió gracias a Torriani.
async function encuentro(j){
  await j.caminar(212,136);j.mirarA(-1);
  await j.decir('larralde','Bato. Soy el 00000101.');
  await j.decir('santamaria','¿Cómo saliste?');
  await j.decir('larralde','Gritaron «¡Ferrando!» entre todos. Salió a buscar a alguien. Nunca se acuerda de a quién.');
  await j.decir('santamaria','Primer pasillo libre. ¿Y tu paquete?');
  await j.decir('larralde','Acá. Va al fichero, en la letra H.');
  await j.decir('elisa','No escuché nada. Y hablen más bajo, que no escucho.');
  j.marcar('laboratorio.salio')}
Ronda.armar('biblioteca',{puerta:'puerta',oye:'Alguien tose del otro lado. Tose fuerte, para que se note. Es Zambri: me está avisando.',
  entrada:[50,131,1],vidrio:[10,53,18,22],abierta:g=>Aula.puerta(g,6,true),luz:[43,78],pieLuz:[66,132],
  escondite:{nombre:'abajo de la mesa',zona:[138,101,48,17],pie:[160,132],mirar:'Abajo de la mesa de lectura. El lugar más tranquilo de toda la literatura.'},
  dibujaConducto:[147,1],conducto:{zona:[147,1,26,16],pie:[160,130]}});
}
