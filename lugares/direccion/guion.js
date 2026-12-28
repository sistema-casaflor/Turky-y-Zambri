// La dirección. Acá termina el que se deja ver. No hay docente: hay llave.
// La llave de la puerta está colgada alta. Uno solo no llega: uno hace patita, el otro la agarra y salen todos.
// Para rescatar a uno que cayó solo, otro se tiene que dejar atrapar. O, si la llave ya la tiene alguien, mandarla por el conducto.
// Si atrapan al que la lleva, el docente la vuelve a colgar (en lugares/ronda.js). Así nunca queda nadie sin salida.
{
const A=Arte,colgada=j=>!j.marca('direccion.llave');
const presos=j=>j.todos.filter(q=>q!==j.quien&&j.esta(q,'direccion')),lugar=i=>[96+i*30,136];
Juego.objeto('llaveDireccion',{nombre:'llave de la dirección',icono:p=>{const L=(c,w)=>{p.v([[10,12],[21,12]],w,c);p.v([[17,12],[17,16]],w,c);p.v([[20.6,12],[20.6,16.6]],w,c)};L(A.TINTA,4.4);p.e(7,12,5.8,5.8,A.TINTA);L('#ffd45c',2.4);p.e(7,12,4.8,4.8,'#ffd45c');p.e(7,12,2.1,2.1,A.TINTA);p.v([[4,9.6],[6.4,8.2]],1.1,'#fffbd0')},
  mirar:'La llave de la dirección. Si alguien cae, se la puedo mandar por el conducto. Si caigo yo, la vuelven a colgar.',conNada:'Esta llave abre una sola puerta: la de la dirección. Por el conducto llega a cualquier lado.'});
Juego.sala('direccion',{
  inicio:[96,136],piso:[20,126,262,150],ambiente:{musica:'biblioteca',lluvia:0},
  brillos:()=>[[58,40,44,'#8fa4ff',.45,1,6]],
  gente:Object.fromEntries(['joan','ferrando','rizo','elisa','tuky'].map(q=>[q,{x:258,y:134,dir:-1,si:()=>Ronda.trae===q}])),
  fondo(g,j){const {pieza,caja,TINTA}=A;
    A.muro(g,{alto:['#a83c5c','#cc5464','#782858','#48184c'],bajo:['#7c3c50','#5c2848'],zocalo:'#34123c',filo:'#9c5480',moldura:'#e89c58',lx:174});for(let i=0;i<11;i++)if(i!==9&&i!==10)g.v([[8+i*29,72],[8+i*29,108]],1,'#5c2848');A.tablas(g,'#a85848','#b86850','#702c40');
    Aula.ventana(g,40,24,36,36,true);Aula.conducto(g,96,20);
    Aula.puerta(g,284,false);Aula.cartel(g,244,53,'DIRECCION','#ffd45c','#7c1840');
    // retrato del fundador
    pieza(g,[[132.6,16.6],[165,14.6],[164,54],[134,55.4]],'#ffc02c',1.6);g.v([[134.6,18],[163,16.2]],1,'#fff6b8');const v=[[137.6,20.6,1],[160.6,19.4,1],[160,50,1],[138.4,51,1]];pieza(g,v,'#2c6c68',1.2);g.en(v,()=>{g.f([[138,54],[140,43],[149,40],[158,43],[161,54]],'#241a58');g.poli([[146,40],[152,40],[149.4,47]],'#fffae0');g.f([[143.6,28],[149,24.6],[154.6,28],[154,37],[149,41.4],[144,37]],'#f0b088');g.f([[143,30,1],[143,25],[149,22.6],[155,25],[155,30,1],[152,27.4],[146,27.4]],'#d0c8e8');g.e(147,31.6,1.6,1.4,'#fff');g.e(151.6,31.6,1.6,1.4,'#fff');g.e(147.6,31.8,.7,.8,TINTA);g.e(152.2,31.8,.7,.8,TINTA);g.v([[145,29.4],[148,30]],.9,'#d0c8e8');g.v([[150.4,30],[153.4,29.4]],.9,'#d0c8e8');g.v([[145.4,36],[149.4,35],[153,36]],1.8,'#d0c8e8')});
    // el clavo, bien arriba
    pieza(g,[[206.6,16.6],[223,15.6],[222.6,20],[207,20.6]],'#d87848',1.2);g.v([[215,19],[215,22],[216.6,22]],1.2,'#fffae0');if(colgada(j)){g.e(215,25.4,4,4,TINTA);g.e(215,25.4,3.1,3.1,'#ffd45c');g.e(215,25.4,1.3,1.3,'#782858');g.v([[215,28.6],[215,37]],3,TINTA);g.v([[216,34],[218,34]],2.6,TINTA);g.v([[216,37],[218.6,37]],2.6,TINTA);g.v([[215,28.6],[215,37]],1.6,'#ffd45c');g.v([[215,34],[218,34]],1.2,'#ffd45c');g.v([[215,37],[218.6,37]],1.2,'#ffd45c')}
    // sillón y escritorio enorme
A.agrandar(g,174,1.1,1.1,()=>{    Aula.silla(g,159,62,'#e8304c','#a01c4c');pieza(g,[[143,93],[206,93],[204,119],[145,119]],'#a84c38',1.4);for(const x of[149,178])pieza(g,[[x,98],[x+21,98],[x+20.4,113.6],[x+.6,113.6]],'#c86444',1.1);g.e(160,105.6,1.4,1.4,'#ffd45c');g.e(188.6,105.6,1.4,1.4,'#ffd45c');pieza(g,[[138,88],[210,86.8],[209,94],[139,94.6]],'#e88850',1.4);g.v([[140,89.4],[208,88.2]],1,'#ffc080');
    for(let i=0;i<3;i++)A.papel(g,145.6+i*.7,86-i*2.6,20,2.8,['#fffae0','#ffd84c','#ff9cb4'][i],-.02+i*.02,0);pieza(g,[[177,81.6],[205,80.8],[206,88],[176,88.6]],'#5c3c88',1.1);A.letras(g,'JOAN',181,82.4,'#ffd45c');},118.4);
    // el banco de los que esperan
    for(const x of[27,73])pieza(g,[[x,95],[x+4,95],[x+4.4,122],[x-.4,122]],'#5c3c88',1.1);pieza(g,[[22.6,91],[81,90],[80.6,95.6],[23,96]],'#e89848',1.3);pieza(g,[[21,104],[83,103],[82,109],[22,109.6]],'#e89848',1.3);g.v([[23,105.2],[40,106],[52,106.6],[64,105.8],[81,104.4]],1,'#ffd080');
    // fichero de faltas
    caja(g,232,74,30,44,'#8ca4d0',{s:'#6478b0',l:'#d0e0ff',i:1.6});for(let i=0;i<3;i++){caja(g,234.6,77.6+i*13.4,24,10.6,'#acc4e8',{s:'#7c90c4',i:.5,b:1.1});g.v([[243.6,82.6+i*13.4],[249.6,82.5+i*13.4]],1.7,'#4c3880')}g.poli([[238,76.4],[243,76.2],[243,78.6],[238,78.8]],'#fffae0');
    Aula.noche(g,[])},
  encima(g,t,j){Ronda.linternas(g,t,j,'direccion')},
  async alEntrar(j){
    // acomoda a los que están, para que no se pisen
    const E=Juego._().E;presos(j).forEach((q,i)=>j.llevar(q,{x:lugar(i+1)[0],y:136,dir:1}));if(E.y<126)E.y=136;if(j.x>84&&j.x<108)E.x=lugar(0)[0];
    const d=Ronda.trae,cerro=!!d;
    if(d){await j.esperar(400);await j.decir(d,{joan:'Sentate. Conocés el banco.',ferrando:'Cierro con llave. ¿Dónde está la llave? Ah. La tengo en la mano.',rizo:'Quedate acá, hijo. Y pensá.',elisa:'Cierro con llave. Dos vueltas. Perdón.',tuky:'Dos vueltas de llave. Sartre decía que estamos condenados a ser libres. Mañana, a las siete y media.'}[d]);
      Ronda.trae=null;j.sonar('puerta');await j.esperar(400);j.sonar('tornillo');await j.narrar('Del otro lado, la llave da dos vueltas.')}
    if(!j.marca('direccion.visto')){j.marcar('direccion.visto');if(!cerro)await j.narrar('Dirección. La puerta está cerrada con llave.');
      await j.yo('Estoy preso. En un colegio. De noche. Redundante.');await j.yo('La llave de repuesto cuelga ahí arriba. La ponen alta a propósito.')}
    if(presos(j).length&&!j.marca('direccion.juntos')){j.marcar('direccion.juntos');await j.decir(presos(j)[0],'¿Vos también?');await j.yo('Vine a buscarte. Ese era el plan. Creo.')}},
  pista:async j=>j.yo(j.tiene('llaveDireccion')?'Tengo la llave. La puerta está ahí.':!colgada(j)?'La llave la tiene uno de los nuestros. Por el conducto pasa.':presos(j).length>1?'Somos tres o más. Si gritamos «¡Ferrando!», viene corriendo y abre. O patita, y agarramos la llave.':presos(j).length?'Somos dos. Si uno hace patita, el otro llega a la llave. Y de paso nos podemos pasar cosas.':'La llave está alta y solo no llego. Con otro que me haga patita, sí. Y con otro más, yo ya gritaría «¡Ferrandooooo!»… y ya sabemos lo que ocurre.'),
  cosas:{
    llave:{si:colgada,nombre:'llave colgada',zona:[208,17,14,22],pie:[214,130],mirar:'La llave de la dirección. Está a dos metros y medio. El reglamento no dice nada de los hombros.',agarrar:patita,usar:patita,abrir:patita,empujar:'Salto. Le erro por medio metro. Lo anoto como empate.'},
    puerta:{nombre:'puerta de la dirección',zona:[278,26,40,92],pie:[262,134],salida:true,mirar:'Cerrada con llave, del lado de adentro y del de afuera. Es una puerta con convicciones.',
      abrir:async j=>j.tiene('llaveDireccion')?salir(j):j.yo('Está cerrada con llave.'),con:{llaveDireccion:salir}},
    preso:{si:j=>presos(j).length>0,nombre:j=>Juego.personajes[presos(j)[0]].apodo,zona:j=>{const o=Juego._().E.otros[presos(j)[0]];return[o.x-9,o.y-60,18,60]},pie:j=>{const o=Juego._().E.otros[presos(j)[0]];return[o.x+(j.x<o.x?-24:24),o.y]},mirar:'Cayó igual que yo. Pero con más estilo.',
      hablar:async j=>{const q=presos(j)[0];const[k]=await j.elegir([['patita','¿Me hacés patita?'],['cosas','¿Tenés algo que me sirva?'],['grito','¿Y si gritamos?']]);
        if(k==='grito')return presos(j).length>1?Ronda.gritar(j):j.decir(q,'Entre dos no alcanza. Con uno más, viene corriendo.');
        if(k==='cosas'){const l=Juego._().E.otros[q].inv.filter(o=>!['paquete','llaveDireccion'].includes(o));await j.decir(q,l.length?`Tengo esto: ${l.map(o=>Juego.objetos[o].nombre).join(', ')}.`:'Nada. Me agarraron con las manos vacías.');return j.yo(l.length?'Acá nadie mira. Es el mejor lugar del colegio para pasarse cosas.':'Bueno. Si yo tengo algo, te lo paso.')}
        await j.decir(q,'Depende. ¿Cuánto pesás?');await j.yo('Mostrame dónde está la llave y después lo discutimos.')},usar:patita,
      conTodo:async(j,o)=>{if(o==='paquete')return j.yo('No. Cada uno cuida la suya. Es lo único que quedó claro.');
        const q=await Ronda.entregar(j,o,presos(j).map(q=>[q,`Para ${Juego.personajes[q].apodo}.`]),'mano');if(!q)return;j.sonar('tela');await j.yo(`Tomá: ${Juego.objetos[o].nombre}. Guardalo.`);await j.decir(q,'Lo tengo. Me tendrían que meter preso más seguido.')}},
    banco:{nombre:'banco de los que esperan',zona:[24,90,56,32],pie:[56,134],mirar:'Acá esperan los que van a hablar con el director. Está gastado en el medio. Es el asiento más usado del colegio.',usar:'Me siento. Ya me siento culpable de algo.',empujar:'Está atornillado al piso. No es el primero que lo piensa.',agarrar:'No lo puedo arrastrar hasta la llave. Está atornillado.'},
    escritorio:{nombre:'escritorio del director',zona:[136,77,76,42],pie:[174,130],mirar:'El escritorio de Joan. Hay una carpeta que dice «urgente», abajo de otra que dice «más urgente».',abrir:'Un cajón con facturas de luz. Todas subrayadas.',usar:'Subirse al escritorio sería falta grave. Ya tengo una, pero estoy cuidando el promedio.',empujar:'Pesa como un tercer piso terminado.'},
    retrato:{nombre:'retrato',zona:[134,16,30,38],pie:[148,130],mirar:['El fundador. Te sigue con la mirada, pero sin interés.','Abajo dice «1943». No aclara si es el año o el número de teléfono.']},
    faltas:{nombre:'fichero de faltas',zona:[232,74,30,44],pie:[244,132],mirar:'Las faltas de todos, ordenadas por cansancio del preceptor.',abrir:'Busco la mía. Tiene separador propio.',agarrar:'Si las hago desaparecer, dejo una huella enorme: un colegio con asistencia perfecta.'},
    ventana:{nombre:'ventana con rejas',zona:[36,18,44,48],pie:[58,132],mirar:'Tiene rejas. No sé si para que no entren o para que no salgan. Depende del trimestre.',abrir:'Se abre. Las rejas, no.'},
    conducto:{nombre:'conducto de ventilación',zona:[96,20,26,16],pie:[110,130],mirar:'Por acá se escucha a todos. Y pasa una llave, llegado el caso.',usar:Ronda.hablarPor,hablar:Ronda.hablarPor,abrir:'Ya está abierto. Pasa una mano. Yo, no.',conTodo:Ronda.mandar}
  }});
async function patita(j){const l=presos(j);
  if(!l.length)return j.yo('No llego. Me falta medio metro, o un compañero. Si alguien se dejara atrapar, me haría patita.');
  let q=l[0];if(l.length>1){const[k]=await j.elegir([...l.map(q=>[q,`${Juego.personajes[q].apodo}, haceme patita.`]),['nadie','Mejor no.']]);if(k==='nadie')return;q=k}
  const E=Juego._().E,x0=E.otros[q].x;await j.yo('Vos hacés patita. Yo subo.');
  await j.fundido(()=>{j.llevar(q,{x:213,y:131,dir:1});E.x=211;E.y=91;E.dir=1});
  await j.decir(q,{torriani:'Aguanto seiscientos kilos. Con vos encima, seiscientos uno.',fridel:'Desde acá abajo se ven cosas que no pienso anotar.',cieri:'Esto consta como traslado de materiales.',larralde:'Soy una resistencia. No por mucho tiempo.',santamaria:'Sobre los hombros de gigantes. El gigante soy yo.',marquevichi:'Tranquilo. Estoy acostumbrado a que se caiga todo.'}[q]);
  j.marcar('direccion.llave');j.dar('llaveDireccion');await j.yo('¡La tengo!');
  await j.fundido(()=>{E.y=136;E.x=254;j.llevar(q,{x:x0,y:136})});
  await j.decir(q,'Ahora la puerta. Y a mí me debés un par de zapatillas.')}
async function salir(j){j.sonar('tornillo');await j.yo('Una vuelta. Dos. Abre.');await Ronda.liberar(j);if(j.cuenta('direccion.fugas')===1)await j.yo('Me guardo la llave. Si cae otro, se la mando por el conducto.')}
}
