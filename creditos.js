// Créditos del final. Para completar los nombres, cambiá solo esta lista.
{
const NOMBRES=['Cieri','Santamaría','Larralde','Torriani'];
const CARTEL=['CIERI','SANTAMARIA','LARRALDE','TORRIANI'];
const A=Arte,{Pincel}=Dibujo,P=['cieri','santamaria','larralde','torriani'];
const f=document.getElementById('final');
f.innerHTML='<h2>Continuará</h2><p>Las letras forman una palabra. El segundo piso sigue con luz. Cada uno de los cuatro se lleva un personaje y un rincón del colegio para escribir.</p><p id="reparto"></p><p><small>La historia y los personajes son ficción, con cariño. La fachada sale de fotos; lo de adentro, de la imaginación.</small></p>';
f.querySelector('#reparto').textContent='Con '+NOMBRES.slice(0,-1).join(', ')+' y '+NOMBRES.at(-1)+', de 6to año del industrial';
let F;
Juego.dibujarCreditos=(g,t)=>{if(!F){F=new Pincel();F.grad(0,0,320,160,['#070a20','#10183e','#232c62']);for(let i=0;i<4;i++){const x=22+i*74;F.r(x,8,54,132,'#1a2350');F.r(x,8,54,1,'#5b78c0');F.luz(x+27,92,50,['#9fe0ff','#b8f08c','#ffc36b','#e6a8ff'][i],.9,1,8);A.letras(F,'ALEF'[i],x+25,16,'#f2b950','#070a20')}F.r(0,140,320,20,'#0b0f28');F.r(0,140,320,1,'#5b78c0')}
  g.pegar(F);P.forEach((n,i)=>{if(t<500+i*700)return;const p=new Pincel(48,64),q=t<1100+i*700;Juego.personajes[n].dibujar(p,{t});g.pegar(p,25+i*74,q?79:77)});
  if(t>3600)CARTEL.forEach((l,i)=>A.letras(g,l,Math.round(49+i*74-l.length*2.9),147,'#efe3c4'))};
}
