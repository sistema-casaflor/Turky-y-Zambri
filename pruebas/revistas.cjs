// Las revistas se abren desde el inventario, se pasan, se acercan y se cierran, en compu y celular.
const {abrir}=require('./ver.cjs');
const caso=async(width,height,partida)=>{const{p,fin}=await abrir({width,height});const n=width+'x'+height;
  const ok=(q,c)=>{console.log(c?'ok ':'MAL',n,q);if(!c)process.exitCode=1};
  const st=()=>p.evaluate(()=>({...Hechos._(),menu:Juego._().menu,pausa:Juego._().pausa,ocupado:Juego._().ocupado}));
  const foto=q=>p.screenshot({path:`${__dirname}/capturas/revista_${q}_${width}.png`});
  const cargo=()=>p.waitForFunction(()=>{const i=[...document.querySelectorAll('#hechos img')];return i.length&&i.every(a=>a.complete&&a.naturalWidth===1240)},null,{timeout:8000});
  await p.evaluate(d=>localStorage.setItem('tuky-y-zambri',JSON.stringify(d)),{sala:'hall',x:138,y:140,dir:1,inv:['hechos3','hechos2','linterna'],marcas:Object.fromEntries(['cayo','luz','objetivo'].map(k=>['entrada.'+k,true]))});
  await p.reload();await p.click('#seguir');await p.waitForTimeout(300);
  for(const r of[3,2,1]){if(r>1){await p.click('[data-v=abrir]');await p.click(`#inv [data-o=hechos${r}]`)}else await p.evaluate(()=>{Hechos.leer(1)});
    const ho=()=>p.evaluate(()=>{const h=document.querySelector('#hechos .hoja'),c=getComputedStyle(h);return{...Hechos._(),entra:h.scrollHeight<=h.clientHeight+1&&h.scrollWidth<=h.clientWidth+1,px:parseFloat(c.fontSize)}});
    let bien=true,chica=99,ult=[],t;for(;;){t=await ho();if(!t.entra)bien=false;chica=Math.min(chica,t.px);ult.push(t.articulo);if(r===2)await foto('letra'+t.hoja);if(await p.isDisabled('#hechos .sigue'))break;await p.click('#hechos .sigue')}
    ok(`la ${r} se abre en letra grande y entra (${chica}px, ${t.hojas} hojas)`,t.modo==='texto'&&bien&&chica>=21&&new Set(ult).size===({1:6,2:5,3:4})[r]);
    if(r===2){for(let i=0;i<4;i++)if(await p.isEnabled('#hechos .mas'))await p.click('#hechos .mas');bien=true;for(;;){t=await ho();if(!t.entra)bien=false;if(await p.isDisabled('#hechos .antes'))break;await p.click('#hechos .antes')}await foto('letra_max');ok(`con la letra al máximo no se corta nada (${Math.round(t.px)}px)`,bien&&t.px>30)}
    await p.click('#hechos .otra');for(let i=0;i<4&&await p.isEnabled('#hechos .antes');i++)await p.click('#hechos .antes');
    const vistas=[];for(;;){await cargo();const s=await st();vistas.push(s.vista.join('-'));if(r===1||vistas.length===1)await foto(r+'_'+s.vista.join('-'));if(await p.isDisabled('#hechos .sigue'))break;await p.click('#hechos .sigue')}
    ok(`la ${r} se recorre entera`,vistas.join()===(width>height*1.2?'1,2-3,4':'1,2,3,4'));
    const f=await p.evaluate(()=>{const b=document.querySelector('#hechos .barra');return b.scrollWidth<=b.clientWidth&&[...b.querySelectorAll('button')].every(e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.bottom<=innerHeight})});if(r===1)ok('los botones entran',f);
    await p.click('#hechos .cierra');await p.waitForTimeout(80);const s=await st();ok(`la ${r} se cierra y sigue el juego`,!s.abierta&&!s.ocupado)}
  await p.click('[data-v=mirar]');await p.click('#inv [data-o=hechos3]');await p.keyboard.press('ArrowRight');ok('la flecha pasa la hoja',(await st()).hoja===1);await p.click('#hechos .otra');await p.keyboard.press('ArrowLeft');await cargo();await p.keyboard.press('ArrowRight');await cargo();ok('la flecha pasa la página',(await st()).vista[0]===2);
  await p.mouse.dblclick(width*.3,height*.3);let s=await st();await p.waitForTimeout(100);await foto('zoom');ok('doble clic acerca',s.z>1.4);
  const y=s.y;await p.mouse.move(width/2,height/2);await p.mouse.down();await p.mouse.move(width/2,height/2-120,{steps:4});await p.mouse.up();s=await st();ok('se arrastra',Math.abs(s.y-y)>50);
  await p.mouse.wheel(0,300);ok('la rueda aleja',(await st()).z<s.z);
  await p.keyboard.press('Space');ok('espacio no pausa el juego',!(await st()).pausa);
  await p.keyboard.press('Escape');s=await st();ok('Esc cierra la revista y no abre el menú',!s.abierta&&!s.menu);
  await p.keyboard.press('Escape');ok('y después Esc vuelve a abrir el menú',(await st()).menu==='principal');
  await fin()};
(async()=>{await Promise.all([caso(1280,720),caso(390,780),caso(844,390)])})().catch(e=>{console.log('FALLO',e);process.exit(1)});
