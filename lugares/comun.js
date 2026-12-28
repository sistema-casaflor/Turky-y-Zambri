// Lo que comparten los lugares: dibujos, los otros profesores y el reparto después de la fuga.
{
const A=Arte,{Pincel,azar}=Dibujo;

// ---------- dibujos para armar un aula ----------
const {pieza,caja,TINTA}=A;
const Aula=window.Aula={
  // abierta: true, o 'der' si la hoja abre para la derecha
  // Dos metros al lado de alguien de uno setenta: de 24 a 118 de alto
  puerta(g,x,abierta,ancho=1.14){A.agrandar(g,x+13,ancho,1.25,()=>{pieza(g,[[x-5,45],[x+31,43.2],[x+29.6,119],[x-3,119]],'#5c4490',1.6);g.v([[x-3.4,46],[x+29.6,44.4]],.9,'#9c80d0');
    if(abierta){g.poli([[x-.6,48.6],[x+26.4,47.4],[x+25.4,118.4],[x+.8,118.4]],'#24206c');g.poli([[x+6,60],[x+26,58],[x+25.4,118.4],[x+6,118.4]],'#3c3c9c');g.poli([[x+6,106],[x+25.8,105],[x+25.4,118.4],[x+6,118.4]],'#6c5cb8');const d=abierta==='der',E=v=>d?x*2+26-v:v;pieza(g,[[E(x-.6),48.6],[E(x+7),54],[E(x+7),122],[E(x+.4),118.4]],'#a84838',1.2);g.e(E(x+5.4),88,1.2,1.4,'#ffd45c');return}
    pieza(g,[[x-.6,48.6],[x+26.4,47.4],[x+25.4,118.4],[x+.8,118.4]],'#d87838',1.2);g.poli([[x+22.6,47.6],[x+26.4,47.4],[x+25.4,118.4],[x+22,118.4]],'#a84838');
    const v=[[x+3.6,53.6,1],[x+22,52.6,1],[x+21.6,75,1],[x+4,75.6,1]];pieza(g,v,'#2c4c8c',1.2);g.en(v,()=>{g.poli([[x+13,51],[x+18,51],[x+9,77],[x+4,77]],'#4c7cbc')});
    g.poli([[x+4.6,82],[x+20.6,81.4],[x+20,112],[x+5.4,112]],'#a84838');g.poli([[x+6,83.6],[x+20.6,83],[x+20,112],[x+6.8,112]],'#c4643c');g.e(x+23,86.4,1.9,1.9,TINTA);g.e(x+23,86,1.4,1.4,'#ffd45c')})},
  // cartel centrado en x, apenas torcido
  cartel(g,x,y,t,c='#fffae0',tinta='#4c3880'){const w=t.length*5.6+7;pieza(g,[[x-w/2,y-3.6],[x+w/2,y-5],[x+w/2,y+5],[x-w/2+.4,y+6]],c,1.2);g.x.save();g.x.translate(x-w/2+4,y-2.4);g.x.rotate(-1/w);A.letras(g,t,0,0,tinta);g.x.restore()},
  ventana(g,x,y,w=34,h=40,rejas){const q=[[x-.8,y+.6,1],[x+w+.6,y-.8,1],[x+w,y+h,1],[x,y+h,1]];g.v([...q,q[0]],7,TINTA);g.v([...q,q[0]],5,'#ffe4b0');g.f(q,'#24307c');g.en(q,()=>{g.f([[x-4,y+h*.62],[x+w*.4,y+h*.5],[x+w+4,y+h*.6],[x+w+4,y+h+4],[x-4,y+h+4]],'#3c50a8');A.luna(g,x+w*.7,y+h*.26,4.4,'#4c60b8');for(const[a,b]of[[.2,.2],[.42,.36],[.15,.45],[.5,.12]])g.e(x+w*a,y+h*b,.6,.6,'#e0e8ff')});
    g.v([[x+w/2,y],[x+w/2+.4,y+h]],2,'#ffe4b0');g.v([[x,y+h/2],[x+w,y+h/2-.6]],2,'#ffe4b0');if(rejas)for(let i=0;i<=4;i++){const X=x+2+i*(w-4)/4;g.v([[X,y-3],[X+.4,y+h+3]],1.9,TINTA);g.v([[X-.3,y-3],[X+.1,y+h+3]],.8,'#7c68b8')}
    pieza(g,[[x-5,y+h+2.6],[x+w+5,y+h+2],[x+w+4,y+h+6.4],[x-4,y+h+6.4]],'#ffe4b0',1.2)},
  mesa(g,x,y,w,h=18,c='#d06c40',s='#7c2c44'){for(const X of[x+4,x+w-7])pieza(g,[[X,y+3],[X+4,y+3],[X+3,y+5+h],[X+.6,y+5+h]],s,1.1);pieza(g,[[x+2,y+3],[x+w-2,y+3],[x+w-3.4,y+8],[x+3.4,y+8]],s,1.1);pieza(g,[[x-1,y-.4],[x+w+1,y-1.2],[x+w+.4,y+3.8],[x-.4,y+4]],c,1.3);g.v([[x+1,y+.7],[x+w-1,y]],.9,'#ffa864')},
  conducto(g,x,y){pieza(g,[[x-.6,y+.6],[x+26.4,y-.6],[x+26,y+16],[x+.2,y+16]],'#a8a4d4',1.4);g.v([[x+1,y+1.8],[x+25,y+.8]],.8,'#e4e0ff');g.poli([[x+2.4,y+3],[x+23.8,y+2.2],[x+23.6,y+13.8],[x+2.6,y+13.8]],'#180c30');for(let i=0;i<4;i++)g.v([[x+3.4,y+4.8+i*2.6],[x+22.8,y+4.2+i*2.6]],1.1,'#7c74b4');for(const[a,b]of[[1.2,1.8],[24.8,1],[1.4,14.8],[24.8,14.8]])g.e(x+a,y+b,.6,.6,TINTA)},
  // el paquete de revistas, para dibujarlo donde esté escondido
  paquete(g,x,y){for(let i=2;i>=0;i--)pieza(g,[[x-.4+i*.5,y+6-i*2.4],[x+16-i*.4,y+5.4-i*2.4],[x+16.2-i*.4,y+10-i*2.4],[x-.2+i*.5,y+10-i*2.4]],i?'#e0d4e8':'#fffae0',1);g.poli([[x+.8,y+.4],[x+15,y],[x+15.2,y+4.4],[x+.6,y+4.6]],'#fffae0');g.v([[x+2.6,y+2],[x+11,y+1.7]],1.5,'#403058');g.v([[x+8.4,y],[x+8.4,y+10]],1.7,'#e8304c');g.v([[x+8.4,y],[x+6,y-2.4],[x+8.4,y-.4],[x+11,y-2.2],[x+8.4,y]],.9,'#e8304c')},
  silla(g,x,y,c,s){pieza(g,[[x,y],[x+22,y-1],[x+24,y+34],[x-2,y+34]],c,1.4,true);g.f([[x+15,y+1],[x+22,y],[x+23.4,y+33],[x+16,y+33]],s);for(const[a,b]of[[6,9],[14,8.6],[10,18]])g.e(x+a,y+b,.9,.9,s)},
  // de noche. Con la luz del lugar prendida (Aula.clara, lo pone Ronda), se ve todo
  noche(g,luces){if(Aula.clara)return;g.x.globalCompositeOperation='multiply';g.r(0,0,320,160,'#a49ce8');g.x.globalCompositeOperation='source-over';for(const[x,y,r,c='#ffd98a',f=.6]of luces)g.luz(x,y,r,c,f,.9,8)},
};

// ---------- los otros profesores (nombres de ficción) ----------
const FILO='#1c1444',{ciclo,piernas,brazo,ojo,guino,boca,cabeza,aclarar}=Cuerpo;
// Joan, el director: un trompo de traje. Hombros enormes, piernitas y papada.
Juego.personaje('joan',{nombre:'Joan',color:'#c8d0ff',alto:68,dibujar(p,{t,habla,anda}){
  const f=ciclo(t,anda,110),Y=f===null?(Math.sin(t/800)>.3?-.5:0):-Math.abs(Math.sin(f))*1.2,sw=f===null?0:Math.sin(f)*4,c='#4a5490',s='#2a2a60',pi='#f4b48c',ps='#c87868';
  brazo(p,[13,-42+Y],[17-sw*.3,-32+Y],[15-sw,-22+Y],{tela:s,piel:ps,g:6});
  piernas(p,f,{alto:17,sep:5,g:7,c:'#3c4478',s:'#24244e',pie:'#38203c',pieS:'#1e1030',largo:10,paso:5});
  p.fs([[-10,-46+Y],[0,-49+Y],[11,-46+Y],[17,-36+Y],[18,-25+Y],[13,-15+Y],[0,-13+Y],[-14,-15+Y],[-18,-25+Y],[-16,-37+Y]],c,s,4,-.6);
  p.f([[0,-49+Y,1],[10,-47+Y,1],[9.4,-36+Y],[7,-27+Y,1]],'#fdf6e0');p.f([[4,-46+Y,1],[7,-46+Y,1],[9.4,-33+Y],[8,-27+Y,1],[5.4,-32+Y]],'#c8284c');p.v([[5,-39+Y],[8,-40+Y]],1.2,'#ffd45c');p.v([[5.6,-35+Y],[8.8,-36+Y]],1.2,'#ffd45c');
  p.v([[-1,-48+Y],[2,-37+Y],[7,-27+Y]],2.6,aclarar(c,.18));p.v([[11,-46+Y],[11,-36+Y],[8.4,-27+Y]],2,s);p.e(8.6,-23+Y,1,1,'#ffd45c');p.f([[-9,-39+Y,1],[-4.6,-40+Y,1],[-4.6,-37+Y,1],[-9,-36+Y,1]],'#fdf6e0');
  cabeza(p,2,-46+Y,{t,habla},()=>{
    p.e(-6.6,-10,2,2.6,ps);p.fs([[-9,-3],[-7,-9],[-5.6,-16],[0,-19],[6,-16],[7,-10],[10,-4],[7,1],[0,2.6],[-6,1.4]],pi,ps,2.6,-.6);
    p.v([[-4,-.4],[2,1.2],[7.4,-.6]],.9,ps);
    p.f([[-7.4,-8,1],[-7.6,-15],[-4,-20.4],[2,-21.4],[7.6,-18],[7.6,-14.6,1],[3,-17],[-2,-16],[-4.6,-12],[-5,-8,1]],'#1e1430');p.v([[-5,-15],[-1,-19],[4,-19]],1,'#5c4c94');
    const q=guino(t,3)?1:.3;ojo(p,6.4,-11.4,1.9,2.3,null,{parp:q,piel:pi,mira:.4});ojo(p,1,-11.4,2.3,2.6,null,{parp:q,piel:pi,mira:.8});
    p.v([[-1.8,-14.4],[1,-14.8],[3,-13.6]],1.7,'#1e1430');p.v([[5,-13.6],[7,-14.6],[8.6,-14]],1.7,'#1e1430');
    boca(p,5,-3.4,habla,{w:5.6});p.fs([[3.6,-10],[6,-10.4],[10,-7.6],[9,-5],[4.4,-5.2]],pi,ps,.6,-.9)});
  brazo(p,[-12,-42+Y],[-18+sw*.3,-32+Y],habla&&Math.floor(t/480)%2?[-6,-32+Y]:[-16+sw,-21+Y],{tela:c,piel:pi,g:6.6,filo:'#1e1c4c',puno:'#fdf6e0'})}});
// Ferrando, de técnicas digitales: pelado, medio alto, de sport y con zapatillas. Torpe: un cordón siempre desatado.
Juego.personaje('ferrando',{nombre:'Ferrando',color:'#a0ffb0',alto:70,dibujar(p,{t,habla,anda}){
  const f=ciclo(t,anda,90),Y=f===null?(Math.sin(t/560)>.4?-.5:0):-Math.abs(Math.sin(f))*1.8,sw=f===null?0:Math.sin(f)*7,c='#1fae9c',s='#147078',pi='#fcc69c',ps='#d88c74';
  brazo(p,[6,-43+Y],[10-sw*.4,-34+Y],[9-sw,-24+Y],{tela:s,piel:ps,g:5});
  piernas(p,f,{alto:27,sep:3.6,g:6.2,c:'#3c68b4',s:'#28407c',pie:'#fffdf2',pieS:'#c0c4e0',largo:12,suela:'#ff5c4c',paso:10});
  if(f===null){p.v([[-4.6,-26],[-5.8,-6]],1,'#fffdf2');p.v([[6,-3],[11,-1.4],[12+Math.sin(t/300),-.6]],.8,'#ff5c4c')}
  p.v([[0,-44+Y],[1.4,-51+Y]],5,ps);
  p.fs([[-6.6,-45+Y],[0,-47+Y],[7,-45+Y],[8.4,-37+Y],[8,-25+Y],[7,-24+Y,1],[-7.4,-23+Y,1],[-8.4,-27+Y],[-8,-38+Y]],c,s,2.4,-.4);
  p.f([[-.6,-47+Y,1],[5.4,-46.6+Y,1],[3.6,-40+Y,1]],'#fffdf2');p.v([[3.8,-40+Y],[4.4,-25+Y]],.9,'#fffdf2');p.v([[-1.4,-47+Y],[1,-42.6+Y],[3.6,-40+Y]],1.8,s);p.v([[-7,-25+Y],[0,-24+Y],[7,-25+Y]],2.2,s);p.v([[1,-45+Y],[3,-36+Y],[5,-45.4+Y]],.7,'#ffd45c');p.e(3,-35+Y,1.3,1.3,'#ff5c4c');
  cabeza(p,1.6,-48+Y,{t,habla},()=>{
    // cabeza de huevo: toda frente
    p.e(-6,-7.6,2.2,3,ps);p.fs([[-5,-3],[-6.6,-9],[-6.8,-16],[-3,-21.4],[3,-22],[7,-17],[6.6,-9],[6,-3],[2.6,.4],[-1.6,0]],pi,ps,2.2,-.7);p.e(1.4,-18.6,2.6,1.4,'#fff0d8',-.3);
    p.f([[-7,-5.6,1],[-8.4,-9],[-7.6,-13,1],[-5.4,-11],[-5,-6.4,1]],'#7c5444');
    const q=guino(t,2)?1:0;ojo(p,6.4,-11,2.4,3.1,null,{parp:q,piel:pi,mira:.3,pup:1});ojo(p,.8,-11,3,3.5,null,{parp:q,piel:pi,mira:.5,pup:1});p.v([[-2,-15.6],[.6,-17],[2.8,-16]],1.3,'#7c5444');p.v([[5,-16],[7,-16.8],[8.8,-15.4]],1.3,'#7c5444');
    boca(p,4.6,-3.4,habla,{w:5.4});p.fs([[4,-9],[6.4,-9.4],[11,-7],[10,-4.6],[4.6,-5]],'#ffb498',ps,.5,-.9)});
  brazo(p,[-6,-42.6+Y],[-10+sw*.4,-34+Y],habla&&Math.floor(t/380)%2?[-1,-39+Y]:[-8+sw,-24+Y],{tela:c,piel:pi,g:5,filo:FILO});p.v([[-7.6,-41+Y],[-11+sw*.4,-34+Y]],.9,'#fffdf2')}});
// Rizzo, el cura, que da catequesis: bajito, regordete, colorado, pelo negro.
Juego.personaje('rizo',{nombre:'Rizzo',color:'#fff3b0',alto:51,dibujar(p,{t,habla,anda}){
  const f=ciclo(t,anda,75),Y=f===null?(Math.sin(t/720)>.3?-.4:0):-Math.abs(Math.sin(f))*1.4,sw=f===null?0:Math.sin(f)*3,c='#4c3c78',s='#2a1e4c',pi='#f48c74',ps='#c05060';
  brazo(p,[9,-26+Y],[12,-20+Y],[11-sw,-13+Y],{tela:s,piel:ps,g:4.8});
  piernas(p,f,{alto:10,sep:4,g:5.6,c:'#3c2c60',s:'#24183e',pie:'#38203c',pieS:'#1e1030',largo:9,paso:4});
  p.fs([[-7,-29+Y],[0,-31+Y],[8,-29+Y],[12,-20+Y],[12,-11+Y],[8,-6+Y],[-8,-6+Y],[-13,-11+Y],[-12,-21+Y]],c,s,3,-.8);
  p.v([[-3,-30+Y],[2,-28.6+Y],[7,-30+Y]],2.6,'#fffdf2');p.v([[1,-28+Y],[4,-20+Y],[7.4,-28+Y]],.7,'#ffd45c');p.v([[4.4,-20+Y],[4.8,-13+Y]],1.6,'#ffd45c');p.v([[2.6,-17.6+Y],[6.6,-17.8+Y]],1.6,'#ffd45c');
  cabeza(p,1.6,-29+Y,{t,habla},()=>{
    p.e(-7.4,-8,2,2.6,ps);p.fs([[-7.6,-3],[-8,-9],[-5,-15],[1,-17],[7,-15],[8.8,-9],[8.4,-3],[4,.6],[-3.6,.6]],pi,ps,2.4,-.6);
    p.f([[-7.4,-7,1],[-9.4,-12],[-7,-18],[0,-21],[6,-19.4],[9,-15],[8,-12.6,1],[4,-15.4],[-1,-14.4],[-4.6,-11.6],[-5.4,-7,1]],'#1e1430');p.v([[-6,-13.4],[-2.4,-17.6],[3,-18]],1,'#5c4c94');
    p.e(-1.6,-4.8,2.2,1.6,'#ff5c5c');p.e(8,-4.6,1.4,1.4,'#ff5c5c');
    const q=guino(t,5)?1:.2;ojo(p,6.6,-9,1.9,2.2,null,{parp:q,piel:pi,mira:.3,pup:.9});ojo(p,1.4,-9,2.2,2.4,null,{parp:q,piel:pi,mira:.6,pup:.9});p.v([[-1,-12.2],[2,-13]],1.4,'#1e1430');p.v([[5.8,-12.8],[8,-12.2]],1.4,'#1e1430');
    boca(p,4.6,-2.6,habla,{w:4.4});p.e(6.4,-6,2.3,1.9,'#ff7468');p.e(6.8,-6.8,.8,.6,'#ffc0a8')});
  if(habla||f!==null)brazo(p,[-8,-26+Y],[-13,-20+Y],[-8+sw,-13+Y],{tela:c,piel:pi,g:5,filo:FILO});else brazo(p,[-8,-26+Y],[-12,-17+Y],[2,-14+Y],{tela:c,piel:pi,g:5,filo:FILO})}});

// ---------- cómo contesta cada uno cuando no hay nada especial ----------
Juego.respuestas('cieri',{mirar:['Lo miro. Consta en actas.','Pertenece al colegio. O sea que lo pagamos nosotros.'],agarrar:['Si lo agarro, mañana hay una cuota para reponerlo.'],usar:['No figura en el reglamento cómo se usa.'],abrir:['Cerrado. Como la contabilidad.'],hablar:['No declara.'],empujar:['Pesa más que el tercer piso. Y el tercer piso no lo terminaron por el peso.'],con:['Probé la combinación. Resultado negativo. Lo anoto.']});
Juego.respuestas('fridel',{mirar:['Lo observé once segundos. No hizo nada sospechoso. Eso es sospechoso.','Tomo nota: es exactamente lo que parece.'],agarrar:['No. Hoy la idea es que haya menos huellas mías.'],usar:['Lo intenté según el método científico. No anda.'],abrir:['No abre. Tercer caso documentado esta noche.'],hablar:['No contesta. Es un testigo difícil.'],empujar:['Se movió cero milímetros. Error estimado: cero.'],con:['Son dos hechos aislados. No hay relación. Por ahora.']});
Juego.respuestas('larralde',{mirar:['Sin tensión. Me refiero a la eléctrica.','No tiene leds. Pierdo el interés.'],agarrar:['No lo agarro sin saber qué voltaje tiene.'],usar:['Le falta algo. Casi siempre es masa.'],abrir:['Circuito abierto sería lo contrario. Está cerrado.'],hablar:['No responde. Puede ser la impedancia.'],empujar:['Alta resistencia. Color marrón, negro, naranja.'],con:['No son compatibles. Uno de los dos va a terminar echando humo.']});
Juego.respuestas('santamaria',{mirar:['Así, a primera vista, es un objeto. Por eso mismo desconfío.','En un cuento, esto aparecería de nuevo al final.'],agarrar:['Lo dejo. Todo narrador sabe cuándo no tocar algo.'],usar:['No encuentro el uso. Tampoco le encuentro la metáfora.'],abrir:['No se abre. Queda a interpretación del lector.'],hablar:['Guarda silencio. Escribe mejor que yo.'],empujar:['Se resiste. Un personaje secundario con carácter.'],con:['Lo junté y no pasó nada. Nota al pie: insistir.']});
Juego.respuestas('torriani',{mirar:['Bien hecho no está. Pero está hecho.','Tolerancia: más o menos un metro.'],agarrar:['Está abulonado. Y mal.'],usar:['Se podría usar, si estuviera terminado. Como el tercer piso.'],abrir:['No cede. Con una barreta es otra conversación.'],hablar:['No habla. Las máquinas avisan con ruidos.'],empujar:['Lo muevo dos milímetros. Con dos kilos de cartón, estas paredes no me ofrecen garantías.'],con:['No encastra. Se puede limar, pero no hoy.']});
Juego.respuestas('marquevichi',{mirar:['Lo miro. Se mantiene en pie. Viniendo de donde vengo, es un montón.','Nada raro. Yo ya estaba acá y nadie me lo preguntó.'],agarrar:['Mejor no. En este colegio, cuando se saca algo, se cae otra cosa.'],usar:['No le encuentro la manija.'],abrir:['Cerrado. Por una vez, algo terminado.'],hablar:['No me registra. Estoy acostumbrado.'],empujar:['No empujo nada que esté apoyado en este edificio.'],con:['No va. Pero probarlo no costaba nada. Ni un peso, digamos.']});

// ---------- los seis escondites ----------
// Cada uno ya había repartido copias de la número 3 en un lugar. Tiene que recuperarlas y hacerlas desaparecer, para no dejar huellas.
// Nadie pierde por tardar. Con los seis a salvo termina lo hecho hasta ahora.
const LUGARES=['laboratorio','taller','preceptoria','computacion','patio','tercero'],CUENTA=['','un','dos','tres','cuatro','cinco','seis'];
Juego.objeto('paquete',{nombre:'paquete de Hechos',icono:p=>{p.x.save();p.x.translate(.8,5);p.x.scale(1.36,1.36);Aula.paquete(p,0,1);p.x.restore()},
  mirar:'Cuarenta ejemplares de la número 3, atados con hilo. Ahora son cuarenta huellas.',abrir:'Ya la leí. Y si desato el hilo, no lo vuelvo a atar nunca más.',conNada:'Ahí la encuentran en dos minutos. Dos minutos de verdad, no de los de Tuky.'});
// Donde estaba la biblioteca ahora está computación, y lo que era el gimnasio es el tercer piso: las partidas guardadas se pasan solas.
Juego.migrar=d=>{if(!d)return d;const ANTES={biblioteca:'computacion',gimnasio:'tercero'},n=s=>typeof s==='string'?s.replace(/^(biblioteca|gimnasio)(?=\.|$)/,l=>ANTES[l]):s;d.sala=n(d.sala);for(const o of Object.values(d.otros||{}))o.sala=n(o.sala);
  if(d.marcas)d.marcas=Object.fromEntries(Object.entries(d.marcas).map(([k,v])=>[n(k),n(v)]));return d};
Juego.sacarPaquete=async(j,lugar,...textos)=>{j.marcar(lugar+'.paquete');j.dar('paquete');for(const t of textos)await j.yo(t)};
Juego.salvar=async(j,lugar,...textos)=>{
  const van=LUGARES.filter(l=>l===lugar||j.marca(l+'.salvo')).length;
  j.sonar('hallazgo');for(const t of textos)await j.yo(t);
  const n=LUGARES.length;
  if(van<n){j.marcar(lugar+'.salvo');j.quitar('paquete');return j.yo(van===1?`Un paquete a salvo. Faltan ${CUENTA[n-1]}.`:n-van===1?`Van ${CUENTA[van]} paquetes a salvo. Falta uno solo.`:`Van ${CUENTA[van]} paquetes a salvo. Faltan ${CUENTA[n-van]}.`)}
  j.historia();await j.narrar('Seis paquetes, seis lugares y ni una sola huella. Zambri declara que no vio nada.');
  await j.narrar('Faltan las que les sacó Tuky. Están en la sala de profesores, bajo llave.');
  j.marcar(lugar+'.salvo');j.quitar('paquete');await j.creditos()};

// ---------- después de la fuga: cada uno a su lugar ----------
Juego.repartir=async j=>{
  j.historia();
  const g={larralde:{sala:'laboratorio',x:150,y:136},torriani:{sala:'taller',x:120,y:138},cieri:{sala:'preceptoria',x:140,y:136},santamaria:{sala:'computacion',x:170,y:136},fridel:{sala:'patio',x:130,y:138},marquevichi:{sala:'tercero',x:176,y:138}};
  for(const k in g)g[k]={dir:1,inv:[],...g[k]};
  j.grupo(g);
  await j.cambiar('larralde')};
// Presentación de cada lugar, una sola vez. autor: quién lo sigue escribiendo.
Juego.expediente=async(j,lugar,n,titulo,autor)=>{if(j.marca(lugar+'.visto'))return false;await j.narrar(`Expediente secreto n.º ${n}: ${titulo}. Esta parte la continúa ${autor}.`);j.marcar(lugar+'.visto');return true};
}
