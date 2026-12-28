// El patio. Empieza acá Fridel. Rizo da vueltas del otro lado del portón.
{
const A=Arte,{azar}=Dibujo;
Juego.objeto('pelota',{nombre:'pelota',icono:p=>A.pelota(p,12,12,8.6),mirar:'La pelota. Estaba quieta en el medio del patio, sin nadie. Pesa lo normal. Por ahora.',conNada:'No rebota contra eso. Hice tres pruebas.'});
Juego.sala('patio',{
  inicio:[130,138],piso:[20,126,262,150],ambiente:{musica:'calle',lluvia:0},
  penumbra:'rgba(16,8,52,.7)',
  fondo(g,j){const {pieza,caja,TINTA}=A,m=k=>j.marca('patio.'+k),R=azar(31);
    g.r(0,0,320,122,'#2c2474');g.f([[0,24,1],[90,18],[200,30],[320,20,1],[320,122,1],[0,122,1]],'#44349c');g.f([[0,54,1],[180,56],[260,46],[320,54,1],[320,122,1],[0,122,1]],'#7044ac');for(let i=0;i<34;i++)g.e(R()*320,R()*46,.6,.6,R()<.4?'#fff6c8':'#a898f0');A.luna(g,250,18,9.4,'#5444b0');
    // edificio de atrás, con el tercer piso sin terminar
    for(let i=0;i<8;i++)g.v([[7+i*28,38],[8+i*27.4,19]],4,TINTA),g.v([[7+i*28,38],[8+i*27.4,19]],2.6,'#b87c90');pieza(g,[[2,17.4],[208,15.6],[208,19.6],[2,21.4]],'#d89ca0',1.2);Aula.cartel(g,96,28.4,'GIMNASIO','#ffd45c','#7c2c44');
    pieza(g,[[-3,37],[100,34.6],[213,37],[212,122],[-3,122]],'#c8647c',1.6);g.f([[0,38,1],[64,36,1],[40,80],[52,122,1],[0,122,1]],'#e88474');g.f([[176,37,1],[212,38,1],[211,122,1],[184,122,1]],'#984478');g.v([[-2,38.6],[100,36.4],[212,38.6]],1.2,'#ffb8a0');
    for(let p=0;p<2;p++)for(let i=0;i<7;i++){const x=10+i*29,y=44+p*23.4,k=Math.sin(i*2+p)*.9,l=p===0&&i===4;pieza(g,[[x-k,y],[x+18,y-k],[x+17.6,y+14],[x+.6,y+14]],l?'#ffd45c':'#2c2880',1.3);if(!l)g.poli([[x+9,y+.6],[x+14,y+.4],[x+8,y+13.4],[x+3,y+13.4]],'#4c50b0');g.v([[x+9,y],[x+9.2,y+14]],1,TINTA);g.v([[x-1.4,y+15.6],[x+19.4,y+15.2]],1.8,'#ffc0a8')}
    // paredón
    g.f([[0,93,1],[160,91],[320,93,1],[320,122,1],[0,122,1]],'#4c80d0');g.f([[214,92,1],[320,93,1],[320,122,1],[226,122,1]],'#3c60b0');g.v([[-2,93],[160,91],[322,93]],3.4,TINTA);g.v([[-2,92.6],[160,90.6],[322,92.6]],1.9,'#b8d8ff');
    A.damero(g,'#6c5ca8','#8474c0','#3c2c78');
    // cancha pintada
    g.x.globalAlpha=.6;g.v([[40,159],[80,138],[116,121]],2,'#ffe4b0');g.x.lineWidth=1.6;g.x.strokeStyle='#ffe4b0';g.x.beginPath();g.x.ellipse(181,144,34,9,0,0,7);g.x.stroke();g.x.globalAlpha=1;
    // portón
    pieza(g,[[279,41],[323,39],[323,120],[281,120]],'#5c4490',1.6);pieza(g,[[284,45],[320,43.4],[320,118.6],[285,118.6]],'#1f8c7c',1.3);for(let i=0;i<6;i++){g.v([[287.6+i*6,45.6],[288.4+i*5.9,118]],1.7,TINTA);g.v([[287.2+i*6,45.6],[288+i*5.9,118]],.9,'#5cd0b0')}caja(g,286.4,82,6,8,'#ffd45c',{s:'#d89838',i:.4,b:1});
    // aro
    g.v([[62.6,120],[63.4,90],[62.4,58]],4,TINTA);g.v([[62.6,120],[63.4,90],[62.4,58]],2.4,'#c8c0f0');pieza(g,[[48.6,42.6],[78.6,40.6],[77.4,61.6],[50.4,62.4]],'#fffae0',1.5);g.v([[57,57,1],[57,48.4,1],[70.6,47.6,1],[70.4,56.6,1],[57,57,1]],1.6,'#e8304c');for(let i=0;i<5;i++)g.v([[58+i*3.2,64],[60+i*2,73]],.8,'#f0ecff');g.v([[59,68],[70,68]],.7,'#f0ecff');g.v([[56.6,63.4],[72,63]],3,TINTA);g.v([[56.6,63.4],[72,63]],1.8,'#ff7c2c');
    // cantina
    pieza(g,[[149,70],[201,69],[200,100],[150,100]],'#3c2c78',1.4);pieza(g,[[152.4,72],[197.6,71.4],[197,92],[153,92]],'#b8b4e4',1.1);for(let y=0;y<6;y++)g.v([[153,75+y*3],[197,74.6+y*3]],1,'#7c74b8');caja(g,171,88,7,5,'#ffd45c',{i:.3,b:1});pieza(g,[[146,92.6],[204,92],[203,97],[147,97]],'#d87838',1.2);g.v([[148,93.8],[202,93.2]],.8,'#ffb070');
    for(let i=0;i<7;i++)g.f([[149+i*7.6,70,1],[156.6+i*7.6,70,1],[156.8+i*7.8,76,1],[152.6+i*7.8,78.6],[148.6+i*7.8,76,1]],i&1?'#fffae0':'#e8304c');pieza(g,[[150,60.4],[200.6,59.4],[201,70],[150,70.6]],'#e8304c',1.3);A.letras(g,'CANTINA',156,62.6,'#fff0b0','#7c1840');
    // bebedero
    pieza(g,[[108,107],[122,107],[120.6,121.6],[109.4,121.6]],'#8ca4d0',1.2);pieza(g,[[102.6,99.6],[127,98.8],[125,108],[104.6,108]],'#d0e0ff',1.3);g.poli([[118,99.6],[126.4,99.4],[124.6,107.4],[118,107.4]],'#8ca4d0');g.v([[113,99],[113,95],[116.4,94.6]],2.6,TINTA);g.v([[113,99],[113,95],[116.4,94.6]],1.2,'#c8c0f0');
    // mástil
    pieza(g,[[219,117],[235,117],[237,122.6],[217,122.6]],'#a89cd8',1.2);g.v([[227,118],[227.6,70],[226.8,19]],3.4,TINTA);g.v([[227,118],[227.6,70],[226.8,19]],2,'#e8e4ff');g.e(227,18,2.6,2.6,TINTA);g.e(227,18,1.9,1.9,'#ffd45c');
    // banco de plaza
    if(!m('paquete'))Aula.paquete(g,29,119);for(const x of[24,47])pieza(g,[[x,118],[x+4,118],[x+4.6,128],[x-.4,128]],'#5c3c88',1.1);pieza(g,[[18.6,113.6],[56,112.6],[55.6,117.4],[19,118]],'#d87838',1.3);g.v([[20,114.8],[54.6,113.8]],.9,'#ffb070');
    if(m('soga')){const a=m('salvo');g.v([[230.6,24],[231.4,70],[230.6,118]],.9,'#ffe4b0');Aula.paquete(g,223,a?26:104);if(a)A.pelota(g,231,112,5)}
    if(!m('pelota')){g.e(181,147,7,1.8,'#3c2c78');A.pelota(g,180,141,5.4)}
    Aula.noche(g,[[250,20,50,'#a8b8f0',.4],[175,84,60,'#ffcf80',.4]])},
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
