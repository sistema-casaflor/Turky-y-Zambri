// La biblioteca. Empieza acá Santamaría. Elisa cuida del otro lado de la puerta, a su manera.
{
const A=Arte,{azar}=Dibujo;
Juego.objeto('iliada',{nombre:'Ilíada',icono:p=>{p.r(5,3,14,18,'#7b2a34');p.r(5,3,3,18,'#54262c');p.r(19,4,1,16,'#f3efe0');p.r(10,7,7,1,'#e8c65a');p.r(10,9,7,1,'#e8c65a');p.o(13,15,2,2,'#e8c65a')},mirar:'La Ilíada. Alguien subrayó «puerta» cada vez que aparece. Y al costado anotó «¡abrir!».',abrir:'«Canta, oh diosa, la cólera…». La de Tuky ya está cantada.',conNada:'Un libro resuelve casi todo. Esto, no.'});
Juego.sala('biblioteca',{
  inicio:[170,136],piso:[56,126,300,150],ambiente:{musica:'biblioteca',lluvia:0},
  brillos:()=>[[160,44,40,'#8fa4ff',.45,1,6]],
  fondo(g){Aula.base(g,{pared:['#6a4a3c','#8a6650'],franja:['#6e4a3a','#5a3a30'],piso:['#6a4632','#9a6c48'],junta:'#4a3024'});const R=azar(21);
    Aula.puerta(g,6,false);Aula.puerta(g,286,true);
    // estantes
    for(const[x,w]of[[52,72],[196,72]]){g.r(x,16,w,100,'#4a2e22');g.r(x,16,w,2,'#a8703e');for(let e=0;e<5;e++){const y=20+e*19;g.r(x+3,y,w-6,16,'#241722');for(let X=x+4;X<x+w-6;){const a=2+R()*3|0,h=9+R()*6|0;g.r(X,y+16-h,a,h,['#7b2a34','#2f5a78','#3f6a4a','#b08a3a','#8a8296','#54426a'][R()*6|0]);if(R()<.3)g.r(X,y+18-h,a,1,'#e8c65a');X+=a+(R()<.12?4:0)}g.r(x+3,y+16,w-6,2,'#7a5238')}}
    Aula.ventana(g,142,22,36,38);
    // mesa con lámpara, fichero y fotocopiadora
    Aula.mesa(g,132,96,58,20);g.r(158,82,2,14,'#c9a24a');g.poli([[150,82],[168,82],[164,74],[154,74]],'#3f8a5c');g.r(138,93,12,3,'#f3efe0');g.r(172,92,10,4,'#7b2a34');
    g.r(272,84,14,34,'#8c6644');for(let i=0;i<4;i++){g.r(274,87+i*8,10,6,'#b08a5a');g.r(278,89+i*8,2,1,'#3a2620')}
    g.r(104,92,24,26,'#c4c8d0');g.r(104,92,24,3,'#e8eaee');g.r(108,98,16,3,'#3a4058');g.r(106,104,4,2,'#3f9a58');
    Aula.noche(g,[[159,84,70,'#ffdf90',.9],[160,40,40,'#a8b8f0',.4]])},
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
    ventana:{nombre:'ventana',zona:[139,19,42,46],pie:[160,130],mirar:'Se ve el patio, con luna. Marquitos le habla al portón. El portón contesta siempre lo mismo.'},
    companero:{si:j=>j.esta('larralde')&&j.esta('santamaria'),nombre:j=>j.quien==='santamaria'?'Larry':'Bato',zona:j=>{const o=Juego._().E.otros[j.quien==='santamaria'?'larralde':'santamaria'];return o?[o.x-8,o.y-46,16,46]:[0,0,1,1]},pie:j=>{const o=Juego._().E.otros[j.quien==='santamaria'?'larralde':'santamaria'];return[o.x+(o.x>170?-24:24),o.y]},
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
