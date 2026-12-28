// Música y efectos, todo sintetizado: no hay archivos de audio.
{
let A,master,mus,lluvia,reloj,paso=0,prox=0,sala='calle';
const S={activo:true};
const hz=n=>440*2**((n-69)/12);
// Milonga lenta en re menor. Cada compás tiene 8 corcheas. 0 = silencio, '-' = sigue la nota.
const BAJO=[38,43,45,38,46,43,45,38], ACORDE=[[62,65,69],[62,67,70],[61,64,67],[62,65,69],[62,65,70],[62,67,70],[61,64,69],[62,65,69]];
const MELO=[[69,'-','-',74,'-',72,74,'-'],[70,'-','-','-',0,69,67,70],[69,'-','-',64,'-',67,65,64],[65,'-','-','-','-',0,0,0],
            [74,'-','-',77,'-',76,74,'-'],[70,'-',74,'-',72,'-',70,67],[69,'-','-',73,'-',76,'-',73],[74,'-','-','-','-',0,0,0]];
const nota=(tipo,f,t,d,v,corte=1500,det=0)=>{const o=A.createOscillator(),g=A.createGain(),q=A.createBiquadFilter();o.type=tipo;o.frequency.value=f;o.detune.value=det;q.type='lowpass';q.frequency.value=corte;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.06,d/4));g.gain.setValueAtTime(v*.8,t+d*.7);g.gain.linearRampToValueAtTime(0,t+d);o.connect(q).connect(g).connect(mus);o.start(t);o.stop(t+d+.05)};
const punteo=(f,t,d,v,sal=mus,tipo='triangle')=>{const o=A.createOscillator(),g=A.createGain();o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(sal);o.start(t);o.stop(t+d)};
const ruido=()=>{const b=A.createBuffer(1,A.sampleRate*3,A.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b};
let RB;
const soplo=(t,d,v,f,tipo='lowpass')=>{const s=A.createBufferSource(),q=A.createBiquadFilter(),g=A.createGain();s.buffer=RB;q.type=tipo;q.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(q).connect(g).connect(master);s.start(t,Math.random());s.stop(t+d)};
const tic=()=>{if(!A||A.state!=='running')return;const C=.36;if(prox<A.currentTime)prox=A.currentTime+.05;while(prox<A.currentTime+.4){const vuelta=Math.floor(paso/64),c=Math.floor(paso/8)%8,i=paso%8,t=prox;
  if(i===0||i===3||i===6)punteo(hz(BAJO[c]+(i===3?7:0)),t,C*2.6,.24);
  if(i===2||i===4||i===7)ACORDE[c].forEach((n,k)=>punteo(hz(n),t+k*.018,C*1.6,.045));
  const m=MELO[c][i];if(typeof m==='number'&&m&&vuelta%3!==0){let l=1;while(i+l<8&&MELO[c][i+l]==='-')l++;const o=sala==='biblioteca'?-12:0;nota('sawtooth',hz(m+o),t,C*l*.96,.034,1300,-5);nota('square',hz(m+o),t,C*l*.96,.018,1100,6)}
  paso++;prox+=C}};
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
S.ambiente=a=>{S.amb=a;sala=a.musica||'calle';if(A)lluvia.gain.linearRampToValueAtTime(a.lluvia??0,A.currentTime+.8)};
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
S._=()=>({estado:A?.state,sesion:navigator.audioSession?.type});
window.Sonido=S;
}
