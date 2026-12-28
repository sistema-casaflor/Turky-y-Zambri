// El gimnasio del tercer piso, el que no terminaron porque se venía todo abajo. Empieza acá Marquevichi.
// Rizo, el cura, sube a cada rato a rezar para que no se caiga.
{
const A=Arte,{azar}=Dibujo,falta=j=>!j.marca('gimnasio.paquete'),puente=j=>j.marca('gimnasio.puente');
Juego.objeto('tablon',{nombre:'tablón',icono:p=>{p.poli([[2,17],[18,4],[22,8],[6,21]],'#a8763e');p.l(2,17,18,4,'#e0b070');p.l(4,19,20,6,'#7a4e2c');p.r(5,17,2,1,'#c9ced8');p.r(17,7,2,1,'#c9ced8')},mirar:'Un tablón de obra. Es lo más firme de todo el tercer piso.',conNada:'Lo apoyo. No sostiene nada. Se siente como en casa.'});
Juego.objeto('bolsa',{nombre:'bolsa de cemento vacía',icono:p=>{p.r(4,4,16,18,'#b8b0a0');p.r(4,4,16,2,'#8a8272');p.r(6,10,12,5,'#a8323a');p.r(7,12,10,1,'#f3efe0');p.r(4,20,16,2,'#8a8272')},mirar:'Vacía. El cemento que tenía adentro nunca apareció. El gimnasio tampoco.',conNada:'Una bolsa vacía tapa muchas cosas. Esta, no.',
  con:{paquete:async j=>{j.marcar('gimnasio.embolsado');j.quitar('bolsa');j.sonar('papel');await j.yo('Cuarenta revistas en una bolsa de cemento. Ahora nadie la va a levantar.')}}});
Juego.sala('gimnasio',{
  inicio:[176,138],piso:[116,126,262,150],ambiente:{musica:'calle',lluvia:0},penumbra:'rgba(8,12,40,.76)',
  brillos:()=>[[70,24,46,'#8fa4ff',.4,1,6]],
  fondo(g,j){const R=azar(47);
    // el techo no está: se ve el cielo entre las vigas
    g.grad(0,0,320,74,['#0a0f2c','#1c2654','#3a4480']);g.r(0,74,262,44,'#3a4480');for(let i=0;i<14;i++)g.r(i*19,84+(i*7)%13,17,40,'#1b2148');for(let i=0;i<50;i++)g.p(R()*262,R()*50,R()<.3?'#fff':'#8d9ad0');g.o(70,22,8,8,'#f3ecc8');g.o(67,20,2,2,'#d9cfa6');
    for(const x of[14,96,178]){g.r(x,10,9,108,'#8a8488');g.r(x,10,2,108,'#b0a8aa');for(let i=0;i<4;i++)g.l(x+1+i*2,10,x+i*2+(i%2?3:-2),2,'#7a4e3a')}
    g.r(0,14,262,5,'#8a7a80');g.r(0,14,262,1,'#b8a8a8');g.poli([[187,19],[262,19],[262,24],[214,30]],'#75686e');g.l(104,18,150,44,'#5a5058');
    // pared de ladrillos a medio hacer
    for(let y=0;y<6;y++)for(let x=0;x<23;x++){const X=x*12+(y%2?-6:0),Y=72+y*8;if(y>1+(x*7)%3||(x>11&&y>0))g.r(X,Y,11,7,['#9a5a48','#8a4e40','#a86450'][(x*3+y)%3])}
    // pared del fondo de la escalera, con la puerta
    g.grad(262,0,58,118,['#8f8a88','#a8a29e']);g.r(262,0,2,118,'#c4bebb');Aula.puerta(g,284,false);g.l(268,20,276,44,'#5a5654');g.l(276,44,270,60,'#5a5654');
    A.baldosas(g,118,160,'#6a6668','#807c7c','#504c50');
    // el hueco del piso y el tablón
    g.poli([[56,122],[104,120],[112,142],[98,156],[50,152],[44,134]],'#0a0c1c');g.l(44,134,56,122,'#a8a2a0');g.l(56,122,104,120,'#a8a2a0');g.l(104,120,112,142,'#a8a2a0');g.l(112,140,122,134,'#504c50');g.l(98,156,108,159,'#504c50');
    if(puente(j)){g.r(36,134,84,7,'#a8763e');g.r(36,134,84,1,'#e0b070');g.r(36,140,84,1,'#5a3a20')}else if(!j.marca('gimnasio.tablon')){g.poli([[118,70],[123,70],[116,118],[110,118]],'#a8763e');g.l(118,70,110,118,'#e0b070')}
    if(falta(j)){g.r(18,120,22,8,'#75686e');Aula.paquete(g,21,111)}
    // mezcladora
    g.r(136,108,3,12,'#3a4058');g.r(160,108,3,12,'#3a4058');g.o(150,96,15,13,'#d8902f');g.o(146,92,7,6,'#f0b45a');g.o(161,88,5,8,'#5a3a20');g.r(134,107,32,3,'#4b5060');g.o(140,118,4,4,'#23283c');
    // tablero de básquet que nunca se colgó
    g.poli([[190,76],[222,72],[224,100],[192,104]],'#e8e8ee');g.poli([[200,82],[213,80],[214,91],[201,93]],'#c0392f');g.poli([[203,85],[211,84],[211,89],[203,90]],'#e8e8ee');
    // bolsas de cemento
    const bolsa=(x,y,c='#b8b0a0')=>{g.r(x,y,22,9,c);g.r(x,y,22,1,'#d8d0c0');g.r(x+6,y+3,10,3,'#a8323a');g.r(x,y+8,22,1,'#7a7264')};
    bolsa(204,110);bolsa(228,110);bolsa(214,101);bolsa(238,101);if(j.marca('gimnasio.salvo'))bolsa(226,92,'#c4bcac');if(!j.marca('gimnasio.bolsa'))g.poli([[186,112],[200,110],[202,118],[184,118]],'#b8b0a0');
    // cartel de obra
    g.r(22,46,56,26,'#e8e6da');g.r(22,46,56,2,'#a8323a');A.letras(g,'OBRA 1996',26,51,'#28304e');A.letras(g,'90 DIAS',31,61,'#a8323a');g.r(28,72,2,40,'#6a4630');g.r(70,72,2,40,'#6a4630');
    Aula.noche(g,[],'#9aa2d2')},
  vivo(g,t){const k=t%4200;if(k<900)for(let i=0;i<4;i++)g.p(112+i*2,20+k/900*(96+i*5),'#b8a8a8')},   // siempre cae un poco de revoque
  async alEntrar(j){if(j.quien!=='marquevichi'||!await Juego.expediente(j,'gimnasio',13,'el gimnasio del tercer piso','Marquevichi'))return;
    await j.decir('marquevichi','El gimnasio. Lo pagamos todos, y no lo terminaron porque se venía todo abajo. Se sigue viniendo.');
    await j.decir('marquevichi','Las copias están del otro lado del agujero. Cuando las dejé, el agujero no estaba.');
    await j.decir('rizo','Amén.');await j.decir('marquevichi','Es Rizo. Sube a rezar para que no se caiga. Hasta ahora viene funcionando.')},
  pista:async j=>j.yo(j.marca('gimnasio.salvo')?'Lo mío está entre las bolsas. Por el conducto puedo preguntar quién necesita algo.':!puente(j)?(j.tiene('tablon')?'Tengo un tablón y hay un agujero. Es la primera obra que se termina acá.':'Hay que cruzar el agujero. Ese tablón contra la columna tiene el largo justo.'):falta(j)?'El puente está. Pero cruzar sin ver dónde piso es donar el cuerpo a la obra. Necesito luz.':!j.marca('gimnasio.embolsado')?(j.tiene('bolsa')?'Una bolsa vacía y un paquete. Se usa una cosa con la otra.':'¿Qué hay acá que nadie haya movido desde 1996? Las bolsas de cemento. Y una está vacía.'):'Ya parece una bolsa de cemento. Va con las otras.'),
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
    cartel:{nombre:'cartel de obra',zona:[22,46,56,26],pie:[118,132],mirar:'«Obra 1996. Plazo: 90 días». Alguien agregó con lápiz: «cada uno».'},
    techo:{nombre:'techo',zona:[96,2,150,14],pie:[150,132],mirar:'No hay. Cuando llueve, el gimnasio pasa a ser natatorio.',usar:'Si uno se tira al piso, es un planetario.'}
  }});
async function cruzar(j){
  if(!puente(j))return j.yo('Hay un agujero en el medio. Necesito algo para cruzar.');
  if(!await Ronda.hayLuz(j,'Con la linterna no veo si piso el tablón o la idea del tablón. Para cruzar, necesito luz.'))return;
  await j.caminar(46,137);j.sonar('agarrar');await Juego.sacarPaquete(j,'gimnasio','Lo tengo. El tablón hizo un ruido que prefiero no repetir.');await j.caminar(124,138)}
Ronda.armar('gimnasio',{puerta:'puerta',oye:'Del otro lado hay alguien rezando bajito por las vigas. Es Rizo. No abro.',
  entrada:[266,131,-1],vidrio:[288,53,18,22],abierta:g=>Aula.puerta(g,284,true),luz:[270,78],pieLuz:[260,134],luzNombre:'llave de la lamparita de obra',
  escondite:{nombre:'atrás de la mezcladora',zona:[134,84,34,36],pie:[150,130],mirar:'La mezcladora. Entra uno atrás. Adentro también, pero hay que querer mucho a las revistas.'},
  dibujaConducto:[236,70]});
}
