// El patio. Empieza acá Fridel. Rizzo da vueltas del otro lado de la puerta del hall.
{
const A=Arte,{azar}=Dibujo;
Juego.objeto('pelota',{nombre:'pelota',icono:p=>A.pelota(p,12,12,8.6),mirar:'La pelota. Estaba quieta en el medio del patio, sin nadie. Pesa lo normal. Por ahora.',conNada:'No rebota contra eso. Hice tres pruebas.'});
// Como es de verdad: techado y cerrado, un rectángulo largo como una cancha de básquet, casi vacío. Se recorre caminando y la cámara sigue.
// Se entra desde el hall, por la izquierda. En la pared larga: escalera recta, portón del taller, aro (a mitad del largo) y escalera con descansos.
// Pasando la esquina, en la pared del fondo, el kiosco. Al fondo no hay nadie.
const LARGO=950,ESQUINA=640,KIOSCO=866;
// un tramo de escalera contra la pared del fondo, con su baranda
const tramo=(g,x0,y0,x1,y1)=>{const {pieza,TINTA}=A,n=6,dx=(x1-x0)/n,dy=(y1-y0)/n,ps=[[x0,y0]];for(let i=0;i<n;i++)ps.push([x0+dx*i,y0+dy*(i+1)],[x0+dx*(i+1),y0+dy*(i+1)]);
  pieza(g,[...ps,[x1,y1+6],[x0+dx*.8,y0+3]],'#c87c8c',1.2);for(let i=0;i<n;i++)g.v([[x0+dx*i,y0+dy*(i+1)],[x0+dx*(i+1),y0+dy*(i+1)]],1,'#ffe0b8');
  for(let i=0;i<=n;i+=2)g.v([[x0+dx*i,y0+dy*i],[x0+dx*i,y0+dy*i-11]],1,TINTA);g.v([[x0,y0-11],[x1,y1-11]],2.6,TINTA);g.v([[x0,y0-11],[x1,y1-11]],1.3,'#ffb04c')};
const descanso=(g,x,y,w,s)=>{const a=s<0?x+.8:x+w-.8,b=s<0?x+w:x;g.v([[a,y],[a,y-11,1],[b,y-11]],2.6,A.TINTA);g.v([[a,y],[a,y-11,1],[b,y-11]],1.3,'#ffb04c');A.pieza(g,[[x,y],[x+w,y],[x+w,y+5],[x,y+5]],'#e8a880',1.2);g.v([[x+.6,y+.8],[x+w-.6,y+.8]],1,'#fff0cc')};
Juego.sala('patio',{
  ancho:LARGO,inicio:[130,138],piso:[34,131,922,150],ambiente:{musica:'calle',lluvia:0},
  penumbra:'rgba(16,8,52,.7)',
  fondo(g,j){const {pieza,TINTA}=A,m=k=>j.marca('patio.'+k),R=azar(23);
    // las dos paredes: la larga y, pasando la esquina, la del fondo
    g.r(0,0,LARGO,122,'#d87c54');for(let i=0;i<5;i++){const x=i*150-30;g.f([[x,122,1],[x+14,52],[x+62,26],[x+104,56],[x+120,122,1]],i&1?'#e08a5c':'#e4905e')}
    g.r(ESQUINA,0,LARGO-ESQUINA,122,'#f0a45c');g.f([[768,122,1],[790,48],[KIOSCO,20],[930,50],[944,122,1]],'#ffc070');
    g.r(0,72,ESQUINA,50,'#3c80b8');g.r(ESQUINA,72,LARGO-ESQUINA,50,'#4c9cd0');g.r(0,112,LARGO,8,'#2c4c8c');for(let i=0;i<12;i++){const x=R()*920,y=80+R()*24;g.v([[x,y],[x+8+R()*14,y-1]],1.2,'#5c9cd4')}
    g.v([[0,72],[ESQUINA,71.4]],4,TINTA);g.v([[0,71.4],[ESQUINA,70.8]],2.4,'#fff0cc');g.v([[ESQUINA,71.4],[LARGO,72]],4,TINTA);g.v([[ESQUINA,70.8],[LARGO,71.4]],2.4,'#fff0cc');
    // columnas
    for(const x of[74,214,316,462,ESQUINA-7,784,938]){pieza(g,[[x,8],[x+12,8],[x+12.6,119],[x-.6,119]],x>ESQUINA?'#e89858':'#c06c50',1.3);g.poli([[x+8.6,9],[x+11.4,9],[x+11.8,118.4],[x+8.8,118.4]],'#a0543c')}
    // techo de chapa, con cabriadas de punta a punta
    g.r(0,0,LARGO,9,'#4c3880');for(let x=-6;x<LARGO;x+=13)g.v([[x,0],[x+4,9]],1.1,'#6c54a8');for(let x=0;x<LARGO;x+=26){g.v([[x,17],[x+13,9.6],[x+26,17]],2.2,TINTA);g.v([[x,17],[x+13,9.6],[x+26,17]],1.1,'#8c74c8')}for(const y of[9.4,17.4]){g.v([[0,y],[LARGO,y]],3.2,TINTA);g.v([[0,y-.3],[LARGO,y-.3]],1.8,'#a890d8')}
    // piso de cemento, con la cancha pintada
    g.r(0,118,LARGO,42,'#9488c4');g.r(0,118,LARGO,5,'#6c5ca8');g.v([[0,118.6],[LARGO,118.6]],1.4,TINTA);for(let i=0;i<10;i++){const x=40+i*92;g.f([[x,140],[x+40,133],[x+78,141],[x+34,149]],i&1?'#9c90cc':'#a498d2')}
    for(let x=-20;x<LARGO+40;x+=58)g.v([[x+12,123],[x-14,160]],.8,'#7c70b0');g.v([[0,137],[LARGO,137]],.7,'#8478b8');
    g.x.globalAlpha=.75;g.v([[0,126],[LARGO,126]],1.6,'#ffe4b0');const zona=[[336,126,1],[400,126,1],[416,152,1],[320,152,1]];g.f(zona,'#d8645c');g.v([...zona,zona[0]],1.5,'#ffe4b0');for(const[x,y,a,b]of[[452,143,40,11],[368,152,30,8]]){g.x.lineWidth=1.6;g.x.strokeStyle='#ffe4b0';g.x.beginPath();g.x.ellipse(x,y,a,b,0,0,7);g.x.stroke()}g.v([[ESQUINA+10,126],[ESQUINA-14,160]],1.6,'#ffe4b0');g.x.globalAlpha=1;
    // la puerta del hall: maciza, sin vidrio
    A.agrandar(g,34,1,1.2,()=>{pieza(g,[[9,41],[59,40],[58.6,119],[9.6,119]],'#ffe4b0',1.6);for(const x of[13,34.6]){pieza(g,[[x,45],[x+20,44.6],[x+20,118.4],[x+.3,118.4]],'#d87838',1.2);for(const[y,h]of[[51,26],[84,26]])pieza(g,[[x+3.6,y],[x+16.4,y-.4],[x+16.4,y+h],[x+3.6,y+h]],'#a84838',.9)}for(const x of[31,37])g.v([[x,78],[x,87]],2.4,TINTA);for(const x of[31,37])g.v([[x,78.4],[x,86.4]],1.2,'#ffd45c')});
    pieza(g,[[20,10],[50,9.4],[50,20.6],[20,21]],'#fffae0',1.1);A.letras(g,'HALL',24,12.6,'#4c3880');
    // escalera recta: sube al primer piso pegada a la pared
    pieza(g,[[180,3],[210,3],[210,46],[180,46]],'#5c4490',1.3);g.r(183,6,24,40,'#180c30');
    const N=10,X=i=>100+i*8,Y=i=>118.4-i*7.3;const cuerpo=[[X(0),118.4,1]];for(let i=0;i<N;i++)cuerpo.push([X(i),Y(i+1),1],[X(i+1),Y(i+1),1]);cuerpo.push([212,Y(N),1],[212,Y(N)+7,1],[194,Y(N)+7,1],[194,118.4,1]);
    g.poli(cuerpo,TINTA);g.x.save();g.x.translate(.9,.9);g.poli(cuerpo.map(([x,y])=>[x+(x<150?.4:-1.6),y-(y>110?2:0)]),'#b0606c');g.x.restore();
    for(let i=0;i<N;i++){g.poli([[X(i)+1,Y(i+1)+1],[X(i+1)+1,Y(i+1)+1],[X(i+1)+1,Y(i+1)+8],[X(i)+1,Y(i+1)+8]],i&1?'#d8848c':'#e89c94');g.v([[X(i)+.6,Y(i+1)+.6],[X(i+1)+.6,Y(i+1)+.6]],1.3,'#ffe0b8')}g.v([[180,Y(N)+.6],[211,Y(N)+.6]],1.6,'#ffe0b8');
    // el hueco de abajo
    pieza(g,[[162,86,1],[189,68,1],[189,118.4,1],[162,118.4,1]],'#180c30',1.3);
    for(let i=0;i<=N;i+=2)g.v([[X(i)+2,Y(i)-1],[X(i)+2,Y(i)-20]],1.3,TINTA);const ba=[[X(0)+2,98,1],[X(N)+2,Y(N)-20,1],[211,Y(N)-20,1],[211,Y(N),1]];g.v(ba,3.6,TINTA);g.v(ba,2,'#ffb04c');
    // portón del taller
    pieza(g,[[230,25],[306,24],[306,119],[230,119]],'#5c4490',1.6);pieza(g,[[234,29],[302,28.4],[302,118.4],[234,118.4]],'#1f8c7c',1.3);for(let i=1;i<12;i++){g.v([[234+i*5.7,29.6],[234+i*5.7,118]],1.3,'#156058');g.v([[232.4+i*5.7,29.6],[232.4+i*5.7,118]],.8,'#5cd0b0')}g.v([[268,29],[268,118]],1.7,TINTA);g.v([[264,76],[264,86]],2.2,TINTA);g.v([[272,76],[272,86]],2.2,TINTA);pieza(g,[[268.6,80],[275,80],[275,87],[268.6,87]],'#ffd45c',1);
    pieza(g,[[244,10],[292,9],[292,21],[244,21.6]],'#ffd45c',1.2);g.x.save();g.x.translate(248,12.2);g.x.scale(1.14,1.14);A.letras(g,'TALLER',0,0,'#7c2c44');g.x.restore();
    // aro: a mitad del largo
    if(m('soga')&&m('salvo'))Aula.paquete(g,357,21);for(const x of[352,384]){g.v([[x,20],[x,34]],3,TINTA);g.v([[x,20],[x,34]],1.5,'#c8c0f0')}pieza(g,[[341,29],[395,28],[394.6,63],[341.4,63.6]],'#fffae0',1.6);g.v([[357,58,1],[356.8,42,1],[379,41.6,1],[379.2,58,1],[357,58,1]],1.6,'#e8304c');
    for(let i=0;i<6;i++)g.v([[359+i*3.6,66],[361.4+i*2.6,79]],.8,'#f0ecff');for(const y of[70,75])g.v([[360,y],[376.6,y]],.7,'#f0ecff');for(const[w,k]of[[3.2,TINTA],[1.8,'#ff7c2c']]){g.x.lineWidth=w;g.x.strokeStyle=k;g.x.beginPath();g.x.ellipse(368,65.6,10.4,2.8,0,0,7);g.x.stroke()}
    // la soga y la roldana del tablero
    g.v([[384,30],[420,24]],1,'#ffe4b0');g.e(421,25,3.2,3.2,TINTA);g.e(421,25,2.1,2.1,'#c8c0f0');g.v([[424,25],[424.8,70],[424,108]],2.2,TINTA);g.v([[424,25],[424.8,70],[424,108]],1.1,'#ffe4b0');pieza(g,[[420.6,94],[427.4,93],[427,96.6],[421,97.4]],'#c8c0f0',.9);
    if(m('soga')&&!m('salvo'))Aula.paquete(g,413,107);if(m('salvo'))A.pelota(g,424,108,5);
    // escalera del fondo: tramos rectos que se repliegan en cada descanso, hasta el segundo piso
    const a=524,b=570;for(const[y,h]of[[1,22],[46,24]]){pieza(g,[[b-4,y],[b+14,y],[b+14,y+h],[b-4,y+h]],'#5c4490',1.2);g.r(b-1,y+2.6,12,h-3,'#180c30')}
    pieza(g,[[a-4,95,1],[b-6,118.4,1],[a-14,118.4,1],[a-14,95,1]],'#180c30',1.2);
    tramo(g,a,46,b,22);descanso(g,b-2,22,18,1);descanso(g,a-16,46,17,-1);tramo(g,b,70,a,46);descanso(g,b-2,70,18,1);tramo(g,a,94,b,70);descanso(g,a-16,94,17,-1);tramo(g,b+2,118,a,94);
    // kiosco, cerrado: la persiana baja hasta el mostrador
    const ab=m('kiosco');g.x.save();g.x.translate(KIOSCO-716,0);A.agrandar(g,716,1.62,1.2,()=>{pieza(g,[[691,62],[741,61],[740.4,98],[691.6,98]],'#3c2c78',1.4);
      if(ab){g.f([[694,80,1],[738,80,1],[738,95,1],[694,95,1]],'#a0e8ff');for(let i=0;i<9;i++)g.r(696+i*4.6,84+(i%2),3,8,['#e8304c','#2cae90','#ff7c2c','#ffd45c'][i%4])}
      const y1=ab?80:95;g.f([[694,64,1],[738,63.4,1],[738,y1,1],[694,y1,1]],'#a8a4d4');for(let y=66.4;y<y1;y+=3){g.v([[694,y],[738,y-.3]],.9,'#7c74b4');g.v([[694,y+1],[738,y+.7]],.5,'#d0ccf0')}pieza(g,[[693,y1-2],[739,y1-2.2],[739,y1+1],[693,y1+1]],'#7c74b4',1);
      if(!ab){g.v([[714,90],[714,87],[718,87],[718,90]],1.2,TINTA);pieza(g,[[712.4,89.6],[719.6,89.4],[719.6,95],[712.4,95.2]],'#ffd45c',.9)}
      pieza(g,[[690,97],[742,97],[741,119],[691,119]],'#c8503c',1.3);for(let i=1;i<7;i++)g.v([[690+i*7.4,98.4],[690.4+i*7.3,118]],.8,'#983450');pieza(g,[[687,94],[745,93.4],[744,98],[688,98.2]],'#ffb04c',1.2);g.v([[689,95.2],[743,94.6]],.9,'#ffe0a0');
      for(let i=0;i<8;i++)g.f([[688+i*7.1,55,1],[695.1+i*7.1,55,1],[695.3+i*7.1,61,1],[691.6+i*7.1,63.8],[687.8+i*7.1,61,1]],i&1?'#fffae0':'#e8304c');pieza(g,[[688,44],[745,42.8],[745.4,55],[688,55.6]],'#e8304c',1.3)},119);
    g.x.save();g.x.translate(682,31.6);g.x.scale(1.85,1.5);A.letras(g,'KIOSCO',0,0,'#fff0b0','#7c1840');g.x.restore();
    if(!ab){g.x.save();g.x.translate(706,72);g.x.rotate(-.09);pieza(g,[[-25,-6],[25,-6],[25,6],[-25,6]],'#fffae0',1.1);A.letras(g,'CERRADO',-20,-2.8,'#c01c44');g.x.restore()}g.x.restore();
    // lámparas colgadas del techo
    for(const x of[66,220,325,470,606,720,800,930]){g.v([[x,16],[x,25]],1.2,TINTA);pieza(g,[[x-3,25],[x+3,25],[x+9,32],[x-9,32]],'#2cae90',1.1);g.e(x,32.4,4.6,1.6,Aula.clara?'#fff6c0':'#8c84c0')}
    if(!m('pelota')){g.e(453,148,7.4,1.8,'#5c4c98');A.pelota(g,452,142,5.8)}
    Aula.noche(g,ab?[[KIOSCO,92,60,'#a0e8ff',.6]]:[[KIOSCO,97,34,'#a0e8ff',.25]])},
  delante:[{y:148,si:j=>!j.marca('patio.pelota'),forma:g=>A.pelota(g,452,142,5.8)}],
  async alEntrar(j){if(!await Juego.expediente(j,'patio',11,'el patio','Fridel'))return;
    await j.decir('fridel','Hora: tarde. Lugar: patio. La Hechos de acá la dejé abajo de la primera escalera. Hay un docente atrás de la puerta del hall y una pelota quieta, sin explicación.');},
  pista:async j=>j.yo(j.marca('patio.salvo')&&!j.marca('patio.kiosco')?'Lo mío está a salvo. Queda el kiosco: el candado pide la edad del Pingüino. Está en el glosario de la Hechos 2.'+Juego.dos(j):j.tiene('pila')?'La pila le sirve a Larry. Pasa por el conducto.':j.tiene('tarjeta')?'La tarjeta le sirve a Bato. Pasa por el conducto.':j.marca('patio.salvo')?'Lo mío está arriba y a salvo. Rizzo sigue atrás de la puerta.':!j.marca('patio.paquete')?(!j.marca('patio.nota')?'La revista está abajo de la primera escalera. Es el primer lugar donde mira cualquiera. Yo miré ahí primero.':!j.marca('patio.kiosco')?'La pasé al kiosco, y el kiosco tiene candado. Pide la edad del Pingüino, que salió en el glosario de la Hechos 2.'+Juego.dos(j):'El kiosco está abierto y la heladera anda. Yo escondería algo ahí. De hecho, lo hice.'):!j.marca('patio.soga')?'Buscan en los rincones. Nadie busca arriba. ¿Qué cosa del patio sube con una soga?':'La revista está atada a la soga del tablero, pero se viene abajo. Falta un contrapeso. Algo redondo y sin dueño. Y para hacer el nudo, luz.'),
  cosas:{
    rizo:{nombre:'ruidos del otro lado',zona:[24,36,20,28],pie:[58,136],mirar:'La puerta no tiene vidrio. Del otro lado se escucha una sotana que va y viene, y las cuentas de un rosario. Es Rizzo, el cura. Aprobar su materia cuesta un peso, según la lista de precios que salió en Hechos.',empujar:'No. Tiene respaldo.',agarrar:'Un ruido no se agarra. Se anota.',usar:'Para eso hay horario de confesión.'},
    porton:{nombre:'puerta del hall',zona:[8,24,52,94],pie:[58,136],salida:true,mirar:'La salida al hall. De día está siempre abierta. A la noche ponen esta puerta para que no entre nadie. Estamos todos adentro.'},
    pelota:{si:j=>!j.marca('patio.pelota'),nombre:'pelota',zona:[443,133,19,17],pie:[436,144],mirar:'Una pelota quieta, en el centro exacto del círculo. Nadie la pateó. Nadie la frenó.',agarrar:async j=>{await j.yo('La levanto. Está tibia.');j.marcar('patio.pelota');j.dar('pelota');await j.yo('Dato para el expediente: hoy no hubo recreo.')},empujar:'Prefiero no alterar la escena.',usar:'Un tiro al aro haría ruido. Lo reservo.'},
    aro:{nombre:'aro',zona:[341,28,54,52],pie:[368,136],mirar:'El aro. Está a dos metros setenta. El reglamento dice tres con cinco. Lo demás lo explica el presupuesto.',con:{pelota:async j=>{await j.yo('Tiro. Pega en el borde. Vuelve sola a mis manos. El tablero queda temblando.');j.sonar('trueno');await Ronda.ruido(j)}}},
    kiosco:{nombre:'kiosco',zona:[818,28,96,68],pie:[846,133],mirar:j=>j.yo(j.marca('patio.kiosco')?'Abierto fuera de horario. La persiana quedó por la mitad. La heladera, prendida.':'Cerrado. La persiana está baja, con un candado de cuatro números. Adentro se escucha la heladera. Es la única que trabaja de noche, sin contar a Rizzo.'),abrir:kiosco,usar:kiosco,hablar:'¿Hay alguien? …Contestó la heladera.',agarrar:async j=>j.marca('patio.kiosco')?kiosco(j):j.yo('Por abajo de la persiana se ve un alfajor. Está a once centímetros. Mi brazo entra diez.')},
    escaleraUno:{nombre:'escalera recta',zona:[98,6,114,112],pie:[112,136],salida:true,mirar:'Sube derecho al primer piso, igual que la doble del hall. Son tres escaleras para llegar al mismo lugar. Nadie investigó por qué.',usar:subirUno,abrir:subirUno},
    taller:{nombre:'portón del taller',zona:[230,9,76,110],pie:[266,134],salida:true,mirar:'El portón del taller. Tiene un candado cerrado, enganchado de un solo lado.',abrir:entrarTaller,usar:entrarTaller,hablar:'¿Trobi? …Tres golpes de martillo. Puede ser que sí. Puede ser que esté martillando.',empujar:entrarTaller},
    escaleraDos:{nombre:'escalera del fondo',zona:[508,2,78,116],pie:[560,133],salida:true,mirar:['Tramo recto, descanso, y vuelve para el otro lado. Así hasta el segundo piso. Es un caracol dibujado con regla.','Más arriba iba un tercer piso. No lo terminaron porque se venía todo abajo. Se concluye que el tercero pesa más.'],usar:j=>Juego.escaleraFondo.patio(j),abrir:j=>Juego.escaleraFondo.patio(j)},
    soga:{nombre:'soga del tablero',zona:[415,22,18,96],pie:[410,134],mirar:'Pasa por una roldana y sostiene el tablero. Con esto lo suben y lo bajan. Lo bajaron una vez, en 1994.',usar:'Tiene una punta suelta. Lo que se ata acá sube solo, siempre que haya algo que pese del otro lado.',con:{
      paquete:async j=>{j.marcar('patio.soga');j.quitar('paquete');j.sonar('tela');await j.yo('La ato a la soga. Sube. Baja sola. Falta un contrapeso.')},
      pelota:async j=>{if(!j.marca('patio.soga'))return j.yo('Una pelota atada a una soga. Le falta la otra mitad de la idea.');if(!await Ronda.hayLuz(j,'Un nudo así, a oscuras, se desata solo. Necesito luz un momento.'))return;j.sonar('tela');await Juego.salvar(j,'patio','La pelota baja. La revista sube y queda atrás del tablero, donde no mira nadie.','Al aro le erran siempre. Es el lugar más seguro del colegio.');j.quitar('pelota')}}},
    hueco:{nombre:'hueco de la escalera',zona:[162,84,28,34],pie:[176,134],agarrar:hueco,abrir:hueco,mirar:async j=>j.quien==='fridel'&&!j.marca('patio.nota')&&!j.marca('patio.paquete')?hueco(j):j.yo('Alguien escribió «11011010 estuvo acá». Es una huella. Le agrego un cero y ya es otra persona.'),usar:'Entro, pienso agachado y salgo. Pensé poco.'}
  }});
async function subirUno(j){j.sonar('paso');await j.irA('primero',40,134)}
async function entrarTaller(j){j.sonar('puerta');await j.irA('talleres')}
// Donde la había dejado hay una nota de él mismo
async function hueco(j){if(j.quien!=='fridel')return j.yo('Es el escondite de Marquitos. Lo conoce todo el colegio.');if(j.marca('patio.nota')||j.marca('patio.paquete'))return j.yo('El hueco no me lo llevo. Ya revisé.');
  j.marcar('patio.nota');await j.yo('No está. Hay una nota: «Acá la encuentra cualquiera. La pasé a la heladera del kiosco». Es mi letra.');await j.yo('Dos testigos y los dos soy yo. Y el kiosco tiene candado.')}
// La número 3, en la heladera del kiosco, abajo de los juguitos
async function heladera(j){if(j.quien!=='fridel')return j.yo('En la heladera hay algo de Marquitos. Que lo saque Marquitos.');
  await j.yo('Abro la heladera. Levanto la bandeja de los juguitos.');j.sonar('papel');await Juego.sacarPaquete(j,'patio','Acá está. A cuatro grados. Se conserva mejor que nosotros.')}
async function kiosco(j){if(j.marca('patio.kiosco'))return Juego.salas.computacion&&!j.marca('patio.tarjeta')?tarjeta(j):!j.marca('patio.paquete')?heladera(j):j.yo('Ya saqué lo que servía. El resto lo tendríamos que pagar.');
  if(!await Tecnica.candado())return j.yo('Sin el número no abre. Tomo nota: «la edad del Pingüino».');
  j.marcar('patio.kiosco');j.dar('pila');await j.yo('En la caja había una pila de nueve volts. Es para Larry. Por el conducto pasa.');if(Juego.salas.computacion)await tarjeta(j);if(!j.marca('patio.paquete'))await j.yo('Queda la heladera.')}
async function tarjeta(j){j.marcar('patio.tarjeta');j.dar('tarjeta');await j.yo('Y una tarjeta Juan 23, dejada en garantía. Según la Hechos 2, abre armarios. Le va a servir a Bato.')}
Ronda.armar('patio',{puerta:'porton',oye:'Se escucha un rezo bajito, muy cerca. Es Rizzo, atrás de la puerta. No abro.',
  entrada:[40,133,1],vidrio:[14,38,40,80],luz:[482,78],pieLuz:[482,134],luzNombre:'llave de las lámparas',
  escondite:{nombre:'abajo de la escalera del fondo',zona:[508,96,34,24],pie:[528,133],mirar:'Abajo del último tramo entra uno agachado. Huele a humedad y a secreto.'},
  dibujaConducto:[434,101],conducto:{zona:[434,101,26,16],pie:[448,133],mirar:'Una rejilla en la pared. Los caños del colegio terminan acá. Los secretos también.'}});
}
