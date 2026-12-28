// El patio. Empieza acá Fridel. Rizo da vueltas del otro lado del portón.
{
const A=Arte,{azar}=Dibujo;
Juego.objeto('pelota',{nombre:'pelota',icono:p=>{p.o(12,12,8,8,'#d9722e');p.l(4,12,20,12,'#5a2a14');p.l(12,4,12,20,'#5a2a14');p.r(8,6,3,2,'#f2a86a')},mirar:'La pelota. Estaba quieta en el medio del patio, sin nadie. Pesa lo normal. Por ahora.',conNada:'No rebota contra eso. Hice tres pruebas.'});
Juego.sala('patio',{
  inicio:[130,138],piso:[20,126,262,150],ambiente:{musica:'calle',lluvia:0},
  penumbra:'rgba(8,12,40,.74)',
  fondo(g,j){const R=azar(31);g.grad(0,0,320,70,['#0a0f2c','#1c2654','#3a4480']);g.r(200,70,80,24,'#4a5488');for(let i=0;i<40;i++)g.p(R()*320,R()*40,R()<.3?'#fff':'#8d9ad0');g.o(232,18,9,9,'#f3ecc8');g.o(229,16,2,2,'#d9cfa6');
    // edificio de atrás y tercer piso sin terminar
    g.r(0,36,214,82,'#6f5e78');g.r(0,36,214,2,'#a08a98');for(let p=0;p<2;p++)for(let i=0;i<7;i++){const x=10+i*29,y=44+p*24;g.r(x,y,18,14,'#161c3c');g.r(x+9,y,1,14,'#6a6a90')}
    for(let i=0;i<8;i++)g.r(6+i*28,20,3,16,'#8a7a80');g.r(4,20,204,2,'#8a7a80');A.letras(g,'GIMNASIO',74,24,'#c9a24c');
    g.r(0,92,320,26,'#5d6a92');g.r(0,92,320,1,'#8b9cc0');
    // portón
    g.r(280,40,40,78,'#3c4662');g.r(284,44,34,74,'#2d5a4c');for(let i=0;i<6;i++)g.r(286+i*6,44,1,74,'#5fa58c');g.r(288,84,3,5,'#e6c45c');
    // aro
    g.r(62,56,2,64,'#c9ced8');g.r(50,42,28,20,'#e8e8ee');g.r(57,48,14,10,'#c0392f');g.r(59,50,10,6,'#e8e8ee');g.r(58,62,13,2,'#d9722e');for(let i=0;i<4;i++)g.l(59+i*3,64,61+i*2,71,'#dfe4f4');
    // cantina, bebedero, mástil y banco
    g.r(150,70,50,30,'#28304e');g.r(152,72,46,20,'#8a93a8');for(let y=0;y<7;y++)g.r(152,72+y*3,46,1,'#5c6484');g.r(148,92,54,4,'#c99a62');g.r(152,62,46,8,'#a8323a');A.letras(g,'CANTINA',155,64,'#ffe9b0');
    g.r(104,100,22,8,'#c9d6e0');g.r(107,108,16,14,'#93a4c8');g.r(112,95,2,5,'#8a93a8');
    g.r(226,20,2,100,'#dfe4ea');g.o(227,19,1,1,'#e8c65a');g.r(220,118,14,4,'#8a93a8');
    A.baldosas(g,118,160,'#6a5a5c','#8f7a74','#54484e');g.r(20,117,34,3,'#9a7448');g.r(24,120,3,8,'#4b5060');g.r(47,120,3,8,'#4b5060');if(!j.marca('patio.paquete'))Aula.paquete(g,28,120);if(j.marca('patio.soga')){const a=j.marca('patio.salvo');g.r(230,24,1,96,'#c9b98a');Aula.paquete(g,223,a?26:104);if(a){g.o(231,112,5,5,'#d9722e');g.l(226,112,236,112,'#5a2a14')}}
    g.x.save();g.x.globalAlpha=.5;g.l(40,158,120,120,'#e8d8a0');g.l(41,158,121,120,'#e8d8a0');g.x.restore();
    if(!j.marca('patio.pelota')){g.o(180,146,6,2,'#2a2230');g.o(180,141,5,5,'#d9722e');g.l(175,141,185,141,'#5a2a14');g.r(178,137,2,1,'#f2a86a')}
    Aula.noche(g,[[232,20,60,'#a8b8f0',.5],[175,84,60,'#ffcf80',.5]],'#9aa2d2')},
  async alEntrar(j){if(!await Juego.expediente(j,'patio',11,'el patio','Fridel'))return;
    await j.decir('fridel','Hora: tarde. Lugar: patio. Las copias de acá las dejé abajo del banco. Hay un docente atrás del portón y una pelota quieta, sin explicación.');
    await j.decir('rizo','Amén.');await j.decir('fridel','Y un testigo que solo dice eso.')},
  pista:async j=>j.yo(j.marca('patio.salvo')?'Lo mío está arriba y a salvo. Rizo sigue atrás del portón. Dijo «amén» en cuatro tonos distintos.':!j.marca('patio.paquete')?'El paquete está abajo del banco. Un banco es para sentarse. Tarde o temprano, alguien se sienta.':!j.marca('patio.soga')?'Buscan en los rincones. Nadie busca arriba. ¿Qué cosa del patio sube?':'El paquete está atado al mástil, pero se viene abajo. Falta un contrapeso. Algo redondo y sin dueño. Y para hacer el nudo, luz.'),
  cosas:{
    rizo:{nombre:'Rizo, del otro lado',zona:[288,48,24,26],pie:[250,138],mirar:'Rizo, el cura, de catequesis. Va y viene atrás del portón, con las manos juntas. Aprobar su materia cuesta un peso, según la lista de precios que salió en Hechos.',
      hablar:async j=>{const n=j.cuenta('patio.rizo')%3;
        if(n===1){await j.yo('¿Puedo pasar?');await j.decir('rizo','Amén.');await j.yo('¿Eso es que sí?');await j.decir('rizo','Amén.');return j.yo('Se quedó quieto. Era que no.')}
        if(n===2){await j.yo('¿Usted leyó la Hechos?');await j.decir('rizo','Amén.');return j.yo('Tardó medio segundo más que las otras veces. Lo anoto subrayado.')}
        await j.yo('Diga cualquier palabra que no sea «amén».');await j.decir('rizo','…');await j.decir('rizo','Así sea.');return j.yo('Técnicamente, es la misma. Muy hábil.')},
      empujar:'No. Tiene respaldo.',agarrar:'No corresponde.',usar:'Para eso hay horario de confesión.'},
    porton:{nombre:'portón',zona:[282,42,38,76],pie:[250,138],salida:true,mirar:'El portón que da al pasillo de preceptoría. Un docente y un pasillo. En ese orden.'},
    pelota:{si:j=>!j.marca('patio.pelota'),nombre:'pelota',zona:[172,134,16,14],pie:[166,144],mirar:'Una pelota quieta, en el centro exacto del patio. Nadie la pateó. Nadie la frenó.',agarrar:async j=>{await j.yo('La levanto. Está tibia.');j.marcar('patio.pelota');j.dar('pelota');await j.yo('Dato para el expediente: hoy no hubo recreo.')},empujar:'Prefiero no alterar la escena.',usar:'Un tiro al aro haría ruido. Lo reservo.'},
    aro:{nombre:'aro',zona:[48,40,32,32],pie:[66,132],mirar:'El aro. Está a dos metros setenta. El reglamento dice tres con cinco. Lo demás lo explica el presupuesto.',con:{pelota:async j=>{await j.yo('Tiro. Pega en el borde. Vuelve sola a mis manos. El tablero queda temblando.');j.sonar('trueno');await Ronda.ruido(j)}}},
    cantina:{nombre:'cantina',zona:[148,62,54,36],pie:[176,130],mirar:'Cerrada. Queda olor a tostado. Según el estudio, el olor es de 1996.',abrir:'La persiana tiene candado. El candado tiene cuatro números y un chicle.',hablar:'¿Hay alguien? …Contestó la heladera.'},
    bebedero:{nombre:'bebedero',zona:[103,94,24,28],pie:[114,132],mirar:'Funciona con la cuota de mantenimiento. No funciona.',usar:'Aprieto. Hace un ruido, piensa y no sale nada. Igual que en los orales.'},
    gimnasio:{nombre:'gimnasio del tercer piso',zona:[4,18,206,20],pie:[120,130],mirar:['El gimnasio del tercer piso. No lo terminaron porque se venía todo abajo. En su lugar hicieron dos aulas. Se concluye que los gimnasios pesan más.','Desde acá se ve una luz ahí arriba. En un gimnasio que no existe. Lo anoto y no lo miro más.'],usar:'Si alguien salta ahí, se termina el colegio.'},
    mastil:{nombre:'mástil',zona:[222,18,10,104],pie:[212,132],mirar:'La bandera sube a las siete y media, con todos formados. Cuándo baja es un misterio. La revista también lo pregunta.',usar:'Tiene una soga. Lo que se ata acá sube solo, siempre que haya algo que pese del otro lado.',con:{
      paquete:async j=>{j.marcar('patio.soga');j.quitar('paquete');j.sonar('tela');await j.yo('Lo ato a la soga. Sube. Baja solo. Falta un contrapeso.')},
      pelota:async j=>{if(!j.marca('patio.soga'))return j.yo('Una pelota atada a un mástil. Le falta la otra mitad de la idea.');if(!await Ronda.hayLuz(j,'Un nudo así, a oscuras, se desata solo. Necesito luz un momento.'))return;j.sonar('tela');await Juego.salvar(j,'patio','La pelota baja. El paquete sube y queda atrás de la bandera, donde no mira nadie.','Mañana, a las siete y media, hay que bajarlo antes de que canten Aurora.');j.quitar('pelota');await j.decir('rizo','Amén.')}}},
    banco:{nombre:'banco',zona:[20,112,34,16],pie:[62,136],agarrar:async j=>j.marca('patio.paquete')?j.yo('El banco no me lo llevo. Ya revisé.'):Juego.sacarPaquete(j,'patio','Recuperado. Seguía abajo del banco. Yo también habría buscado ahí primero.'),mirar:async j=>j.yo(!j.marca('patio.paquete')?'El paquete está abajo del banco. Sobresale un cuarenta por ciento.':'Alguien talló «11011010 estuvo acá». Es una huella. Le agrego un cero y ya es otra persona.'),usar:'Me siento a pensar. Pensé. Me paro.'}
  }});
Ronda.armar('patio',{puerta:'porton',oye:'Se escucha un «amén» bajito, muy cerca. Es Rizo, atrás del portón. No abro.',
  entrada:[268,132,-1],vidrio:[285,45,32,42],busto:40,abierta:g=>g.grad(284,44,34,74,['#141c40','#2c3a78']),luz:[271,82],pieLuz:[256,134],luzNombre:'llave del reflector',
  escondite:{nombre:'atrás del mostrador',zona:[148,96,54,22],pie:[176,130],mirar:'Atrás del mostrador de la cantina. Huele a tostado y a secreto.'},
  dibujaConducto:[238,98],conducto:{zona:[238,98,26,16],pie:[244,132],mirar:'Una rejilla en la pared. Los caños del colegio terminan acá. Los secretos también.'}});
}
