// La preceptoría. Empieza acá Cieri. El Dire cuida la puerta, mirándola de frente.
{
const A=Arte;
const sellar=async j=>{if(j.marca('preceptoria.sellado'))return j.yo('Ya tiene un sello. Con dos parecería falso.');j.marcar('preceptoria.sellado');j.sonar('agarrar');await j.yo('Pum. «LLEGÓ TARDE». Ya no es una revista: es un trámite.')};
Juego.objeto('sello',{nombre:'sello de llegada tarde',icono:p=>{p.o(12,6,4,4,'#8c4a2a');p.r(10,9,4,6,'#6e3a22');p.r(4,15,16,4,'#3a2620');p.r(4,19,16,2,'#a8323a')},mirar:'El sello que dice «LLEGÓ TARDE». Con esto en la mano, el que decide qué hora es soy yo.',con:{paquete:j=>sellar(j)},conNada:'Lo sello. No cambia nada, pero ahora llegó tarde.'});
Juego.sala('preceptoria',{
  inicio:[140,136],piso:[20,126,262,150],ambiente:{musica:'biblioteca',lluvia:0},
  gente:{dire:{x:272,y:130,dir:1}},
  fondo(g,j){Aula.base(g,{pared:['#a89a90','#c8bca8'],franja:['#8a7a9c','#6f6288']});
    Aula.puerta(g,284,false);
    // vidrio de la pecera
    g.r(14,24,74,58,'#c9d6e0');g.r(17,27,68,52,'#4a6a88');g.r(50,27,2,52,'#c9d6e0');g.poli([[24,27],[36,27],[22,79],[17,79],[17,50]],'#7fa4c0');g.poli([[62,27],[70,27],[56,79],[52,79],[52,64]],'#7fa4c0');
    // reloj trabado
    g.o(112,30,11,11,'#3a2620');g.o(112,30,9,9,'#f3efe0');g.l(112,30,112,23,'#1a1420');g.l(112,30,107,33,'#1a1420');g.p(112,30,'#a8323a');
    // archivo
    g.r(134,56,34,62,'#7f8a9c');for(let i=0;i<4;i++){g.r(136,59+i*15,30,12,'#a4b0c0');g.r(147,63+i*15,8,2,'#3a4058')}g.r(138,60,8,4,'#f3efe0');
    // caja de tizas arriba del archivo
    g.r(140,50,16,6,'#e8d8a0');for(let i=0;i<5;i++)g.r(142+i*3,48,2,3,['#fff','#ffd0d8','#fff','#cfe2f4','#fff'][i]);
    // escritorio con teléfono, sello y botón del timbre
    Aula.mesa(g,178,94,76,20,'#6a4a3c');g.r(184,88,14,6,'#23283c');g.r(183,86,16,3,'#3a4058');g.r(226,90,20,4,'#f3efe0');if(!j.marca('preceptoria.sello')){g.r(208,90,8,3,'#a8323a');g.r(210,85,4,5,'#8c4a2a')}
    g.r(208,46,16,20,'#c4c8d0');g.o(216,54,4,4,'#a8323a');g.p(215,53,'#ffb0a0');A.letras(g,'RIN',208,68,'#3a3048');
    g.r(236,40,34,30,'#e8e2cc');for(let i=0;i<6;i++)g.r(239,44+i*4,28-(i*7)%9,1,'#6a6a74');g.r(236,40,34,2,'#a8323a');
    Aula.noche(g,[[196,70,80,'#ffe0a0',.7]])},
  async alEntrar(j){if(!await Juego.expediente(j,'preceptoria',12,'la preceptoría','Cieri'))return;
    await j.decir('cieri','Archivé el paquete adentro de mi propio legajo. Es el último lugar donde buscarían. También es el más gordo del cajón.');
    await j.decir('dire','Acá no pasa nadie. Ni yo.')},
  pista:async j=>j.yo(j.marca('preceptoria.salvo')?'Lo mío ya es un trámite. Desde acá se maneja el timbre de todo el colegio, pero primero hay que ponerse de acuerdo.':!j.marca('preceptoria.paquete')?'El paquete está en el archivo, adentro de mi legajo. El Dire revisa legajos cuando está nervioso.':!j.marca('preceptoria.sellado')?(j.tiene('sello')?'Tengo un paquete y tengo un sello. Un papel con sello deja de ser un papel.':'Acá nadie toca lo que tiene un sello. El sello está en el escritorio.'):'Ya está sellado. Ahora se archiva, como corresponde. Y no lo mira nadie nunca más.'),
  cosas:{
    dire:{nombre:'el Dire',zona:[263,76,19,56],pie:[238,136],mirar:'El Dire. Traje oscuro, paso corto. En la revista le dicen el Pingüino, con respeto.',
      hablar:async j=>{if(j.cuenta('preceptoria.dire')%2){await j.yo('(con voz de padre) Vengo por la cuota.');await j.decir('dire','Pase por ventanilla.');await j.yo('¿Y la ventanilla?');return j.decir('dire','Se paga aparte.')}
        await j.yo('(con voz de padre) ¿Qué mantiene la cuota de mantenimiento?');await j.decir('dire','Se mantiene.');return j.yo('La revista lo preguntó durante tres números. Es la primera respuesta oficial.')},
      empujar:'Me costaría quince faltas. Y la reincorporación, cien pesos.',agarrar:'No.',usar:'Consta que no se puede.'},
    puerta:{nombre:'puerta de la preceptoría',zona:[284,46,32,72],pie:[258,136],salida:true,mirar:'La puerta por la que se entra tarde. Salir temprano requiere autorización, firma y un pariente.',abrir:'El Dire está delante. Y no vine con un pariente.'},
    timbre:{nombre:'botón del timbre',zona:[206,44,20,24],pie:[216,130],mirar:async j=>{j.marcar('preceptoria.vioTimbre');await j.yo('El botón del timbre. Está lleno de polvo, menos en el centro.');await j.yo('Alguien lo tocó esta noche. Desde acá adentro. Y dejó una mancha de tinta, como de imprenta.')},usar:'Si lo toco ahora, vienen todos. Todavía no.',empujar:'Si lo toco ahora, vienen todos. Todavía no.',agarrar:'Está atornillado. Con un solo tornillo. Ya voy a averiguar quién cobró los otros tres.'},
    reloj:{nombre:'reloj trabado',zona:[100,18,24,24],pie:[112,130],mirar:'Las doce menos veinte, desde marzo. Está trabado. El segundero avanza uno y retrocede uno. Me hace acordar a cierto gráfico.',usar:'Para adelante no gira. Para atrás, un poco. Qué irresponsabilidad temporal.'},
    archivo:{nombre:'archivo',zona:[134,58,34,60],pie:[150,130],mirar:'Legajos. Nombre, domicilio, deuda. La deuda está en negrita, subrayada y centrada.',con:{paquete:async j=>{if(!j.marca('preceptoria.sellado'))return j.yo('¿Otra vez en el cajón, sin ningún sello? Es lo primero que revisan.');await Juego.salvar(j,'preceptoria','Archivado en «trámites pendientes». El más viejo es de 1971.','Con sello, nadie lo abre hasta marzo. Salvo nosotros, mañana.')}},abrir:async j=>{if(!j.marca('preceptoria.paquete'))return Juego.sacarPaquete(j,'preceptoria','Mi legajo, tal cual lo dejé: ochenta amonestaciones y cuarenta revistas.');if(j.cuenta('preceptoria.archivo')%2)return j.yo('Libreta de 1996: cinco pesos. Libreta de 1997: ocho. Adentro dice «1996». La mejora fue de diseño.');return j.yo('Mi legajo. No figura el nombre: figura 11011010. Ahora entiendo por qué nunca me saludan.')},agarrar:async j=>j.marca('preceptoria.paquete')?j.yo('Es información reservada. Ya salió en el número 2.'):Juego.sacarPaquete(j,'preceptoria','Mi legajo, tal cual lo dejé: ochenta amonestaciones y cuarenta revistas.')},
    tizas:{nombre:'caja de tizas',zona:[139,46,18,11],pie:[150,130],mirar:'Tizas secuestradas en la guerra del 94. Nos cobraron cincuenta centavos a cada uno para reponerlas. Las tenían acá.',agarrar:'Son nuestras. Pero si faltan, las pagamos de nuevo.'},
    sello:{si:j=>!j.marca('preceptoria.sello'),nombre:'sello',zona:[206,84,12,10],pie:[212,132],mirar:'El sello de llegada tarde. Mucho poder en muy poca goma.',agarrar:async j=>{j.marcar('preceptoria.sello');j.dar('sello');await j.yo('Queda secuestrado. Para que aprendan.')}},
    telefono:{nombre:'teléfono',zona:[182,85,18,10],pie:[190,132],mirar:'Un teléfono interno. Comunica con todos los lugares donde no atiende nadie.',usar:'Marco. Suena en el tercer piso. Atienden. Cuelgan. En el tercer piso no hay nadie.'},
    reglamento:{nombre:'reglamento',zona:[236,40,34,30],pie:[234,134],mirar:'Cabello corto. Sin barba, sin zapatillas, sin anillos. Me hicieron tres advertencias. Todas por la misma cabeza.'},
    pecera:{nombre:'pecera de vidrio',zona:[14,24,74,58],pie:[60,132],mirar:'La pecera, vista desde adentro. Se ve todo el pasillo. Ahora entiendo por qué salen con esa cara.',usar:'Saludo al pasillo. El pasillo no saluda.'}
  }});
}
