// El gimnasio del tercer piso, el que no terminaron porque se venía todo abajo. Empieza acá Marquevichi.
// Rizo, el cura, sube a cada rato a rezar para que no se caiga.
{
const A=Arte,{azar}=Dibujo,falta=j=>!j.marca('gimnasio.paquete'),suave=j=>Juego._().E.marcas['gimnasio.lampara']==='suave'&&j.marca('gimnasio.luz'),puente=j=>j.marca('gimnasio.puente');
Juego.objeto('tablon',{nombre:'tablón',icono:p=>{A.pieza(p,[[1.6,16.6],[18.6,3],[22.4,7.6],[5.6,21.4]],'#e89848',1.6);p.v([[3.4,16.8],[18.4,4.8]],1.1,'#ffd080');p.v([[8,16],[16,9.6]],.9,'#a85c38');p.e(6,18,.9,.9,A.TINTA);p.e(18.6,7.4,.9,.9,A.TINTA)},mirar:'Un tablón de obra. Es lo más firme de todo el tercer piso.',conNada:'Lo apoyo. No sostiene nada. Se siente como en casa.'});
Juego.objeto('bolsa',{nombre:'bolsa de cemento vacía',icono:p=>{A.pieza(p,[[4,5],[7,3],[12,4.4],[17,2.6],[20,4.6],[21,20],[12,21.6],[3,20.6]],'#e0d0c0',1.6);p.f([[16,4,1],[20,4.8,1],[20.6,20,1],[16,20.8,1]],'#b89cac');p.poli([[6,9],[17.4,8.6],[17.6,14.6],[6.2,15]],'#e8304c');p.v([[8,11.8],[15.6,11.6]],1.5,'#fffae0')},mirar:'Vacía. El cemento que tenía adentro nunca apareció. El gimnasio tampoco.',conNada:'Una bolsa vacía tapa muchas cosas. Esta, no.',
  con:{paquete:async j=>{j.marcar('gimnasio.embolsado');j.quitar('bolsa');j.sonar('papel');await j.yo('Cuarenta revistas en una bolsa de cemento. Ahora nadie la va a levantar.')}}});
Juego.sala('gimnasio',{
  inicio:[176,138],piso:[116,126,262,150],ambiente:{musica:'calle',lluvia:0},penumbra:'rgba(16,8,52,.72)',
  brillos:()=>[[70,24,46,'#8fa4ff',.4,1,6]],
  fondo(g,j){const {pieza,caja,TINTA}=A,R=azar(47);
    // el techo no está: se ve el cielo entre las vigas
    g.r(0,0,320,122,'#2c2474');g.f([[0,26,1],[120,36],[262,24,1],[262,122,1],[0,122,1]],'#44349c');g.f([[0,58,1],[140,50],[262,62,1],[262,122,1],[0,122,1]],'#8048ac');for(let i=0;i<44;i++)g.e(R()*262,R()*52,.6,.6,R()<.4?'#fff6c8':'#a898f0');A.luna(g,70,22,8.6,'#5444b0');
    g.f([[0,86,1],[22,84,1],[23,76,1],[48,78,1],[49,90,1],[78,88,1],[80,70,1],[104,72,1],[105,84,1],[140,82,1],[142,92,1],[262,88,1],[262,122,1],[0,122,1]],'#38207c');for(let i=0;i<16;i++){const x=R()*130,y=90+R()*10;g.poli([[x,y],[x+2.4,y],[x+2.4,y+2.6],[x,y+2.6]],'#ffc45c')}
    // columnas, con los fierros esperando
    for(const x of[14,96,178]){for(let i=0;i<4;i++)g.v([[x+1+i*2.4,12],[x+i*2.4+(i%2?.4:-.4),5],[x+i*2.4+(i%2?3:-2.6),1]],1,'#d86c4c');pieza(g,[[x-.6,11],[x+10,10],[x+9.4,119],[x,119]],'#b8a4c8',1.4);g.poli([[x+6,11],[x+9.6,10.8],[x+9,118.4],[x+6,118.4]],'#806c9c');g.v([[x+3,40],[x+5,46],[x+3.4,51]],.8,TINTA)}
    pieza(g,[[-3,13.6],[128,15.6],[262,13],[262,18],[128,20.8],[-3,18.6]],'#c8b4d4',1.4);g.v([[-2,14.8],[128,16.8],[261,14.2]],.9,'#fff0f0');pieza(g,[[188,20],[262,18.4],[262,25],[215,31.6]],'#8c78a8',1.3);g.v([[104,21],[126,31],[150,45]],2.6,TINTA);g.v([[104,21],[126,31],[150,45]],1.3,'#d86c4c');
    // pared de ladrillos a medio hacer
    for(let y=5;y>=0;y--)for(let x=0;x<23;x++){const X=x*12+(y%2?-6:0),Y=72+y*8;if(y>1+(x*7)%3||(x>11&&y>0)){const k=((x*5+y*3)%5-2)*.25;pieza(g,[[X+.5,Y+.6+k],[X+11.5,Y+.6-k],[X+11.4,Y+7.6],[X+.6,Y+7.6]],['#e8745c','#d05c58','#f48c64'][(x*3+y)%3],.8)}}
    // la caja de la escalera, con la puerta
    pieza(g,[[262,-3],[323,-3],[323,120],[263,120]],'#b89cc8',1.6);g.poli([[263,0],[273,0],[271,118],[264,118]],'#dcc4e0');g.v([[277,16],[272,24],[278,31],[274,40]],1.1,'#5c4080');g.v([[304,8],[309,18],[304,26]],1.1,'#5c4080');Aula.puerta(g,284,false);
    A.piedra(g,'#8c80a8','#a89cc0','#544880');
    // paquete del otro lado, sobre un cascote
    if(falta(j)){pieza(g,[[17,121],[24,119],[38,119.6],[42,128],[15,128]],'#6c5c90',1.2);Aula.paquete(g,21,110)}
    // el hueco del piso y el tablón
    const h=[[54,123,1],[70,121],[78,124,1],[104,120.6,1],[107,130],[113,142,1],[104,148],[98,156.6,1],[76,152],[50,152.6,1],[51,143],[43,134,1]];g.f(h.map(([x,y,e])=>[x+(x-78)*.05,y+(y-138)*.1,e]),TINTA);g.f(h,'#180c30');g.en(h,()=>{g.f([[40,118,1],[120,118,1],[114,128],[78,130],[48,131]],'#5c4c80');g.f([[60,150],[80,143],[104,149],[104,162],[60,162]],'#2c1c58')});g.v([[113,142],[121,137],[126,139]],1,'#544880');g.v([[98,156],[108,159]],1,'#544880');
    if(puente(j)){pieza(g,[[33,133.6],[122,132.4],[121,140.4],[34,141]],'#e89848',1.5);g.v([[36,135],[119,133.8]],1,'#ffd080');g.v([[50,138],[76,137.6]],.8,'#a85c38');g.v([[84,137.4],[108,137]],.8,'#a85c38')}else if(!j.marca('gimnasio.tablon')){pieza(g,[[117.6,69],[123.6,70],[116.4,119],[109.6,118]],'#e89848',1.4);g.v([[118.8,71],[111.4,117]],.9,'#ffd080')}
    // mezcladora
    g.v([[142,108],[136,120]],3.2,TINTA);g.v([[159,108],[164,120]],3.2,TINTA);g.v([[142,108],[136,120]],1.7,'#7c68b8');g.v([[159,108],[164,120]],1.7,'#7c68b8');g.fs([[136,100],[137,88],[148,82],[161,80,1],[168,92,1],[162,106],[148,111]],TINTA,TINTA);g.fs([[137.4,100],[138.4,89],[148.4,83.4],[160.4,81.4,1],[166.4,92,1],[161,105],[148,109.6]],'#ffa83c','#d8682c',-2.6,-2);g.f([[160,81,1],[165,84],[166.8,92,1],[162,89]],'#5c2c50');g.v([[140,93],[151,102],[162,103]],1.3,'#a8482c');g.e(145,90,2.6,1.7,'#ffe0a0',-.6);g.e(137,118,4.6,4.6,TINTA);g.e(137,118,2,2,'#c8c0f0');
    // tablero de básquet que nunca se colgó
    pieza(g,[[189,76],[223,71.4],[225,100],[191.6,104.6]],'#fffae0',1.5);g.v([[200,94,1],[199.4,82.6,1],[213,80.6,1],[214,92,1],[200,94,1]],1.7,'#e8304c');g.v([[199,99],[208,101.4],[217,96.6]],2.8,TINTA);g.v([[199,99],[208,101.4],[217,96.6]],1.5,'#ff7c2c');
    // bolsas de cemento
    const bolsa=(x,y)=>{pieza(g,[[x-.6,y+1],[x+4,y-.4],[x+19,y-.4],[x+22.6,y+1],[x+22,y+9],[x+.2,y+9]],'#e0d0c0',1.2,true);g.v([[x+2,y+7.8],[x+20,y+7.8]],1.4,'#a890a0');g.poli([[x+6,y+2],[x+17,y+1.8],[x+16.8,y+5.6],[x+6.2,y+5.8]],'#e8304c')};
    bolsa(204,110);bolsa(228,110);bolsa(214,101);bolsa(238,101);if(j.marca('gimnasio.salvo'))bolsa(226,92);if(!j.marca('gimnasio.bolsa')){pieza(g,[[184,118.6],[187,111.6],[193,113],[200,110.6],[202.6,118.6]],'#e0d0c0',1.2);g.poli([[189,114],[197,113.4],[197.6,116.6],[189.4,117]],'#e8304c')}
    // cartel de obra
    for(const x of[29,71]){g.v([[x,72],[x+.4,118]],3.4,TINTA);g.v([[x,72],[x+.4,118]],2,'#d87838')}pieza(g,[[20.6,47],[79,44.4],[78,71.4],[22,73]],'#ffd45c',1.6);g.poli([[21.4,47.6],[78.4,45],[78.2,48.4],[21.6,51]],'#e8304c');A.letras(g,'OBRA 1996',25,54,'#4c2468');A.letras(g,'90 DIAS',32,63,'#c01c44');
    for(const[x,y]of[[222,46],[241,48]]){g.v([[x+(x<230?4:-2),31],[x-1,38],[x,y-5]],1.3,TINTA);pieza(g,[[x-2.4,y-6],[x+2.4,y-6],[x+2,y-1],[x-2,y-1]],'#d8a040',.9);g.e(x,y+3,5,5.4,TINTA);g.e(x,y+3,4,4.4,j.marca('gimnasio.luz')?(suave(j)?'#ffa04c':'#fffbd0'):'#b8b8e0');g.v([[x-1.6,y+1.6],[x-.4,y]],1,'#fff')}
    Aula.noche(g,[])},
  vivo(g,t){const k=t%4200;if(k<900)for(let i=0;i<4;i++)g.p(112+i*2,20+k/900*(96+i*5),'#b8a8a8')},   // siempre cae un poco de revoque
  async alEntrar(j){if(j.quien!=='marquevichi'||!await Juego.expediente(j,'gimnasio',13,'el gimnasio del tercer piso','Marquevichi'))return;
    await j.decir('marquevichi','El gimnasio. Lo pagamos todos, y no lo terminaron porque se venía todo abajo. Se sigue viniendo.');
    await j.decir('marquevichi','Las copias están del otro lado del agujero. Cuando las dejé, el agujero no estaba.');
    await j.decir('rizo','Amén.');await j.decir('marquevichi','Es Rizo. Sube a rezar para que no se caiga. Hasta ahora viene funcionando.')},
  pista:async j=>j.yo(j.marca('gimnasio.salvo')?'Lo mío está entre las bolsas. Por el conducto puedo preguntar quién necesita algo.':!puente(j)?(j.tiene('tablon')?'Tengo un tablón y hay un agujero. Es la primera obra que se termina acá.':'Hay que cruzar el agujero. Ese tablón contra la columna tiene el largo justo.'):falta(j)?(j.marca('gimnasio.lampara')?'El puente está. Pero cruzar sin ver dónde piso es donar el cuerpo a la obra. Necesito luz.':'Para cruzar hace falta luz, y las lamparitas de obra están sueltas. Si se conectan una atrás de la otra, en serie, alumbran poco y Rizo no se entera.'):!j.marca('gimnasio.embolsado')?(j.tiene('bolsa')?'Una bolsa vacía y un paquete. Se usa una cosa con la otra.':'¿Qué hay acá que nadie haya movido desde 1996? Las bolsas de cemento. Y una está vacía.'):'Ya parece una bolsa de cemento. Va con las otras.'),
  cosas:{
    rizo:{nombre:'Rizo, del otro lado',zona:[288,53,18,22],pie:[262,136],mirar:'Rizo, el cura. Tiene las manos juntas y mira para arriba. Donde tendría que estar el techo.',
      hablar:async j=>{if(j.cuenta('gimnasio.rizo')%2){await j.yo('(con voz de viga) Crrrrac.');await j.decir('rizo','¡Amén!');return j.yo('Ese fue con signos de admiración.')}
        await j.yo('(con voz de albañil) ¿Usted cree que esto aguanta?');await j.decir('rizo','…');await j.decir('rizo','Amén.');return j.yo('Lo pensó demasiado.')},empujar:'Con lo que se mueve este piso, mejor que nadie empuje a nadie.',agarrar:'No.',usar:'Ya está haciendo lo que puede.'},
    puerta:{nombre:'puerta de la escalera',zona:[284,46,32,72],pie:[260,136],salida:true,mirar:'Da a la escalera. Es la única parte del tercer piso que tiene puerta. No tiene pared del otro costado, pero tiene puerta.'},
    conducto:{zona:[238,70,20,16],pie:[246,130],mirar:'El caño de ventilación. Llega a todo el colegio. Acá arriba ventila de sobra.'},
    tablon:{si:j=>!j.marca('gimnasio.tablon'),nombre:'tablón',zona:[108,68,18,52],pie:[126,132],mirar:'Un tablón apoyado en una columna. O una columna apoyada en un tablón. Prefiero no averiguarlo.',agarrar:async j=>{j.marcar('gimnasio.tablon');j.dar('tablon');await j.yo('Lo saqué. La columna sigue. Menos mal.')},usar:'Primero lo tengo que agarrar.',empujar:'Acá empujar es una decisión muy seria.'},
    hueco:{nombre:j=>puente(j)?'tablón sobre el agujero':'agujero del piso',zona:[44,121,66,34],pie:[118,138],mirar:j=>j.yo(puente(j)?'Un puente. Es la obra mejor terminada del tercer piso.':'Un agujero. Se ve el aula de abajo. En el aula de abajo hay otro agujero.'),usar:j=>j.yo(puente(j)?'Aguanta. Del otro lado está el paquete.':'¿Saltar? El reglamento no lo prohíbe. La gravedad, sí.'),agarrar:'Un agujero no se agarra. Se hereda.',
      con:{tablon:async j=>{j.marcar('gimnasio.puente');j.quitar('tablon');j.sonar('tornillo');await j.yo('Justo. Con esto, la obra avanzó más que en dos años.')}}},
    revistas:{si:falta,nombre:'paquete del otro lado',zona:[18,108,24,20],pie:[118,138],mirar:'Mi paquete. Está ahí, del otro lado del agujero, tan tranquilo.',agarrar:cruzar,usar:cruzar,abrir:cruzar,empujar:'Si llego a empujarlo, llego a agarrarlo.'},
    tablero:{nombre:'tablero de básquet',zona:[190,72,34,28],pie:[208,132],mirar:'El tablero. Nunca lo colgaron. Tiene el récord del colegio: cero goles en contra.',usar:'No hay dónde colgarlo. Tampoco dónde caerse, salvo por todos lados.',agarrar:'Lo dejo. Es lo único del gimnasio que llegó.',con:{pelota:'Doble. O triple. No hay líneas para saberlo.'}},
    vacia:{si:j=>!j.marca('gimnasio.bolsa'),nombre:'bolsa vacía',zona:[184,108,18,12],pie:[194,132],mirar:'Una bolsa de cemento vacía. En el papel dice «consumir antes de 1996».',agarrar:async j=>{j.marcar('gimnasio.bolsa');j.dar('bolsa');await j.yo('Me la llevo. Es del tamaño de cuarenta revistas.')}},
    bolsas:{nombre:'bolsas de cemento',zona:[204,100,56,20],pie:[222,134],mirar:'Bolsas de cemento cerradas. Con la humedad se hicieron piedra. Nadie las mueve desde el 96, porque no se puede.',agarrar:'Pesan cincuenta kilos y ya son parte del edificio. La parte buena.',empujar:'Ni un milímetro. Son lo único firme de acá.',
      con:{paquete:async j=>j.marca('gimnasio.embolsado')?Juego.salvar(j,'gimnasio','Una bolsa más arriba de la pila. Mismo color, mismo polvo.','Para encontrarla tendrían que terminar el gimnasio. Estamos tranquilos hasta el 2050.'):j.yo('Así se ve que son revistas. Tendrían que parecer una bolsa más.')}},
    columna:{nombre:'columna',zona:[176,24,14,44],pie:[184,130],mirar:['Una columna que no sostiene nada. Los fierros de arriba esperan un techo desde hace dos años.','Santamaría dice que es una metáfora. Torriani dice que es una columna mal hecha.'],empujar:'No. No, no, no.'},
    tendido:{nombre:'lamparitas de obra',zona:[212,32,40,26],pie:[232,130],mirar:j=>j.yo({fuerte:'Alumbran a pleno. Se ven desde cualquier lado. Se podrían conectar de otra manera.',suave:'En serie. Alumbran poquito, como el presupuesto.'}[Juego._().E.marcas['gimnasio.lampara']]||'Dos lamparitas sueltas y los cables colgando. La llave de luz no prende nada: falta conectarlas.'),usar:tendido,abrir:tendido,agarrar:tendido,empujar:'Se hamacan. Todo acá se hamaca.'},
    cartel:{nombre:'cartel de obra',zona:[22,46,56,26],pie:[118,132],mirar:'«Obra 1996. Plazo: 90 días». Alguien agregó con lápiz: «cada uno».'},
    techo:{nombre:'techo',zona:[96,2,150,14],pie:[150,132],mirar:'No hay. Cuando llueve, el gimnasio pasa a ser natatorio.',usar:'Si uno se tira al piso, es un planetario.'}
  }});
async function tendido(j){if(j.marca('gimnasio.luz'))return j.yo('Con la luz prendida no toco los cables. Primero la apago.');
  const r=await Tecnica.lamparas();if(!r)return j.yo('Lo dejo como estaba: sin terminar. Hace juego con el resto.');
  j.marcar('gimnasio.lampara',r);await j.yo(r==='suave'?'Quedó en serie. Ahora la llave prende una luz bajita, que no le avisa a nadie.':'Quedó conectada. Prende fuerte: Rizo la va a ver.')}
async function cruzar(j){
  if(!puente(j))return j.yo('Hay un agujero en el medio. Necesito algo para cruzar.');
  if(!await Ronda.hayLuz(j,'Con la linterna no veo si piso el tablón o la idea del tablón. Para cruzar, necesito luz.'))return;
  await j.caminar(46,137);j.sonar('agarrar');await Juego.sacarPaquete(j,'gimnasio','Lo tengo. El tablón hizo un ruido que prefiero no repetir.');await j.caminar(124,138)}
Juego.revista('gimnasio',1,{x:206,y:86,pie:[208,132],nombre:'una Hechos en el tablero',mirar:'Una Hechos número 1, apoyada en el tablero. La página tres pregunta por el tercer piso. Estoy parado en la respuesta.',hallar:'La número 1. Subió más que el presupuesto.'});
Ronda.armar('gimnasio',{luzNo:j=>!j.marca('gimnasio.lampara')&&'No prende. Las lamparitas de obra están sueltas, con los cables colgando.',suave,quieto:suave,puerta:'puerta',oye:'Del otro lado hay alguien rezando bajito por las vigas. Es Rizo. No abro.',
  entrada:[266,131,-1],vidrio:[288,53,18,22],abierta:g=>Aula.puerta(g,284,true),luz:[270,78],pieLuz:[260,134],luzNombre:'llave de la lamparita de obra',
  escondite:{nombre:'atrás de la mezcladora',zona:[134,84,34,36],pie:[150,130],mirar:'La mezcladora. Entra uno atrás. Adentro también, pero hay que querer mucho a las revistas.'},
  dibujaConducto:[236,70]});
}
