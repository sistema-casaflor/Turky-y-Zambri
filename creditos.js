// Créditos del final. Los nombres salen de la lista Juego.alumnos, en motor/personajes.js.
{
const A=Arte,{Pincel}=Dibujo,P=Juego.alumnos.map(a=>a[0]),NOMBRES=Juego.alumnos.map(a=>a[1]),N=P.length;
const CARTEL=NOMBRES.map(n=>n.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase());
const PASO=Math.min(74,Math.floor(300/N)),X0=Math.round(160-PASO*N/2),centro=i=>Math.round(X0+PASO*(i+.5));
const LUCES=['#9fe0ff','#b8f08c','#ffc36b','#e6a8ff','#ff9a7a','#8fe8c8'];
const f=document.getElementById('final');
f.innerHTML='<h2>Continuará</h2><p>Los cinco paquetes están a salvo hasta las siete y media. Los originales siguen bajo llave, en la sala de profesores. Y todavía nadie sabe quién hace las Hechos. Cada lugar lo continúa su dueño.</p><p id="reparto"></p><p><small>La historia y los personajes son ficción, con cariño. La fachada sale de fotos; lo de adentro, de la imaginación.</small></p>';
f.querySelector('#reparto').textContent='Con '+NOMBRES.slice(0,-1).join(', ')+' y '+NOMBRES.at(-1)+', de 6to año del industrial';
let F;
Juego.dibujarCreditos=(g,t)=>{if(!F){F=new Pincel();F.grad(0,0,320,160,['#070a20','#10183e','#232c62']);for(let i=0;i<N;i++){const c=centro(i),w=PASO-6;F.r(c-w/2,8,w,132,'#1a2350');F.r(c-w/2,8,w,1,'#5b78c0');F.luz(c,92,50,LUCES[i%LUCES.length],.9,1,8);A.letras(F,String(i+1),c-2,16,'#f2b950','#070a20')}F.r(0,140,320,20,'#0b0f28');F.r(0,140,320,1,'#5b78c0')}
  g.pegar(F);P.forEach((n,i)=>{if(t<500+i*700)return;const p=new Pincel(48,64),q=t<1100+i*700;Juego.personajes[n].dibujar(p,{t});g.pegar(p,centro(i)-24,q?79:77)});
  if(t>3600)CARTEL.forEach((l,i)=>A.letras(g,l,Math.round(centro(i)-l.length*2.9),N>5?(i%2?151:143):147,'#efe3c4'))};
}
