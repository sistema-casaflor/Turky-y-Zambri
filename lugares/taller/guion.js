// El taller. Empieza acá Torriani. Tuky cuida la puerta, mirándola de frente.
{
const A=Arte,vino=j=>j.marca('laboratorio.libre');
Juego.objeto('remaches',{nombre:'puñado de remaches',icono:p=>{for(const[x,y]of[[5,7],[13,5],[9,13],[16,14]]){p.o(x+2,y,3,1,'#c9ced8');p.r(x+1,y+1,2,6,'#8a93a8')}},mirar:'Remaches de aluminio. Son iguales a los de la revista. Mismo largo, misma cabeza. El que hace Hechos pasó por este banco.',conNada:'Se puede remachar. La pregunta es si se debe.'});
let gira=false;
Juego.sala('taller',{
  inicio:[120,138],piso:[20,126,262,150],ambiente:{musica:'calle',lluvia:0},
  gente:{tuky:{x:272,y:129,dir:1},bit:{x:238,y:133,dir:1,si:vino}},
  fondo(g,j){Aula.base(g,{pared:['#7d8478','#98a08e'],franja:['#5f7466','#4c6054'],piso:['#5c5a58','#83807a'],junta:'#454346'});
    Aula.conducto(g,26,24);Aula.puerta(g,284,false);
    // tablero de herramientas, con las siluetas de las que faltan
    g.r(66,20,64,36,'#8c6644');g.r(66,20,64,1,'#c99a62');for(const[x,f]of[[72,1],[82,0],[92,1],[102,0],[112,1],[121,0]]){const c=f?'#c9ced8':'#5a3e28';g.r(x,26,3,14,c);g.r(x-2,24,7,5,f?'#3a4058':c);g.r(x,42,3,8,f?'#a8323a':c)}
    // tablero eléctrico
    g.r(142,26,30,38,'#9aa4b0');g.r(144,28,26,34,'#c4ccd4');for(let i=0;i<3;i++){g.r(148+i*7,33,4,9,i===1&&!j.marca('taller.fusible')?'#1a2040':'#e8e6da');g.r(149+i*7,35,2,4,i===1&&!j.marca('taller.fusible')?'#1a2040':'#a8323a')}A.letras(g,'380',149,50,'#a8323a');
    // torno
    g.r(92,84,92,9,'#4f7a68');g.r(92,84,92,1,'#8fc0a8');g.r(96,93,14,25,'#3c5e50');g.r(164,93,14,25,'#3c5e50');g.r(92,66,26,20,'#5f9078');g.r(92,66,26,1,'#a4d4bc');g.o(122,77,4,6,'#c9ced8');g.r(126,76,34,3,'#e0a84a');g.r(160,72,16,12,'#5f9078');g.r(140,80,9,5,'#8a93a8');g.o(98,72,2,2,'#c0392f');g.o(105,72,2,2,'#3f9a58');
    // banco con morsa
    Aula.mesa(g,20,92,50,20,'#9a7448');g.r(30,82,12,10,'#3f78b8');g.r(42,85,8,4,'#8a93a8');g.r(56,87,8,5,'#c9ced8');if(!j.marca('taller.paquete'))Aula.paquete(g,36,107);
    // la silla
    g.r(204,98,18,3,'#a8703e');g.r(204,80,3,20,'#a8703e');g.r(205,84,2,10,'#d8a870');g.r(205,101,2,20,'#4b5060');g.r(219,101,2,20,'#4b5060');g.o(206,121,3,1,'#c9ced8');g.o(220,121,3,1,'#c9ced8');
    // pared de cartón
    g.r(234,40,36,44,'#c79a62');g.r(234,40,36,1,'#e8c690');for(let x=236;x<270;x+=3)g.r(x,41,1,43,'#b4884f');if(j.marca('taller.salvo')){g.r(244,55,16,14,'#c9ced8');for(const[x,y]of[[245,56],[257,56],[245,66],[257,66]])g.r(x,y,2,2,'#5b6480')}else{g.o(252,62,5,6,'#141a36');if(j.marca('taller.pared'))g.r(248,60,9,6,'#ececec')}
    Aula.noche(g,[[124,60,80,'#ffe0a0',.7]])},
  vivo(g,t){if(gira){for(let i=0;i<4;i++)g.r(126,75+(Math.floor(t/40)+i*2)%5,34,1,i%2?'#ffd88a':'#a8742a');for(let i=0;i<5;i++){const k=(t/9+i*13)%30;g.p(142+k*.6,80+k*k/40-6,'#ffe9a0')}}},
  async alEntrar(j){if(!await Juego.expediente(j,'taller',9,'el taller','Torriani'))return;
    await j.decir('tuky','De frente. Sin darme vuelta. Kant salía a caminar siempre a la misma hora. Yo me quedo parado a cualquiera.');
    await j.decir('torriani','Tuky dejó los originales en la sala de profesores, bajo llave. Lo dijo en voz alta, tres veces. Mi paquete está abajo del banco. No muy abajo.')},
  pista:async j=>{
    if(j.marca('taller.fusible')&&!vino(j))return j.yo('El tablero tiene tensión. Al torno le falta que alguien lo prenda. Sin planilla.');
    if(j.tiene('fusible'))return j.yo('Este fusible va en el tablero eléctrico. El hueco del medio.');
    if(!j.marca('taller.paquete'))return j.yo('El paquete está abajo del banco de trabajo. Hay que sacarlo antes de que Tuky busque dónde apoyarse.');
    if(!j.marca('taller.pared'))return j.yo('El agujero de la pared tiene la medida justa del paquete. No es casualidad: es cartón.');
    if(!j.marca('taller.salvo'))return j.yo(j.tiene('remaches')?'Hay que cerrar el agujero de la pared. Tengo remaches.':'Hay que cerrar el agujero de la pared. En el banco hay remaches.');
    if(vino(j))return j.yo('Lo mío está a salvo. Hay dos docentes y una puerta. Por presión, alguno va a tener que salir. Pero no soy yo.');
    return j.yo('El torno no tiene corriente: falta un fusible. En el laboratorio hay. Larry está del otro lado del conducto.')},
  cosas:{
    tuky:{nombre:'Tuky',zona:[263,72,19,58],pie:[238,136],mirar:'Tuky. Lleva veinte minutos mirando la puerta. La puerta no se movió. Van empatados.',
      hablar:async j=>{if(vino(j))return j.yo('Está discutiendo con Bit. No conviene interrumpir a dos docentes. Se unen.');
        await j.decir('torriani','(con voz de torno) Rrrrrrr.');await j.decir('tuky','Tranquila, máquina. Yo también estoy nervioso.');await j.decir('tuky','Afuera, en la calle, se escucha a los pajaritos gritar.');await j.decir('torriani','Eso ya salió en la revista, palabra por palabra. El que la hace toma nota en clase. O sea que no soy yo.')},
      empujar:'Peso muerto. Lo digo en el sentido técnico.',agarrar:'No tiene de dónde.',usar:'No viene con manual.'},
    bit:{si:vino,nombre:'Bit',zona:[230,78,16,54],pie:[210,138],mirar:'Bit. Vino por el torno y se quedó por la discusión.',hablar:'Está ocupado. En uno.'},
    puerta:{nombre:'puerta del taller',zona:[284,46,32,72],pie:[258,136],salida:true,mirar:'La puerta. La colocamos nosotros en cuarto. Cierra casi siempre.',abrir:'Con Tuky pegado a la puerta, imposible. Habría que darle algo más interesante para mirar.'},
    conducto:{nombre:'conducto de ventilación',zona:[26,24,26,16],pie:[40,130],mirar:'Hojalata de cero cinco. En el 94 uno abolló una rejilla de estas y pagó el curso entero. Cinco pesos cada uno.',
      hablar:async j=>{if(!j.esta('larralde','laboratorio'))return j.yo('Nadie. Larry ya salió. Quedó el eco, que contesta mejor.');await j.yo('Larry. ¿Qué necesitás?');await j.decir('larralde',vino(j)?'Nada. Ya está. Impecable.':'Que Bit se vaya de mi puerta. Solo lo mueve una máquina prendida sin planilla.')},
      conTodo:(j,o)=>Conducto(j,o,'larralde','laboratorio')},
    tablero:{nombre:'tablero eléctrico',zona:[142,26,30,38],pie:[156,130],mirar:j=>j.yo(j.marca('taller.fusible')?'Los tres fusibles en su lugar. Trescientos ochenta volts. Se siente en los dientes.':'Faltan fusibles: uno. Sin ese, el torno es una mesa carísima.'),
      usar:j=>j.yo(j.marca('taller.fusible')?'Ya está. No hay que tocar lo que anda.':'Podría hacer un puente con un alambre. Pero después hay que explicarlo.'),agarrar:'La primera lección del taller es no hacer eso.',
      con:{fusible:async j=>{j.marcar('taller.fusible');j.quitar('fusible');j.sonar('tornillo');await j.yo('Fusible colocado. Hay tensión. En el tablero, y en general.')},remaches:'Remachar un tablero con tensión. Así empiezan las leyendas.'}},
    torno:{nombre:'torno',zona:[92,66,92,52],pie:[136,130],mirar:'El torno. Acá salió el machete de bronce con la guerra del Peloponeso. Tres pasadas y una de terminación.',usar:prender,abrir:prender,empujar:'Seiscientos kilos. Es lo único del edificio que está bien apoyado.',agarrar:'Es de la cooperadora. Y pesa como la cooperadora.'},
    banco:{nombre:'banco de trabajo',zona:[20,80,50,38],pie:[52,132],mirar:j=>j.yo(j.marca('taller.paquete')?'La morsa, unos remaches y una planilla de uso del torno. Está en blanco. Nadie la llenó nunca.':'Mi paquete está abajo del banco. Lo tapé con un trapo. Alguien se llevó el trapo.'),
      agarrar:async j=>{if(!j.marca('taller.paquete'))return Juego.sacarPaquete(j,'taller','Lo tengo. Cuarenta ejemplares. Pesa menos que la silla.');if(j.tiene('remaches')||j.marca('taller.remaches'))return j.yo('La morsa no. La necesito de testigo.');j.marcar('taller.remaches');j.dar('remaches');await j.yo('Me llevo unos remaches. Son evidencia. Y son lindos.')},usar:'Ajusto la morsa. No hacía falta, pero me ordena.'},
    herramientas:{nombre:'tablero de herramientas',zona:[66,20,64,36],pie:[98,130],mirar:'Las siluetas marcan dónde va cada herramienta. Faltan la mitad. Quedaron muy buenas siluetas.'},
    silla:{nombre:'silla soldada',zona:[202,80,22,42],pie:[212,136],mirar:'El prototipo. La definitiva está en el aula de Tuky. Aguantó un año lectivo.',empujar:'Soldadura continua, cuatro puntos. No se mueve ni con una reforma educativa.',usar:'Me siento. Bien. No me puedo levantar. No, sí. Falsa alarma.',agarrar:'Si se pudiera agarrar, estaría mal soldada.'},
    pared:{nombre:'pared nueva',zona:[234,40,36,44],pie:[230,136],mirar:'Pared moderna y resistente. Dos kilos de cartón, cinco centavos. El agujero es de un solo golpe.',empujar:'No. Es una pared portante. Porta el gimnasio que no hicieron.',usar:'Se ve el pasillo por el agujero. Hay otro agujero enfrente.',con:{
      paquete:async j=>{j.marcar('taller.pared');j.quitar('paquete');j.sonar('papel');await j.yo('Entra justo entre los dos cartones. Pero se ve por el agujero. Hay que cerrarlo.')},
      remaches:async j=>{if(!j.marca('taller.pared'))return j.yo('¿Cerrar el agujero? Todavía no. Un agujero de esta medida sirve para algo.');j.sonar('tornillo');await Juego.salvar(j,'taller','Listo. Es el primer arreglo que recibe esta pared.','Mañana saco cuatro remaches y sale la número 3. Literalmente.');j.quitar('remaches')}}}
  }});
async function prender(j){
  if(vino(j))return j.yo('Ya cumplió. Además, ahora hay que llenar la planilla.');
  if(!j.marca('taller.fusible'))return j.yo('No prende. Falta un fusible en el tablero. Se lo llevó el presupuesto.');
  await j.yo('Velocidad: media. Avance: automático. Planilla: ninguna.');
  gira=true;j.sonar('torno');await j.esperar(1500);
  await j.decir('tuky','¡Se prendió solo! ¡Aristóteles! ¡Todo lo que se mueve es movido por otro!');
  j.sonar('torno');await j.decir('bit','¿Quién prendió el torno sin planilla?');
  j.sonar('puerta');await j.fundido(()=>{j.marcar('laboratorio.libre')});gira=false;
  await j.decir('tuky','Nadie. Se prendió solo.');
  await j.decir('bit','Nada se prende solo. Es cero o es uno.');
  await j.decir('tuky','En filosofía, entre el cero y el uno hay muchísima gente.');
  await j.decir('bit','Por eso no les damos el torno.');
  await j.yo('Bit dejó la puerta del laboratorio. Hecho comprobado. Que siga Larry.')}
}
