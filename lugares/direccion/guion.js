// La dirección. Acá termina el que se deja ver. No hay docente: hay llave.
// La llave de la puerta está colgada alta. Uno solo no llega: uno hace patita, el otro la agarra y salen todos.
// Para rescatar a uno que cayó solo, otro se tiene que dejar atrapar. O, si la llave ya la tiene alguien, mandarla por el conducto.
// Si atrapan al que la lleva, el docente la vuelve a colgar (en lugares/ronda.js). Así nunca queda nadie sin salida.
{
const A=Arte,colgada=j=>!j.marca('direccion.llave');
const presos=j=>j.todos.filter(q=>q!==j.quien&&j.esta(q,'direccion')),lugar=i=>[96+i*30,136];
Juego.objeto('llaveDireccion',{nombre:'llave de la dirección',icono:p=>{p.o(7,12,5,5,'#e6c45c');p.o(7,12,2,2,'#5a4420');p.r(12,11,10,3,'#e6c45c');p.r(17,14,2,3,'#e6c45c');p.r(20,14,2,4,'#e6c45c');p.r(3,8,3,1,'#fff3c0')},
  mirar:'La llave de la dirección. Si alguien cae, se la puedo mandar por el conducto. Si caigo yo, la vuelven a colgar.',conNada:'Esta llave abre una sola puerta: la de la dirección. Por el conducto llega a cualquier lado.'});
Juego.sala('direccion',{
  inicio:[96,136],piso:[20,126,262,150],ambiente:{musica:'biblioteca',lluvia:0},
  brillos:()=>[[58,40,44,'#8fa4ff',.45,1,6]],
  fondo(g,j){Aula.base(g,{pared:['#5a4038','#7a5a48'],franja:['#5c3e2e','#472e24'],piso:['#5a3c2c','#80583c'],junta:'#3a261c'});
    Aula.ventana(g,40,22,36,38);for(let i=0;i<5;i++)g.r(43+i*8,20,2,44,'#3a4058');
    Aula.conducto(g,96,20);
    Aula.puerta(g,284,false);A.letras(g,'DIRECCION',228,34,'#e8c65a');
    // retrato del fundador
    g.r(134,16,30,38,'#c9a24a');g.r(137,19,24,32,'#2a3a34');g.r(143,34,12,14,'#1a1420');g.o(149,29,5,6,'#d8a888');g.r(144,23,11,3,'#8d8f9c');g.r(146,28,2,1,'#1a1420');g.r(151,28,2,1,'#1a1420');
    // el clavo, bien arriba
    g.r(208,17,14,3,'#8c6644');g.r(214,19,2,3,'#c9ced8');if(colgada(j)){g.o(215,25,3,3,'#e6c45c');g.o(215,25,1,1,'#5a4420');g.r(214,28,2,9,'#e6c45c');g.r(216,33,2,1,'#e6c45c');g.r(216,36,3,1,'#e6c45c')}
    // escritorio enorme y sillón
    g.r(158,66,24,34,'#6e2a34');g.r(158,66,24,2,'#a84a50');g.r(140,88,68,6,'#8c5a34');g.r(140,88,68,1,'#d8a870');g.r(144,94,60,24,'#6a4028');g.r(150,98,20,14,'#58341f');g.r(178,98,20,14,'#58341f');
    g.r(146,82,20,6,'#f3efe0');A.letras(g,'JOAN',178,82,'#e8c65a');
    // el banco de los que esperan
    g.r(24,104,56,4,'#9a7448');g.r(24,92,56,3,'#9a7448');g.r(28,108,3,14,'#4b5060');g.r(73,108,3,14,'#4b5060');
    // fichero de faltas
    g.r(232,74,30,44,'#7f8a9c');for(let i=0;i<3;i++){g.r(234,77+i*14,26,11,'#a4b0c0');g.r(243,81+i*14,8,2,'#3a4058')}
    Aula.noche(g,[])},
  encima(g,t,j){Ronda.linternas(g,t,j,'direccion')},
  async alEntrar(j){
    // acomoda a los que están, para que no se pisen
    const E=Juego._().E;presos(j).forEach((q,i)=>j.llevar(q,{x:lugar(i+1)[0],y:136,dir:1}));if(E.y<126)E.y=136;if(j.x>84&&j.x<108)E.x=lugar(0)[0];
    if(!j.marca('direccion.visto')){j.marcar('direccion.visto');await j.narrar('Dirección. La puerta se cierra con llave.');
      await j.yo('Estoy preso. En un colegio. De noche. Redundante.');await j.yo('La llave de repuesto cuelga ahí arriba. La ponen alta a propósito.')}
    if(presos(j).length&&!j.marca('direccion.juntos')){j.marcar('direccion.juntos');await j.decir(presos(j)[0],'¿Vos también?');await j.yo('Vine a buscarte. Ese era el plan. Creo.')}},
  pista:async j=>j.yo(j.tiene('llaveDireccion')?'Tengo la llave. La puerta está ahí.':!colgada(j)?'La llave la tiene uno de los nuestros. Por el conducto pasa.':presos(j).length?'Somos más de uno. Si uno hace patita, el otro llega a la llave.':'La llave está alta y solo no llego. Con otro que me haga patita, sí. Alguien se tendría que dejar atrapar.'),
  cosas:{
    llave:{si:colgada,nombre:'llave colgada',zona:[208,17,14,22],pie:[214,130],mirar:'La llave de la dirección. Está a dos metros y medio. El reglamento no dice nada de los hombros.',agarrar:patita,usar:patita,abrir:patita,empujar:'Salto. Le erro por medio metro. Lo anoto como empate.'},
    puerta:{nombre:'puerta de la dirección',zona:[282,46,34,72],pie:[262,134],salida:true,mirar:'Cerrada con llave, del lado de adentro y del de afuera. Es una puerta con convicciones.',
      abrir:async j=>j.tiene('llaveDireccion')?salir(j):j.yo('Está cerrada con llave.'),con:{llaveDireccion:salir}},
    preso:{si:j=>presos(j).length>0,nombre:j=>Juego.personajes[presos(j)[0]].apodo,zona:j=>{const o=Juego._().E.otros[presos(j)[0]];return[o.x-8,o.y-46,16,46]},pie:j=>{const o=Juego._().E.otros[presos(j)[0]];return[o.x+(j.x<o.x?-24:24),o.y]},mirar:'Cayó igual que yo. Pero con más estilo.',
      hablar:async j=>{const q=presos(j)[0];await j.yo('¿Me hacés patita?');await j.decir(q,'Depende. ¿Cuánto pesás?');await j.yo('Mostrame dónde está la llave y después lo discutimos.')},usar:patita},
    banco:{nombre:'banco de los que esperan',zona:[24,90,56,32],pie:[56,134],mirar:'Acá esperan los que van a hablar con el director. Está gastado en el medio. Es el asiento más usado del colegio.',usar:'Me siento. Ya me siento culpable de algo.',empujar:'Está atornillado al piso. No es el primero que lo piensa.',agarrar:'No lo puedo arrastrar hasta la llave. Está atornillado.'},
    escritorio:{nombre:'escritorio del director',zona:[140,80,68,38],pie:[174,130],mirar:'El escritorio de Joan. Hay una carpeta que dice «urgente», abajo de otra que dice «más urgente».',abrir:'Un cajón con facturas de luz. Todas subrayadas.',usar:'Subirse al escritorio sería falta grave. Ya tengo una, pero estoy cuidando el promedio.',empujar:'Pesa como un gimnasio terminado.'},
    retrato:{nombre:'retrato',zona:[134,16,30,38],pie:[148,130],mirar:['El fundador. Te sigue con la mirada, pero sin interés.','Abajo dice «1943». No aclara si es el año o el número de teléfono.']},
    faltas:{nombre:'fichero de faltas',zona:[232,74,30,44],pie:[244,132],mirar:'Las faltas de todos, ordenadas por cansancio del preceptor.',abrir:'Busco la mía. Tiene separador propio.',agarrar:'Si las hago desaparecer, dejo una huella enorme: un colegio con asistencia perfecta.'},
    ventana:{nombre:'ventana con rejas',zona:[36,18,44,48],pie:[58,132],mirar:'Tiene rejas. No sé si para que no entren o para que no salgan. Depende del trimestre.',abrir:'Se abre. Las rejas, no.'},
    conducto:{nombre:'conducto de ventilación',zona:[96,20,26,16],pie:[110,130],mirar:'Por acá se escucha a todos. Y pasa una llave, llegado el caso.',usar:Ronda.hablarPor,hablar:Ronda.hablarPor,abrir:'Ya está abierto. Pasa una mano. Yo, no.',conTodo:Ronda.mandar}
  }});
async function patita(j){const l=presos(j);
  if(!l.length)return j.yo('No llego. Me falta medio metro, o un compañero. Si alguien se dejara atrapar, me haría patita.');
  let q=l[0];if(l.length>1){const[k]=await j.elegir([...l.map(q=>[q,`${Juego.personajes[q].apodo}, haceme patita.`]),['nadie','Mejor no.']]);if(k==='nadie')return;q=k}
  const E=Juego._().E,x0=E.otros[q].x;await j.yo('Vos hacés patita. Yo subo.');
  await j.fundido(()=>{j.llevar(q,{x:213,y:131,dir:1});E.x=215;E.y=93;E.dir=1});
  await j.decir(q,{torriani:'Aguanto seiscientos kilos. Con vos encima, seiscientos uno.',fridel:'Desde acá abajo se ven cosas que no pienso anotar.',cieri:'Esto consta como traslado de materiales.',larralde:'Soy una resistencia. No por mucho tiempo.',santamaria:'Sobre los hombros de gigantes. El gigante soy yo.',marquevichi:'Tranquilo. Estoy acostumbrado a que se caiga todo.'}[q]);
  j.marcar('direccion.llave');j.dar('llaveDireccion');await j.yo('¡La tengo!');
  await j.fundido(()=>{E.y=136;E.x=254;j.llevar(q,{x:x0,y:136})});
  await j.decir(q,'Ahora la puerta. Y a mí me debés un par de zapatillas.')}
async function salir(j){j.sonar('tornillo');await j.yo('Una vuelta. Dos. Abre.');await Ronda.liberar(j);if(j.cuenta('direccion.fugas')===1)await j.yo('Me guardo la llave. Si cae otro, se la mando por el conducto.')}
}
