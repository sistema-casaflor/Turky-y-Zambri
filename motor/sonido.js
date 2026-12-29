// Música y efectos, todo sintetizado: no hay archivos de audio. Los temas están en motor/musica.js.
{
let A,master,mus,lluvia,reloj;
const S={activo:true};
const hz=n=>440*2**((n-69)/12);
const punteo=(f,t,d,v,sal=master,tipo='triangle')=>{const o=A.createOscillator(),g=A.createGain();o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(sal);o.start(t);o.stop(t+d)};
const ruido=()=>{const b=A.createBuffer(1,A.sampleRate*3,A.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b};
let RB;
const soplo=(t,d,v,f,tipo='lowpass',sal=master,sube=0)=>{const s=A.createBufferSource(),q=A.createBiquadFilter(),g=A.createGain();s.buffer=RB;s.loop=true;q.type=tipo;q.frequency.value=f;if(sube){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+sube)}else g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(q).connect(g).connect(sal);s.start(t,Math.random());s.stop(t+d)};

// ---------- instrumentos ----------
// nota sostenida, con filtro. tiembla: vibrato, en centésimas de semitono
const nota=(sal,tipo,f,t,d,v,corte=1500,det=0,tiembla=0)=>{const o=A.createOscillator(),g=A.createGain(),q=A.createBiquadFilter();o.type=tipo;o.frequency.value=f;o.detune.value=det;q.type='lowpass';q.frequency.value=corte;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.06,d/4));g.gain.setValueAtTime(v*.8,t+d*.7);g.gain.linearRampToValueAtTime(0,t+d);
  if(tiembla){const l=A.createOscillator(),p=A.createGain();l.frequency.value=5.2;p.gain.setValueAtTime(0,t);p.gain.linearRampToValueAtTime(tiembla,t+Math.min(.5,d));l.connect(p).connect(o.detune);l.start(t);l.stop(t+d+.05)}
  o.connect(q).connect(g).connect(sal);o.start(t);o.stop(t+d+.05)};
const TOCAN={
  bandoneon:(s,n,t,d)=>{nota(s,'sawtooth',hz(n),t,d,.034,1300,-5);nota(s,'square',hz(n),t,d,.018,1100,6)},
  clarinete:(s,n,t,d)=>nota(s,'square',hz(n),t,d,.05,1000,0,6),
  silbido:(s,n,t,d)=>nota(s,'sine',hz(n+12),t,d,.05,6000,0,16),
  armonica:(s,n,t,d)=>{nota(s,'sawtooth',hz(n),t,d,.035,1900,0,22);nota(s,'square',hz(n),t,d,.014,1500,9,22)},
  fagot:(s,n,t,d)=>nota(s,'sawtooth',hz(n-12),t,d,.085,850),
  parlantito:(s,n,t,d)=>nota(s,'square',hz(n),t,d,.03,3200,0,8),
  guitarra:(s,n,t,d)=>{punteo(hz(n),t,Math.max(.4,d*1.5),.11,s);punteo(hz(n),t,.12,.02,s,'sawtooth')},
  vibrafono:(s,n,t,d)=>{punteo(hz(n),t,Math.max(1.1,d*1.6),.1,s,'sine');punteo(hz(n)*4,t,.3,.022,s,'sine')}};
const PULSAN={
  cuerda:(s,n,t,d,v)=>punteo(hz(n),t,d,v,s),
  chip:(s,n,t,d,v)=>punteo(hz(n),t,d,v,s,'square'),
  gota:(s,n,t,d,v)=>punteo(hz(n+12),t,d,v,s,'sine')};
const GOLPES={
  g:(s,t,v)=>{punteo(74,t,.16,.3*v,s,'sine');soplo(t,.05,.12*v,300,'lowpass',s)},
  e:(s,t,v)=>soplo(t,.11,.05*v,4200,'highpass',s),
  m:(s,t,v)=>punteo(920,t,.05,.07*v,s,'sine'),
  t:(s,t,v)=>punteo(2100,t,.03,.045*v,s,'sine'),
  y:(s,t,v)=>{punteo(1480,t,.28,.03*v,s);punteo(2217,t,.2,.02*v,s,'sine')},
  c:(s,t,v)=>{for(let i=0;i<7;i++)punteo(150+i*13,t+i*(.09-i*.006),.05,.045*v,s,'sawtooth')},
  v:(s,t,v)=>soplo(t,6,.16*v,420,'bandpass',s,2.6)};

// ---------- los temas (motor/musica.js), pasados a eventos ----------
const DO={c:0,d:2,e:4,f:5,g:7,a:9,b:11},alt=x=>x==='#'?1:x==='b'?-1:0;
const FORMAS={'':[0,4,7],m:[0,3,7],7:[0,4,10],m6:[0,3,9],m7:[0,3,10],dim:[0,3,6],aug:[0,4,8]};
const leeNota=x=>{const m=/^([a-g])([#b]?)(\d)$/.exec(x);if(!m)throw Error('Nota mal escrita: '+x);return DO[m[1]]+alt(m[2])+12*(+m[3]+1)};
const cerca=(n,piso)=>piso+(((n-piso)%12)+12)%12;
const leeAcorde=x=>{const m=/^([A-G])([#b]?)(.*)$/.exec(x),f=m&&FORMAS[m[3]];if(!f)throw Error('Acorde mal escrito: '+x);const r=DO[m[1].toLowerCase()]+alt(m[2]);return{raiz:r,forma:f,notas:f.map(k=>cerca(r+k,60)).sort((a,b)=>a-b)}};
const compases=x=>x.split('|').map(c=>c.trim().split(/\s+/));
// Cada parte de la forma queda como una lista de [cuándo, función que toca], ordenada, y lo que dura.
const armados={};
const armar=n=>armados[n]??=(()=>{const T=Temas[n],C=T.compas;
  const partes=T.forma.map(([p,voces,corre=0])=>{const P=T.partes[p],ev=[],mel=compases(P.melodia),ac=P.notas?P.notas.map((notas,i)=>({raiz:P.bajos[i],fijo:P.bajos[i],forma:[0,3,7],notas})):compases(P.acordes).map(c=>leeAcorde(c[0]));
    for(const v of voces.split(' ')){
      if(v==='melodia'){const toca=TOCAN[T.melodia];mel.forEach((c,b)=>c.forEach((x,i)=>{if(x==='.'||x==='-')return;let l=1;while(c[i+l]==='-')l++;const m=leeNota(x)+corre,q=C/c.length;ev.push([(b+i/c.length)*C,(s,t)=>toca(s,m,t,q*l*.96)])}));continue}
      const V=T.voces[v],tipo=V.tipo||v,D=compases(V.d);
      ac.forEach((a,b)=>{const c=D[b%D.length];c.forEach((x,i)=>{if(x==='.')return;const en=(b+i/c.length)*C,pone=(n,mas=0)=>ev.push([en+mas,(s,t)=>PULSAN[V.con](s,n,t,V.largo,V.v)]);
        if(tipo==='golpes')ev.push([en,(s,t)=>GOLPES[x](s,t,V.v)]);
        else if(tipo==='acorde')a.notas.forEach((n,k)=>pone(n,k*.018));
        else if(tipo==='arpegio')pone(a.notas[x%3]+12*Math.floor(x/3));
        else{const r=a.fijo??cerca(a.raiz,V.piso||38);pone(r+{1:0,3:a.forma[1],5:a.forma[2]>8?7:a.forma[2],6:9,7:10,8:12,b:-1}[x])}})})}
    return{ev:ev.sort((a,b)=>a[0]-b[0]),dura:Math.max(ac.length,mel.length)*C}});
  return{partes,raiz:cerca(T.partes[T.forma[0][0]].bajos?.[0]??leeAcorde(compases(T.partes[T.forma[0][0]].acordes)[0][0]).raiz,38)}})();

// ---------- el que los toca ----------
// Cada tema suena en su propia pista. Al cambiar de lugar, una baja mientras sube la otra.
// Al volver a un lugar se sigue desde la parte siguiente a la que quedó sonando: no arranca siempre igual.
const quedo={};let pista=null,tension=0,latido=0,nLatido=0;
const abrirPista=(n,desde)=>{const T=Temas[n],p={n,parte:quedo[n]||0,i:0,t0:desde,sal:A.createGain(),filtro:A.createBiquadFilter(),fin:A.createGain()};
  p.filtro.type='lowpass';p.filtro.frequency.value=20000;p.filtro.Q.value=.3;p.sal.gain.value=T.v;p.sal.connect(p.filtro);
  if(T.eco){const d=A.createDelay(1.5),g=A.createGain(),q=A.createBiquadFilter();d.delayTime.value=T.eco[0];g.gain.value=T.eco[1];q.type='lowpass';q.frequency.value=1700;p.sal.connect(d).connect(q).connect(g).connect(p.filtro);g.connect(d)}
  p.filtro.connect(p.fin).connect(mus);return p};
const cerrarPista=p=>{quedo[p.n]=(p.parte+1)%Temas[p.n].forma.length;const t=A.currentTime;p.fin.gain.cancelScheduledValues(t);p.fin.gain.setTargetAtTime(0,t,.3);setTimeout(()=>p.fin.disconnect(),2500)};
const poner=n=>{if(!A||pista?.n===n)return;const antes=pista;if(antes)cerrarPista(antes);pista=abrirPista(n,A.currentTime+(antes?.55:.05));if(tension)filtrar(.01)};
// La tensión: 0 nada, 1 hay alguien cerca, 2 está en la puerta, 3 entró. La música se apaga de a poco y queda el corazón.
const filtrar=k=>{const t=A.currentTime;pista.filtro.frequency.cancelScheduledValues(t);pista.filtro.frequency.setTargetAtTime([20000,1100,480,200][tension],t,k);pista.fin.gain.cancelScheduledValues(t);pista.fin.gain.setTargetAtTime([1,.85,.6,.12][tension],t,k)};
S.tension=n=>{if(n===tension)return;if(!tension)nLatido=0;tension=n;if(pista)filtrar(n?.25:.7)};
const LATE=[0,1.15,.78,.56];
const suspenso=hasta=>{if(!tension){latido=0;return}if(latido<A.currentTime)latido=A.currentTime+.05;while(latido<hasta){const t=latido,d=LATE[tension],r=armar(pista.n).raiz;
  for(const[en,v]of[[0,.34],[.17,.22]]){punteo(82,t+en,.16,v,mus,'sine');punteo(130,t+en,.07,v*.4,mus)}
  // un bajo que duda entre dos notas pegadas
  if(tension===1&&nLatido%2===0)punteo(hz(r+(nLatido%4?1:0)),t,1.6,.15,mus);
  if(tension===2)for(let i=0;i<4;i++)punteo(hz(r+12+(i%2)),t+i*d/4,.16,.085,mus);
  nLatido++;latido+=d}};
const sembrar=hasta=>{const p=pista;if(!p)return;const{partes}=armar(p.n),va=partes[p.parte].ev[p.i]?.[0]??partes[p.parte].dura;if(p.t0+va<A.currentTime-.3)p.t0=A.currentTime+.05-va;   // si se atrasó, sigue desde acá
  for(;;){const q=partes[p.parte],e=q.ev[p.i];if(e){const t=p.t0+e[0];if(t>=hasta)return;e[1](p.sal,Math.max(t,A.currentTime));p.i++}else{if(p.t0+q.dura>=hasta)return;p.t0+=q.dura;p.parte=(p.parte+1)%partes.length;p.i=0}}};
const tic=()=>{if(!A||A.state!=='running')return;const h=A.currentTime+.4;sembrar(h);suspenso(h)};
// Para las pruebas y para escuchar un tema sin jugar: lo graba, sin tocar lo que está sonando. Devuelve las muestras.
S.grabar=async(n,seg,ten=0)=>{const g=[A,master,mus,RB,pista,tension,latido,nLatido],q=quedo[n];let c;try{c=A=new OfflineAudioContext(1,seg*44100,44100);master=A.createGain();master.gain.value=.8;master.connect(A.destination);mus=A.createGain();mus.gain.value=.75;mus.connect(master);RB=ruido();delete quedo[n];pista=null;tension=0;latido=nLatido=0;pista=abrirPista(n,.05);if(ten){tension=ten;filtrar(.01)}sembrar(seg);suspenso(seg)}finally{[A,master,mus,RB,pista,tension,latido,nLatido]=g;if(q!==undefined)quedo[n]=q}return(await c.startRendering()).getChannelData(0)};
// En el teléfono: el iPhone calla el audio de las páginas con la palanca en silencio, salvo que se pida como el de un video.
// Y el parlante es chico: ahí todo sale más fuerte, con un compresor para que no sature.
const CELU=matchMedia('(pointer:coarse)').matches;
S.prender=()=>{try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
  if(A){if(!S.pausado)A.resume();return}try{A=new(window.AudioContext||window.webkitAudioContext)()}catch{return}
  A.resume();
  master=A.createGain();master.gain.value=S.activo?.8:0;if(CELU){const c=A.createDynamicsCompressor(),f=A.createGain();f.gain.value=2.4;master.connect(f).connect(c).connect(A.destination)}else master.connect(A.destination);mus=A.createGain();mus.gain.value=CELU?1.1:.75;mus.connect(master);RB=ruido();
  const s=A.createBufferSource(),q=A.createBiquadFilter();lluvia=A.createGain();lluvia.gain.value=0;s.buffer=RB;s.loop=true;q.type='bandpass';q.frequency.value=1900;q.Q.value=.4;s.connect(q).connect(lluvia).connect(master);s.start();
  S.ambiente(S.amb||{});reloj=setInterval(tic,100)};
S.pausar=p=>{S.pausado=p;if(A)p?A.suspend():A.resume()};
S.ambiente=a=>{S.amb=a;S.tension(0);if(!A)return;poner(Temas[a.musica]?a.musica:'calle');lluvia.gain.linearRampToValueAtTime(a.lluvia??0,A.currentTime+.8)};
S.alternar=()=>{S.activo=!S.activo;if(A)master.gain.value=S.activo?.8:0;return S.activo};
const FX={
  campanas:t=>{for(let i=0;i<6;i++){punteo(330,t+i*.62,2,.2,master,'sine');punteo(784,t+i*.62,1.2,.07,master,'sine');punteo(1190,t+i*.62,.6,.03,master,'sine')}},
  trueno:t=>{soplo(t,2.8,.7,170);soplo(t+.15,1.4,.4,320)},
  puerta:t=>{soplo(t,.25,.5,300);for(let i=0;i<5;i++)punteo(180+i*22,t+i*.06,.09,.05,master,'sawtooth')},
  agarrar:t=>{punteo(587,t,.12,.1,master);punteo(880,t+.08,.2,.1,master)},
  tela:t=>soplo(t,.5,.35,1800,'bandpass'),
  tornillo:t=>{for(let i=0;i<6;i++)punteo(700+i%2*160,t+i*.13,.08,.05,master,'square')},
  hallazgo:t=>[62,65,69,74,77,81].forEach((n,i)=>punteo(hz(n),t+i*.13,1.4,.13,master)),
  timbre:t=>{for(let i=0;i<34;i++){punteo(1240,t+i*.05,.07,.09,master,'square');punteo(1660,t+i*.05+.02,.06,.06,master,'square')}},
  auto:t=>{for(let i=0;i<5;i++)punteo(48,t+i*.11,.1,.16,master,'sawtooth');soplo(t+.6,2,.4,260);for(let i=0;i<12;i++)punteo(46+i*4,t+.6+i*.13,.18,.12,master,'sawtooth')},
  torno:t=>{for(let i=0;i<40;i++)punteo(70+Math.min(i,14)*7+(i%2)*9,t+i*.06,.1,.09,master,'sawtooth');soplo(t+.4,2.2,.22,2400,'bandpass')},
  papel:t=>soplo(t,.14,.25,3500,'highpass'),
  paso:t=>soplo(t,.05,.07,700),
  // lo que se escucha del otro lado de una puerta
  pasos:t=>{for(let i=0;i<4;i++){soplo(t+i*.34,.11,.5,190);soplo(t+i*.34+.07,.05,.12,900)}},
  llaves:t=>{for(let i=0;i<7;i++)punteo(2300+(i*613)%900,t+i*.07+(i%3)*.02,.16,.035,master,'triangle')},
  // una risa que se escapa por la nariz
  pfff:t=>{soplo(t,.2,.4,2600,'bandpass');for(let i=0;i<4;i++)soplo(t+.24+i*.1,.06,.26-i*.05,1500,'bandpass')},
  tos:t=>{for(const d of[0,.3])soplo(t+d,.17,.6,620,'bandpass')},
  murmullo:t=>{for(let i=0;i<7;i++)punteo(118+(i*37)%46,t+i*.15,.17,.09,master,'sawtooth')},
  choque:t=>{soplo(t,.4,.6,420);for(let i=0;i<5;i++)punteo(420+i*97,t+.03+i*.05,.3,.05,master,'square')}
};
// v: el volumen, para lo que suena lejos
S.fx=(n,v=1)=>{if(!A||!FX[n])return;const m=master;if(v!==1){master=A.createGain();master.gain.value=v;master.connect(m)}try{FX[n](A.currentTime+.02)}finally{master=m}};
document.addEventListener('visibilitychange',()=>{if(A)document.hidden||S.pausado?A.suspend():A.resume()});
// Si el teléfono lo cortó (una llamada, otra app, la pantalla completa), vuelve con el toque siguiente. Tiene que ser adentro del toque.
for(const n of['pointerup','touchend','click','keydown'])addEventListener(n,()=>{if(A&&A.state!=='running'&&!S.pausado&&!document.hidden)A.resume()},true);
S._=()=>({estado:A?.state,tema:pista?.n,parte:pista?.parte,tension,sesion:navigator.audioSession?.type});
window.Sonido=S;
}
