const {abrir}=require('./ver.cjs');(async()=>{const{p,fin}=await abrir();const st=()=>p.evaluate(()=>({...Juego._(),v:document.getElementById('voz').textContent,foco:document.activeElement.textContent}));const eq=(n,c)=>{console.log(c?'ok ':'MAL',n);if(!c)process.exitCode=1};
const k=x=>p.keyboard.press(x);
await k('Escape');eq('portada abre',(await st()).menu);await k('Escape');eq('portada cierra',!(await st()).menu);
await p.click('#empezar');await p.waitForTimeout(1800);await k('Escape');const a=await st();await p.screenshot({path:__dirname+'/capturas/m1.png'});await p.waitForTimeout(6000);await k('.');const b=await st();
eq('congela diálogo',a.menu==='principal'&&a.v===b.v&&a.reloj===b.reloj);eq('foco en Continuar',a.foco==='Continuar');
await k('ArrowDown');await k('Enter');eq('atajos con teclado',(await st()).menu==='atajos');await p.screenshot({path:__dirname+'/capturas/m2.png'});
await k('Space');eq('espacio = Volver',(await st()).menu==='principal'&&!(await st()).pausa);await p.click('#menu button:nth-of-type(2)');eq('atajos con mouse',(await st()).menu==='atajos');
await k('Escape');const c=await st();eq('esc cierra',!c.menu&&!c.pausa);await p.waitForTimeout(400);const d=await st();eq('sigue donde estaba',d.reloj>c.reloj&&d.v===a.v);
await k('Space');await k('Escape');const e=await st();eq('esc en pausa pasa al menú',e.menu&&!e.pausa);await k('Enter');const f=await st();eq('Continuar',!f.menu);await k('Space');eq('pausa anda después',(await st()).pausa);await k('Space');
for(let i=0;i<300;i++){const s=await st();if(!s.ocupado)break;if(s.avanzar)await k('.');await p.waitForTimeout(50)}
await p.click('#abrir-menu');eq('botón menú',(await st()).menu);await p.mouse.click(20,20);eq('clic afuera cierra',!(await st()).menu);
await p.setViewportSize({width:390,height:780});await p.click('#abrir-menu');await p.click('#menu button:nth-of-type(2)');await p.screenshot({path:__dirname+'/capturas/m3.png'});await fin()})()
