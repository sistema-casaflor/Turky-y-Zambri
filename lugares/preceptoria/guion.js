// La preceptoría. Empieza acá Cieri. Joan, el director, da vueltas del otro lado de la puerta.
{
const A=Arte;
const sellar=async j=>{if(j.marca('preceptoria.sellado'))return j.yo('Ya tiene un sello. Con dos parecería falso.');j.marcar('preceptoria.sellado');j.sonar('agarrar');await j.yo('Pum. «LLEGÓ TARDE». Ya no es una revista: es un trámite.')};
Juego.objeto('sello',{nombre:'sello de llegada tarde',icono:p=>{A.pieza(p,[[3,14.6],[21,14],[21,18],[3,18.4]],'#a84838',1.5);A.pieza(p,[[4,18.4],[20,18],[20,21],[4,21.4]],'#e8304c',1.3);p.v([[12,14],[12,8]],5.6,A.TINTA);p.v([[12,14],[12,8]],3.8,'#d87838');p.e(12,6,5,4.4,A.TINTA);p.e(12,5.8,4,3.4,'#ff9850');p.e(10.6,4.6,1.2,.9,'#ffe0b0')},mirar:'El sello que dice «LLEGÓ TARDE». Con esto en la mano, el que decide qué hora es soy yo.',con:{paquete:j=>sellar(j)},conNada:'Lo sello. No cambia nada, pero ahora llegó tarde.'});
Juego.sala('preceptoria',{
  inicio:[140,136],piso:[20,126,262,150],ambiente:{musica:'biblioteca',lluvia:0},
  fondo(g,j){const {pieza,caja,TINTA}=A,m=k=>j.marca('preceptoria.'+k);
    A.muro(g,{alto:['#f08c78','#ffac8c','#cc6478','#8c4068'],bajo:['#7c60c0','#5c44a0'],zocalo:'#3c2870',lx:190});A.damero(g,'#6c8cc0','#8cacd8','#3c4890');
    Aula.puerta(g,284,false);
    // vidrio de la pecera
    const v=[[17,28,1],[85,25.6,1],[84,78,1],[18.6,80,1]];g.v([...v,v[0]],7.4,TINTA);g.v([...v,v[0]],5.4,'#ffe4b0');g.f(v,'#3c78b8');g.en(v,()=>{g.f([[10,58],[50,54],[90,58],[90,86],[10,86]],'#5c98d0');g.poli([[28,20],[41,20],[24,84],[11,84]],'#84c0f0');g.poli([[45,20],[49,20],[32,84],[28,84]],'#84c0f0');g.poli([[70,20],[80,20],[63,84],[53,84]],'#84c0f0')});g.v([[51,27],[51.4,79]],4.4,TINTA);g.v([[51,27],[51.4,79]],2.8,'#ffe4b0');
    // reloj trabado
    g.e(112,30.6,12,12.4,TINTA);g.e(112,30,11,11.4,'#d06c40');g.e(112,30,8.4,8.8,'#fffae0');for(let i=0;i<12;i++)g.e(112+Math.sin(i*.5236)*6.8,30-Math.cos(i*.5236)*7.2,i%3?.4:.8,i%3?.4:.8,TINTA);g.v([[112,30],[111,25.4]],1.7,TINTA);g.v([[112,30],[106,33.6]],1.2,TINTA);g.v([[111,34],[113.6,24.6]],.7,'#e8304c');g.e(112,30,1.1,1.1,'#e8304c');
    // archivo, con la caja de tizas arriba
    caja(g,134,56,34,62,'#8ca4d0',{s:'#6478b0',l:'#d0e0ff',i:2});for(let i=0;i<4;i++){caja(g,136.4,59.4+i*14.6,28,11.6,'#acc4e8',{s:'#7c90c4',i:.6,b:1.1});pieza(g,[[146,62.6+i*14.6],[154,62.4+i*14.6],[153.6,64.6+i*14.6],[146.4,64.8+i*14.6]],'#4c3880',.8);}pieza(g,[[138,60.8],[144,60.4],[144,64.6],[138,65]],'#fffae0',.8);
    for(let i=0;i<5;i++)g.v([[142.6+i*3,49],[142.4+i*3,52]],1.9,['#fff','#ff9cb4','#fff','#a4e0ff','#ffe070'][i]);caja(g,139.6,50.6,17,6,'#ffd45c',{s:'#d89838',i:.6,b:1.1});
    // escritorio con teléfono, sello y papeles
    Aula.mesa(g,178,95,76,19,'#c85c4c','#6c2850');g.f([[183,95,1],[185,90],[196,89.6],[199.6,94.6,1]],TINTA);g.f([[184.4,94.2,1],[186,90.8],[195.4,90.6],[198.4,94,1]],'#e8304c');g.v([[183.6,88.6],[191,86.6],[199,88]],3.6,TINTA);g.v([[183.6,88.6],[191,86.6],[199,88]],2.2,'#ff6070');g.e(191,92.2,1.9,1.5,'#fffae0');
    A.papel(g,225,90.6,20,3.6,'#fffae0',-.02,0);A.papel(g,227,88,17,3.4,'#ffe8a8',.03,0);if(!m('sello')){pieza(g,[[206.6,91],[217.6,91],[217,94.6],[207,94.6]],'#e8304c',1);g.v([[212,90.6],[212,87]],2.8,TINTA);g.v([[212,90.6],[212,87]],1.7,'#a84838');g.e(212,85.4,2.7,2.4,TINTA);g.e(212,85.2,2,1.8,'#d87838')}
    // botón del timbre y reglamento
    caja(g,207,46,17,19,'#ffd45c',{s:'#d89838',i:.8});g.e(215.6,55,5,5,TINTA);g.e(215.6,54.6,4,4,'#e8304c');g.e(214.4,53.2,1.3,1,'#ffb0b0');Aula.cartel(g,215.6,71,'RIN');
    A.papel(g,236,41,33,29,'#fffae0',-.03,0);g.poli([[236,41],[269,40],[269,44],[236,45]],'#e8304c');for(let i=0;i<7;i++)g.v([[239,48.4+i*3],[264-(i*7)%9,47.6+i*3]],.9,'#7c6ca0');
    if(!m('teclado')){pieza(g,[[53,107],[90,104.6],[93,114],[54.6,116.6]],'#e8dcb8',1.4);for(let y=0;y<3;y++)for(let x=0;x<10;x++)g.r(56.4+x*3.4,108+y*2.5-x*.22,2.4,1.5,(x+y*3)%6?'#fffdf2':'#a898d8');pieza(g,[[70,113],[82,112.2],[82.6,118],[70.4,119]],'#ffd45c',.8)}
    Aula.noche(g,[[196,70,80,'#ffe0a0',.5]])},
  async alEntrar(j){if(!await Juego.expediente(j,'preceptoria',12,'la preceptoría','Cieri'))return;
    await j.decir('cieri','Las copias de acá las dejé adentro de mi propio legajo. Es el último lugar donde buscarían. También es el más gordo del cajón.');
    await j.decir('joan','¿Quién dejó este pasillo tan largo?')},
  pista:async j=>j.yo(j.marca('preceptoria.salvo')?'Lo mío ya es un trámite. Por el conducto puedo preguntar quién necesita una mano.':!j.marca('preceptoria.paquete')?(j.marca('preceptoria.fichero')?'Mi número de serie está en la tapa de la Hechos 2, abajo: 11011010. Son ocho cifras y ocho llaves.':'El paquete está en el archivo, adentro de mi legajo. Joan revisa legajos cuando está nervioso.'):!j.marca('preceptoria.sellado')?(j.tiene('sello')?'Tengo un paquete y tengo un sello. Un papel con sello deja de ser un papel.':'Acá nadie toca lo que tiene un sello. El sello está en el escritorio.'):'Ya está sellado. Ahora se archiva en «trámites pendientes». Para leer las etiquetas hace falta luz.'),
  cosas:{
    joan:{nombre:'Joan, del otro lado',zona:[288,53,18,22],pie:[262,136],mirar:'Joan, el director. Traje oscuro, paso corto. En la revista le dicen el Pingüino, con respeto.',
      hablar:async j=>{if(j.cuenta('preceptoria.joan')%2){await j.yo('(con voz de padre) Vengo por la cuota.');await j.decir('joan','Pase por ventanilla.');await j.yo('¿Y la ventanilla?');return j.decir('joan','Se paga aparte.')}
        await j.yo('(con voz de padre) ¿Qué mantiene la cuota de mantenimiento?');await j.decir('joan','Se mantiene.');return j.yo('La revista lo preguntó durante tres números. Es la primera respuesta oficial.')},
      empujar:'Me costaría quince faltas. Y la reincorporación, cien pesos.',agarrar:'No.',usar:'Consta que no se puede.'},
    puerta:{nombre:'puerta de la preceptoría',zona:[284,46,32,72],pie:[258,136],salida:true,mirar:'La puerta por la que se entra tarde. Salir temprano requiere autorización, firma y un pariente.'},
    timbre:{nombre:'botón del timbre',zona:[206,44,20,24],pie:[216,130],mirar:'El botón del timbre. Si lo toco, sale todo el colegio al recreo. Son las doce de la noche: saldrían ellos.',usar:rin,empujar:rin,agarrar:'Está atornillado. Con un solo tornillo. Ya voy a averiguar quién cobró los otros tres.'},
    reloj:{nombre:'reloj trabado',zona:[100,18,24,24],pie:[112,130],mirar:'Las doce menos veinte, desde marzo. Está trabado. El segundero avanza uno y retrocede uno. Me hace acordar a cierto gráfico.',usar:'Para adelante no gira. Para atrás, un poco. Qué irresponsabilidad temporal.'},
    archivo:{nombre:'archivo',zona:[134,58,34,60],pie:[150,130],mirar:'Legajos. Nombre, domicilio, deuda. La deuda está en negrita, subrayada y centrada.',con:{paquete:async j=>{if(!j.marca('preceptoria.sellado'))return j.yo('¿Otra vez en el cajón, sin ningún sello? Es lo primero que revisan.');if(!await Ronda.hayLuz(j,'Cuarenta cajones y ninguna etiqueta se lee con linterna. Archivar mal también deja huellas. Necesito luz.'))return;await Juego.salvar(j,'preceptoria','Archivado en «trámites pendientes». El más viejo es de 1971.','Con sello, nadie lo abre hasta marzo. Marzo de otro año.')}},abrir:async j=>{if(!j.marca('preceptoria.paquete'))return legajo(j);if(j.cuenta('preceptoria.archivo')%2)return j.yo('Libreta de 1996: cinco pesos. Libreta de 1997: ocho. Adentro dice «1996». La mejora fue de diseño.');return j.yo('Mi legajo. No figura el nombre: figura 11011010. Ahora entiendo por qué nunca me saludan.')},agarrar:async j=>j.marca('preceptoria.paquete')?j.yo('Es información reservada. Ya salió en el número 2.'):legajo(j)},
    tizas:{nombre:'caja de tizas',zona:[139,46,18,11],pie:[150,130],mirar:'Tizas secuestradas en la guerra del 94. Nos cobraron cincuenta centavos a cada uno para reponerlas. Las tenían acá.',agarrar:'Son nuestras. Pero si faltan, las pagamos de nuevo.'},
    sello:{si:j=>!j.marca('preceptoria.sello'),nombre:'sello',zona:[206,84,12,10],pie:[212,132],mirar:'El sello de llegada tarde. Mucho poder en muy poca goma.',agarrar:async j=>{j.marcar('preceptoria.sello');j.dar('sello');await j.yo('Queda secuestrado. Para que aprendan.')}},
    teclado:{si:j=>!j.marca('preceptoria.teclado'),nombre:'teclado secuestrado',zona:[52,101,42,16],pie:[74,130],mirar:'Un teclado con etiqueta: «Laboratorio de Computación. Secuestrado para que aprendan».',agarrar:async j=>{j.marcar('preceptoria.teclado');j.dar('teclado');await j.yo('Queda desecuestrado. Es de computación: le hace falta a Bato.');await j.yo('Por el conducto no pasa. Se lo tengo que dar en mano. Y el único lugar donde nos juntan es dirección.')},usar:'Desenchufado escribe igual de bien que un preceptor.'},
    telefono:{nombre:'teléfono',zona:[182,85,18,10],pie:[190,132],mirar:'Un teléfono interno. Comunica con todos los lugares donde no atiende nadie.',usar:'Marco. Suena en el tercer piso. Atienden. Cuelgan. En el tercer piso no hay nadie.'},
    reglamento:{nombre:'reglamento',zona:[236,40,34,30],pie:[234,134],mirar:'Cabello corto. Sin barba, sin zapatillas, sin anillos. Me hicieron tres advertencias. Todas por la misma cabeza.'},
    pecera:{nombre:'pecera de vidrio',zona:[14,24,74,58],pie:[60,132],mirar:'La pecera, vista desde adentro. Se ve todo el pasillo. Ahora entiendo por qué salen con esa cara.',usar:'Saludo al pasillo. El pasillo no saluda.'}
  }});
async function legajo(j){if(!j.marca('preceptoria.fichero')){j.marcar('preceptoria.fichero');await j.yo('Los legajos están por número de serie, en binario. Así nos conocen acá. El mío lo pusimos de ejemplo en la Hechos 2.')}
  if(!await Tecnica.legajo())return j.yo('Lo dejo cerrado. Es una cuestión de cifras.');await Juego.sacarPaquete(j,'preceptoria','Mi legajo, tal cual lo dejé: tres hojas y cuarenta revistas.')}
async function rin(j){j.sonar('timbre');await j.yo('Recreo. A las doce y pico de la noche.');await Ronda.ruido(j)}
Juego.revista('preceptoria',2,{x:247,y:64,pie:[236,134],nombre:'una Hechos atrás del reglamento',mirar:'Atrás del reglamento asoma una Hechos. La colgaron del mismo clavo.',hallar:'Una número 2, confiscada. La estaban leyendo: tiene una mancha de café en el Pingüino.'});
Ronda.armar('preceptoria',{puerta:'puerta',oye:'Pasos cortos y un suspiro largo. Es Joan, haciendo cuentas en el pasillo. No abro.',
  entrada:[266,131,-1],vidrio:[288,53,18,22],abierta:g=>Aula.puerta(g,284,true),luz:[274,78],pieLuz:[262,134],
  escondite:{nombre:'abajo del escritorio',zona:[184,99,64,19],pie:[216,132],mirar:'Abajo del escritorio. Es donde se esconde el presupuesto.'},
  dibujaConducto:[98,98],conducto:{zona:[98,98,26,16],pie:[112,130]}});
}
