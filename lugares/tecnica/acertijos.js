// Los acertijos de escuela técnica, uno por lugar. La pista de cada uno está en una Hechos o a la vista, ahí mismo.
// Cada función abre la mesa de trabajo (mesa.js) y devuelve lo que se logró, o null si se dejó para después.
// Qué se gana y qué dice cada personaje va en el guión del lugar.
{
const A=Arte,{pieza,caja,TINTA}=A,{letra}=Mesa,cable=(g,ps,c,w=2.4)=>{g.v(ps,w+1.6,TINTA);g.v(ps,w,c)};
const madera=(g,c='#a85c40',s='#8c4438')=>{g.r(0,0,320,160,c);for(let y=8;y<130;y+=19)g.v([[-2,y],[90,y+1.4],[210,y-1],[322,y+.6]],1,s)};
const tornillo=(g,x,y)=>{g.e(x,y,3,3,TINTA);g.e(x,y,2.2,2.2,'#c8c0f0');g.v([[x-1.4,y-1],[x+1.4,y+1]],.9,TINTA)};
const Tecnica=window.Tecnica={

// ---------- patio: el candado del kiosco ----------
// Pista: Hechos 2, contratapa, en el glosario: el Pingüino tiene 1720 años.
candado:()=>Mesa.abrir({titulo:'Candado del kiosco',texto:'Cuatro números. Atrás, con birome: «la edad del Pingüino».',estado:{d:[0,0,0,0],abierto:0},
  dibujar(g,t,e){g.r(0,0,320,160,'#7c74b8');for(let y=6;y<130;y+=9)g.v([[-2,y],[322,y-1]],1.4,'#5c5498');
    const s=e.abierto?-12:0;cable(g,[[126,58+s],[126,30+s],[142,14+s],[178,14+s],[194,30+s],[194,(e.abierto?40:58)+s]],'#d0c8f0',8);
    pieza(g,[[78,50],[242,48],[244,122],[76,123]],'#ffc02c',2);g.v([[82,53],[238,51.4]],1.6,'#fff0a0');g.e(228,57,4.4,3.4,'#ff9cb4');
    e.d.forEach((n,i)=>{const x=86+i*38;pieza(g,[[x,58],[x+34,58],[x+34,118],[x,118]],'#4c3c88',1.4);pieza(g,[[x+3,76],[x+31,76],[x+31,100],[x+3,100]],'#fffae0',1.1);letra(g,n,x+17,88.6,24,'#241a58');
      g.poli([[x+17,62],[x+25,71],[x+9,71]],'#ffd45c');g.poli([[x+17,114],[x+25,105],[x+9,105]],'#ffd45c')})},
  zonas:()=>[0,1,2,3].flatMap(i=>[['mas'+i,`Subir el número ${i+1}`,86+i*38,58,34,30],['menos'+i,`Bajar el número ${i+1}`,86+i*38,88,34,30]]),
  async tocar(id,e,m){const i=+id.at(-1);e.d[i]=(e.d[i]+(id[0]==='m'&&id[1]==='a'?1:9))%10;Sonido.fx('paso');
    if(e.d.join('')!=='1720')return;e.abierto=1;Sonido.fx('tornillo');m.di('Mil setecientos veinte. Abrió.');await m.esperar(1100);m.fin(true)}}),

// ---------- preceptoría: el fichero que se abre en binario ----------
// Pista: Hechos 2, tapa: «sus respectivos números de serie, como por ejemplo 11011010».
legajo:()=>Mesa.abrir({titulo:'Fichero de alumnos',texto:'Ocho llaves, una por cada cifra del número de serie. Arriba es uno. Abajo, cero.',estado:{b:[0,0,0,0,0,0,0,0]},
  dibujar(g,t,e){g.r(0,0,320,160,'#6478b0');pieza(g,[[14,22],[306,20],[308,123],[12,124]],'#acc4e8',2);for(const[x,y]of[[21,29],[299,27],[20,117],[301,116]])tornillo(g,x,y);
    pieza(g,[[106,27],[214,26],[214,50],[106,51]],'#180c30',1.4);const n=parseInt(e.b.join(''),2);letra(g,'CAJON',132,39.4,12,'#a81c3c');letra(g,String(n).padStart(3,'0'),182,39.4,22,'#ff5a4a');
    e.b.forEach((b,i)=>{const x=30+i*33;g.e(x+14,58,3.6,3.6,TINTA);g.e(x+14,58,2.7,2.7,b?'#ff4a4a':'#6c2440');if(b)g.luz(x+14,58,9,'#ff6a5a',.8);
      pieza(g,[[x+4,65],[x+24,65],[x+24,101],[x+4,101]],'#4c5c98',1.2);const y=b?74:92;g.v([[x+14,83],[x+14,y]],7,TINTA);g.v([[x+14,83],[x+14,y]],5,'#fffae0');g.e(x+14,y,5,4.4,TINTA);g.e(x+14,y,4,3.4,b?'#ffd45c':'#e0dcf8');
      letra(g,128>>i,x+14,109.4,12,'#2c2468')});
    pieza(g,[[230,27],[290,26],[291,50],[230,51]],'#e8304c',1.4);letra(g,'ABRIR',260.6,39,15)},
  zonas:e=>[...e.b.map((b,i)=>['b'+i,`Llave ${128>>i}: está en ${b}`,29+i*33,54,31,64]),['abrir','Abrir el cajón',230,24,62,28]],
  async tocar(id,e,m){if(id!=='abrir'){e.b[+id[1]]^=1;Sonido.fx('paso');return}
    const n=parseInt(e.b.join(''),2);Sonido.fx('puerta');
    if(n===218){m.di('Cajón 218. Nombre, domicilio, color de calzoncillo. Es el mío.');await m.esperar(1500);return m.fin(true)}
    m.di({0:'Cajón cero. No hay nadie. Debe ser el que terminó de pagar.',23:'Cajón 23. Adentro hay una tarjeta. Está vencida.',47:'Cajón 47: el 00101111. Hay una carta de agradecimiento al colegio. Conviene leerla salteando un renglón.',60:'Cajón 60. La cifra de la Bestia. Lo cierro despacio.',120:'Cajón 120. Estaba en el 115. Aumentó.',178:'Cajón 178: el 10110010. Egresado. Dejó ocho leds quemados.',255:'Cajón 255, o sea $FF. La división entera. No cierra.'}[n]||`Cajón ${n}. Nombre, DNI y estado de cuenta en letra Impact, tamaño 72. No soy yo.`)}}),

// ---------- laboratorio: el led y la resistencia justa ----------
// Pista: Hechos 2, página 2: doce volts directo, y ningún led quedó vivo. El código de colores está a la vista.
// (12 V − 2 V) / 0,02 A = 500 ohms. La que más se acerca es la de 470.
led:()=>{const COL=['#241a28','#8c4c2c','#e8304c','#ff8c2c','#ffe03c','#38b45c','#3c6cdc','#a05cd8','#a8a4b8','#fffdf2'];
  const R=[['oro',4.7,'#e0b050','cuatro coma siete ohms'],['negro',47,COL[0],'cuarenta y siete ohms'],['naranja',47000,COL[3],'cuarenta y siete mil ohms'],['marron',470,COL[1],'cuatrocientos setenta ohms']];
  const resis=(g,x,y,c)=>{cable(g,[[x-19,y],[x+19,y]],'#c8c0f0',1.4);g.f([[x-13,y-5],[x-8,y-6.4],[x,y-5],[x+8,y-6.4],[x+13,y-5],[x+13,y+5],[x+8,y+6.4],[x,y+5],[x-8,y+6.4],[x-13,y+5]],TINTA);g.f([[x-11.6,y-4],[x-8,y-5.2],[x,y-4],[x+8,y-5.2],[x+11.6,y-4],[x+11.6,y+4],[x+8,y+5.2],[x,y+4],[x-8,y+5.2],[x-11.6,y+4]],'#e8c890');[COL[4],COL[7],c].forEach((k,i)=>g.r(x-8+i*5,y-4.4,2.6,9,k))};
  return Mesa.abrir({titulo:'Los leds vudú',texto:'La fuente da doce volts y el led quiere dos. A la resistencia le toca frenar los otros diez.',estado:{r:null,led:0,luz:0,quemados:0},
  dibujar(g,t,e){madera(g,'#3c4a94','#2c3478');
    // código de colores
    pieza(g,[[88,4],[256,3],[256,21],[88,22]],'#fffae0',1.2);COL.forEach((c,i)=>{pieza(g,[[92+i*16.2,6.6],[105+i*16.2,6.6],[105+i*16.2,12.4],[92+i*16.2,12.4]],c,.8);letra(g,i,98.6+i*16.2,17.4,8,'#241a58')});
    // fuente
    caja(g,14,34,62,46,'#7c68b8',{s:'#54448c',l:'#c0b0f0',i:1});pieza(g,[[20,39],[70,38.6],[70,56],[20,56.4]],'#380c28',1.1);letra(g,'12 V',45,48,14,'#ff6a5a');g.e(24,68,4,4,TINTA);g.e(24,68,3,3,'#e8304c');g.e(37,68,4,4,TINTA);g.e(37,68,3,3,'#241a58');
    pieza(g,[[48,61],[72,61],[72,76],[48,76]],e.luz?'#7cf070':'#e8304c',1.1);letra(g,'PROBAR',60,68.8,6.6,e.luz?'#144c1c':'#fffae0');
    // plaqueta
    pieza(g,[[92,30],[302,28],[303,82],[92,84]],'#2c9c6c',1.6);for(let i=0;i<18;i++)for(const y of[34,78])g.e(100+i*11.4,y,1,1,'#145c48');letra(g,'10 V ÷ 0,02 A = ? ohms',186,74,8.6);
    cable(g,[[24,68],[24,88],[84,88],[96,56],[126,56]],'#e8304c');cable(g,[[37,68],[37,92],[292,92],[288,60],[262,58]],'#241a58');cable(g,[[176,56],[222,56]],'#e8304c');
    if(e.r===null){g.x.setLineDash([3,3]);g.v([[128,46],[174,46],[174,66],[128,66],[128,46]],1.2,'#fffae0');g.x.setLineDash([])}else resis(g,151,56,R[e.r][2]);
    // led
    const k=e.luz,x=242,v=e.led?-1:1;if(k)g.luz(x,50,k>1?64:k<.5?9:34,k>1?'#fff0c0':'#ff4a3a',k<.5?.25:1);g.v([[x-6,60],[x-6,70]],1.4,'#c8c0f0');g.v([[x+6,60],[x+6,66]],1.4,'#c8c0f0');g.f([[x-11,60,1],[x-11,46],[x,34],[x+11,46],[x+11,60,1]],TINTA);g.f([[x-9.6,59,1],[x-9.6,46],[x,35.6],[x+9.6,46],[x+9.6,59,1]],e.muerto?'#4c3040':k>=.5?'#ff6a5a':'#c02c44');g.v([[x-5,47],[x-2,42]],1.6,'#ffd0c0');pieza(g,[[x-12,58],[x+12,58],[x+12,62],[x-12,62]],e.muerto?'#3c2434':'#a01c34',1);letra(g,'+',x-20*v,46,13);letra(g,'−',x+20*v,46,13);
    // las cuatro resistencias
    R.forEach((r,i)=>{const X=20+i*72;pieza(g,[[X,98],[X+64,97.4],[X+64,122],[X,122.6]],e.r===i?'#ffd45c':'#8c9ce0',1.2);resis(g,X+32,110,r[2])})},
  zonas:e=>[...R.map((r,i)=>['r'+i,`Resistencia: amarillo, violeta, ${r[0]}`,20+i*72,96,64,28]),['led','Dar vuelta el led',226,32,34,40],...(e.r===null?[]:[['resis','Dar vuelta la resistencia',128,42,46,28]]),['probar','Probar',46,58,30,22]],
  async tocar(id,e,m){e.muerto=0;
    if(/^r\d/.test(id)){e.r=+id[1];Sonido.fx('agarrar');return m.di(`Amarillo, violeta, ${R[e.r][0]}. Cuatro, siete${['… y dorado, que divide por diez.',' y ningún cero.',' y tres ceros.',' y un cero.'][e.r]}`)}
    if(id==='resis')return m.di('La doy vuelta. Queda igual. Hay un profesor que afirma que las resistencias tienen polaridad. Salió en Hechos.');
    if(id==='led'){e.led^=1;Sonido.fx('agarrar');return m.di('Doy vuelta el led. Este sí tiene más y menos.')}
    if(e.r===null)return m.di('¿Doce volts directo? Así probaron los ocho leds vudú. «Este anda, este anda…». Una sola vez.');
    if(e.led){return m.di('Nada. El led está al revés: la corriente entra por el menos y no pasa.')}
    const v=R[e.r][1];Sonido.fx('agarrar');
    if(v<100){e.luz=2;m.di('«Este anda…». Brilla demasiado. Como si estuviera ansioso.');await m.esperar(1500);e.luz=0;e.muerto=1;e.quemados++;Sonido.fx('tornillo');return m.di(`«Este no anda.» Eran ${R[e.r][3]}: muy poco freno. ${e.quemados===1?'Pongo otro led.':`Van ${e.quemados} leds. Pongo otro.`}`)}
    if(v>1000){e.luz=.2;m.di('Prende. Creo. Son cuarenta y siete mil ohms: no pasa casi nada.');await m.esperar(1700);e.luz=0;return}
    e.luz=1;Sonido.fx('hallazgo');m.di('Cuatrocientos setenta ohms. Rojo, parejo y sin ansiedad. Este anda.');await m.esperar(2200);m.fin(true)}})},

// ---------- taller: el torno que gira para atrás ----------
// Un motor trifásico cambia de sentido si se cruzan dos fases cualesquiera. Lo dice la tapa del tablero.
fases:()=>{const C=['#a86838','#241a28','#e8304c'],N=['marrón','negro','rojo'],X=[112,146,180],
    derecho=e=>[[0,1,2],[1,2,0],[2,0,1]].some(o=>o.join()===e.o.join());let giro=0,antes=0;
  return Mesa.abrir({titulo:'Tablero del torno',texto:'Trescientos ochenta volts. Tres fases, tres cables, y un torno que gira al revés.',estado:{o:[1,0,2],on:1,elegido:null},
  dibujar(g,t,e){g.r(0,0,320,160,'#50708c');for(let x=20;x<320;x+=44)g.v([[x,-2],[x+1,130]],1,'#40607c');
    // tapa abierta con el cartel
    pieza(g,[[6,26],[78,22],[78,122],[6,118]],'#a4b0e0',1.6);pieza(g,[[12,38],[72,35],[72,96],[12,96]],'#ffe070',1.2);['SI GIRA','AL REVES:','CAMBIAR','DOS FASES','ENTRE SI'].forEach((s,i)=>letra(g,s,42,46+i*10.6,9.4,'#7c1840'));g.poli([[42,101],[49,114],[35,114]],TINTA);g.poli([[42,103],[47,113],[37,113]],'#ffd45c');letra(g,'!',42,109.4,8,TINTA);
    pieza(g,[[84,22],[236,20],[236,123],[84,124]],'#c0ccf0',1.8);
    // llave general
    pieza(g,[[202,34],[230,34],[230,84],[202,84]],'#4c5c98',1.3);letra(g,'SI',216,41,8);letra(g,'NO',216,78,8);const y=e.on?52:67;g.v([[216,60],[216,y]],10,TINTA);g.v([[216,60],[216,y]],7.6,'#e8304c');g.e(216,y,6.6,5,TINTA);g.e(216,y,5.4,3.8,'#ff7080');
    if(e.on){g.e(216,95,5,5,TINTA);g.e(216,95,4,4,'#7cf070');g.luz(216,95,14,'#7cf070',.7)}else{g.e(216,95,5,5,TINTA);g.e(216,95,4,4,'#3c5c48')}
    // borneras y cables
    for(const[y,l]of[[30,'RST'],[100,'UVW']]){pieza(g,[[94,y],[196,y],[196,y+18],[94,y+18]],'#fffae0',1.3);X.forEach((x,i)=>{tornillo(g,x,y+(l==='RST'?12:6));letra(g,l[i],x+9,y+(l==='RST'?8:12),9,'#4c3880')})}
    e.o.forEach((c,i)=>{const x=X[i],s=e.elegido===i?Math.sin(t/90)*1.6:0;if(e.elegido===i)g.v([[x,44],[x+s,72],[x,104]],9,'#ffe070');cable(g,[[x,43],[x-3+s,62],[x+3+s,86],[x,105]],C[c],4.6);if(c===1)g.v([[x-1,52],[x-3+s,66]],1,'#8c80b0')});
    // el torno
    pieza(g,[[242,30],[314,28],[314,118],[242,120]],'#3cc8a0',1.6);giro+=(e.on?(derecho(e)?1:-1):0)*Math.min(60,Math.max(0,t-antes))/170;antes=t;g.e(278,68,27,27,TINTA);g.e(278,68,25,25,'#e0dcf8');for(let i=0;i<3;i++){const a=giro+i*2.094;g.v([[278+Math.cos(a)*7,68+Math.sin(a)*7],[278+Math.cos(a)*20,68+Math.sin(a)*20]],7,'#6c60a8')}g.e(278,68,6,6,'#ffb43c');
    // la flecha pintada: para dónde tiene que girar
    g.v([[262,38],[278,33.6],[293,37]],3,'#e8304c');g.poli([[299,42],[289.6,41],[295,33]],'#e8304c');letra(g,'GIRO',278,108,10,'#145c6c')},
  zonas:()=>[['general','Llave general',198,30,36,58],...X.map((x,i)=>['c'+i,`Cable del borne ${'RST'[i]}`,x-16,28,32,92]),['cartel','Cartel de la tapa',8,32,68,66]],
  async tocar(id,e,m){
    if(id==='cartel')return m.di('«Si gira al revés, cambiar dos fases entre sí». El tiempo no vuelve para atrás. Los motores, sí.');
    if(id==='general'){e.elegido=null;e.on^=1;Sonido.fx(e.on?'torno':'agarrar');if(!e.on)return m.di('Cortada. Ahora se puede meter mano.');
      if(!derecho(e))return m.di('Sigue para atrás. Es un retroceso temporal, como los del gráfico de Tuky.');
      m.di('Ahora sí: para el lado de la flecha. Hacia el futuro.');await m.esperar(2200);return m.fin(true)}
    if(e.on)return m.di('Con tensión, no. Primero se corta la llave general. Es lo primero que enseñan, y con razón.');
    const i=+id[1];if(e.elegido===null){e.elegido=i;Sonido.fx('tornillo');return m.di(`Suelto el ${N[e.o[i]]}. ¿Con cuál lo cambio?`)}
    if(e.elegido===i){e.elegido=null;return m.di('Lo dejo donde estaba.')}
    const k=e.elegido;[e.o[i],e.o[k]]=[e.o[k],e.o[i]];e.elegido=null;Sonido.fx('tornillo');m.di('Cambiados. Falta levantar la llave.')}})},

// ---------- tercer piso: dos lamparitas ----------
// En paralelo cada una recibe los 220 y alumbra a pleno. En serie se los reparten: alumbran poco y desde el pasillo no se ve.
// Devuelve 'fuerte' o 'suave'.
lamparas:()=>{const B={F:[34,52],N:[34,96],a:[134,92],b:[172,92],c:[236,92],d:[274,92]},NOMBRE={F:'vivo de la línea',N:'neutro de la línea',a:'primera lámpara, izquierda',b:'primera lámpara, derecha',c:'segunda lámpara, izquierda',d:'segunda lámpara, derecha'};
  const medir=e=>{const p={};for(const k in B)p[k]=k;const raiz=k=>p[k]===k?k:raiz(p[k]);for(const[x,y]of e.w)p[raiz(x)]=raiz(y);
    const[F,N,a,b,c,d]=['F','N','a','b','c','d'].map(raiz);if(F===N)return{corto:1,l:[0,0]};
    const pleno=(x,y)=>(x===F&&y===N)||(x===N&&y===F),une=(x,y,z)=>(x===z?y:y===z?x:null);const l=[pleno(a,b)?1:0,pleno(c,d)?1:0];
    if(!l[0]&&!l[1]&&a!==b&&c!==d){const m1=une(a,b,F),m2=une(c,d,N),n1=une(a,b,N),n2=une(c,d,F);if((m1&&m1===m2)||(n1&&n1===n2))l[0]=l[1]=.4}return{l}};
  return Mesa.abrir({titulo:'Tendido de obra',texto:'Quedaron dos lamparitas sueltas y 220 volts. Tocá un borne y después otro para unirlos.',estado:{w:[],de:null,on:0},
  dibujar(g,t,e){madera(g,'#8c78a8','#7464a0');const r=e.on?medir(e):{l:[0,0]};
    pieza(g,[[10,30],[62,28],[62,120],[10,121]],'#e0dcf8',1.6);letra(g,'220 V',36,37,11,'#a81c3c');
    pieza(g,[[70,30],[112,29],[112,58],[70,59]],e.on?'#7cf070':'#e8304c',1.4);letra(g,e.on?'SI':'NO',91,44.6,16,e.on?'#144c1c':'#fffae0');
    [[153,'a'],[255,'c']].forEach(([x],i)=>{const k=r.l[i];pieza(g,[[x-32,78],[x+32,77],[x+33,104],[x-33,105]],'#a84838',1.4);
      if(k)g.luz(x,46,k===1?72:26,k===1?'#fff4b0':'#ff9c3c',k===1?1:.6);g.f([[x-7,72,1],[x-9,60],[x-17,46],[x-12,31],[x,25],[x+12,31],[x+17,46],[x+9,60],[x+7,72,1]],TINTA);g.f([[x-5.6,71,1],[x-7.6,60],[x-15.4,46],[x-11,32],[x,26.6],[x+11,32],[x+15.4,46],[x+7.6,60],[x+5.6,71,1]],k===1?'#fff8c0':k?'#e8a060':'#b8b8e0');g.v([[x-4,70],[x-5,50],[x,44],[x+5,50],[x+4,70]],1.2,k?'#ff5c2c':'#5c5490');pieza(g,[[x-9,70],[x+9,70],[x+8,80],[x-8,80]],'#d8a040',1.2)});
    for(const[x,y]of e.w){const[p,q]=[B[x],B[y]],h=Math.max(p[1],q[1])+14+Math.abs(p[0]-q[0])*.05;cable(g,[p,[(p[0]*3+q[0])/4,h],[(p[0]+q[0]*3)/4,h],q],(x==='F'||y==='F')?'#e8304c':(x==='N'||y==='N')?'#3c8cdc':'#ffd45c',2.8)}
    for(const k in B){const[x,y]=B[k];if(e.de===k)g.e(x,y,12,11,'#ffe070');g.e(x,y,8,8,TINTA);g.e(x,y,6.6,6.6,k==='F'?'#ff8090':k==='N'?'#8cc4ff':'#f0d8a0');g.v([[x-3.4,y-2.4],[x+3.4,y+2.4]],1.6,TINTA)}},
  zonas:e=>[...Object.entries(B).map(([k,[x,y]])=>['p'+k,'Borne: '+NOMBRE[k],x-17,y-15,34,32]),['on','Llave',68,26,46,34],...(e.w.length?[['sacar','Sacar los cables',68,64,46,26]]:[])],
  async tocar(id,e,m){
    if(id==='sacar'){e.w=[];e.de=null;e.on=0;Sonido.fx('tela');return m.di('Saco los cables. Empiezo de nuevo.')}
    if(id[0]==='p'){if(e.on)return m.di('Primero bajo la llave. Ya hay bastantes cosas que se caen acá.');const k=id[1];if(!e.de){e.de=k;return m.di('Un cable del '+(k==='F'?'vivo':k==='N'?'neutro':'portalámparas')+' a… ¿dónde?')}
      const d=e.de;e.de=null;if(d===k)return m.di('Del borne a sí mismo. Es un cable muy introvertido.');const i=e.w.findIndex(w=>w.includes(d)&&w.includes(k));if(i>=0){e.w.splice(i,1);return m.di('Ese cable ya estaba. Lo saco.')}
      e.w.push([d,k]);Sonido.fx('tornillo');return m.di('Conectado.')}
    if(e.on){e.on=0;return m.di('Abajo.')}
    const r=medir(e);e.de=null;
    if(r.corto){Sonido.fx('trueno');return m.di('¡Pum! Vivo con neutro, sin nada en el medio. Saltó la térmica. La térmica es lo único que mantienen.')}
    e.on=1;Sonido.fx('agarrar');
    if(!r.l[0]&&!r.l[1]){m.di('Nada. La corriente tiene que salir del vivo, pasar por la lámpara y volver al neutro.');await m.esperar(700);e.on=0;return}
    if(r.l[0]===1||r.l[1]===1){m.di((r.l[0]&&r.l[1]?'En paralelo: 220 para cada una.':'Una sola, con los 220.')+' A pleno. Se ve hasta de la estación. Con esto, Rizzo sube.');await m.esperar(3000);return m.fin('fuerte')}
    m.di('En serie: se reparten los 220 y alumbran poquito. Se ve el piso. Desde el pasillo, no se ve nada.');await m.esperar(3000);m.fin('suave')}})},

// ---------- computación: la PC y el mensaje en clave ----------
// Pista: Hechos 2, página 2, «Mensaje en clave». El mensaje es el de la revista de verdad.
// Con la letra Symbol, que es griega, sirve de tapa para Elisa. Devuelve 'griego' cuando se imprime así.
// Recibe cómo quedó la última vez, y avisa cuando sale el disquete ('disquete') y cuando arranca ('arranco').
pc:({disquete,arranco},avisar)=>{const MSJ=['Soy tan repelotudo que encuentro un','mensaje en clave en una revista hecha','en broma y me lo tomo en serio.','Firma: el que acaba de deducir este','mensaje...'];
  const GR=Object.fromEntries([...'abcdefghijklmnopqrstuvwxyzSF'].map((c,i)=>[c,[...'αβχδεφγηιϕκλμνοπθρστυϖωξψζΣΦ'][i]])),griego=s=>[...s].map(c=>GR[c]||c).join('');
  const LETRAS=[['wing','Wingdings'],['times','Times New Roman'],['symbol','Symbol']];
  const hoja=document.createElement('div');hoja.className='hoja clave';
  const poner=e=>{const v=e.paso==='doc'&&e.f==='wing',l=document.querySelector('#mesa .lienzo');if(v&&!hoja.isConnected)l.append(hoja);if(!v)hoja.remove()};
  const r=Mesa.abrir({titulo:'Computadora 486',texto:arranco?'Sigue prendida. El documento está abierto.':'Con el teclado enchufado, arranca. Más o menos.',estado:{paso:arranco?'doc':'disco',f:'wing',disquete},
  dibujar(g,t,e){poner(e);g.r(0,0,320,160,'#4c4488');
    // monitor
    g.f([[10,20],[120,15],[222,18],[226,70],[222,122],[116,126],[10,122],[6,70]],TINTA);g.f([[12,22],[120,17],[220,20],[224,70],[220,120],[116,124],[12,120],[8,70]],'#f0e4c0');const v=[[20,29,1],[212,27,1],[214,112,1],[19,113,1]];pieza(g,v,'#0c1034',1.6);g.en(v,()=>{
      if(e.paso==='disco'){['Verificando memoria... 8192 KB OK','','Non-System disk or disk error','Replace and press any key when ready'].forEach((s,i)=>letra(g,s,27,40+i*12,9,'#c8ccd8','left'));if(t%900<450)g.r(27,84,6,2,'#c8ccd8')}
      else if(e.paso==='arranca'){['C:\\>WIN','','Cargando...'].forEach((s,i)=>letra(g,s,27,42+i*13,11,'#c8ccd8','left'))}
      else{g.r(18,26,200,90,'#fffdf2');g.r(18,26,200,13,'#2c4cb0');letra(g,'CLAVE.DOC',25,34,8,'#fff','left');if(e.f!=='wing')MSJ.forEach((s,i)=>{const c=g.x;c.font=`${10}px ${e.f==='times'?"'Times New Roman',Tinos,serif":"Symbola,'Times New Roman',serif"}`;c.textAlign='left';c.textBaseline='middle';c.fillStyle='#1a1030';c.fillText(e.f==='symbol'?griego(s):s,24,49+i*11.6,186)})}});
    // gabinete con la disquetera
    pieza(g,[[234,24],[314,22],[314,58],[234,60]],'#e8dcb8',1.5);pieza(g,[[240,31],[298,30],[298,37],[240,38]],'#241a28',1);if(e.disquete)pieza(g,[[246,30],[292,29.6],[292,39],[246,39.4]],'#3c6cdc',1);pieza(g,[[300,41],[310,41],[310,49],[300,49]],'#c0b088',1);g.e(244,52,2.4,2.4,t%300<150&&e.paso==='arranca'?'#ffb43c':'#7cf070');letra(g,'TURBO',262,52,7,'#7c6c48');
    if(e.paso==='doc'){LETRAS.forEach(([k,n],i)=>{const y=64+i*15.4;pieza(g,[[234,y],[314,y],[314,y+13],[234,y+13]],e.f===k?'#ffd45c':'#fffae0',1);letra(g,n,274,y+7,8.6,'#241a58')});pieza(g,[[234,111],[314,111],[314,124],[234,124]],'#e8304c',1);letra(g,'IMPRIMIR',274,118,9.4)}
    else{pieza(g,[[232,72],[316,70],[316,118],[232,120]],'#e8dcb8',1.5);for(let y=0;y<4;y++)for(let x=0;x<8;x++)pieza(g,[[236+x*9.7,76+y*10],[244+x*9.7,75.6+y*10],[244+x*9.7,83+y*10],[236+x*9.7,83.4+y*10]],(x+y*3)%7?'#fffae0':'#b8a8d8',.7)}},
  zonas:e=>[['disquetera','Botón de la disquetera',234,22,82,34],...(e.paso==='doc'?[...LETRAS.map(([k,n],i)=>[k,'Letra '+n,234,63+i*15.4,80,15]),['imprimir','Imprimir',234,110,80,15]]:[['tecla','Apretar una tecla',232,68,84,52]]),['pantalla','Pantalla',19,28,194,84]],
  async tocar(id,e,m){
    if(id==='disquetera'){if(!e.disquete)return m.di('Vacía. El Leprus está a salvo, en mi bolsillo.');e.disquete=false;avisar('disquete');Sonido.fx('tornillo');return m.di('Sale un disquete de los chiquitos. Dice «LEPRUS». Es mío. No era para que arranque con eso.')}
    if(id==='pantalla')return m.di(e.paso==='disco'?'Busca el sistema en el disquete, y ahí no hay ningún sistema. Pide que se lo cambien y que aprieten una tecla.':e.paso!=='doc'?'Está pensando.':e.f==='wing'?'Manos, velas, cruces y caritas. En la Hechos 2 están las instrucciones: es cuestión de cambiar la letra.':e.f==='times'?'Letra Times New Roman. Expediente secreto número 5, resuelto. Y éramos nosotros.':'Es lo mismo, con letras griegas. A cierta profesora le encantaría.');
    if(id==='tecla'){if(e.disquete)return m.di('Aprieto una tecla. Vuelve a decir lo mismo. Hay algo que no le gusta en la disquetera.');
      e.paso='arranca';Sonido.fx('torno');m.di('Arrancó. En un rato, está.');await m.esperar(2200);e.paso='doc';avisar('arranco');return m.di('Hay un solo documento: CLAVE.DOC. Está en Wingdings, el de la Hechos 2.')}
    if(id==='imprimir'){if(e.f==='wing')return m.di('¿Imprimirlo así? Ya salió así en la revista. Parecía un error de impresión.');if(e.f==='times')return m.di('¿Imprimirlo así, que se entiende? No. Con el que lo descifre alcanza.');Sonido.fx('torno');m.di('Matriz de puntos. Nueve agujas y ningún disimulo.');await m.esperar(1800);return m.fin('griego')}
    e.f=id;Sonido.fx('papel');m.di({wing:'Wingdings. No entiendo nada. Es a propósito.',times:'Times New Roman. ¡Se lee! Ojo con lo que dice.',symbol:'Symbol. Quedó en griego. O casi.'}[id])}});
  return r.finally(()=>hoja.remove())},

// El Leprus de Bato. Todo de mentira: se elige un lugar y, por la red del colegio, pasa algo que distrae al docente de ahí.
// Devuelve el lugar elegido. Alcanza para uno por vez. Para sumar un efecto, agregarlo a la lista de efectos de computación.
leprus:(efectos,activo)=>Mesa.abrir({titulo:'Leprus',texto:'Hecho por Bato. La red del colegio es un solo cable: alcanza para un lugar por vez.',estado:{},
  dibujar(g,t){g.r(0,0,320,160,'#241a58');pieza(g,[[14,22],[306,20],[308,123],[12,124]],'#0c1034',2);letra(g,'L E P R U S',160,31,13,Math.floor(t/500)%2?'#7cf070':'#c8ff90');
    Object.entries(efectos).forEach(([k,d],i)=>{const x=24+i%2*138,y=42+(i>>1)*27;pieza(g,[[x,y],[x+134,y],[x+134,y+22],[x,y+22]],k===activo?'#2cae70':'#1c2c5c',1.1);letra(g,d.nombre,x+67,y+11.6,11,k===activo?'#fffae0':'#7cf070')})},
  zonas:()=>Object.entries(efectos).map(([k,d],i)=>[k,d.nombre,24+i%2*138,41+(i>>1)*27,134,24]),
  async tocar(id,e,m){Sonido.fx('tornillo');m.di('Contagiando…');await m.esperar(1200);m.fin(id)}}),
};

// El osciloscopio: con la base de tiempo la curva va siempre para adelante. En X-Y puede volver.
Tecnica.osciloscopio=async(j,yo)=>{const pant=(g,f,modo)=>{g.r(0,0,320,160,'#241a58');caja(g,34,8,252,142,'#c8c0f0',{s:'#9488cc',l:'#fff',i:2});pieza(g,[[48,20],[216,18],[216,138],[48,140]],'#0c4438',2);for(let i=1;i<8;i++)g.v([[48+i*21,20],[48+i*21,138]],.6,'#1c6c54');for(let i=1;i<6;i++)g.v([[49,19+i*20],[215,19+i*20]],.6,'#1c6c54');
    for(const y of[34,66])g.e(250,y,11,11,TINTA),g.e(250,y,9.4,9.4,'#7c68b8'),g.v([[250,y],[modo?257:243,y-5]],2,'#fffae0');letra(g,modo?'X-Y':'TIEMPO',250,90,12,'#4c3880');f(g)};
  await j.primerPlano((g,t)=>pant(g,g=>{for(let x=0;x<160;x+=1.5)g.e(52+x,79+Math.sin((x+t/9)*.09)*30,1.3,1.3,'#8fffa8')},0),'Con la base de tiempo, la curva va siempre para adelante. Como el tiempo.');
  const P=[[56,118],[80,70],[104,52],[138,52],[138,52,1],[166,54,1],[142,70,1],[178,72,1],[154,90,1],[190,92,1],[166,112,1],[204,114,1]];
  await j.primerPlano((g,t)=>pant(g,g=>{g.v(P,4,'#2c9c5c');g.v(P,1.8,'#a8ffb8');const k=(t/160)%(P.length-1),i=k|0,f=k-i;g.e(P[i][0]+(P[i+1][0]-P[i][0])*f,P[i][1]+(P[i+1][1]-P[i][1])*f,3,3,'#fff')},1),'Lo paso a X-Y. Ahora la curva puede volver para atrás. Es el gráfico de la Hechos 1, con los «¡¡retrocesos temporales!!».');
  for(const t of yo)await j.yo(t)};
}
