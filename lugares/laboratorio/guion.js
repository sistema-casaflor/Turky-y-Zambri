// El laboratorio de electrónica, en el segundo piso. Empieza acá Larralde. Ferrando da vueltas del otro lado de la puerta.
{
const A=Arte,libre=j=>j.marca('laboratorio.libre');
Juego.objeto('fusible',{nombre:'fusible',icono:p=>{A.pieza(p,[[5,8],[19,7],[19,16],[5,17]],'#c4ecff',1.6);p.v([[7,14],[11,10],[13,14],[17,10]],1.2,'#e8304c');p.v([[7,9.6],[17,9]],1,'#fff');for(const x of[1.6,16.6])A.pieza(p,[[x,7],[x+5.6,6.6],[x+5.6,17],[x,17.4]],'#ffd45c',1.6)},mirar:'Un fusible de diez amperes. Se quema él para que no se queme lo demás. Un mártir.',conNada:'Acá no va. El fusible va donde se corta todo.'});
Juego.sala('laboratorio',{
  inicio:[150,136],piso:[20,126,262,150],ambiente:{musica:'laboratorio',lluvia:0},
  brillos:()=>[[93,81,34,'#4fff8a',.5,.9,5]],
  fondo(g,j){const {pieza,caja,TINTA}=A;
    A.muro(g,{alto:['#6cc8a0','#90e0b0','#3c9c90','#24607c'],bajo:['#2c8498','#206084'],zocalo:'#2c3478',filo:'#6c84d0',lx:130});A.damero(g,'#70a8b8','#94c8cc','#2c5488');
    // pizarrón con la ley de Ohm
    pieza(g,[[90.6,18.6],[177,16],[175.6,54],[92.6,55.4]],'#d06c40',1.6);g.v([[92.6,19.8],[175.6,17.4]],.9,'#ffa864');pieza(g,[[94.6,22],[173,19.8],[172,50.4],[96,51.4]],'#1c6454',1.1);g.poli([[95,22.4],[172.6,20.2],[172.6,23],[95.2,25.4]],'#124844');A.letras(g,'V = I R',114,27.4,'#fffae0');A.letras(g,'NO TOCAR',108,40,'#ffe070');g.v([[104,36.4],[165,34.4]],.8,'#8cd0b0');g.v([[150,53.4],[158,53]],1.7,'#fff');
    Aula.conducto(g,20,26);
    // cajonera
    caja(g,14,70,46,48,'#8c7cc8',{s:'#6050a0',l:'#ccc0ff',i:1.6,lado:.1});for(let y=0;y<4;y++)for(let x=0;x<3;x++){const X=16.6+x*13.4,Y=73.4+y*10.8,o=x===1&&y===2;caja(g,X-(o?1.4:0),Y+(o?1.6:0),11.4,8.6,['#b8a8f0','#a898e4'][(x+y)&1],{s:'#8070c0',i:.5,b:1.1});g.v([[X+4-(o?1.4:0),Y+4.8+(o?1.6:0)],[X+7.4-(o?1.4:0),Y+4.7+(o?1.6:0)]],1.5,'#ffd45c')}
    Aula.puerta(g,284,false);
    // la pecera de vidrio de los docentes
    pieza(g,[[194,39],[260,37],[258.6,119],[196,119]],'#ffe4b0',1.6);const v=[[199,43,1],[255.4,41.6,1],[254.6,89,1],[200,89.6,1]];pieza(g,v,'#3c90c0',1.2);g.en(v,()=>{g.f([[196,76],[226,73],[258,76],[258,92],[196,92]],'#2c70a8');g.v([[211,89],[211,79]],3,'#1c4c84');g.f([[205,68],[217,67],[218,79],[204,79]],'#1c4c84');pieza(g,[[240,69],[245,69],[245.6,78],[239.6,78]],'#e8304c',.9);g.poli([[208,40],[218,40],[205,92],[195,92]],'#84d0f0');g.poli([[222,40],[225,40],[212,92],[209,92]],'#84d0f0')});g.v([[227.6,42],[227.6,89]],3.6,TINTA);g.v([[227.6,42],[227.6,89]],2.2,'#ffe4b0');pieza(g,[[200,93],[254.4,92.6],[254,116],[200.6,116]],'#b87cb0',1.1);
    // mesada con instrumentos
A.agrandar(g,130,1.11,1.11,()=>{    pieza(g,[[78,96],[183,96],[181,118.6],[80,118.6]],'#5058a8',1.3);for(const x of[82,132])pieza(g,[[x,99.6],[x+46,99.4],[x+45,115.6],[x+1,115.6]],'#6c78c8',1);g.v([[104,107],[109,107]],1.5,'#ffd45c');g.v([[152,107],[157,107]],1.5,'#ffd45c');pieza(g,[[73,92.4],[187,91.4],[186.4,96.6],[74,97]],'#fff0cc',1.3);
    caja(g,82,72,32,20,'#c8c0f0',{s:'#9488cc',l:'#fff',i:1,lado:.1});pieza(g,[[85,74.6],[103.4,74],[103,89],[85.4,89]],'#0c4438',1.1);for(let i=0;i<3;i++)g.e(108,77.4+i*4.6,1.7,1.7,TINTA),g.e(108,77.2+i*4.6,1.1,1.1,['#e8304c','#ffd45c','#fff'][i]);
    pieza(g,[[121.4,87],[148.6,86.2],[149,91.8],[121,92]],'#2cae70',1.1);for(let i=0;i<8;i++)g.e(125+i*3,88.4,1.2,1.2,'#7c1840');g.v([[148,90],[153,93],[158,88]],1.1,'#e8304c');caja(g,158,79.6,20,12,'#4c3c88',{s:'#34286c',l:'#8c78d0',i:.6,b:1.2});pieza(g,[[161,82.6],[169.6,82.2],[169.6,87.4],[161,87.8]],'#a81c3c',.9);A.letras(g,'12',162,82.6,'#ff9080');g.e(174,85,1.6,1.6,'#ffd45c');
    // el segundo osciloscopio, arriba de la fuente
    caja(g,154,60,27,19,'#ffd45c',{s:'#d89838',l:'#fff6b8',i:.8,lado:.1});pieza(g,[[156.6,62.4],[171.6,62],[171.4,76],[157,76.4]],'#0c4438',1);g.v([[158.6,74],[163,73],[168,69],[169.6,64.6],[165,64.6],[161.6,67],[160,70.4]],1,'#8fffa8');for(let i=0;i<2;i++)g.e(176,66+i*6,1.9,1.9,TINTA),g.e(176,65.8+i*6,1.2,1.2,'#fffae0');},118.4);
    Aula.noche(g,[[98,82,60,'#8fffb0',.4],[136,30,70,'#ffe9b0',.4]])},
  vivo(g,t,j){A.agrandar(g,130,1.11,1.11,()=>{for(let x=0;x<18;x++)g.p(84+x,81+Math.round(Math.sin((x+t/60)*.7)*4),'#8fffa8');
    if(j.marca('laboratorio.leds'))for(let i=0;i<8;i++)if(Math.floor(t/130)%9>i)g.r(124+i*3,87,2,2,'#ff5a4a')})},
  async alEntrar(j){if(!await Juego.expediente(j,'laboratorio',8,'el laboratorio','Larralde'))return;
    await j.decir('larralde','Estado de situación: la Hechos de acá la dejé en la pecera de vidrio, abajo del almohadón de la silla. Alguien se le sentó encima todo el año.');
    await j.decir('ferrando','Uno, diez, once, cien… ¡Ay! Estoy bien. Era el matafuegos.');
    await j.decir('larralde','Es Ferrando. Si me ve, se va a vengar de tantos «¡Ferrandooooo!» gritados al viento.')},
  pista:async j=>{
    if(libre(j))return j.yo(j.marca('laboratorio.salvo')?'Lo mío ya está. Queda saber qué necesita cada uno de los otros.':j.tiene('paquete')?'Ferrando se fue. En computación hay un fichero de disquetes que no abre nadie.':'Ferrando se fue, pero no me voy sin la revista. Sigue en la pecera.');
    if(!j.marca('laboratorio.paquete'))return j.yo(j.marca('laboratorio.led')?'La pecera ya está destrabada. Falta levantar el almohadón.':j.marca('laboratorio.trabada')?'La pecera abre con un led que ande, y sin resistencia se queman. '+(j.marca('laboratorio.hechos2')?'En «Los leds vudú», de la Hechos 2, está la cuenta. Hacen falta unos 500 ohms: amarillo, violeta y… un cero solo.':j.tiene('destornillador')?'Cómo se quemaron salió en la Hechos 2, y la fuente tiene algo adentro que no es de la fuente. Tengo un destornillador.':'Cómo se quemaron salió en la Hechos 2. La fuente suena a papel, pero está atornillada. En la cajonera hay de todo, con luz.'):'Primero, la revista. Está en la pecera de vidrio, abajo del almohadón de la silla.');
    if(!j.marca('laboratorio.cajon'))return j.yo('Trobi se quedó sin luz: le falta un fusible. Acá sobran, en la cajonera. Para encontrarlo tengo que prender la luz un segundo.');
    if(j.tiene('fusible'))return j.yo('Tengo el fusible. El conducto de ventilación llega al taller. Es una función, y esta vez va para adelante.');
    j.marcar('laboratorio.tapado');return j.yo('Falta que Ferrando se vaya de la puerta. Cuando le gritábamos «¡Ferrando!» entre todos, salía a buscarnos. Hay que arrancar desde otro lugar, por el conducto.')},
  cosas:{
    ferrando:{si:j=>!libre(j),nombre:'ruidos del otro lado',zona:[287,37,20,28],pie:[262,134],mirar:'No se ve nada. Se escuchan unas zapatillas que van, vuelven y se llevan algo por delante. Es Ferrando, de técnicas digitales.',empujar:'Se cae solo. Se acaba de escuchar.',agarrar:'Es un ruido. Ocupa cero.',usar:'Es de solo escucha.',abrir:'Mejor que ese ruido se quede del otro lado.'},
    puerta:{nombre:'puerta del laboratorio',zona:[278,26,40,92],pie:[262,132],salida:true,mirar:j=>j.yo(libre(j)?'Despejada. Por acá se pasa a computación.':'La única salida. Del otro lado se escuchan unas zapatillas.'),
      abrir:async j=>{if(!j.marca('laboratorio.paquete'))return j.yo('No me voy sin la revista. Sigue en la pecera.');j.sonar('puerta');await j.irA('computacion',284,136,-1)}},
    conducto:{zona:[20,26,26,16],pie:[34,130]},
    cajonera:{nombre:'cajonera de componentes',zona:[14,70,46,48],pie:[66,130],mirar:'Doce cajones, clasificados. Resistencias, capacitores, transistores y «otros». En «otros» está todo.',
      abrir:cajon,agarrar:cajon,usar:cajon,hablar:'¿Alguna resistencia? …Ninguna. Se entregan.'},
    osciloscopio:{nombre:'osciloscopio',zona:[77,67,35,22],pie:[100,130],mirar:['La señal va de izquierda a derecha. Hacia el futuro, como corresponde.','Acá repetimos el gráfico de Tuky, nueve veces. En ninguna la curva volvió para atrás. Eso le pasó solamente a Tuky.'],usar:j=>Tecnica.osciloscopio(j,['O sea que Tuky tenía razón. En X-Y.','No se lo podemos decir nunca.'])},
    osciloscopio2:{nombre:'osciloscopio amarillo',zona:[156,52,32,22],pie:[168,130],mirar:'En modo XY, la curva vuelve para atrás tranquila, porque ningún eje es el tiempo. A Tuky le sobró un cartelito.',usar:'Giro una perilla. La curva se hace un ocho. Lissajous estaría orgulloso. Tuky, celoso.'},
    leds:{nombre:'plaqueta con ocho leds',zona:[120,80,31,10],pie:[136,130],mirar:j=>j.yo(j.marca('laboratorio.led')?'Un led, con su resistencia. Anda. Con una pila me lo podría llevar.':'La plaqueta de los leds vudú. Los ocho están quemados. Quién, cómo y con cuántos volts salió en la Hechos 2.'),
      usar:leds,abrir:leds,
      con:{pila:async j=>{if(!j.marca('laboratorio.led'))return j.yo('Primero que el led ande con la fuente. Después le pongo la pila.');j.quitar('pila');j.dar('lamparita');await j.yo('Led, resistencia y pila. Una luz que se ve de cerca y desde el pasillo no. Le sirve a cualquiera: por el conducto pasa.')}},agarrar:'No me los llevo. Me elegirían ellos a mí.'},
    fuente:{nombre:'fuente de alimentación',zona:[160,76,25,14],pie:[166,130],mirar:j=>j.yo(j.marca('laboratorio.hechos2')?'Doce volts. Un led aguanta dos. Lo digo sin acusar a nadie.':'Doce volts. Cuando la muevo suena a papel. Las fuentes no traen papel.'),usar:'Si le subo un poco, se entera Edesur.',
      agarrar:fuente,abrir:fuente,empujar:fuente,con:{destornillador:fuente}},
    pecera:{nombre:'pecera de vidrio',zona:[196,40,62,78],pie:[222,130],agarrar:pecera,abrir:pecera,mirar:j=>j.yo(!j.marca('laboratorio.paquete')?'La pecera de los docentes. Adentro hay un termo y una silla con almohadón. El almohadón está un poco levantado. No fue mi mejor cálculo.':'Nido transparente de docentes. Existen cinco en todo el colegio. Esta está vacía: Ferrando prefiere el pasillo.'),usar:'Desde ahí se ve todo y no se hace nada. Es el modelo educativo.'},
    pizarron:{nombre:'pizarrón',zona:[92,18,84,36],pie:[134,130],mirar:'V igual a I por R. Abajo dice «no tocar». No aclara si el pizarrón o la fórmula.'}
  }});
async function leds(j){if(j.marca('laboratorio.led'))return j.yo('Ya anda. La fuente pesa ocho kilos: para llevármelo le tendría que poner una pila.');
  await j.yo('Los ocho están quemados. Pongo un led nuevo, y esta vez con una resistencia.');if(!await Tecnica.led())return j.yo('Lo dejo así. Los leds no se escapan.');
  j.marcar('laboratorio.led');j.marcar('laboratorio.leds');j.sonar('tornillo');await j.yo('Clac. La fotocélula vio el led y destrabó la pecera.')}
async function pecera(j){if(!j.marca('laboratorio.paquete')&&!j.marca('laboratorio.led'))return j.yo(j.cuenta('laboratorio.trabada')%2?'Trabada. Ferrando le puso una fotocélula: abre cuando se prende un led de la plaqueta. Y los ocho están quemados.':'Sigue trabada. Necesita ver un led prendido. Uno que ande.');if(j.marca('laboratorio.paquete'))return j.yo('Queda el termo. El termo no es nuestro.');await Juego.sacarPaquete(j,'laboratorio','Levanto el almohadón. Acá está. Un poco planchada.','No la puedo dejar: todo es transparente o tiene cajones contados.','En computación hay un fichero de disquetes que nadie abre. Falta el detalle de la puerta.')}
async function fuente(j){if(j.marca('laboratorio.hechos2'))return j.yo('Ya la cerré. Los cuatro tornillos en su lugar. Creo que antes había tres.');
  if(!j.tiene('destornillador'))return j.yo('Está cerrada con cuatro tornillos. Con la uña ya probé. Hace falta un destornillador.');
  await j.yo('Primero la desenchufo. Después cuento hasta treinta: los capacitores se acuerdan de todo.');await j.yo('Veintiocho, veintinueve… Listo.');j.sonar('tornillo');
  await Juego.hallarHechos(j,'laboratorio',2,'Doblada en cuatro, al lado del transformador. Una Hechos número 2. Está tibia.');j.quitar('destornillador');
  await j.yo('Me la llevo. Con nosotros nunca se sabe qué quedó escrito ahí. Al que le sirva, se la paso por el conducto.')}
async function cajon(j){if(j.marca('laboratorio.cajon')&&(j.tiene('destornillador')||j.marca('laboratorio.hechos2')))return j.yo('Saqué lo que hacía falta. El resto es «otros».');
  if(!await Ronda.hayLuz(j,'Con la linterna, todos los cajones dicen «otros». Para encontrar algo acá, hay que prender la luz.'))return;
  await j.yo('Resistencias. Resistencias. Una factura de la cuota de equipamiento. Resistencias…');if(!j.marca('laboratorio.cajon')){j.marcar('laboratorio.cajon');j.dar('fusible');await j.yo('Un fusible. Entonces algo se equipó.')}
  j.dar('destornillador');await j.yo('Y un destornillador. En «otros», por supuesto.')}
Ronda.armar('laboratorio',{puerta:'puerta',libre,oye:'Se escuchan unas zapatillas, y un golpe contra un armario. Ferrando está ahí nomás. No abro.',
  entrada:[266,131,-1],vidrio:[287,37,20,28],abierta:g=>Aula.puerta(g,284,true),luz:[265,78],pieLuz:[264,132],
  escondite:{nombre:'abajo de la mesada',zona:[79,96,102,22],pie:[130,132],mirar:'Entre los cables de abajo de la mesada entra uno. Doblado como resistencia.'},conducto:{mirar:'Va a todos lados. Es lo único del edificio que figura en un plano.',usar:'Entra una mano con algo adentro. Una persona, no. Ya lo calculé.'}});
}
