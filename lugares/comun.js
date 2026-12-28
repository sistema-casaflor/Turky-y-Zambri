// Lo que comparten los lugares: dibujos, los otros profesores y el reparto después de la fuga.
{
const A=Arte,{Pincel,azar}=Dibujo;

// ---------- dibujos para armar un aula ----------
const Aula=window.Aula={
  // pared, zócalo pintado y piso
  base(g,{pared=['#a8987c','#c3b18c'],franja=['#8aa6cc','#6f8bb6'],piso=['#70757c','#a2a5a6'],junta='#585e6a'}={}){g.grad(0,0,320,66,pared);g.grad(0,66,320,52,franja);g.r(0,64,320,3,'#e6e2d2');g.r(0,67,320,1,'#51658e');g.r(0,113,320,5,'#3f4868');A.baldosas(g,118,160,piso[0],piso[1],junta);const R=azar(9);for(let i=0;i<60;i++)g.r(R()*320,R()*62,2+R()*6,1,'#00000012')},
  puerta(g,x,abierta,cartel){g.r(x-4,44,34,74,'#3c4662');g.r(x,48,26,70,abierta?'#0b0d20':'#7f5a3c');if(abierta){g.grad(x+2,50,22,68,['#141c40','#2c3a78']);g.poli([[x,48],[x+6,52],[x+6,118],[x,118]],'#8c6644')}else{g.r(x,48,1,70,'#ad8056');g.r(x+4,53,18,22,'#26334e');g.r(x+4,80,18,30,'#6b4930');g.r(x+21,84,3,2,'#e6c45c')}if(cartel){const w=cartel.length*6+5;g.r(x+13-w/2,34,w,9,'#e8e6da');A.letras(g,cartel,Math.round(x+16-w/2),36,'#28304e')}},
  ventana(g,x,y,w=34,h=40){g.r(x-3,y-3,w+6,h+6,'#e9e7da');g.grad(x,y,w,h,['#141c48','#2c3a78','#40508c']);g.r(x+w/2,y,1,h,'#e9e7da');g.r(x,y+h/2,w,1,'#e9e7da');g.r(x-5,y+h+3,w+10,3,'#b5b3a8')},
  mesa(g,x,y,w,h=18,c='#8c6644'){g.r(x,y,w,4,c);g.r(x,y,w,1,'#d8a870');g.r(x,y+4,w,1,'#3a2620');g.r(x+3,y+5,3,h,'#4b5060');g.r(x+w-6,y+5,3,h,'#4b5060')},
  conducto(g,x,y){g.r(x,y,26,16,'#7f88a4');g.r(x+1,y+1,24,14,'#1a2040');for(let i=0;i<4;i++)g.r(x+2,y+3+i*3,22,1,'#9aa4c0');for(const[a,b]of[[1,1],[24,1],[1,14],[24,14]])g.p(x+a,y+b,'#e8e8ee')},
  // el paquete de revistas, para dibujarlo donde esté escondido
  paquete(g,x,y){g.r(x,y,16,10,'#ececec');g.r(x,y,16,1,'#fff');g.r(x+1,y+2,14,2,'#4a4a55');g.r(x+1,y+6,14,1,'#9a9aa4');g.r(x,y+9,16,1,'#a8a69a');g.r(x+7,y,2,10,'#a8323a')},
  // de noche. Con la luz del lugar prendida (Aula.clara, lo pone Ronda), se ve todo
  noche(g,luces,fuerza='#8d93c4'){if(Aula.clara){g.x.globalCompositeOperation='multiply';g.r(0,0,320,160,'#efe6cc');g.x.globalCompositeOperation='source-over';g.luz(160,10,190,'#fff0c0',.35,.8,8);g.vineta(.15);return}g.x.globalCompositeOperation='multiply';g.r(0,0,320,160,fuerza);g.x.globalCompositeOperation='source-over';for(const[x,y,r,c='#ffd98a',f=.6]of luces)g.luz(x,y,r,c,f,.9,10);g.vineta(.38)},
};

// ---------- los otros profesores (nombres de ficción) ----------
// alto: en puntos, de los pies a la cabeza. panza: cuánto se ensancha de cada lado.
const profe=(n,nombre,color,{alto=53,panza=0,pelo,pelado,piel='#e6b48e',saco,sacoS,pant='#3a4058',camisa='#f0ede0',corbata,extra})=>Juego.personaje(n,{nombre,color,alto,dibujar(p,{t,habla}){
  const d=53-alto,c=47+Math.round(d*.4),b=panza,H=d;                  // d: cuánto baja la cabeza. c: dónde termina el saco
  p.r(20-(b>>1),c-3,4+(b>>1),62-c,pant);p.r(25,c-3,4+(b>>1),62-c,pant);p.r(19-(b>>1),59,6,3,'#1c1620');p.r(25+(b>>1),59,7,3,'#1c1620');
  p.poli([[17,24+H],[31,24+H],[32+b,c-8],[31+b,c],[17-b,c],[16-b,c-8]],saco);p.poli([[17,26+H],[19,26+H],[19-b,c],[16-b,c]],sacoS);
  p.poli([[24,23+H],[29,23+H],[27+(b>>1),36+H]],camisa);if(corbata)p.r(26,25+H,2,10,corbata);
  p.r(15-b,25+H,4,16,sacoS);p.r(15-b,41+H,3,3,piel);p.r(29+b,25+H,4,16,saco);p.r(30+b,41+H,3,3,piel);if(b){p.r(16-b,24+H,4+b,4,sacoS);p.r(28,24+H,4+b,4,saco)}
  p.r(23,20+H,4,4,piel);p.r(20,10+H,11,11,piel);if(b)p.r(21,19+H,11,3,piel);p.r(31,14+H,2,3,piel);p.r(20,14+H,2,4,'#00000022');
  if(!pelado){p.r(19,8+H,12,4,pelo);p.r(19,9+H,3,8,pelo)}else p.r(19,13+H,3,5,pelo);
  p.r(24,13+H,2,2,'#1f1a24');p.r(28,13+H,2,2,'#1f1a24');p.r(26,18+H,4,habla?2:1,'#6e2a30');extra?.(p,t,H);Dibujo.contorno(p,'#0c0a18')}});
// Joan, el director: gordo, de traje y corbata, pelo negro corto.
profe('joan','Joan','#c8d0ff',{alto:54,panza:5,pelo:'#17141c',saco:'#2b3148',sacoS:'#1d2235',pant:'#23283c',corbata:'#8a2a34',extra:(p,t,H)=>{p.r(23,11+H,3,1,'#17141c');p.r(27,11+H,3,1,'#17141c');p.r(26,35+H,3,1,'#c9b98a')}});
// Ferrando, de técnicas digitales: pelado, medio alto, de sport y con zapatillas. Torpe: un cordón siempre desatado.
profe('ferrando','Ferrando','#a0ffb0',{alto:57,pelado:true,pelo:'#6a5a50',saco:'#2f7fae',sacoS:'#215e86',camisa:'#f0ede0',pant:'#39415e',extra:(p,t,H)=>{
  p.r(26,25+H,1,18,'#e8e8ee');p.l(18,26+H,16,42,'#e8e8ee');p.l(31,26+H,31,42,'#e8e8ee');p.r(21,47,1,12,'#e8e8ee');p.r(28,47,1,12,'#e8e8ee');
  p.r(18,59,8,3,'#f4f4f0');p.r(25,59,8,3,'#f4f4f0');p.r(20,59,3,1,'#d8443a');p.r(27,59,3,1,'#d8443a');p.r(33,60+Math.floor(t/400)%2,3,1,'#fff');
  p.r(22,10+H,4,1,'#fbe0c4');p.r(23,12+H,3,1,'#6a5a50');p.r(27,11+H,3,1,'#6a5a50');p.r(18,29+H,1,4,'#e8a03a')}});
// Rizo, el cura, que da catequesis: bajito, regordete, colorado, pelo negro.
profe('rizo','Rizo','#fff3b0',{alto:46,panza:3,piel:'#dc8068',pelo:'#17141c',saco:'#2a2632',sacoS:'#1b1822',pant:'#1f1c28',camisa:'#2a2632',extra:(p,t,H)=>{p.r(24,23+H,5,2,'#f4f2ea');p.r(27,30+H,1,6,'#e8c65a');p.r(25,32+H,5,1,'#e8c65a');p.r(28,16+H,2,1,'#c9604e')}});

// ---------- cómo contesta cada uno cuando no hay nada especial ----------
Juego.respuestas('cieri',{mirar:['Lo miro. Consta en actas.','Pertenece al colegio. O sea que lo pagamos nosotros.'],agarrar:['Si lo agarro, mañana hay una cuota para reponerlo.'],usar:['No figura en el reglamento cómo se usa.'],abrir:['Cerrado. Como la contabilidad.'],hablar:['No declara.'],empujar:['Pesa más que un gimnasio. Y el gimnasio no lo hicieron por el peso.'],con:['Probé la combinación. Resultado negativo. Lo anoto.']});
Juego.respuestas('fridel',{mirar:['Lo observé once segundos. No hizo nada sospechoso. Eso es sospechoso.','Tomo nota: es exactamente lo que parece.'],agarrar:['No. Hoy la idea es que haya menos huellas mías.'],usar:['Lo intenté según el método científico. No anda.'],abrir:['No abre. Tercer caso documentado esta noche.'],hablar:['No contesta. Es un testigo difícil.'],empujar:['Se movió cero milímetros. Error estimado: cero.'],con:['Son dos hechos aislados. No hay relación. Por ahora.']});
Juego.respuestas('larralde',{mirar:['Sin tensión. Me refiero a la eléctrica.','No tiene leds. Pierdo el interés.'],agarrar:['No lo agarro sin saber qué voltaje tiene.'],usar:['Le falta algo. Casi siempre es masa.'],abrir:['Circuito abierto sería lo contrario. Está cerrado.'],hablar:['No responde. Puede ser la impedancia.'],empujar:['Alta resistencia. Color marrón, negro, naranja.'],con:['No son compatibles. Uno de los dos va a terminar echando humo.']});
Juego.respuestas('santamaria',{mirar:['Así, a primera vista, es un objeto. Por eso mismo desconfío.','En un cuento, esto aparecería de nuevo al final.'],agarrar:['Lo dejo. Todo narrador sabe cuándo no tocar algo.'],usar:['No encuentro el uso. Tampoco le encuentro la metáfora.'],abrir:['No se abre. Queda a interpretación del lector.'],hablar:['Guarda silencio. Escribe mejor que yo.'],empujar:['Se resiste. Un personaje secundario con carácter.'],con:['Lo junté y no pasó nada. Nota al pie: insistir.']});
Juego.respuestas('torriani',{mirar:['Bien hecho no está. Pero está hecho.','Tolerancia: más o menos un metro.'],agarrar:['Está abulonado. Y mal.'],usar:['Se podría usar, si estuviera terminado. Como el gimnasio.'],abrir:['No cede. Con una barreta es otra conversación.'],hablar:['No habla. Las máquinas avisan con ruidos.'],empujar:['Lo muevo dos milímetros. Con dos kilos de cartón, estas paredes no me ofrecen garantías.'],con:['No encastra. Se puede limar, pero no hoy.']});
Juego.respuestas('marquevichi',{mirar:['Lo miro. Se mantiene en pie. Viniendo de donde vengo, es un montón.','Nada raro. Yo ya estaba acá y nadie me lo preguntó.'],agarrar:['Mejor no. En este colegio, cuando se saca algo, se cae otra cosa.'],usar:['No le encuentro la manija.'],abrir:['Cerrado. Por una vez, algo terminado.'],hablar:['No me registra. Estoy acostumbrado.'],empujar:['No empujo nada que esté apoyado en este edificio.'],con:['No va. Pero probarlo no costaba nada. Ni un peso, digamos.']});

// ---------- los seis escondites ----------
// Cada uno ya había repartido copias de la número 3 en un lugar. Tiene que recuperarlas y hacerlas desaparecer, para no dejar huellas.
// Nadie pierde por tardar. Con los seis a salvo termina lo hecho hasta ahora.
const LUGARES=['laboratorio','taller','preceptoria','biblioteca','patio','gimnasio'],CUENTA=['','un','dos','tres','cuatro','cinco','seis'];
Juego.objeto('paquete',{nombre:'paquete de Hechos',icono:p=>{p.r(3,6,18,14,'#ececec');p.r(3,6,18,1,'#fff');p.r(5,8,14,3,'#4a4a55');for(let y=13;y<19;y+=2)p.r(6,y,11,1,'#8a8f9c');p.r(3,20,18,2,'#b5b3a8');p.r(11,6,2,16,'#a8323a')},
  mirar:'Cuarenta ejemplares de la número 3, atados con hilo. Ahora son cuarenta huellas.',abrir:'Ya la leí. Y si desato el hilo, no lo vuelvo a atar nunca más.',conNada:'Ahí la encuentran en dos minutos. Dos minutos de verdad, no de los de Tuky.'});
Juego.sacarPaquete=async(j,lugar,...textos)=>{j.marcar(lugar+'.paquete');j.dar('paquete');for(const t of textos)await j.yo(t)};
Juego.salvar=async(j,lugar,...textos)=>{
  const van=LUGARES.filter(l=>l===lugar||j.marca(l+'.salvo')).length;
  j.sonar('hallazgo');for(const t of textos)await j.yo(t);
  const n=LUGARES.length;
  if(van<n){j.marcar(lugar+'.salvo');j.quitar('paquete');return j.yo(van===1?`Un paquete a salvo. Faltan ${CUENTA[n-1]}.`:n-van===1?`Van ${CUENTA[van]} paquetes a salvo. Falta uno solo.`:`Van ${CUENTA[van]} paquetes a salvo. Faltan ${CUENTA[n-van]}.`)}
  await j.narrar('Seis paquetes, seis lugares y ni una sola huella. Zambri declara que no vio nada.');
  await j.narrar('Faltan las que les sacó Tuky. Están en la sala de profesores, bajo llave.');
  j.marcar(lugar+'.salvo');j.quitar('paquete');await j.creditos()};

// ---------- después de la fuga: cada uno a su lugar ----------
Juego.repartir=async j=>{
  const g={larralde:{sala:'laboratorio',x:150,y:136},torriani:{sala:'taller',x:120,y:138},cieri:{sala:'preceptoria',x:140,y:136},santamaria:{sala:'biblioteca',x:170,y:136},fridel:{sala:'patio',x:130,y:138},marquevichi:{sala:'gimnasio',x:176,y:138}};
  for(const k in g)g[k]={dir:1,inv:[],...g[k]};
  j.grupo(g);
  await j.cambiar('larralde')};
// Presentación de cada lugar, una sola vez. autor: quién lo sigue escribiendo.
Juego.expediente=async(j,lugar,n,titulo,autor)=>{if(j.marca(lugar+'.visto'))return false;await j.narrar(`Expediente secreto n.º ${n}: ${titulo}. Esta parte la continúa ${autor}.`);j.marcar(lugar+'.visto');return true};
}
