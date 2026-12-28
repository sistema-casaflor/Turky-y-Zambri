// Créditos del final. Los nombres salen de la lista Juego.alumnos, en motor/personajes.js.
{
const A=Arte,{Pincel}=Dibujo,P=Juego.alumnos.map(a=>a[0]),NOMBRES=Juego.alumnos.map(a=>a[1]),N=P.length;
const CARTEL=NOMBRES.map(n=>n.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase());
const PASO=Math.min(74,Math.floor(300/N)),X0=Math.round(160-PASO*N/2),centro=i=>Math.round(X0+PASO*(i+.5));
const LUCES=['#9fe0ff','#b8f08c','#ffc36b','#e6a8ff','#ff9a7a','#8fe8c8'];
const f=document.getElementById('final');
f.innerHTML='<h2>Continuará</h2><p>No quedó ni una huella. Las Hechos que sacó Tuky siguen bajo llave, en la sala de profesores. Cada lugar lo continúa su dueño.</p><p id="reparto"></p><p><small>La historia y los personajes son ficción, con cariño. La fachada sale de fotos; lo de adentro, de la imaginación.</small></p>';
f.querySelector('#reparto').textContent='Con '+NOMBRES.slice(0,-1).join(', ')+' y '+NOMBRES.at(-1)+', de 6to año del industrial';
let F;
Juego.dibujarCreditos=(g,t)=>{if(!F){F=new Pincel();F.r(0,0,320,160,'#241a6c');F.f([[0,60,1],[160,46],[320,60,1],[320,160,1],[0,160,1]],'#3c2c90');for(let i=0;i<N;i++){const c=centro(i),w=PASO-6;const x=c-w/2,k=i%2?1.4:-1.4,L=LUCES[i%LUCES.length];A.pieza(F,[[x,8+k],[x+w,8-k],[x+w,142],[x,142]],'#5c4490',1.6);F.x.globalAlpha=.5;F.f([[c-7,9,1],[c+7,9,1],[c+w*.46,141,1],[c-w*.46,141,1]],L);F.x.globalAlpha=1;A.letras(F,String(i+1),c-2,16,'#f2b950','#070a20')}F.r(0,140,320,20,'#180c30');F.v([[-2,140],[160,139],[322,140]],2,'#ffd45c')}
  g.pegar(F);P.forEach((n,i)=>{if(t<500+i*700)return;const q=t<1100+i*700;g.pegar(Dibujo.figura(n,{t}),centro(i)-Dibujo.PX,(q?141:139)-Dibujo.PY)});
  if(t>3600)CARTEL.forEach((l,i)=>A.letras(g,l,Math.round(centro(i)-l.length*2.9),N>5?(i%2?151:143):147,'#efe3c4'))};
}
