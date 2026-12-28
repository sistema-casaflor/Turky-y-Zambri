// Mientras hablan se puede abrir, usar y agarrar igual, y no se pierde nada de lo que la charla tenía que dar.
const {abrir}=require('./ver.cjs');
(async()=>{const{p,fin}=await abrir();
const st=()=>p.evaluate(()=>({...Juego._(),op:!document.getElementById('opciones').hidden}));
const eq=(n,c)=>{console.log(c?'ok ':'MAL',n);if(!c)process.exitCode=1};
const hasta=async(f,pasa)=>{for(let i=0;i<400;i++){const s=await st();if(f(s))return s;if(pasa&&s.avanzar)await p.keyboard.press('.');await p.waitForTimeout(30)}throw Error('no llegó: '+f+JSON.stringify(await st()))};
const punto=id=>p.evaluate(id=>{const c=Juego.salas[Juego._().E.sala].cosas[id].zona,b=document.getElementById('escena').getBoundingClientRect();return[b.left+(c[0]+c[2]/2-Juego._().cam)/320*b.width,b.top+(c[1]+c[3]/2)/160*b.height]},id);
const cosa=async(v,id)=>{if(v)await p.click(`[data-v=${v}]`);await p.mouse.click(...await punto(id))};
const libre=()=>hasta(s=>!s.ocupado,true),dice=t=>hasta(s=>s.voz.includes(t));
// la primera charla, en la vereda
await p.click('#empezar');await hasta(s=>s.voz.startsWith('Acá estamos'),true);
await cosa(null,'luz');await p.waitForTimeout(150);eq('sin verbo, el toque pasa el diálogo',(await st()).voz.startsWith('¿Qué pruebas?')||(await st()).avanzar===false);
await dice('¿Qué pruebas?');
await p.click('[data-v=abrir]');eq('se puede elegir un verbo mientras hablan',await p.getAttribute('[data-v=abrir]','aria-pressed')==='true');
await p.mouse.move(...await punto('puerta'));eq('y dice qué se va a hacer',(await p.textContent('#frase'))==='Abrir puerta del colegio');
await cosa(null,'puerta');await dice('Mirá, tengo la llave');eq('la caída de la llave se ve igual',true);
await cosa('mirar','puerta');await hasta(s=>s.voz.includes('Gerardito'),true);await hasta(s=>s.voz.startsWith('Cerrada con llave'),true);let s=await st();eq('después hace lo que se le pidió',s.E.marcas['entrada.cayo']&&s.E.inv.includes('walkman'));
// una acción corta a otra, y a la que recién empieza a caminar
await cosa('mirar','telefono');await p.waitForTimeout(200);await cosa('mirar','cartel');await dice('Juan XXIII');await cosa('mirar','arbol');await dice('plátano');eq('una acción corta a la otra',true);await libre();
// con las respuestas a la vista también
await cosa('hablar','elisa');await hasta(s=>s.op,true);await p.mouse.click(...await punto('rejilla'));s=await dice('Veo la llave');eq('las respuestas se cierran',!s.op&&await p.isVisible('#verbos'));await libre();
// si Elisa está dando algo, lo da igual
await cosa('agarrar','rejilla');await libre();await cosa('hablar','elisa');await hasta(s=>s.op,true);await p.click('#opciones [data-k=chicle]');await dice('Algo pegajoso');
await cosa('mirar','auto');await dice('Nuestro auto');s=await st();eq('el chicle no se pierde',s.E.inv.includes('chicle')&&s.E.marcas['entrada.chicle']&&!s.op);
// un objeto del bolsillo, en medio de la charla
await p.click('[data-v=abrir]');await p.click('#inv [data-o=walkman]');await dice('Le saco las pilas');eq('se puede usar lo que se lleva encima',(await st()).E.inv.includes('pilas'));await libre();
// nadie queda con el texto en la cara
await cosa('hablar','elisa');await dice('Se quemó');eq('el texto no tapa caras',await p.evaluate(()=>{const v=document.getElementById('voz').getBoundingClientRect(),c=document.getElementById('escena').getBoundingClientRect(),{E}=Juego._();return[['tuky',E.x,E.y],['elisa',216,135]].every(([q,x,y])=>{const X=c.left+x/320*c.width,Y=c.top+(y-Juego.personajes[q].alto)/160*c.height;return v.right<X-8||v.left>X+8||v.bottom<=Y+2})}));
await p.screenshot({path:__dirname+'/capturas/charla.png'});await fin()})().catch(e=>{console.log('FALLO',e);process.exit(1)});
