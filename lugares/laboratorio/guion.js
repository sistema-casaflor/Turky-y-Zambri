// El laboratorio de electrónica. Empieza acá Larralde. Ferrando da vueltas del otro lado de la puerta.
{
const A=Arte,hay=j=>!j.marca('laboratorio.paquete'),libre=j=>j.marca('laboratorio.libre');
Juego.objeto('fusible',{nombre:'fusible',icono:p=>{p.r(4,9,16,7,'#cfe2f4');p.r(4,9,4,7,'#c9ced8');p.r(16,9,4,7,'#c9ced8');p.l(8,12,15,12,'#a8323a');p.r(4,9,16,1,'#fff')},mirar:'Un fusible de diez amperes. Se quema él para que no se queme lo demás. Un mártir.',conNada:'Acá no va. El fusible va donde se corta todo.'});
Juego.sala('laboratorio',{
  inicio:[150,136],piso:[20,126,262,150],ambiente:{musica:'biblioteca',lluvia:0},
  brillos:()=>[[93,81,34,'#4fff8a',.5,.9,5]],
  fondo(g,j){Aula.base(g,{franja:['#7fa89a','#5f8a80']});
    // pizarrón con la ley de Ohm
    g.r(92,18,84,36,'#6a4428');g.r(94,20,80,32,'#234a3c');A.letras(g,'V = I R',104,26,'#e8efe8');A.letras(g,'NO TOCAR',104,40,'#9fc4b0');
    // conducto, cajonera y puerta
    Aula.conducto(g,20,26);
    g.r(14,70,46,48,'#7a8296');for(let y=0;y<4;y++)for(let x=0;x<3;x++){g.r(16+x*14,73+y*11,12,9,'#a4adc0');g.r(20+x*14,77+y*11,4,1,'#3a4058')}
    Aula.puerta(g,284,false);
    // la pecera de vidrio
    g.r(196,40,62,78,'#c9d6e0');g.r(199,43,56,46,'#5c7f9a');g.poli([[206,43],[220,43],[206,89],[199,89],[199,66]],'#86aac4');g.r(226,43,2,46,'#c9d6e0');g.r(199,89,56,29,'#8f9cb0');if(hay(j))Aula.paquete(g,232,79);
    // mesada con instrumentos
    g.r(74,92,112,5,'#b0a890');g.r(74,92,112,1,'#efe8d0');g.r(78,97,104,21,'#5b6480');
    g.r(82,72,32,20,'#c4c8d0');g.r(84,74,18,15,'#0c2a1c');for(let i=0;i<3;i++)g.o(108,76+i*5,1,1,'#3a4058');
    g.r(122,86,26,6,'#2a6a48');for(let i=0;i<8;i++)g.r(124+i*3,87,2,2,'#5a1a1a');g.l(148,90,158,88,'#a8323a');g.r(158,80,20,12,'#3a4058');g.r(161,83,9,5,'#8a1a1a');
    Aula.noche(g,[[98,82,60,'#8fffb0',.5],[136,30,70,'#ffe9b0',.6]])},
  vivo(g,t,j){for(let x=0;x<18;x++)g.p(84+x,81+Math.round(Math.sin((x+t/60)*.7)*4),'#8fffa8');
    if(j.marca('laboratorio.leds'))for(let i=0;i<8;i++)if(Math.floor(t/130)%9>i)g.r(124+i*3,87,2,2,'#ff5a4a')},
  async alEntrar(j){if(!await Juego.expediente(j,'laboratorio',8,'el laboratorio','Larralde'))return;
    await j.decir('larralde','Estado de situación: las copias de acá las dejé en la pecera de vidrio. Transparente. No fue mi mejor cálculo.');
    await j.decir('ferrando','Uno, diez, once, cien… ¡Ay! Estoy bien. Era el matafuegos.');
    await j.decir('larralde','Es Ferrando. Da vueltas del otro lado de la puerta. Si me ve, me manda a dirección. Linterna, y nada más.');
    await j.narrar('La luz grande se ve desde el pasillo. Prendela solo para lo que haga falta. Después, apagala o escondete.');
    await j.narrar('Ahora podés elegir a cualquiera de los cinco: tocá su cara, abajo.')},
  pista:async j=>{
    if(libre(j))return j.yo(j.marca('laboratorio.salvo')?'Lo mío ya está. Queda saber qué necesita cada uno de los otros.':j.tiene('paquete')?'Ferrando se fue. En la biblioteca hay un fichero que no abre nadie.':'Ferrando se fue, pero no me voy sin el paquete. Sigue en la pecera.');
    if(!j.marca('laboratorio.paquete'))return j.yo('Primero, el paquete. Está en la pecera de vidrio, a la vista de cualquiera que entre.');
    if(!j.marca('laboratorio.cajon'))return j.yo('Trobi se quedó sin luz: le falta un fusible. Acá sobran, en la cajonera. Para encontrarlo tengo que prender la luz un segundo.');
    if(j.tiene('fusible'))return j.yo('Tengo el fusible. El conducto de ventilación llega al taller. Es una función, y esta vez va para adelante.');
    return j.yo('Falta que Ferrando se vaya de la puerta. Cuando le gritábamos «¡Ferrando!» entre todos, salía a buscarnos. Hay que arrancar desde otro lugar, por el conducto.')},
  cosas:{
    ferrando:{si:j=>!libre(j),nombre:'Ferrando, del otro lado',zona:[288,53,18,22],pie:[262,134],mirar:'Una sombra pelada, con zapatillas. Pasa, vuelve y se lleva algo por delante. Es Ferrando, de técnicas digitales.',
      hablar:async j=>{await j.yo('(con voz de fuente de alimentación) Mmmmmmm.');await j.decir('ferrando','Cincuenta hertz. Todo normal.');await j.decir('ferrando','Y el que me vuelva a gritar en el pasillo, que se prepare. Lo voy a buscar. Siempre voy.')},
      empujar:'Se cae solo.',agarrar:'No.',usar:'Es de solo lectura.',abrir:'Se abre solo, en los recreos.'},
    puerta:{nombre:'puerta del laboratorio',zona:[282,46,34,72],pie:[262,132],salida:true,mirar:j=>j.yo(libre(j)?'Despejada. Del otro lado está el pasillo de la biblioteca.':'La única salida. Del otro lado se escuchan unas zapatillas.'),
      abrir:async j=>{if(!j.marca('laboratorio.paquete'))return j.yo('No me voy sin el paquete. Sigue en la pecera.');j.sonar('puerta');await j.irA('biblioteca',284,136,-1)}},
    conducto:{zona:[20,26,26,16],pie:[34,130]},
    cajonera:{nombre:'cajonera de componentes',zona:[14,70,46,48],pie:[66,130],mirar:'Doce cajones, clasificados. Resistencias, capacitores, transistores y «otros». En «otros» está todo.',
      abrir:cajon,agarrar:cajon,usar:cajon,hablar:'¿Alguna resistencia? …Ninguna. Se entregan.'},
    osciloscopio:{nombre:'osciloscopio',zona:[82,72,32,20],pie:[100,130],mirar:['La señal va de izquierda a derecha. Hacia el futuro, como corresponde.','Acá repetimos el gráfico de Tuky, nueve veces. En ninguna la curva volvió para atrás. Eso le pasó solamente a Tuky.'],usar:'Ya mide. Lo que mide no lo sabe nadie, pero lo mide muy bien.'},
    leds:{nombre:'plaqueta con ocho leds',zona:[121,84,28,9],pie:[136,130],mirar:'Ocho leds rojos en fila. Hay una leyenda sobre esta plaqueta. No la cuento de noche.',
      usar:async j=>{if(j.cuenta('laboratorio.prueba')%2){j.marcar('laboratorio.leds');await j.yo('Les doy doce volts, directo. Este anda. Este anda. Este también. Este anda…');return j.yo('Brillan demasiado. Como si supieran algo.')}
        j.marcar('laboratorio.leds',false);await j.yo('Pruebo de nuevo. Este no anda. Este no anda. Este tampoco…');return j.yo('Leds vudú. Expediente secreto número 4. Salió en la revista y nadie lo pudo desmentir.')},agarrar:'No me los llevo. Me elegirían ellos a mí.'},
    fuente:{nombre:'fuente de alimentación',zona:[157,79,22,14],pie:[166,130],mirar:'Doce volts. Un led aguanta dos. Lo digo sin acusar a nadie.',usar:'Si le subo un poco, se entera Edesur.'},
    pecera:{nombre:'pecera de vidrio',zona:[196,40,62,78],pie:[222,130],agarrar:pecera,abrir:pecera,mirar:j=>j.yo(!j.marca('laboratorio.paquete')?'La pecera de los docentes. Adentro hay una silla, un termo y cuarenta Hechos. Se ve todo. Es de vidrio.':'Nido transparente de docentes. Existen cinco en todo el colegio. Esta está vacía: Ferrando prefiere el pasillo.'),usar:'Desde ahí se ve todo y no se hace nada. Es el modelo educativo.'},
    pizarron:{nombre:'pizarrón',zona:[92,18,84,36],pie:[134,130],mirar:'V igual a I por R. Abajo dice «no tocar». No aclara si el pizarrón o la fórmula.'}
  }});
async function pecera(j){if(j.marca('laboratorio.paquete'))return j.yo('Queda el termo. El termo no es nuestro.');await Juego.sacarPaquete(j,'laboratorio','Lo tengo. Acá no hay dónde ponerlo: todo es transparente o tiene cajones contados.','En la biblioteca hay un fichero que nadie abre. Falta el detalle de la puerta.')}
async function cajon(j){if(j.marca('laboratorio.cajon'))return j.yo('Saqué lo que hacía falta. El resto es «otros».');
  if(!await Ronda.hayLuz(j,'Con la linterna, todos los cajones dicen «otros». Para encontrar algo acá, hay que prender la luz.'))return;
  await j.yo('Resistencias. Resistencias. Una factura de la cuota de equipamiento. Resistencias…');j.marcar('laboratorio.cajon');j.dar('fusible');await j.yo('Un fusible. Entonces algo se equipó.')}
Ronda.armar('laboratorio',{puerta:'puerta',libre,oye:'Se escuchan unas zapatillas, y un golpe contra un armario. Ferrando está ahí nomás. No abro.',
  entrada:[266,131,-1],vidrio:[288,53,18,22],abierta:g=>Aula.puerta(g,284,true),luz:[270,78],pieLuz:[264,132],
  escondite:{nombre:'abajo de la mesada',zona:[84,98,92,20],pie:[130,132],mirar:'Entre los cables de abajo de la mesada entra uno. Doblado como resistencia.'},conducto:{mirar:'Va a todos lados. Es lo único del edificio que figura en un plano.',usar:'Entra una mano con algo adentro. Una persona, no. Ya lo calculé.'}});
}
