// Lo que se encuentra y se lleva para los acertijos: las revistas escondidas, el destornillador, la pila, la tarjeta, el teclado, el led y el Leprus.
{
const A=Arte,{pieza,TINTA}=A;
// Una Hechos escondida. Hay una sola número 1 y una sola número 2 en todo el colegio, y nunca están a la vista: primero hay que abrir, levantar o resolver algo.
//   await Juego.hallarHechos(j,'taller',1,'lo que dice al encontrarla')   la da y la abre en letra grande
Juego.hallarHechos=async(j,lugar,n,...textos)=>{j.marcar(lugar+'.hechos'+n);j.dar('hechos'+n);for(const t of textos)await j.yo(t);await Hechos.leer(n)};
// Para las pistas que mandan a leer la 2, mientras no apareció
Juego.dos=j=>j.marca('laboratorio.hechos2')?'':' En el laboratorio había una escondida. Larry tiene que buscar.';
Juego.objeto('destornillador',{nombre:'destornillador',icono:p=>{p.v([[4.6,19.4],[10.4,13.4]],6.4,TINTA);p.v([[4.6,19.4],[10.4,13.4]],4.4,'#e8304c');p.v([[5,18],[9.4,13.4]],1.1,'#ffb0b0');p.v([[11,12.8],[20,3.6]],3,TINTA);p.v([[11,12.8],[20,3.6]],1.6,'#d0c8f0')},
  mirar:'Un destornillador. Punta plana, mango pelado. Para algo cerrado con tornillos, y acá todo está cerrado con tornillos.',conNada:'Eso no tiene tornillos. Tiene suerte.'});

Juego.objeto('pila',{nombre:'pila de 9 volts',icono:p=>{pieza(p,[[6,7],[18,6.4],[18.4,21],[6,21.6]],'#4c5c98',1.6);p.poli([[6.4,7.6],[17.8,7],[18,11],[6.4,11.6]],'#ffd45c');for(const x of[9,15]){p.v([[x,6.4],[x,3.6]],4,TINTA);p.v([[x,6],[x,4]],2.4,'#d0c8f0')}p.v([[9,16.4],[12,16.2]],1.3,'#fffae0');p.v([[13.6,16.4],[16.4,16.2]],1.3,'#fffae0');p.v([[15,14.8],[15,17.8]],1.3,'#fffae0')},
  mirar:'Una pila de nueve volts, de las cuadradas. La lengua no se la pongo. Ya lo hice una vez.',conNada:'Son nueve volts. Hay que ponerlos en algo que los sepa aprovechar.'});
Juego.objeto('tarjeta',{nombre:'tarjeta Juan 23',icono:p=>{pieza(p,[[2,7],[21.6,5],[22.4,17],[3,19]],'#3c8cdc',1.6);p.poli([[2.6,9],[21.8,7],[22,9.6],[2.8,11.6]],'#241a58');p.v([[5,15],[12,14.3]],1.3,'#fffae0');p.e(18,14,1.8,1.6,'#ffd45c')},
  mirar:'«Hay cosas que el dinero no puede comprar. Para todo lo demás existe la tarjeta Juan 23». Salió en la Hechos 2.',conNada:'La paso. Me la rechaza. Debe la cuota de equipamiento.'});
Juego.objeto('teclado',{nombre:'teclado',icono:p=>{pieza(p,[[1.4,9],[21.6,7],[23,17],[2,19.4]],'#e8dcb8',1.6);for(let y=0;y<3;y++)for(let x=0;x<6;x++)p.r(4+x*3,10+y*2.6-x*.25,2,1.6,(x+y)%5?'#fffdf2':'#a898d8')},
  grande:'Un teclado no entra por el conducto. Tiene ciento dos teclas y todas sobresalen. Esto se entrega en mano.',
  mirar:'Un teclado de PC. En preceptoría le pusieron una etiqueta: «secuestrado». Hay que dárselo en mano a alguien de computación.',conNada:'Aprieto Escape. Seguimos acá adentro.'});
Juego.objeto('lamparita',{nombre:'led con pila',icono:p=>{p.e(12,8,8,7.6,'#ff4a3a55');pieza(p,[[7,13],[17,12.6],[17.4,22],[7,22.4]],'#4c5c98',1.4);p.f([[8.4,12,1],[8.4,7],[12,3],[15.6,7],[15.6,12,1]],TINTA);p.f([[9.6,11.4,1],[9.6,7.4],[12,4.4],[14.4,7.4],[14.4,11.4,1]],'#ff6a5a');p.v([[11,8],[12,6.4]],1.1,'#ffe0d8')},
  mirar:'Un led rojo, su resistencia y una pila. Alumbra de cerca y desde el pasillo no se ve. Con esto no hace falta prender la luz grande.',conNada:'Lo alumbro. Se ve rojo y se ve bien.'});
Juego.objeto('leprus',{nombre:'disquete Leprus',icono:p=>{pieza(p,[[3,3.4],[18.4,2.6],[21,5.4],[21,20.6],[3.4,21]],'#241a58',1.6);p.poli([[8,3.6],[16,3.2],[16,9],[8,9.4]],'#c8c0f0');p.r(12.6,4.4,2,3.6,'#241a58');pieza(p,[[6,12],[18,11.6],[18.2,20],[6.2,20.4]],'#fffae0',.9);p.v([[8,14.6],[16,14.3]],1.2,'#2cae70');p.v([[8,17.4],[13,17.2]],1.2,'#2cae70')},
  mirar:'El Leprus. Lo hizo Bato, entra en un disquete de los chiquitos y se contagia de máquina en máquina.',conNada:'Eso no tiene disquetera. Se salvó.'});
Juego.objeto('tapa',{nombre:'hoja en griego',icono:p=>{pieza(p,[[5,3],[19,2],[19.6,21],[5.4,22]],'#fffdf2',1.6);p.v([[8,6],[15,5.5]],1.6,'#a81c3c');for(let i=0;i<4;i++)p.v([[8,10+i*2.6],[16-(i*3)%4,9.6+i*2.6]],1,'#4c3880');for(let i=0;i<5;i++){p.e(6.6,5+i*3.6,.6,.6,'#b8b0d0');p.e(18,4.4+i*3.6,.6,.6,'#b8b0d0')}},
  mirar:'Letra Symbol, matriz de puntos. A simple vista, un clásico.',conNada:'Está en griego. No lo entiende nadie, y así tiene que seguir.'});
}
