const {abrir}=require('./ver.cjs');(async()=>{const{p,fin}=await abrir();const st=()=>p.evaluate(()=>({...Juego._(),v:document.getElementById('voz').textContent,vh:document.getElementById('voz').hidden,img:document.getElementById('escena').toDataURL().length+document.getElementById('escena').toDataURL().slice(-3000)}));const eq=(n,c)=>{console.log(c?'ok ':'MAL',n);if(!c)process.exitCode=1};
await p.click('#empezar');await p.waitForTimeout(1800);await p.keyboard.press('Space');const a=await st();await p.screenshot({path:__dirname+'/capturas/p1.png'});await p.waitForTimeout(7000);await p.keyboard.press('.');const b=await st();
eq('pausa',a.pausa&&b.pausa);eq('mismo texto y reloj',a.v===b.v&&!b.vh&&a.reloj===b.reloj);eq('imagen congelada',a.img===b.img);
await p.keyboard.press('Space');await p.waitForTimeout(500);const c=await st();eq('sigue',!c.pausa&&c.reloj>b.reloj&&c.v===b.v);
await p.keyboard.press('.');await p.waitForTimeout(800);await p.keyboard.press('Space');const d=await st();await p.waitForTimeout(1000);const e=await st();eq('caminata congelada',d.E.x===e.E.x&&e.E.x<88);await p.keyboard.press('Space');
for(let i=0;i<300;i++){const s=await st();if(!s.ocupado)break;if(s.avanzar)await p.keyboard.press('.');await p.waitForTimeout(60)}
await p.click('[data-v=mirar]');await p.keyboard.press('Space');eq('espacio sobre botón: pausa y no cambia verbo',(await st()).pausa&&await p.getAttribute('[data-v=mirar]','aria-pressed')==='true');
await p.click('[data-v=abrir]');eq('clic solo reanuda',!(await st()).pausa&&await p.getAttribute('[data-v=abrir]','aria-pressed')==='false');
await p.click('#pausar');eq('botón pausa',(await st()).pausa);await p.mouse.click(400,200);eq('toque reanuda',!(await st()).pausa);await fin()})()
