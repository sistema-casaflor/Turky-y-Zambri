// Lo que comparten los cinco lugares: dibujos, los otros profesores y el reparto después de la fuga.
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
  // de noche, con una luz prendida
  noche(g,luces,fuerza='#8d93c4'){g.x.globalCompositeOperation='multiply';g.r(0,0,320,160,fuerza);g.x.globalCompositeOperation='source-over';for(const[x,y,r,c='#ffd98a',f=.6]of luces)g.luz(x,y,r,c,f,.9,10);g.vineta(.38)},
};

// ---------- los otros profesores (inventados, con apodos provisorios) ----------
const profe=(n,nombre,color,{pelo,pelado,piel='#e6b48e',saco,sacoS,pant='#3a4058',camisa='#f0ede0',corbata,extra})=>Juego.personaje(n,{nombre,color,alto:53,dibujar(p,{t,habla}){
  p.r(20,44,4,15,pant);p.r(25,44,4,15,pant);p.r(19,59,6,3,'#1c1620');p.r(25,59,7,3,'#1c1620');
  p.poli([[17,24],[31,24],[32,47],[16,47]],saco);p.r(16,28,3,19,sacoS);p.poli([[24,23],[29,23],[27,36]],camisa);if(corbata)p.r(26,25,2,10,corbata);
  p.r(15,25,4,16,sacoS);p.r(15,41,3,3,piel);p.r(29,25,4,16,saco);p.r(30,41,3,3,piel);
  p.r(23,20,4,4,piel);p.r(20,10,11,11,piel);p.r(31,14,2,3,piel);p.r(20,14,2,4,'#00000022');
  if(!pelado){p.r(19,8,12,4,pelo);p.r(19,9,3,8,pelo)}else p.r(19,13,3,5,pelo);
  p.r(24,13,2,2,'#1f1a24');p.r(28,13,2,2,'#1f1a24');p.r(26,18,4,habla?2:1,'#6e2a30');extra?.(p,t);Dibujo.contorno(p,'#0c0a18')}});
profe('dire','el Dire','#c8d0ff',{pelado:true,pelo:'#8d8f9c',saco:'#23283c',sacoS:'#171b2c',corbata:'#8a2a34',extra:p=>{p.r(23,11,3,1,'#8d8f9c');p.r(27,11,3,1,'#8d8f9c')}});
profe('bit','Bit','#a0ffb0',{pelo:'#5c4634',saco:'#dfe4ea',sacoS:'#b4bcc8',extra:(p,t)=>{p.r(23,12,4,1,'#222');p.r(27,12,4,1,'#222');p.r(23,15,8,1,'#222');p.r(29,30,2,3,'#3f78b8');p.p(30,29,Math.floor(t/500)%2?'#ff4a4a':'#6a2020')}});
profe('amen','Amén','#fff3b0',{pelo:'#b8b2a8',saco:'#6a4a7a',sacoS:'#513860',extra:p=>{p.r(26,30,1,6,'#e8c65a');p.r(24,32,5,1,'#e8c65a')}});

// ---------- cómo contesta cada uno cuando no hay nada especial ----------
Juego.respuestas('cieri',{mirar:['Lo miro. Consta en actas.','Pertenece al colegio. O sea que lo pagamos nosotros.'],agarrar:['Si lo agarro, mañana hay una cuota para reponerlo.'],usar:['No figura en el reglamento cómo se usa.'],abrir:['Cerrado. Como la contabilidad.'],hablar:['No declara.'],empujar:['Pesa más que un gimnasio. Y el gimnasio no lo hicieron por el peso.'],con:['Probé la combinación. Resultado negativo. Lo anoto.']});
Juego.respuestas('fridel',{mirar:['Lo observé once segundos. No hizo nada sospechoso. Eso es sospechoso.','Tomo nota: es exactamente lo que parece.'],agarrar:['No. Primero hay que ver si es una prueba o un mueble.'],usar:['Lo intenté según el método científico. No anda.'],abrir:['No abre. Tercer caso documentado esta noche.'],hablar:['No contesta. Es un testigo difícil.'],empujar:['Se movió cero milímetros. Error estimado: cero.'],con:['Son dos hechos aislados. No hay relación. Por ahora.']});
Juego.respuestas('larralde',{mirar:['Sin tensión. Me refiero a la eléctrica.','No tiene leds. Pierdo el interés.'],agarrar:['No lo agarro sin saber qué voltaje tiene.'],usar:['Le falta algo. Casi siempre es masa.'],abrir:['Circuito abierto sería lo contrario. Está cerrado.'],hablar:['No responde. Puede ser la impedancia.'],empujar:['Alta resistencia. Color marrón, negro, naranja.'],con:['No son compatibles. Uno de los dos va a terminar echando humo.']});
Juego.respuestas('santamaria',{mirar:['Así, a primera vista, es un objeto. Por eso mismo desconfío.','En un cuento, esto aparecería de nuevo al final.'],agarrar:['Lo dejo. Todo narrador sabe cuándo no tocar algo.'],usar:['No encuentro el uso. Tampoco le encuentro la metáfora.'],abrir:['No se abre. Queda a interpretación del lector.'],hablar:['Guarda silencio. Escribe mejor que yo.'],empujar:['Se resiste. Un personaje secundario con carácter.'],con:['Lo junté y no pasó nada. Nota al pie: insistir.']});
Juego.respuestas('torriani',{mirar:['Bien hecho no está. Pero está hecho.','Tolerancia: más o menos un metro.'],agarrar:['Está abulonado. Y mal.'],usar:['Se podría usar, si estuviera terminado. Como el gimnasio.'],abrir:['No cede. Con una barreta es otra conversación.'],hablar:['No habla. Las máquinas avisan con ruidos.'],empujar:['Lo muevo dos milímetros. Con dos kilos de cartón, estas paredes no me ofrecen garantías.'],con:['No encastra. Se puede limar, pero no hoy.']});

// ---------- el conducto une el laboratorio y el taller ----------
// Lo que se pasa por el conducto llega si hay alguien del otro lado.
window.Conducto=async(j,o,quien,sala)=>{const n=Juego.objetos[o].nombre;
  if(!j.pasar(o,quien,sala))return j.yo('No hay nadie del otro lado. Se perdería en el sistema, como las cuotas.');
  j.sonar('tela');await j.yo(`Va por el conducto: ${n}.`);await j.decir(quien,'¡Recibido!')};

// ---------- después de la fuga: cada uno a su lugar ----------
Juego.repartir=async j=>{
  const g={larralde:{sala:'laboratorio',x:150,y:136},torriani:{sala:'taller',x:120,y:138},cieri:{sala:'preceptoria',x:140,y:136},santamaria:{sala:'biblioteca',x:170,y:136},fridel:{sala:'patio',x:130,y:138}};
  for(const k in g)g[k]={dir:1,inv:[],...g[k]};
  j.grupo(g);
  await j.narrar('Veinte minutos después, Zambri volvió con refuerzos y les dio una sola orden:');
  await j.narrar('«Cada uno cuida una puerta. De frente. Y no se den vuelta por nada».');
  await j.cambiar('larralde')};
// Presentación de cada lugar, una sola vez. autor: quién lo sigue escribiendo.
Juego.expediente=async(j,lugar,n,titulo,autor)=>{if(j.marca(lugar+'.visto'))return false;await j.narrar(`Expediente secreto n.º ${n}: ${titulo}. Esta parte la continúa ${autor}.`);j.marcar(lugar+'.visto');return true};
}
