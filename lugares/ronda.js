// La ronda: los docentes caminan por afuera de cada lugar y los chicos no se tienen que dejar ver.
//   - Está todo oscuro y cada uno tiene su linterna, que apunta a donde se toca.
//   - Hay cosas que piden prender la luz: await Ronda.hayLuz(j,'por qué hace falta').
//   - Con la luz prendida, cada cosa que se hace acerca al docente. A la segunda, entra.
//   - A los docentes no se los ve: se los escucha del otro lado de la puerta. Cuanto más cerca, más fuerte y más seguido.
//   - Un ruido, Ronda.ruido(j), lo trae enseguida: queda una sola cosa por hacer, esconderse.
//   - Si entra y ve a alguien, lo manda a dirección (lugares/direccion).
// No corre ningún reloj: solo cuenta lo que se hace. Mirar no cuenta. Nadie pierde por tardar.
// Cada lugar se suma al final de su guión con Ronda.armar('patio',{...}).
{
const A=Arte,{Pincel}=Dibujo;
const DOCENTE={laboratorio:'ferrando',taller:'tuky',computacion:'elisa',patio:'rizo',preceptoria:'joan',tercero:'rizo',primero:'joan',talleres:'tuky',
  get segundo(){return Juego._().E.marcas['laboratorio.libre']?'elisa':'ferrando'}};
const CASA={larralde:'laboratorio',torriani:'taller',cieri:'preceptoria',santamaria:'computacion',fridel:'patio',marquevichi:'tercero'};
const CFG={},FRASES={
  ferrando:{luz:'Ahí hay algo en uno. Yo lo dejé en cero.',voy:'¡Voy! …Estoy bien. Era un balde.',nada:['¿Quién dejó esto prendido?','Lo pongo en cero.','¡Ay! Estoy bien. Era una silla.'],preso:['¡Uno! ¡Encontré uno!','A dirección. Yo voy adelante. ¡Ay! Vos adelante.']},
  tuky:{luz:'¡Una luz! Como en la caverna de Platón. Y yo estoy del lado de la pared.',voy:'¡Voy a salir de la caverna! Digo, a entrar.',nada:['¡Sé que hay alguien!','Solo sé que no sé dónde.','Kant decía que hay que salir de la oscuridad. Pero la luz la pagamos nosotros.'],preso:['¡Pienso, luego te vi!','A dirección. Y sin discutir, que con ustedes siempre pierdo.']},
  elisa:{luz:'¡Me parece que veo una luz! ¡Lo digo fuerte, por si alguien la quiere apagar!',voy:'¡Voy a entrar! ¡Estoy por entrar! ¡Tengo la mano en el picaporte!',nada:['Entré. Qué lástima, no hay nadie.','Y debajo de esa mesa no miro, porque me duele la cintura.'],preso:['Yo no quería verte. Avisé tres veces.','Ahora te tengo que llevar. A dirección. Caminá despacio, que quizás te me escapás.']},
  rizo:{luz:'¿Una luz? Yo no prendí ninguna vela.',voy:'Voy, voy. Despacito, pero voy.',nada:['Me pareció ver una luz.','No era la del Señor.'],preso:['Te encontré, hijo. Vamos a conversar.']},
  joan:{luz:'¿Quién está gastando luz?',voy:'Voy a entrar. Con la factura en la mano.',nada:['Nadie. Pero la luz la paga alguien.','Lo cargo en la cuota.'],preso:['Muy bien. A dirección.','Es acá al lado. Es mi oficina. La conocés.']}};
// Los docentes no conversan con los chicos: están escondidos. Lo que se puede hacer es escucharlos hablar solos.
// Cada grupo es un rato de escucha: lo que dice el docente y, al final, lo que piensa el que escucha. Va rotando.
const SOLOS={
  ferrando:[['Las resistencias tienen polaridad. Lo digo yo. Que lo publiquen.','Ya lo publicamos.'],['Eeeh… no sé. No fui yo. Pregúntenle a otro.','Está practicando para cuando le pregunten.'],['Este anda, este anda, este también… Este no anda. Este tampoco. Ninguno.','Es sobre los leds. Todavía no lo superó.'],['Al que me vuelva a gritar en el pasillo lo voy a buscar. Corriendo. Siempre voy.','Lo sabemos. Contamos con eso.']],
  tuky:[['Una cosa es una cosa, y otra cosa es otra cosa.','Lleva media hora con eso. Va ganando la primera cosa.'],['Afuera, en la calle, se escucha a los pajaritos gritar.','Eso ya salió en la Hechos 3. No le cambiamos una coma.'],['Si uno recorre el interior del país, se da cuenta de que son todos argentinos.','Anotado. Otra vez.'],['Las experiencias parciales son experiencias que uno vive. Pero son parciales.','Habla solo y se queda con dudas.'],['Los extraterrestres no pudieron llegar. Se les habría echado a perder la comida.','Einstein no pensó en la vianda.']],
  elisa:[['Santamaría. Qué alumno insoportable. …Y qué bien escrita está la página dos.','Por suerte no la escuchó nadie. Salvo nosotros.'],['Los griegos habrían salido por la puerta y entrado con un caballo.','Tomo nota de la parte del caballo.'],['No vi a nadie. No estoy viendo a nadie. ¡Lo digo en voz alta para que conste!','Cuida mejor que nadie. A quién, no lo dice.'],['Si apareciera algo en griego, dejaría todo y lo leería. Es mi única debilidad.','Eso me puede servir.']],
  rizo:[['¿Apagué las velas? …¿Las había prendido?','Este es más peligroso que nosotros.'],['Hay que perdonarlos. Pero primero que aparezcan.','Por eso no aparecemos.'],['Catequesis, un peso. El perdón va aparte.','Lo del peso ya salió en la lista de precios. Lo otro es primicia.']],
  joan:[['Cuota de mantenimiento. ¿Qué mantiene? Se mantiene.','La revista lo preguntó dos números seguidos. Es la primera respuesta oficial.'],['Libretas del 97. Adentro dicen 1996. Tapa nueva, ocho pesos.','Ya lo habíamos escrito nosotros. Ahora confesó.'],['Cincuenta centavos cada uno por las tizas. Para que aprendan.','Aprendimos. A escribirlo.'],['Un piso más pesa más que dos aulas. Lo dijo alguien. No me acuerdo si era arquitecto.','No figura ningún arquitecto. Ya nos fijamos.']]};
async function escuchar(j){const s=donde(),d=DOCENTE[s];if(contagiado(s))return j.yo('No se escucha nada. Lo que hizo el Leprus lo tiene ocupado en otra parte.');
  const l=SOLOS[d],r=[...l[(j.cuenta(s+'.escucha')-1)%l.length]],piensa=r.pop();for(const t of r)await j.decir(d,t);await j.yo(`(en voz baja) ${piensa}`)}
const num=k=>+Juego._().E.marcas[k]||0;
let entra=null,entro=0,oculto=false;
const llega=d=>{entra=d;entro=Juego._().reloj};
const contagiado=s=>Juego._().E.marcas.leprus===s;   // el Leprus de Bato distrae a un docente por vez
const vigila=(j,s)=>!CFG[s].libre?.(j)&&!CFG[s].quieto?.(j)&&!contagiado(s);   // libre: se puede salir. quieto: está, pero distraído
// quién vendría si pasara algo en este lugar
const docente=(j,s)=>j.marca(s+'.ferrando')?'ferrando':vigila(j,s)?DOCENTE[s]:null;
const calma=(j,s)=>{for(const m of['luz','pasos','ferrando'])if(j.marca(s+'.'+m))j.marcar(s+'.'+m,false)};
const donde=()=>Juego._().E.sala;

const Ronda=window.Ronda={CASA,trae:null,   // trae: el docente que lleva a alguien a dirección, hasta que cierra con llave
  // ¿está prendida la luz? Si no, dice por qué hace falta.
  async hayLuz(j,texto){if(j.marca(donde()+'.luz'))return true;if(j.tiene('lamparita')){await j.yo('Prendo el led. Rojo y chiquito: alcanza para esto, y del pasillo no se ve.');return true}await j.yo(texto);return false},
  async ruido(j,quien){const s=donde();if(quien)j.marcar(s+'.'+quien);const d=docente(j,s);if(!d)return;j.marcar(s+'.pasos',2);await j.decir(d,FRASES[d].voy);await j.yo('Viene para acá. Hay que esconderse.')},
  // las cosas que comparten todos los lugares, y los avisos
  armar(id,c){CFG[id]=c;const s=Juego.salas[id],fondo=s.fondo,encima=s.encima,vivo=s.vivo,pista=s.pista,[dx,dy,dir]=c.entrada;
    s.gente={};for(const q of['ferrando',DOCENTE[id],...(c.docentes||[])]){const p=s.gente[q]={x:dx,y:dy,dir,si:()=>entra===q};
      // en un lugar largo entra caminando desde el borde de la pantalla
      if(s.ancho){const hasta=()=>Math.max(24,Juego._().E.x-52),desde=()=>Math.min(hasta(),Juego._().cam-24),va=()=>Math.min(hasta(),desde()+(Juego._().reloj-entro)*.1);Object.defineProperties(p,{x:{enumerable:true,get:va},anda:{enumerable:true,get:()=>va()<hasta()}})}}
    s.quieta=()=>!!entra;if(c.vidrio)s.lejos={x:c.vidrio[0]+c.vidrio[2]/2,y:c.vidrio[1]};
    s.sinTuky=()=>oculto;
    s.fondo=(g,j)=>{Aula.clara=j.marca(id+'.luz');try{fondo(g,j)}finally{Aula.clara=false}
      const[x,y]=c.luz,si=j.marca(id+'.luz');A.caja(g,x-.5,y-.5,8,11,'#fffae0',{s:'#d0c0d8',i:.4,b:1.2});g.v([[x+3.4,y+3],[x+3.4,y+7]],3,A.TINTA);g.e(x+3.4,y+(si?3:7),1.7,1.7,si?'#ffd45c':'#e8304c')};
    s.vivo=(g,t,j)=>{vivo?.(g,t,j);if(entra&&c.abierta)c.abierta(g)};
    s.encima=(g,t,j)=>{encima?.(g,t,j);oscuridad(g,t,j,id);if(!entra)ruidos(g,t,j,id)};
    s.alSalir=j=>{entra=null;calma(j,id)};
    s.pista=async j=>num(id+'.pasos')?j.yo(j.marca(id+'.luz')?'Se acerca alguien. O apago la luz, o me escondo.':'Viene alguien. Hay que esconderse, ya.'):pista(j);
    s.antes=async(j,cosa,v,it)=>{previo=num(id+'.pasos');if(cosa!==c.puerta||v!=='abrir'||it||c.libre?.(j))return false;
      if(id==='laboratorio')j.marcar('laboratorio.tapado');await j.yo(contagiado(id)?'El Leprus lo tiene distraído, pero sigue del otro lado.':c.oye);const[k]=await j.elegir([['no','Mejor no abrir.'],['si','Abrir igual, y que me lleven a dirección.']]);
      if(k==='si')await atrapar(j);else await j.yo('Me quedo adentro. A oscuras se vive bien.');return true};
    s.despues=async(j,cosa,v)=>{const p=num(id+'.pasos');if(!p||p!==previo||v==='mirar'||cosa==='luz'||cosa==='escondite')return;const d=docente(j,id);if(!d)return calma(j,id);
      if(p>1)return atrapar(j);j.marcar(id+'.pasos',2);await j.decir(d,FRASES[d].voy);await j.yo('Está en la puerta. Apago o me escondo.')};
    const[lx,ly]=c.luz;
    s.cosas={luz:{nombre:c.luzNombre||'llave de luz',zona:[lx-3,ly-3,13,16],pie:c.pieLuz,salida:true,mirar:j=>j.yo(j.marca(id+'.luz')?'Prendida. Se ve todo. Nosotros también.':'La luz grande. Desde el pasillo se ve. Prenderla es avisar.'),abrir:luz,usar:luz,empujar:luz,agarrar:'Si me la llevo, sigue sin haber luz. Pero en otro lado.'},
      escondite:{nombre:c.escondite.nombre,zona:c.escondite.zona,pie:c.escondite.pie,salida:true,mirar:c.escondite.mirar,abrir:esconder,usar:esconder,empujar:esconder,agarrar:esconder},
      ...s.cosas,
      conducto:{nombre:'conducto de ventilación',mirar:'Hojalata y humedad. Une todos los lugares del colegio. Es lo único que los une.',usar:hablarPor,abrir:'Ya está abierto. Lo abrió la humedad.',empujar:'No cede. Entra una mano, no una persona.',...s.cosas.conducto,...c.conducto,hablar:hablarPor,conTodo:mandar}};
    const doc=s.cosas[DOCENTE[id]];if(doc){const si=doc.si;doc.si=j=>(!si||si(j))&&!oculto;doc.hablar=escuchar}
    if(c.dibujaConducto){const f=s.fondo;s.fondo=(g,j)=>{const n=Aula.noche;Aula.noche=(...a)=>{Aula.conducto(a[0],...c.dibujaConducto);n(...a)};try{f(g,j)}finally{Aula.noche=n}}}
  },
  esconder,hablarPor,mandar,gritar,linternas:(g,t,j,id)=>oscuridad(g,t,j,id),
  // libera a todos los que estén en dirección. El que se maneja sale último.
  async liberar(j){j.historia();for(const q of j.todos)if(q!==j.quien&&j.esta(q,'direccion'))j.llevar(q,vuelta(j,q));
    j.sonar('puerta');await j.narrar('Salen agachados, sin hacer ruido. Cada uno vuelve a lo suyo.');const v=vuelta(j,j.quien);await j.irA(v.sala,v.x,v.y)}
};
let previo=0;
const vuelta=(j,q)=>{const m=Juego._().E.marcas['volver.'+q],sala=Juego.salas[m]?m:CASA[q],[x,y]=Juego.salas[sala].inicio;return{sala,x:x+(CASA[q]===sala?0:44),y}};

// ---------- prender, esconderse, caer ----------
async function luz(j){const s=donde(),d=docente(j,s);
  if(j.marca(s+'.luz')){j.sonar('agarrar');const f=j.marca(s+'.ferrando');j.marcar(s+'.luz',false);if(f)return j.yo('Apagada. Pero los pasos siguen viniendo.');calma(j,s);if(d)await j.decir(d,{rizo:'Se apagó sola. Será una señal.',elisa:'¡Se apagó! ¡Qué suerte! Digo, qué lástima.',tuky:'Se fue la luz. Vuelvo a la caverna.',ferrando:'Cero. Me habré equivocado.',joan:'Así me gusta. Gasto cero.'}[d]);return}
  const no=CFG[s].luzNo?.(j);if(no)return j.yo(no);
  j.sonar('agarrar');j.marcar(s+'.luz');if(!docente(j,s))return j.yo('Prendida. Y nadie que mire.');if(!num(s+'.pasos'))j.marcar(s+'.pasos',1);await j.decir(d,FRASES[d].luz);if(j.cuenta('ronda.luces')===1)await j.yo('Me ven desde el pasillo. Hago una cosa, y apago o me escondo.')}
async function esconder(j){const s=donde(),d=docente(j,s);
  if(!num(s+'.pasos')||!d)return j.yo(CFG[s].escondite.prueba||'Entro justo. Me sirve para cuando venga alguien.');
  j.historia();oculto=true;await j.esperar(500);llega(d);j.sonar('puerta');await j.esperar(600);
  // visita: lo que hace el docente si encuentra algo que le dejaron a propósito. Devuelve qué pasa después de que se va
  const luego=await CFG[s].visita?.(j,d);if(!luego)for(const f of FRASES[d].nada)await j.decir(d,f);
  j.sonar('agarrar');calma(j,s);await j.esperar(300);entra=null;j.sonar('puerta');await j.esperar(500);oculto=false;if(luego)return luego();await j.yo('Se fue. No respiré en todo ese tiempo.')}
async function atrapar(j){const s=donde(),d=docente(j,s)||DOCENTE[s];
  j.historia();llega(d);j.sonar('puerta');await j.esperar(Juego.salas[s].ancho?1500:500);for(const f of FRASES[d].preso)await j.decir(d,f);
  if(d==='rizo')await j.yo('«Conversar» quería decir «a dirección».');
  if(j.tiene('llaveDireccion')){j.quitar('llaveDireccion');j.marcar('direccion.llave',false);await j.narrar('Le sacan la llave y la vuelven a colgar en dirección. Bien alta.')}
  j.marcar('volver.'+j.quien,s);Ronda.trae=d;try{await j.irA('direccion')}finally{Ronda.trae=null}}

// ---------- el conducto une todos los lugares ----------
const comoEsta=(j,q)=>{const m=k=>j.marca(k);
  if(j.esta(q,'direccion'))return m('direccion.llave')?'Sigo en dirección. ¿Quién tiene la llave? Por acá pasa.':'Estoy en dirección. La llave está colgada altísima. Solo no llego. Con otro que me haga patita, sí.';
  return{larralde:m('laboratorio.salvo')?'Lo mío, fichado.':m('laboratorio.libre')?'Ferrando se fue. Tengo la puerta libre.':'Ferrando no se mueve de mi puerta. A Ferrando siempre lo sacamos de la misma manera: gritando.',
    torriani:m('taller.salvo')?'La pared quedó como nueva. Mejor que nueva.':m('taller.torno')?'El torno gira. Tuky está en éxtasis.':m('taller.fusible')?'Ya tengo tensión.':'Acá no anda nada. Falta un fusible. Larry tiene una cajonera entera.',
    cieri:m('preceptoria.salvo')?'Archivado.':'Entre legajos. Joan pasa cada tanto y suspira por la luz.',
    santamaria:m('computacion.salvo')?'El paquete viaja con Zambri. Fin del capítulo.':'Zambri está en la puerta. Me avisa antes de entrar. Creo que es a propósito.',
    fridel:m('patio.salvo')?'Arriba, atrás del tablero.':'Rizzo pasó once veces. Las conté por la sotana.',
    marquevichi:m('tercero.salvo')?'Está entre las bolsas de cemento. Para siempre, o hasta que terminen la obra.':'Acá arriba, con viento. El piso sigue. Por ahora.'}[q]};
async function hablarPor(j){const s=donde();
  const presos=j.todos.filter(q=>j.esta(q,'direccion')).length,preso=s==='direccion';
  const[k]=await j.elegir([['estan','¿Cómo están todos?'],(preso?presos>2:j.marca('laboratorio.tapado')&&!j.marca('laboratorio.libre'))&&['grito','A la cuenta de tres, gritamos todos: ¡Ferrando!'],['nada','Nada. Probaba si andaba.']]);
  if(k==='nada')return j.yo('Contestó el eco. Dice que está bien.');
  if(k==='estan'){for(const q of j.todos)if(q!==j.quien){if(q==='larralde'&&!j.esta(q,'direccion'))j.marcar('laboratorio.tapado');await j.decir(q,comoEsta(j,q))}return}
  if(s==='laboratorio')return j.yo('Si gritamos desde acá, viene para acá. Ya está acá. Que arranque otro, desde otro lado.');
  if(preso)return gritar(j);
  await j.yo('A la cuenta de tres. Uno. Dos…');
  for(const q of j.todos)if(q!==j.quien)await j.decir(q,'¡Ferrandooo!');
  await j.yo('¡FERRANDOOOO!');
  await j.decir('ferrando','¿Quién fue? ¡Ya van a ver! ¡Ya los encuentro!');j.sonar('trueno');
  await j.narrar('Se escucha un balde. Después, una escalera entera.');
  await j.decir('ferrando','¡Estoy bien!');
  j.marcar('laboratorio.libre');await j.decir('larralde','Se fue corriendo de mi puerta. Con una sola zapatilla.');
  await Ronda.ruido(j,'ferrando')}
// Tres o más presos gritando a la vez descolocan a cualquiera. Ferrando abre para retarlos, y por ahí se escapan.
async function gritar(j){
  const l=j.todos.filter(q=>q!==j.quien&&j.esta(q,'direccion'));if(l.length<2)return j.yo('Somos pocos. Para que venga corriendo hay que gritar entre tres, por lo menos.');
  j.historia();await j.yo('A la cuenta de tres. Uno. Dos…');for(const q of l)await j.decir(q,'¡Ferrandooo!');await j.yo('¡FERRANDOOOOO!');
  j.sonar('trueno');await j.narrar('Se escuchan unas zapatillas. Vienen corriendo.');
  const E=Juego._().E;Ronda.trae='ferrando';try{j.sonar('puerta');await j.esperar(600);
    await j.decir('ferrando','¿Quién gritó? ¡¿Quién gritó?!');await j.decir('ferrando','¡Saquen una hoja! ¡Tienen una hora! ¡Prueba!');await j.decir(l[0],'¿De qué tema?');await j.decir('ferrando','¡De todos! Uno, diez, once… ¿Dónde dejé las preguntas?');
    await j.yo('Dejó la puerta abierta.')}finally{Ronda.trae=null}
  j.marcar('laboratorio.libre');await Ronda.liberar(j);
  await j.decir('ferrando','Tema uno… ¿Hola?');await j.yo('Le está tomando prueba al banco. Va a aprobar el banco.')}
// Qué se puede entregar, y a quién. Lo usan el conducto y los que coinciden en dirección.
Ronda.entregar=async(j,o,ops,donde)=>{
  const[q]=ops.length===1&&donde==='mano'?[ops[0][0]]:await j.elegir([...ops,['nadie','Mejor me lo quedo.']]);if(q==='nadie')return;
  const s=Object.keys(Juego.salas).find(s=>j.esta(q,s));if(Juego._().E.otros[q].inv.includes(o))return j.decir(q,'De eso ya tengo.');return j.pasar(o,q,s)?q:null};
async function mandar(j,o){const n=Juego.objetos[o].nombre;if(o==='paquete')return j.yo('No. Cada uno cuida el suyo. En paralelo.');if(Juego.objetos[o].grande)return j.yo(Juego.objetos[o].grande);
  const ops=j.todos.filter(q=>q!==j.quien).map(q=>[q,'Para '+Juego.personajes[q].apodo+(j.esta(q,'direccion')?', que está en dirección.':'.')]);
  const q=await Ronda.entregar(j,o,ops);if(!q)return;
  j.sonar('tela');await j.yo(`Va por el conducto: ${n}.`);await j.decir(q,'¡Recibido!')}

// ---------- dibujo ----------
const S=new Pincel();
const quienEntra=id=>id==='direccion'?Ronda.trae:entra;
function oscuridad(g,t,j,id){const entra=quienEntra(id);const E=Juego._().E,dir=E.dir,[mx,my]=Juego.personajes[E.quien].mano||[9,-24],x=E.x+dir*mx,y=E.y+my;
  if(!j.marca(id+'.luz')){
    const q=entra&&Juego.salas[id].gente?.[entra],color=Juego.salas[id].penumbra||'rgba(16,8,52,.78)';
    A.noche(g,q?[q.x,q.y-24]:[x,y],q?[g.ox+160+Math.sin(t/700)*(q.x-g.ox>160?100:110),96+Math.sin(t/430)*20]:oculto?null:Juego.raton,q?36:32,{calle:false,color});
    for(const b of Juego.salas[id].brillos?.(j)||[])g.luz(...b)}
  else if(CFG[id]?.suave?.(j))g.r(g.ox,0,320,160,'rgba(40,12,40,.42)');
  if(oculto){for(const k of[-4,3])if(t%2600>180){g.e(E.x+k,E.y-16,2.6,3,'#fffdf2');g.e(E.x+k+Math.sin(t/600),E.y-15.6,1,1.2,A.TINTA)};return}
  if(entra)return;
  linterna(g,x,y,dir);for(const q of j.todos){const o=E.otros[q];if(o?.sala===id){const d=o.dir||1;const[a,b]=Juego.personajes[q].mano;linterna(g,o.x+d*a,o.y+b,d)}}}
function linterna(g,x,y,d){g.v([[x-d,y],[x+d*4,y-.4]],3.6,A.TINTA);g.v([[x-d,y],[x+d*4,y-.4]],2.3,'#ffd23c');g.v([[x+d*5,y-2.6],[x+d*5,y+1.8]],3,A.TINTA);g.v([[x+d*5,y-2.4],[x+d*5,y+1.6]],1.7,'#fffbd0');g.e(x+d*.6,y+.6,1.7,1.5,'#f6bd94')}
// Al docente no se lo ve. Se escucha algo del otro lado, y la palabra sale de la puerta para el que juega sin sonido.
// Lejos: cada tanto y bajito. Cerca: más seguido, y se ve luz por abajo de la puerta. En la puerta: sin parar, y se ven los pies.
const SUENA={ferrando:[['pasos','TAC TAC TAC'],['choque','PUM'],['pasos','TAC TAC'],['llaves','CLIN CLIN']],tuky:[['pasos','TOC TOC TOC'],['murmullo','MMM'],['pasos','TOC TOC'],['tos','EJEM']],elisa:[['tos','COF COF'],['pasos','TIC TIC TIC'],['tos','EJEM EJEM'],['llaves','CLIN CLIN']],
  rizo:[['pasos','FRU FRU'],['llaves','TIQUI TIQUI'],['pasos','FRU FRU FRU'],['murmullo','PSS PSS PSS']],joan:[['llaves','CLIN CLIN CLIN'],['pasos','TAP TAP'],['tos','EJEM'],['pasos','TAP TAP TAP']]};
const CADA=[6500,2600,1100],FUERZA=[.3,.65,1.1];let vez='',sono=null;
function ruidos(g,t,j,id){const c=CFG[id];if(!c.vidrio||contagiado(id))return;const q=j.marca(id+'.ferrando')?'ferrando':vigila(j,id)?DOCENTE[id]:null;if(!q)return;
  const[x,y,w]=c.vidrio,p=Math.min(2,num(id+'.pasos')),n=Math.floor(t/CADA[p]),k=id+p+n,X=x+w/2,lejos=Math.abs(Juego._().E.x-X)>260;
  if(k!==vez){vez=k;const l=SUENA[q],[fx,texto]=l[p>1?0:n%l.length];sono={t,texto,p};Sonido.fx(fx,FUERZA[p]*(lejos?.6:1))}
  if(p){g.v([[x-6,118],[x+w+6,118]],2.2,'#ffc45c');if(p>1)for(const d of[-6,5]){const m=Math.sin(t/260)*2;g.v([[X+d+m,118],[X+d+4+m,118]],2.6,A.TINTA)}}
  const e=(t-sono.t)/1500;if(e>=1)return;const f=.8+sono.p*.3,W=[...sono.texto].length*5.6*f,tiembla=sono.p>1?Math.sin(t/40)*.8:0;
  const px=Math.max(g.ox+5,Math.min(g.ox+315-W,X-W/2)),cx=g.x;cx.save();cx.globalAlpha=Math.min(1,(1-e)*2)*[.75,.95,1][sono.p];cx.translate(px+tiembla,Math.max(6,y+16-e*9));cx.rotate(-.05);cx.scale(f,f);A.letras(g,sono.texto,0,0,Juego.personajes[q].color,A.TINTA);cx.restore()}
}
