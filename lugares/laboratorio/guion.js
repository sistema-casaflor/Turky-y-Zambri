// El laboratorio de electrónica. Empieza acá Larralde. Bit cuida la puerta, mirándola de frente.
{
const A=Arte,hay=j=>!j.marca('laboratorio.paquete'),libre=j=>j.marca('laboratorio.libre');
Juego.objeto('fusible',{nombre:'fusible',icono:p=>{p.r(4,9,16,7,'#cfe2f4');p.r(4,9,4,7,'#c9ced8');p.r(16,9,4,7,'#c9ced8');p.l(8,12,15,12,'#a8323a');p.r(4,9,16,1,'#fff')},mirar:'Un fusible de diez amperes. Se quema él para que no se queme lo demás. Un mártir.',conNada:'Acá no va. El fusible va donde se corta todo.'});
Juego.sala('laboratorio',{
  inicio:[150,136],piso:[20,126,262,150],ambiente:{musica:'biblioteca',lluvia:0},
  gente:{bit:{x:272,y:129,dir:1,si:j=>!libre(j)}},
  fondo(g,j){Aula.base(g,{franja:['#7fa89a','#5f8a80']});
    // pizarrón con la ley de Ohm
    g.r(92,18,84,36,'#6a4428');g.r(94,20,80,32,'#234a3c');A.letras(g,'V = I R',104,26,'#e8efe8');A.letras(g,'NO TOCAR',104,40,'#9fc4b0');
    // conducto, cajonera y puerta
    Aula.conducto(g,20,26);
    g.r(14,70,46,48,'#7a8296');for(let y=0;y<4;y++)for(let x=0;x<3;x++){g.r(16+x*14,73+y*11,12,9,'#a4adc0');g.r(20+x*14,77+y*11,4,1,'#3a4058')}
    Aula.puerta(g,284,libre(j));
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
    await j.decir('larralde','Estado de situación: escondí el paquete en la pecera de vidrio. Transparente. No fue mi mejor cálculo.');
    await j.decir('bit','Uno, diez, once, cien, ciento uno…');
    await j.decir('larralde','Cuenta en binario para no dormirse. Mientras mire la puerta, como dijo Zambri, no ve el vidrio.');
    await j.narrar('Ahora podés elegir a cualquiera de los cinco: tocá su cara, abajo.')},
  pista:async j=>{
    if(libre(j))return j.yo(j.marca('laboratorio.salvo')?'Lo mío ya está. Queda saber qué necesita cada uno de los otros.':j.tiene('paquete')?'La puerta está sin vigilancia. En la biblioteca hay un fichero que no abre nadie.':'La puerta está sin vigilancia, pero no me voy sin el paquete. Sigue en la pecera.');
    if(!j.marca('laboratorio.paquete'))return j.yo('Primero, el paquete. Está en la pecera de vidrio, a la vista de cualquiera que se dé vuelta.');
    if(j.marca('taller.fusible'))return j.yo('Trobi ya tiene el tablero listo. Si prende el torno, Bit no lo va a soportar.');
    if(j.tiene('fusible'))return j.yo('Tengo el fusible. El conducto de ventilación da al taller. Trobi está en el taller. Es una función, y esta vez va para adelante.');
    return j.yo('Bit dijo que solo se movería por una máquina prendida sin planilla. En el taller hay una. Le falta algo que acá sobra, en la cajonera.')},
  cosas:{
    bit:{si:j=>!libre(j),nombre:'Bit',zona:[263,76,19,54],pie:[238,134],mirar:'Bit, de técnicas digitales. Vigila la puerta con precisión. El resto del aula, con nada.',
      hablar:async j=>{await j.decir('larralde','(con voz de fuente de alimentación) Mmmmmmm.');await j.decir('bit','Cincuenta hertz. Todo normal.');await j.decir('bit','Mientras no me prendan el torno sin planilla, de acá no me mueve nadie.')},
      empujar:'Es una variable que prefiero no tocar.',agarrar:'No.',usar:'Es de solo lectura.',abrir:'Se abre solo, en los recreos.'},
    puerta:{nombre:'puerta del laboratorio',zona:[282,46,34,72],pie:[262,132],salida:true,mirar:j=>j.yo(libre(j)?'Despejada. Del otro lado está el pasillo de la biblioteca.':'La única salida. Entre la puerta y yo hay un docente.'),
      abrir:async j=>{if(!libre(j))return j.yo('Con Bit ahí, la probabilidad de salir es cero. Y él trabaja con ceros.');if(!j.marca('laboratorio.paquete'))return j.yo('No me voy sin el paquete. Sigue en la pecera.');j.sonar('puerta');await j.irA('biblioteca',284,136,-1)}},
    conducto:{nombre:'conducto de ventilación',zona:[20,26,26,16],pie:[34,130],mirar:'Da al taller. Es lo único del edificio que figura en un plano.',
      hablar:async j=>{await j.yo('¿Trobi? ¿Me copiás?');await j.decir('torriani','Te copio. Como en las pruebas.')},
      usar:'Entra una mano con algo adentro. Una persona, no. Ya lo calculé.',abrir:'Ya está abierto. Lo abrió la humedad.',conTodo:(j,o)=>Conducto(j,o,'torriani','taller')},
    cajonera:{nombre:'cajonera de componentes',zona:[14,70,46,48],pie:[66,130],mirar:'Doce cajones, clasificados. Resistencias, capacitores, transistores y «otros». En «otros» está todo.',
      abrir:cajon,agarrar:cajon,usar:cajon,hablar:'¿Alguna resistencia? …Ninguna. Se entregan.'},
    osciloscopio:{nombre:'osciloscopio',zona:[82,72,32,20],pie:[100,130],mirar:['La señal va de izquierda a derecha. Hacia el futuro, como corresponde.','Repetí acá el gráfico de la revista, nueve veces. En ninguna la curva volvió para atrás. Eso le pasó solamente a Tuky. El que lo publicó estaba en esa clase.'],usar:'Ya mide. Lo que mide no lo sabe nadie, pero lo mide muy bien.'},
    leds:{nombre:'plaqueta con ocho leds',zona:[121,84,28,9],pie:[136,130],mirar:'Ocho leds rojos en fila. Hay una leyenda sobre esta plaqueta. No la cuento de noche.',
      usar:async j=>{if(j.cuenta('laboratorio.prueba')%2){j.marcar('laboratorio.leds');await j.yo('Les doy doce volts, directo. Este anda. Este anda. Este también. Este anda…');return j.yo('Brillan demasiado. Como si supieran algo.')}
        j.marcar('laboratorio.leds',false);await j.yo('Pruebo de nuevo. Este no anda. Este no anda. Este tampoco…');return j.yo('Leds vudú. Tal cual salió en la revista. El que la hace estuvo en este laboratorio.')},agarrar:'No me los llevo. Me elegirían ellos a mí.'},
    fuente:{nombre:'fuente de alimentación',zona:[157,79,22,14],pie:[166,130],mirar:'Doce volts. Un led aguanta dos. Lo digo sin acusar a nadie.',usar:'Si le subo un poco, se entera Edesur.'},
    pecera:{nombre:'pecera de vidrio',zona:[196,40,62,78],pie:[222,130],agarrar:pecera,abrir:pecera,mirar:j=>j.yo(!j.marca('laboratorio.paquete')?'La pecera de los docentes. Adentro hay una silla, un termo y cuarenta Hechos. Se ve todo. Es de vidrio.':'Nido transparente de docentes. Existen cinco en todo el colegio. Esta está vacía: Bit salió a tomar aire. Al lado de la puerta.'),usar:'Desde ahí se ve todo y no se hace nada. Es el modelo educativo.'},
    pizarron:{nombre:'pizarrón',zona:[92,18,84,36],pie:[134,130],mirar:'V igual a I por R. Abajo dice «no tocar». No aclara si el pizarrón o la fórmula.'}
  }});
async function pecera(j){if(j.marca('laboratorio.paquete'))return j.yo('Queda el termo. El termo no es nuestro.');await Juego.sacarPaquete(j,'laboratorio','Lo tengo. Acá no hay dónde ponerlo: todo es transparente o tiene cajones contados.','En la biblioteca hay un fichero que nadie abre. Falta el detalle de la puerta.')}
async function cajon(j){if(j.marca('laboratorio.cajon'))return j.yo('Saqué lo que hacía falta. El resto es «otros».');
  await j.yo('Resistencias. Resistencias. Una factura de la cuota de equipamiento. Resistencias…');j.marcar('laboratorio.cajon');j.dar('fusible');await j.yo('Un fusible. Entonces algo se equipó.')}
}
