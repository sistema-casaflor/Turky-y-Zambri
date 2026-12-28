// Lo que se encuentra y se lleva para los acertijos: revistas sueltas, la pila, la tarjeta, el teclado, el led y el Leprus.
{
const A=Arte,{pieza,TINTA}=A;
// Una Hechos tirada en un lugar, para encontrarla y leerla. Llamarla antes de Ronda.armar:
//   Juego.revista('patio',2,{x,y,pie,nombre,mirar,hallar:'lo que dice al agarrarla'})
Juego.revista=(lugar,n,d)=>{const s=Juego.salas[lugar],marca=lugar+'.hechos'+n,fondo=s.fondo,falta=j=>!j.marca(marca);
  s.fondo=(g,j)=>{fondo.call(s,g,j);if(!falta(j))return;const{x,y}=d;pieza(g,[[x,y+.6],[x+11,y-.6],[x+11.6,y+13],[x+.6,y+14]],'#fffae0',1.1);g.poli([[x+1.4,y+2],[x+9.8,y+1],[x+10,y+4.4],[x+1.6,y+5.4]],{1:'#8c84b0',2:'#241440',3:'#5c4490'}[n]);for(let i=0;i<3;i++)g.v([[x+2.6,y+7.6+i*2],[x+9-(i*2)%3,y+7+i*2]],.7,'#7c6ca0')};
  const tomar=async j=>{j.marcar(marca);j.dar('hechos'+n);await j.yo(d.hallar);if(j.cuenta('hechos.halladas')===1)await j.yo('Me la llevo para leerla. Con nosotros nunca se sabe qué quedó escrito ahí.')};
  s.cosas={['hechos'+n]:{si:falta,nombre:d.nombre||'una Hechos',zona:[d.x-2,d.y-2,16,18],pie:d.pie,mirar:d.mirar,agarrar:tomar,usar:tomar,abrir:tomar},...s.cosas}};
// El paquete también se puede leer: son todas la número 3.
Juego.objetos.paquete.abrir=async j=>{await j.yo('Saco una sin desatar el hilo. Es la número 3.');await Hechos.leer(3)};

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
