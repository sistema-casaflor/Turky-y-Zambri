// El patio. Empieza acá Fridel. Rizo da vueltas del otro lado de la puerta del hall.
{
const A=Arte,{azar}=Dibujo;
Juego.objeto('pelota',{nombre:'pelota',icono:p=>A.pelota(p,12,12,8.6),mirar:'La pelota. Estaba quieta en el medio del patio, sin nadie. Pesa lo normal. Por ahora.',conNada:'No rebota contra eso. Hice tres pruebas.'});
// Como es de verdad: techado y cerrado, un rectángulo largo como una cancha de básquet, visto desde el hall.
// En la pared izquierda, de adelante hacia el fondo: escalera recta, portón del taller, aro y escalera con descansos. En la del fondo, el kiosco.
// pared(u,h,d): u de 0 (cerca) a 150 (fondo), h de 0 (piso) a 1 (techo), d cuánto sale hacia el patio
const pared=(u,h=0,d=0)=>{const piso=152-u*.2267,techo=-14+u*.2133;return[u+d*(piso-69)/49,piso+(techo-piso)*h]};
const franja=(u,v,h,k,d=0)=>[pared(u,h,d),pared(v,h,d),pared(v,k,d),pared(u,k,d)];
// un tramo de escalera contra la pared del fondo, con su baranda
const tramo=(g,x0,y0,x1,y1)=>{const {pieza,TINTA}=A,n=6,dx=(x1-x0)/n,dy=(y1-y0)/n,ps=[[x0,y0]];for(let i=0;i<n;i++)ps.push([x0+dx*i,y0+dy*(i+1)],[x0+dx*(i+1),y0+dy*(i+1)]);
  pieza(g,[...ps,[x1,y1+6],[x0+dx*.8,y0+3]],'#c87c8c',1.2);for(let i=0;i<n;i++)g.v([[x0+dx*i,y0+dy*(i+1)],[x0+dx*(i+1),y0+dy*(i+1)]],1,'#ffe0b8');
  for(let i=0;i<=n;i+=2)g.v([[x0+dx*i,y0+dy*i],[x0+dx*i,y0+dy*i-11]],1,TINTA);g.v([[x0,y0-11],[x1,y1-11]],2.6,TINTA);g.v([[x0,y0-11],[x1,y1-11]],1.3,'#ffb04c')};
const descanso=(g,x,y,w,s)=>{const a=s<0?x+.8:x+w-.8,b=s<0?x+w:x;g.v([[a,y],[a,y-11,1],[b,y-11]],2.6,A.TINTA);g.v([[a,y],[a,y-11,1],[b,y-11]],1.3,'#ffb04c');A.pieza(g,[[x,y],[x+w,y],[x+w,y+5],[x,y+5]],'#e8a880',1.2);g.v([[x+.6,y+.8],[x+w-.6,y+.8]],1,'#fff0cc')};
Juego.sala('patio',{
  inicio:[130,138],piso:[88,133,262,150],ambiente:{musica:'calle',lluvia:0},
  penumbra:'rgba(16,8,52,.7)',
  fondo(g,j){const {pieza,caja,TINTA}=A,m=k=>j.marca('patio.'+k);
    // pared del fondo y techo de chapa
    g.r(0,0,320,122,'#f0a45c');g.f([[176,122,1],[184,60],[222,30],[262,58],[270,122,1]],'#ffc070');g.f([[150,72,1],[290,71,1],[290,122,1],[150,122,1]],'#4c9cd0');g.f([[196,72,1],[256,71.6,1],[262,122,1],[190,122,1]],'#64b4e0');g.v([[150,71.6],[290,70.6]],4,TINTA);g.v([[150,71],[290,70]],2.4,'#fff0cc');
    g.f([[60,0,1],[150,18,1],[290,18,1],[290,0,1]],'#4c3880');for(let i=0;i<9;i++)g.v([[152+i*17,18],[126+i*21,0]],1.2,'#6c54a8');for(const[y,x]of[[17.6,150],[9.4,108],[2.6,74]]){g.v([[x,y],[290,y]],3.2,TINTA);g.v([[x,y-.3],[290,y-.3]],1.8,'#a890d8')}
    // pared izquierda
    g.f([[0,0,1],[62,0,1],[150,18,1],[150,118,1],[0,152,1]],'#d87c54');g.f([[0,0,1],[40,0,1],[56,60],[38,143.4,1],[0,152,1]],'#b85c50');g.f(franja(0,150,0,.45).map(p=>[...p,1]),'#3c80b8');g.f(franja(0,46,0,.45).map(p=>[...p,1]),'#30689c');
    g.v([pared(0,.45),pared(150,.45)],4,TINTA);g.v([pared(0,.455),pared(150,.455)],2.4,'#fff0cc');g.v([[150,18],[150,118]],1.4,'#7c3c5c');
    // piso de cemento, con la cancha pintada
    g.f([[0,152,1],[150,118,1],[320,118,1],[320,160,1],[0,160,1]],'#9488c4');g.f([[150,118,1],[320,118,1],[320,123],[230,125],[136,121.2,1]],'#6c5ca8');g.f([[0,152,1],[150,118,1],[166,118,1],[34,160,1],[0,160,1]],'#6c5ca8');g.f([[176,134],[230,130],[286,140],[262,154],[196,156],[160,146]],'#a89cd4');
    g.x.globalAlpha=.75;g.v([[52,160],[177,122.6],[322,122.6]],1.7,'#ffe4b0');g.f([pared(97,0,10),pared(97,0,46),pared(119,0,46),pared(119,0,10)].map(p=>[...p,1]),'#d8645c');const c=[pared(97,0,10),pared(97,0,46),pared(119,0,46),pared(119,0,10)];g.v([...c,c[0]],1.5,'#ffe4b0');g.x.lineWidth=1.6;g.x.strokeStyle='#ffe4b0';g.x.beginPath();g.x.ellipse(218,142,32,9,0,0,7);g.x.stroke();g.x.globalAlpha=1;
    // escalera recta: sube al primer piso pegada a la pared
    pieza(g,franja(43,59,.6,.95),'#5c4490',1.3);g.f(franja(45.6,56.6,.6,.92).map(p=>[...p,1]),'#180c30');pieza(g,[pared(41,.6),pared(41,.6,13),pared(60,.6,13),pared(60,.6)],'#e8a880',1.2);pieza(g,[pared(41,.6,13),pared(60,.6,13),pared(60,.56,13),pared(41,.56,13)],'#a85860',1.2);
    const N=10,U=i=>-4+i*4.5,H=i=>i*.06;for(let i=N-1;i>=0;i--){pieza(g,[pared(U(i),0,13),pared(U(i+1),0,13),pared(U(i+1),H(i+1),13),pared(U(i),H(i+1),13)],i<8?'#a85860':'#b86468',1);pieza(g,[pared(U(i),H(i)),pared(U(i),H(i),13),pared(U(i),H(i+1),13),pared(U(i),H(i+1))],i&1?'#d8848c':'#e89c94',1);g.v([pared(U(i),H(i+1)),pared(U(i),H(i+1),13)],1.2,'#ffe0b8')}
    // el hueco de abajo, con el paquete
    const hu=[pared(27,0,13),pared(39.6,0,13),pared(39.6,.43,13),pared(27,.3,13)];pieza(g,hu,'#180c30',1.2);if(!m('paquete'))Aula.paquete(g,46.6,129);
    for(let i=0;i<=N;i+=2)g.v([pared(U(i),H(i)+.02,13),pared(U(i),H(i)+.17,13)],1.2,TINTA);const ba=[pared(U(0),.17,13),pared(U(N),.77,13),pared(59.6,.77,13),pared(59.6,.6,13)];g.v(ba.map(p=>[...p,1]),3.4,TINTA);g.v(ba.map(p=>[...p,1]),1.9,'#ffb04c');
    // portón del taller
    pieza(g,franja(66,92,0,.56),'#5c4490',1.5);pieza(g,franja(68,90,0,.535),'#1f8c7c',1.2);for(let i=1;i<7;i++)g.v([pared(68+i*3.14,0),pared(68+i*3.14,.53)],1.1,'#156058');for(let i=0;i<6;i++)g.v([pared(69+i*3.14,.01),pared(69+i*3.14,.525)],.8,'#5cd0b0');g.v([pared(79,0),pared(79,.535)],1.5,TINTA);g.e(...pared(81.4,.22),1.3,1.7,'#ffd45c');
    {const q=pared(67,.66);pieza(g,franja(67,91,.6,.71),'#ffd45c',1.1);g.x.save();g.x.translate(q[0]+1.6,q[1]-1.6);g.x.transform(.62,-.03,0,.95,0,0);A.letras(g,'TALLER',0,0,'#7c2c44');g.x.restore()}
    // aro: después del portón, casi en el medio del largo
    for(const h of[.62,.8]){g.v([pared(108,h),pared(108,h,7)],2.8,TINTA);g.v([pared(108,h),pared(108,h,7)],1.4,'#c8c0f0')}pieza(g,franja(98,118,.56,.86,7),'#fffae0',1.4);const cu=franja(104,112,.6,.72,7).map(p=>[...p,1]);g.v([...cu,cu[0]],1.4,'#e8304c');
    if(m('soga')&&m('salvo'))Aula.paquete(g,111,26);
    {const[x,y]=pared(108,.6,13);for(let i=0;i<5;i++)g.v([[x-6+i*3,y+1],[x-3.4+i*1.7,y+10]],.8,'#f0ecff');g.v([[x-5,y+5],[x+5,y+5]],.7,'#f0ecff');g.x.lineWidth=2.8;for(const[w,k]of[[2.8,TINTA],[1.5,'#ff7c2c']]){g.x.lineWidth=w;g.x.strokeStyle=k;g.x.beginPath();g.x.ellipse(x,y,7,2.2,0,0,7);g.x.stroke()}}
    // la soga y la roldana del tablero
    g.e(134,28,3,3,TINTA);g.e(134,28,2,2,'#c8c0f0');g.v([[118,31],[134,25.6]],.9,'#ffe4b0');g.v([[136.4,28],[137,70],[136.2,108]],2,TINTA);g.v([[136.4,28],[137,70],[136.2,108]],1,'#ffe4b0');pieza(g,[[133,96],[139,95],[138.6,98],[133.4,99]],'#c8c0f0',.9);
    if(m('soga')&&!m('salvo'))Aula.paquete(g,128,107);if(m('salvo')){A.pelota(g,136.4,108,4.6)}
    // escalera del fondo: tramos rectos que se repliegan en cada descanso, hasta el segundo piso
    const X0=153,X1=188;pieza(g,[[X1-9,22],[X1+5,22],[X1+5,43.4],[X1-9,43.4]],'#5c4490',1.1);g.r(X1-7,24,10,19,'#180c30');
    tramo(g,X0+9,43,X1-4,20);descanso(g,X0-1,43,11,-1);tramo(g,X1-6,68,X0+9,43);descanso(g,X1-8,68,14,1);pieza(g,[[X1-6,47],[X1+4,47],[X1+4,68],[X1-6,68]],'#5c4490',1.1);g.r(X1-4,49.4,6,18,'#180c30');tramo(g,X0+9,93,X1-7,68);descanso(g,X0-1,93,11,-1);tramo(g,X1,118,X0+9,93);
    // kiosco
    pieza(g,[[199,64],[247,63],[246,98],[200,98]],'#3c2c78',1.4);g.f([[201.6,66,1],[244.6,65,1],[244,92,1],[202,92,1]],'#7c4490');for(let y=0;y<2;y++){g.v([[202,74+y*9],[226,73.8+y*9]],1.2,'#ffb070');for(let i=0;i<6;i++)g.r(203+i*4,69+y*9,3,4,['#e8304c','#ffd45c','#5cd0b0','#ff7cb0'][(i+y)%4])}
    pieza(g,[[230,67],[243,66.8],[242.6,92],[230.4,92]],'#e0f0ff',1);g.f([[231.6,69,1],[241.6,68.8,1],[241.4,90,1],[231.8,90,1]],'#a0e8ff');for(let y=0;y<3;y++)for(let i=0;i<3;i++)g.r(233+i*3,71+y*7,2,5,['#e8304c','#2cae90','#ff7c2c'][(i+y)%3]);
    for(let i=0;i<7;i++)g.v([[203+i*7,66],[203+i*7,92]],.7,'#b8b4e4');for(let i=0;i<4;i++)g.v([[202,69+i*7],[244.6,68.6+i*7]],.7,'#b8b4e4');
    pieza(g,[[198,97],[248,97],[247,119],[199,119]],'#c8503c',1.3);for(let i=1;i<6;i++)g.v([[198+i*8.2,98],[198.4+i*8.1,118]],.8,'#983450');pieza(g,[[195,92.6],[251,92],[250,97.4],[196,97.6]],'#ffb04c',1.2);g.v([[197,93.8],[249,93.2]],.9,'#ffe0a0');
    for(let i=0;i<7;i++)g.f([[197+i*7.4,57,1],[204.4+i*7.4,57,1],[204.8+i*7.6,64,1],[200.6+i*7.6,66.8],[196.4+i*7.6,64,1]],i&1?'#fffae0':'#e8304c');pieza(g,[[197,46.4],[249,45.2],[249.4,57],[197,57.6]],'#e8304c',1.3);A.letras(g,'KIOSCO',205,49,'#fff0b0','#7c1840');
    // la salida al hall
    g.f([[279,0,1],[320,0,1],[320,122,1],[279,122,1]],'#984478');g.f([[279,72,1],[320,72,1],[320,122,1],[279,122,1]],'#30689c');g.v([[279,0],[279,120]],2,TINTA);pieza(g,[[281,41],[323,39],[323,120],[282,120]],'#ffe4b0',1.6);pieza(g,[[285,45],[320,43.4],[320,118.6],[285.6,118.6]],'#d87838',1.2);g.f([[286.6,88,1],[319,88,1],[319,116,1],[287,116,1]],'#a84838');g.f([[285.6,45.4,1],[320,44,1],[320,86,1],[285.6,86,1]],'#2c4c8c');for(const x of[297,308.6])g.v([[x,45],[x,86]],1.6,TINTA);g.e(290,92,1.7,1.7,TINTA);g.e(290,91.7,1.2,1.2,'#ffd45c');
    // lámparas colgadas del techo
    for(const[x,y,k]of[[196,20,.8],[258,20,.8],[112,2,1]]){g.v([[x,y-22],[x,y]],1,TINTA);pieza(g,[[x-3*k,y],[x+3*k,y],[x+8*k,y+6*k],[x-8*k,y+6*k]],'#2cae90',1.1);g.e(x,y+6.4*k,4*k,1.4*k,Aula.clara?'#fff6c0':'#8c84c0')}
    if(!m('pelota')){g.e(219,147,7,1.8,'#5c4c98');A.pelota(g,218,141,5.4)}
    Aula.noche(g,[[236,82,46,'#a0e8ff',.55]])},
  async alEntrar(j){if(!await Juego.expediente(j,'patio',11,'el patio','Fridel'))return;
    await j.decir('fridel','Hora: tarde. Lugar: patio. Las copias de acá las dejé abajo de la primera escalera. Hay un docente atrás de la puerta del hall y una pelota quieta, sin explicación.');
    await j.decir('rizo','Amén.');await j.decir('fridel','Y un testigo que solo dice eso.')},
  pista:async j=>j.yo(j.marca('patio.salvo')&&!j.marca('patio.kiosco')?'Lo mío está a salvo. Queda el kiosco: el candado pide la edad del Pingüino. Está en el glosario, en la contratapa de la Hechos 2.':j.tiene('pila')||j.tiene('tarjeta')?'La pila le sirve a Larry y la tarjeta a Bato. Las dos pasan por el conducto.':j.marca('patio.salvo')?'Lo mío está arriba y a salvo. Rizo sigue atrás de la puerta. Dijo «amén» en cuatro tonos distintos.':!j.marca('patio.paquete')?'El paquete está abajo de la primera escalera. Es el primer lugar donde mira cualquiera. Yo miré ahí primero.':!j.marca('patio.soga')?'Buscan en los rincones. Nadie busca arriba. ¿Qué cosa del patio sube con una soga?':'El paquete está atado a la soga del tablero, pero se viene abajo. Falta un contrapeso. Algo redondo y sin dueño. Y para hacer el nudo, luz.'),
  cosas:{
    rizo:{nombre:'Rizo, del otro lado',zona:[288,48,24,26],pie:[250,138],mirar:'Rizo, el cura, de catequesis. Va y viene atrás de la puerta, con las manos juntas. Aprobar su materia cuesta un peso, según la lista de precios que salió en Hechos.',
      hablar:async j=>{const n=j.cuenta('patio.rizo')%3;
        if(n===1){await j.yo('¿Puedo pasar?');await j.decir('rizo','Amén.');await j.yo('¿Eso es que sí?');await j.decir('rizo','Amén.');return j.yo('Se quedó quieto. Era que no.')}
        if(n===2){await j.yo('¿Usted leyó la Hechos?');await j.decir('rizo','Amén.');return j.yo('Tardó medio segundo más que las otras veces. Lo anoto subrayado.')}
        await j.yo('Diga cualquier palabra que no sea «amén».');await j.decir('rizo','…');await j.decir('rizo','Así sea.');return j.yo('Técnicamente, es la misma. Muy hábil.')},
      empujar:'No. Tiene respaldo.',agarrar:'No corresponde.',usar:'Para eso hay horario de confesión.'},
    porton:{nombre:'puerta del hall',zona:[282,42,38,76],pie:[250,138],salida:true,mirar:'La salida al hall. De día está siempre abierta. A la noche ponen esta puerta para que no entre nadie. Estamos todos adentro.'},
    pelota:{si:j=>!j.marca('patio.pelota'),nombre:'pelota',zona:[209,133,18,16],pie:[204,144],mirar:'Una pelota quieta, en el centro exacto del patio. Nadie la pateó. Nadie la frenó.',agarrar:async j=>{await j.yo('La levanto. Está tibia.');j.marcar('patio.pelota');j.dar('pelota');await j.yo('Dato para el expediente: hoy no hubo recreo.')},empujar:'Prefiero no alterar la escena.',usar:'Un tiro al aro haría ruido. Lo reservo.'},
    aro:{nombre:'aro',zona:[106,28,28,42],pie:[126,134],mirar:'El aro. Está a dos metros setenta. El reglamento dice tres con cinco. Lo demás lo explica el presupuesto.',con:{pelota:async j=>{await j.yo('Tiro. Pega en el borde. Vuelve sola a mis manos. El tablero queda temblando.');j.sonar('trueno');await Ronda.ruido(j)}}},
    kiosco:{nombre:'kiosco',zona:[196,44,54,54],pie:[222,133],mirar:j=>j.yo(j.marca('patio.kiosco')?'Abierto fuera de horario. La heladera quedó prendida.':'Cerrado con un candado de cuatro números. La heladera quedó prendida. Es la única que trabaja de noche, sin contar a Rizo.'),abrir:kiosco,usar:kiosco,hablar:'¿Hay alguien? …Contestó la heladera.',agarrar:async j=>j.marca('patio.kiosco')?j.yo('Ya saqué lo que servía. El resto lo tendríamos que pagar.'):j.yo('Hay un alfajor a once centímetros de la reja. Mi brazo entra diez.')},
    escaleraUno:{nombre:'escalera recta',zona:[0,48,66,72],pie:[92,140],mirar:'Sube derecho al primer piso, igual que la doble del hall. Son tres escaleras para llegar al mismo lugar. Nadie investigó por qué.',usar:'Subí nueve escalones y bajé nueve. El décimo cruje. Un docente escucha un crujido a cuarenta metros.',abrir:'La puerta de arriba está con llave. Lo averigüé la semana pasada, por otro expediente.'},
    taller:{nombre:'portón del taller',zona:[67,46,25,88],pie:[96,135],mirar:'El portón del taller. Adentro está Trobi, afuera está el patio y en el medio hay un candado.',abrir:'Cerrado con candado del lado de afuera. Trobi se pasó el año pidiendo la llave. El candado también es de su taller.',hablar:'¿Trobi? …Tres golpes de martillo. Puede ser que sí. Puede ser que esté martillando.',empujar:'Un portón de dos metros y medio contra uno solo. Ganó el portón.',usar:'Con esto cerrado, queda el conducto. Las cosas pasan. Las personas, según el talle.'},
    escaleraDos:{nombre:'escalera del fondo',zona:[152,18,42,100],pie:[180,133],mirar:['Tramo recto, descanso, y vuelve para el otro lado. Así hasta el segundo piso. Es un caracol dibujado con regla.','Más arriba iba el gimnasio del tercer piso. No lo terminaron porque se venía todo abajo. Se concluye que los gimnasios pesan más.'],usar:'En cada descanso uno queda mirando para el lado contrario. Subí dos y ya no sabía de quién me escapaba. Volví.',abrir:'Las escaleras no se abren. Lo dejo asentado.'},
    soga:{nombre:'soga del tablero',zona:[131,24,11,94],pie:[142,134],mirar:'Pasa por una roldana y sostiene el tablero. Con esto lo suben y lo bajan. Lo bajaron una vez, en 1994.',usar:'Tiene una punta suelta. Lo que se ata acá sube solo, siempre que haya algo que pese del otro lado.',con:{
      paquete:async j=>{j.marcar('patio.soga');j.quitar('paquete');j.sonar('tela');await j.yo('Lo ato a la soga. Sube. Baja solo. Falta un contrapeso.')},
      pelota:async j=>{if(!j.marca('patio.soga'))return j.yo('Una pelota atada a una soga. Le falta la otra mitad de la idea.');if(!await Ronda.hayLuz(j,'Un nudo así, a oscuras, se desata solo. Necesito luz un momento.'))return;j.sonar('tela');await Juego.salvar(j,'patio','La pelota baja. El paquete sube y queda atrás del tablero, donde no mira nadie.','Al aro le erran siempre. Es el lugar más seguro del colegio.');j.quitar('pelota');await j.decir('rizo','Amén.')}}},
    hueco:{nombre:'hueco de la escalera',zona:[45,112,26,32],pie:[92,138],agarrar:async j=>j.marca('patio.paquete')?j.yo('El hueco no me lo llevo. Ya revisé.'):Juego.sacarPaquete(j,'patio','Recuperado. Seguía abajo de la escalera. Yo también habría buscado ahí primero.'),mirar:async j=>j.yo(!j.marca('patio.paquete')?'El paquete está abajo de la escalera. Sobresale un cuarenta por ciento.':'Alguien escribió «11011010 estuvo acá». Es una huella. Le agrego un cero y ya es otra persona.'),usar:'Entro, pienso agachado y salgo. Pensé poco.'}
  }});
async function kiosco(j){if(j.marca('patio.kiosco'))return j.yo('Ya está abierto. No quedó nada más que sirva.');
  if(!await Tecnica.candado())return j.yo('Sin el número no abre. Tomo nota: «la edad del Pingüino».');
  j.marcar('patio.kiosco');j.dar('pila');j.dar('tarjeta');await j.yo('En la caja había dos cosas: una pila de nueve volts y una tarjeta Juan 23, dejada en garantía.');
  await j.yo('La pila es para Larry. La tarjeta, según la Hechos 2, abre armarios. Por el conducto pasan las dos.')}
Juego.revista('patio',2,{x:212,y:73,pie:[218,133],nombre:'una Hechos en la reja',mirar:'Una Hechos número 2, colgada en la reja del kiosco. Está en venta. En la contratapa dice «nos debes un peso».',hallar:'La descuelgo. Según la contratapa quedamos a mano.'});
Ronda.armar('patio',{puerta:'porton',oye:'Se escucha un «amén» bajito, muy cerca. Es Rizo, atrás de la puerta. No abro.',
  entrada:[268,132,-1],vidrio:[286,45,34,41],busto:40,abierta:g=>g.grad(286,45,34,73,['#141c40','#2c3a78']),luz:[271,82],pieLuz:[256,134],luzNombre:'llave de las lámparas',
  escondite:{nombre:'atrás del mostrador',zona:[197,98,52,21],pie:[222,133],mirar:'Atrás del mostrador del kiosco. Huele a tostado y a secreto.'},
  dibujaConducto:[252,100],conducto:{zona:[252,100,26,16],pie:[258,134],mirar:'Una rejilla en la pared. Los caños del colegio terminan acá. Los secretos también.'}});
}
