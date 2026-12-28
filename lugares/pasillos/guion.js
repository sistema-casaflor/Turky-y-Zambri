// Los pasillos: el primer piso (seis aulas y la preceptoría), el segundo (laboratorio y computación) y el del taller (cuatro aulas).
// Se llega desde el patio, por las dos escaleras o por el portón. Los docentes también caminan por acá: las puertas vigiladas no se pueden saltear.
// Las aulas cerradas son lugar libre para el que quiera escribirlas.
{
const A=Arte;
// cartel con el texto apretado a lo ancho w, centrado en x
const letrero=(g,x,y,w,t,c='#fffae0',tinta='#4c3880')=>{A.pieza(g,[[x-w/2,y+.8],[x+w/2,y-.8],[x+w/2,y+7.6],[x-w/2,y+8.8]],c,1.1);let n=0;for(const l of t)n+=l==='I'?4:6;g.x.save();g.x.translate(x-w/2+3,y+2.4);g.x.rotate(-1.4/w);g.x.scale((w-5)/n,.82);A.letras(g,t,0,0,tinta);g.x.restore()};
// puerta de aula, angosta, con su número
// las puertas y los vanos crecen para arriba, así nadie toca el dintel
const ALTO=1.2;
const aula=(g,x,w,c,s,n)=>{A.agrandar(g,x,1,ALTO,()=>{A.pieza(g,[[x-3,49.6],[x+w+3,48.4],[x+w+2,119],[x-2,119]],'#fff0cc',1.3);A.pieza(g,[[x,53],[x+w,52],[x+w-.4,118.4],[x+.4,118.4]],c,1.1);g.poli([[x+w-3,52.4],[x+w-.4,52.2],[x+w-.6,118],[x+w-3,118]],s);
  const v=[[x+3,57.4,1],[x+w-5,56.8,1],[x+w-5,73,1],[x+3.2,73.4,1]];A.pieza(g,v,'#2c4c8c',1);g.en(v,()=>g.poli([[x+w*.5,55],[x+w*.7,55],[x+w*.4,75],[x+w*.2,75]],'#4c7cbc'));g.poli([[x+3.6,81],[x+w-5,80.6],[x+w-5.4,111],[x+4,111]],s);g.e(x+w-4,86,1.5,1.5,A.TINTA);g.e(x+w-4,85.8,1,1,'#ffd45c');});
  if(n){g.x.save();g.x.translate(0,-15);A.pieza(g,[[x+w/2-5,40],[x+w/2+5,39.4],[x+w/2+5,47.4],[x+w/2-5,48]],'#fffae0',1);if(n==='4')g.v([[x+w/2+.6,46.4,1],[x+w/2+.6,41.4,1],[x+w/2-2.6,44.6,1],[x+w/2+2.6,44.4,1]],1.1,'#4c3880');else if(n==='5')g.v([[x+w/2+2,41.4,1],[x+w/2-1.6,41.6,1],[x+w/2-1.6,43.6,1],[x+w/2+1.4,43.8],[x+w/2+1.6,46],[x+w/2-2,46.4,1]],1.1,'#4c3880');else if(n==='6')g.v([[x+w/2+1.6,41.4,1],[x+w/2-1.4,43],[x+w/2-1.4,46],[x+w/2+1.4,46],[x+w/2+1.2,44],[x+w/2-1.2,44.2]],1.1,'#4c3880');else A.letras(g,n,x+w/2-(n==='1'?1.5:2.5),41.2,'#4c3880');g.x.restore()}};
// un vano oscuro con marco, para lo que hay adentro
const vano=(g,x,w,f)=>A.agrandar(g,x,1,ALTO,()=>{A.pieza(g,[[x-3,44],[x+w+3,42.6],[x+w+2,119],[x-2,119]],'#ffe4b0',1.5);const q=[[x,48,1],[x+w,47,1],[x+w-.6,118.4,1],[x+.6,118.4,1]];g.f(q,'#24185c');g.en(q,()=>f(g))});
// la escalera de los descansos, vista desde un piso
const caracol=(g,x)=>vano(g,x,28,g=>{const t=(a,b,c,d)=>{for(let i=0;i<5;i++){const X=a+(c-a)*i/5,Y=b+(d-b)*i/5;g.poli([[X,Y],[X+(c-a)/5,Y],[X+(c-a)/5,Y+7],[X,Y+9]],i&1?'#a86478':'#c87c8c');g.v([[X,Y],[X+(c-a)/5,Y]],.9,'#ffe0b8')}g.v([[a,b-9],[c,d-9]],2.4,A.TINTA);g.v([[a,b-9],[c,d-9]],1.2,'#ffb04c')};
  t(x+24,74,x+4,54);t(x+2,96,x+24,74);t(x+27,118,x+3,96);g.poli([[x-2,96],[x+5,96],[x+5,100],[x-2,100]],'#e8a880');g.poli([[x+22,74],[x+30,74],[x+30,78],[x+22,78]],'#e8a880')});
const tacho=(g,x,c,s)=>{A.pieza(g,[[x,99],[x+16,98.6],[x+14.6,122],[x+1.6,122]],c,1.3);g.poli([[x+11,99.4],[x+15.4,99.2],[x+14,121.4],[x+10.6,121.4]],s);A.pieza(g,[[x-1,96.6],[x+17,96],[x+17,100],[x-1,100.4]],c,1.2);g.f([[x+2,97,1],[x+4,92.6],[x+8,95],[x+11,91.6],[x+14,96.6,1]],'#fffae0')};
const subir=(...ops)=>async j=>{const[k]=await j.elegir([...ops.map(([id,t])=>[id,t]),['nada','Me quedo acá.']]);const o=ops.find(o=>o[0]===k);if(!o)return;j.sonar('paso');await j.irA(...o[2])};
const PATIO=['patio',545,138],PRIMERO=['primero',282,136,-1],SEGUNDO=['segundo',268,136,-1];
Juego.escaleraFondo={primero:subir(['patio','Bajar al patio.',PATIO],['segundo','Subir al segundo piso.',SEGUNDO]),segundo:subir(['primero','Bajar al primer piso.',PRIMERO],['patio','Bajar hasta el patio.',PATIO]),patio:subir(['primero','Subir al primer piso.',PRIMERO],['segundo','Subir hasta el segundo.',SEGUNDO])};

// ---------- primer piso ----------
Juego.sala('primero',{
  inicio:[60,136],piso:[20,126,300,150],ambiente:{musica:'biblioteca',lluvia:0},
  fondo(g,j){const {pieza,TINTA}=A;
    A.muro(g,{alto:['#f0b060','#ffc878','#c87c50','#7c4460'],bajo:['#58a078','#3c7c68'],zocalo:'#2c4460',filo:'#7cb8a0',lx:140});A.damero(g,'#a894c0','#c0b0d4','#544878');
    // la escalera recta, que baja al patio
    vano(g,4,24,g=>{for(let i=0;i<6;i++){g.poli([[4,70+i*9],[28-i*3.4,70+i*9],[28-i*3.4,79+i*9],[4,79+i*9]],i&1?'#7c4c74':'#94608c');g.v([[4,70+i*9],[28-i*3.4,70+i*9]],1,'#ffe0b8')}g.v([[28,62],[8,116]],2.6,TINTA);g.v([[28,62],[8,116]],1.3,'#ffb04c')});
    [[38,'#e8604c','#b04040','1'],[64,'#3c8cdc','#2c64a8','2'],[90,'#2cae90','#1f8070','3'],[168,'#b478d8','#8450ac','4'],[194,'#ff9a3c','#c86c34','5'],[220,'#e8604c','#b04040','6']].forEach(([x,c,s,n])=>aula(g,x,19,c,s,n));
    // la escalera grande, la que viene del hall
    A.agrandar(g,140,1,ALTO,()=>{pieza(g,[[118,43],[161,42],[161,119],[118,119]],'#ffe4b0',1.5);const q=[[121.6,47,1],[157.4,46,1],[157.4,118.4,1],[121.6,118.4,1]];g.f(q,'#24185c');g.en(q,()=>{g.f([[121,46,1],[158,46,1],[158,70],[140,64],[121,72]],'#3c2c88');for(let i=0;i<5;i++)g.poli([[124+i*2,92+i*6],[155-i*2,92+i*6],[155-i*2,98+i*6],[124+i*2,98+i*6]],i&1?'#7c4c74':'#94608c')});});
    for(let i=0;i<8;i++)g.v([[123+i*4.8,92],[123+i*4.8,117]],1.8,'#a83c40');g.v([[119,91],[160,90.4]],4.4,TINTA);g.v([[119,91],[160,90.4]],2.8,'#d8604c');g.v([[119,90.2],[160,89.6]],.8,'#ffa080');
    aula(g,258,22,'#d87838','#a84838');letrero(g,269,22,34,'PRECEPTORIA','#ffd45c','#7c2c44');caracol(g,289);tacho(g,101,'#5c90dc','#3c64a8');
    Aula.noche(g,[[140,60,50,'#ffe0a0',.35]])},
  async alEntrar(j){if(j.marca('primero.visto'))return;j.marcar('primero.visto');await j.yo('El primer piso. Seis aulas, y al fondo la preceptoría. De noche parecen más.');await j.decir('joan','¿Quién dejó este colegio tan alto?');await j.yo('Joan anda por la escalera grande. En puntas de pie.')},
  pista:async j=>j.yo('Las aulas están cerradas. La escalera del fondo llega hasta el segundo piso, y la recta baja al patio. Por la grande, no: está Joan.'),
  cosas:{
    recta:{nombre:'escalera al patio',zona:[2,29,28,89],pie:[28,132],salida:true,mirar:'La escalera recta. Baja al patio sin dar una sola vuelta. Es la más sincera de las tres.',abrir:bajar,usar:bajar},
    aula1:{nombre:'aula 1',zona:[36,25,23,93],pie:[48,132],mirar:'Primero primera. En la puerta dice «silencio». Es la única que hace caso.',abrir:'Cerrada. Adentro hay treinta sillas arriba de treinta bancos. Es la hora en que descansan.'},
    aula2:{nombre:'aula 2',zona:[62,25,23,93],pie:[74,132],mirar:'Por el vidrio se ve el pizarrón. Quedó escrito «para el lunes». No dice cuál.',abrir:'Cerrada. El picaporte gira, pero de compromiso.'},
    aula3:{nombre:'aula 3',zona:[88,25,23,70],pie:[98,132],mirar:'Alguien dejó un mapa colgado. Es de Grecia. Tiene un cuatro.',abrir:'Cerrada. Los mapas también se cuidan.'},
    central:{nombre:'escalera al hall',zona:[118,28,43,90],pie:[140,132],salida:true,mirar:'La escalera grande. Abajo se parte en dos y termina en el hall. Es la entrada elegante. Por eso no sirve para salir.'},
    aula4:{nombre:'aula 4',zona:[166,25,23,93],pie:[178,132],mirar:'El aula cuatro. En el reloj de adentro son las cinco. En el de afuera, menos veinte. Hay que cruzar la puerta con cuidado.',abrir:'Cerrada. Mejor. No quiero saber a qué hora llegaría.'},
    aula5:{nombre:'aula 5',zona:[192,25,23,93],pie:[204,132],mirar:'Acá da filosofía Tuky. En el pizarrón hay una flecha que va para la derecha, y otra que la corrige.',abrir:'Cerrada. Desde adentro no se escucha nada. Durante las clases, tampoco.'},
    aula6:{nombre:'aula 6',zona:[218,25,23,93],pie:[230,132],mirar:'Sexto B. Nuestra aula. De noche es una más. De día se la escucha desde la planta baja.',abrir:'Cerrada. Primera vez en seis años que quiero entrar y no me dejan.'},
    preceptoria:{nombre:'preceptoría',zona:[254,21,30,97],pie:[256,132],salida:true,mirar:'La preceptoría, al fondo de todo. Para llegar tarde hay que caminar bastante.',abrir:async j=>{j.sonar('agarrar');if(j.quien==='cieri')return j.yo('Es mi puerta, del lado de afuera. Está igual de cerrada.');await j.yo('Golpeo dos veces.');if(!j.esta('cieri','preceptoria'))return j.yo('No contesta nadie. O contesta muy bajito.');await j.decir('cieri','Ventanilla cerrada. Vuelva el lunes, con estampillado.');await j.yo('Es Lean. Está bien.')},hablar:'Permiso. …Me salió solo. Son años.'},
    fondo:{nombre:'escalera del fondo',zona:[288,29,30,89],pie:[290,134],salida:true,mirar:'La de los descansos. Para abajo, el patio. Para arriba, el segundo piso.',abrir:Juego.escaleraFondo.primero,usar:Juego.escaleraFondo.primero}
  }});
async function bajar(j){j.sonar('paso');await j.irA('patio',112,140)}
Ronda.armar('primero',{puerta:'central',oye:'Se escucha a Joan contar escalones. Los cobra por separado. Si bajo, me lo cruzo.',
  entrada:[140,130,1],vidrio:[122,33,35,57],busto:40,luz:[247,78],pieLuz:[246,132],luzNombre:'luz del pasillo',
  escondite:{nombre:'atrás del tacho',zona:[100,92,18,30],pie:[116,134],mirar:'Un tacho grande. Dice «papel». Atrás entra uno, si se lo toma en serio.'},
  dibujaConducto:[127,7],conducto:{zona:[127,7,26,16],pie:[140,130]}});

// ---------- segundo piso ----------
const salio=j=>j.marca('laboratorio.salio');
Juego.sala('segundo',{
  inicio:[230,136],piso:[20,126,300,150],ambiente:{musica:'biblioteca',lluvia:0},
  brillos:()=>[[126,60,38,'#8fa4ff',.4,1,6]],
  fondo(g,j){const {pieza,caja,TINTA}=A;
    A.muro(g,{alto:['#b484d8','#cca0ec','#8458b0','#4c347c'],bajo:['#4c80b8','#386090'],zocalo:'#2c2c68',filo:'#84a8e0',lx:120});A.damero(g,'#8c9cc0','#a8b8d4','#444c80');
    // el pasillo que dobla
    vano(g,5,30,g=>{g.poli([[4,46],[36,46],[28,60],[12,60]],'#4c3c98');g.poli([[12,60],[28,60],[28,104],[12,104]],'#3c3088');g.poli([[12,104],[28,104],[36,119],[4,119]],'#5c4ca0')});
    Aula.puerta(g,60,false);letrero(g,73,13,54,'LABORATORIO','#c4ffd0','#1c5c54');Aula.ventana(g,108,34,36,38);Aula.puerta(g,162,false);letrero(g,175,13,54,'COMPUTACION','#d0e4ff','#343c80');
    // matafuegos
    g.v([[199,88],[203,84],[205,90]],1.6,TINTA);pieza(g,[[195,90],[203,89.6],[203.4,112],[194.6,112.4]],'#e8304c',1.3,false);g.v([[197,92],[197,110]],1.2,'#ff8c98');g.r(196,97,6,5,'#fffae0');
    // la escalera al tercer piso, clausurada por la obra
    vano(g,212,34,g=>{for(let i=0;i<7;i++){g.poli([[212+i*3,110-i*9],[248,110-i*9],[248,119-i*9],[212+i*3,119-i*9]],i&1?'#7c6c90':'#9484a8');g.v([[212+i*3,110-i*9],[248,110-i*9]],.9,'#d8c8e8')}});
    for(const[a,b,c,d]of[[207,66,251,82],[207,100,251,88]]){g.v([[a,b],[c,d]],8,TINTA);g.v([[a,b],[c,d]],6.4,'#e89848');g.v([[a+2,b-1.6],[c-2,d-1.6]],.8,'#ffd080');for(const k of[.06,.94])g.e(a+(c-a)*k,b+(d-b)*k,.8,.8,TINTA)}letrero(g,229,48,34,'OBRA 1996','#ffd45c','#4c2468');
    caracol(g,284);
    Aula.noche(g,[[126,56,44,'#a8b8f0',.4]])},
  async alEntrar(j){if(j.marca('segundo.visto'))return;j.marcar('segundo.visto');await j.yo('Segundo piso. Laboratorio y computación. Acá arriba vive todo lo que se enchufa.');
    if(j.marca('laboratorio.libre')){await j.decir('elisa','¡Voy a mirar para el otro lado un rato largo!');return}
    await j.decir('ferrando','Ocho, nueve, diez… En binario serían más.');await j.yo('Ferrando y Zambri comparten el pasillo. No se cruzaron todavía. Ferrando dobla mal.')},
  pista:async j=>j.yo(j.marca('laboratorio.libre')?(salio(j)?'El laboratorio quedó sin custodia. En la otra puerta está Zambri, que mira para otro lado con mucho esfuerzo.':'Ferrando se fue. Falta que salga Larry.'):'Las dos puertas tienen custodia. Lo de adentro lo resuelven los de adentro. A Ferrando lo mueve una sola cosa: su nombre, a los gritos.'),
  cosas:{
    vuelta:{nombre:'pasillo que dobla',zona:[4,31,32,87],pie:[44,134],mirar:'El pasillo dobla y sigue. Por ahí van y vienen los que vigilan.',usar:'Dobla justo por donde viene alguien. Paso.'},
    laboratorio:{nombre:'laboratorio',zona:[54,13,38,105],pie:[74,132],salida:true,mirar:'El laboratorio de electrónica. Por el vidrio titila algo verde. Es el osciloscopio, que trabaja solo.',
      abrir:async j=>{if(!j.marca('laboratorio.libre'))return j.yo('Se escucha contar del otro lado. Va por once mil. Con Ferrando ahí, no.');if(!salio(j))return j.yo(j.esta('larralde','laboratorio')?'Ferrando se fue, pero Larry trabó la puerta. Dice que falta recuperar una revista. Es un profesional.':'Está cerrada.');j.sonar('puerta');await j.irA('laboratorio',258,134,-1)}},
    computacion:{nombre:'computación',zona:[156,13,38,105],pie:[176,132],salida:true,mirar:'El aula de computación. Hay un cartel: «No comer sobre los teclados». Alguien lo escribió con las teclas que andaban: «No comr sobr los tclados».'},
    ventana:{nombre:'ventana',zona:[105,30,42,48],pie:[126,130],mirar:'La luna. Desde el segundo piso se la ve igual. Dos pisos no alcanzan.'},
    obra:{nombre:'escalera al tercer piso',zona:[208,31,42,87],pie:[230,132],mirar:'Sube al tercer piso, el que se cae. La cerraron con dos tablas y una fecha. La fecha ya pasó.',abrir:'Las tablas no ceden. Es lo mejor construido de toda la obra.',usar:'Si subo por acá, llego al tercer piso. Si el tercer piso baja, llega antes él.',hablar:async j=>{if(j.quien==='marquevichi'||!j.esta('marquevichi','tercero'))return j.yo('Contestó un cascote.');await j.yo('¡Pablo! ¿Seguís ahí?');await j.decir('marquevichi','¡Yo sí! ¡El piso, más o menos!')}},
    fondo:{nombre:'escalera del fondo',zona:[283,29,30,89],pie:[284,134],salida:true,mirar:'Hasta acá llega. Dos pisos, cuatro descansos. Descansa más que nosotros.',abrir:Juego.escaleraFondo.segundo,usar:Juego.escaleraFondo.segundo}
  }});
Ronda.armar('segundo',{puerta:'computacion',oye:'Alguien da vuelta una página, muy fuerte. Es Zambri, al lado de la puerta. Me está dando tiempo para que lo piense.',docentes:['elisa'],
  entrada:[52,131,1],vidrio:[6,34,28,83],busto:60,luz:[262,78],pieLuz:[262,132],luzNombre:'luz del pasillo',
  escondite:{nombre:'atrás del matafuegos',zona:[193,83,13,31],pie:[200,134],mirar:'Un matafuegos mide sesenta centímetros. Yo, un poco más. Pero es de noche y estoy desesperado.'},
  dibujaConducto:[113,8],conducto:{zona:[113,8,26,16],pie:[126,130]}});

// ---------- el pasillo del taller ----------
const doble=(g,x,c,s,t)=>{aula(g,x,30,c,s);letrero(g,x+15,21,50,t,'#ffd45c','#4c2468')};
Juego.sala('talleres',{
  inicio:[48,136],piso:[20,126,270,150],ambiente:{musica:'calle',lluvia:0},
  fondo(g,j){const {pieza,TINTA}=A;
    A.muro(g,{alto:['#b8b468','#d4cc80','#88905c','#505c58'],bajo:['#c86c4c','#984c48'],zocalo:'#3c2c50',filo:'#e8a080',lx:150});A.piedra(g,'#8c84a4','#a09ab8','#544c7c');
    // el portón, visto de adentro
    A.agrandar(g,19,1,ALTO,()=>{pieza(g,[[2,40],[36,38.6],[35,119],[3,119]],'#5c4490',1.5);pieza(g,[[5,43.6],[32.6,42.4],[32,118.4],[5.6,118.4]],'#1f8c7c',1.2);for(let i=0;i<5;i++){g.v([[10+i*5,44],[10+i*5,118]],1.4,'#156058');g.v([[8.6+i*5,44],[8.6+i*5,118]],.8,'#5cd0b0')}g.v([[19,43],[19,118]],1.5,TINTA);g.e(22,82,1.5,2,'#ffd45c');});
    doble(g,50,'#d87838','#a04c30','CARPINTERIA');doble(g,107,'#8ca4d0','#6078b0','HOJALATERIA');doble(g,164,'#ffc02c','#d08a24','ELECTRICIDAD');doble(g,221,'#e8604c','#a83c40','SOLDADURA');
    // un dibujito en cada puerta: serrucho, chapa, rayo y llama
    A.agrandar(g,0,1,ALTO,()=>{g.f([[57,99,1],[72,93,1],[73,97,1],[58,104,1]],'#fffae0');g.v([[56,102],[53.6,104.6]],3,'#ffd45c');pieza(g,[[113,92],[126,90],[128,100],[115,103]],'#e8f0ff',1);g.v([[114,97],[127,95]],.8,'#8ca4d0');g.f([[181,88,1],[172,98,1],[178,98,1],[174,107,1],[185,95,1],[179,95,1],[184,88,1]],'#4c2468');g.f([[235,88,1],[241,96],[239,104],[235,106],[230.6,104],[229.6,97]],'#ffd45c');g.f([[235,95,1],[238,100],[235,105],[232,100]],'#fffae0');});
    // chapas apoyadas, y el fondo por donde camina Tuky
    pieza(g,[[262,88],[275,84],[279,121],[262,121]],'#8ca4d0',1.2);pieza(g,[[265,93],[280,90],[283,122],[266,122]],'#acc4e8',1.2);g.v([[268,97],[278,95]],.9,'#fff');
    vano(g,289,28,g=>{g.poli([[288,46],[318,46],[312,58],[294,58]],'#4c3c98');g.poli([[294,58],[312,58],[312,104],[294,104]],'#3c3088');g.poli([[294,104],[312,104],[318,119],[288,119]],'#5c4ca0')});
    Aula.noche(g,[[150,60,60,'#ffe0a0',.4]])},
  async alEntrar(j){if(j.marca('talleres.visto'))return;j.marcar('talleres.visto');await j.yo('El pasillo del taller. Cuatro puertas: carpintería, hojalatería, electricidad y soldadura. Cuatro formas de perder un dedo.');await j.decir('tuky','Existe el taller. Luego, existe el tallerista. ¿O es al revés?');await j.yo('Tuky. Discute con las paredes, y va empatando.')},
  pista:async j=>j.yo('En carpintería está Trobi, con Tuky en la puerta. Las otras tres están cerradas. El portón vuelve al patio.'),
  cosas:{
    porton:{nombre:'portón al patio',zona:[2,24,34,94],pie:[44,134],salida:true,mirar:'El portón, del lado de adentro. El candado era de adorno. En el taller lo saben todos.',abrir:salir,usar:salir},
    carpinteria:{nombre:'carpintería',zona:[46,21,38,97],pie:[66,132],salida:true,mirar:'Carpintería. Huele a pino y a cola vinílica. Ahí adentro está Trobi.',hablar:async j=>{if(j.quien==='torriani'||!j.esta('torriani','taller'))return j.yo('No contesta nadie. Contesta una viruta.');await j.yo('Trobi, ¿estás?');await j.decir('torriani','No. Estoy trabajando.')}},
    hojalateria:{nombre:'hojalatería',zona:[103,21,38,97],pie:[123,132],mirar:'Hojalatería. Acá se hizo un embudo por alumno. En el colegio hay más embudos que cosas para embudar.',abrir:'Cerrada. La cerradura la hicimos nosotros, en segundo. Por eso no abre.'},
    electricidad:{nombre:'electricidad',zona:[160,21,38,97],pie:[180,132],mirar:'Electricidad. En la puerta hay un rayo pintado, y abajo dice «es en serio».',abrir:'Cerrada. El picaporte hace cosquillas. Lo suelto.'},
    soldadura:{nombre:'soldadura',zona:[217,21,38,97],pie:[237,132],mirar:'Soldadura. No hay que mirar la luz sin máscara. Ahora no hay luz, así que miro tranquilo.',abrir:'Cerrada. Alguien soldó la cerradura. Un trabajo prolijo. Un diez.'},
    vuelta:{nombre:'fondo del pasillo',zona:[288,31,30,87],pie:[266,136],mirar:'El pasillo sigue. Tuky va, vuelve y se saluda.',usar:'Por ahí anda Tuky. Si me ve, me explica por qué me vio.'}
  }});
async function salir(j){j.sonar('puerta');await j.irA('patio',266,136)}
Ronda.armar('talleres',{puerta:'carpinteria',oye:'Tuky vuelve cada dos minutos a esta puerta. Dice que es la dos. Si abro, me lo cruzo.',
  entrada:[262,131,-1],vidrio:[290,34,26,83],busto:60,luz:[208,78],pieLuz:[208,132],luzNombre:'luz del pasillo',
  escondite:{nombre:'atrás de las chapas',zona:[261,84,22,38],pie:[262,134],mirar:'Unas chapas apoyadas en la pared. Si no respiro, no hacen ruido. Si respiro, truena.'},
  dibujaConducto:[138,2],conducto:{zona:[138,2,26,16],pie:[152,130]}});
}
