// Recorre los pasillos: las tres maneras de llegar, las puertas vigiladas y la vuelta desde dirección.
const {abrir,acercar}=require('./ver.cjs');
(async()=>{const{p,fin}=await abrir({width:960,height:680});await p.addInitScript(()=>addEventListener('pagehide',e=>e.stopImmediatePropagation(),true));
const eq=(n,c)=>{console.log(c?'ok ':'MAL',n);if(!c)process.exitCode=1};
const CASA={larralde:'laboratorio',torriani:'taller',cieri:'preceptoria',santamaria:'biblioteca',fridel:'patio',marquevichi:'tercero'},G=Object.keys(CASA);
const st=()=>p.evaluate(()=>({...Juego._(),op:!document.getElementById('opciones').hidden}));
const libre=async(pick=[])=>{for(let a=Date.now();Date.now()-a<40000;){if(await p.evaluate(()=>Hechos._().abierta))await p.keyboard.press('Escape');const s=await st();if(s.op){if(!pick.length)throw'opciones de más';await p.click(`#opciones button[data-k=${pick.shift()}]`)}else if(s.avanzar)await p.keyboard.press('.');else if(!s.ocupado)return s;await p.waitForTimeout(50)}throw'colgado'};
const cosa=async(v,id,...pick)=>{await acercar(p,id);await p.click(`[data-v=${v}]`);const r=await p.evaluate(id=>{const c=Juego.salas[Juego._().E.sala].cosas[id].zona,b=document.getElementById('escena').getBoundingClientRect();return[b.left+(c[0]+c[2]/2-Juego._().cam)/320*b.width,b.top+(c[1]+c[3]/2)/160*b.height]},id);await p.mouse.click(...r);await p.waitForTimeout(100);return(await libre(pick)).E};
// arranca con una partida de cuando había biblioteca
const poner=async(marcas={})=>{const otros={};for(const q of G)if(q!=='fridel')otros[q]={sala:CASA[q],x:150,y:136,dir:1,inv:[]};
  await p.evaluate(e=>localStorage.setItem('tuky-y-zambri',e),JSON.stringify({sala:'patio',x:150,y:138,dir:1,inv:[],quien:'fridel',grupo:G,otros,marcas:{'patio.visto':true,'biblioteca.visto':true,...marcas}}));await p.reload();await p.waitForTimeout(300);await p.click('#seguir');await p.waitForTimeout(200);return(await libre()).E};
let E=await poner();eq('la biblioteca guardada pasa a computación',E.otros.santamaria.sala==='computacion'&&E.marcas['computacion.visto']);
E=await cosa('abrir','escaleraUno');eq('la escalera recta sube al primer piso',E.sala==='primero');
for(const c of['aula1','aula2','aula3','aula4','aula5','aula6','preceptoria']){await cosa('mirar',c);E=await cosa('abrir',c)}eq('las aulas y la preceptoría siguen cerradas',E.sala==='primero');
E=await cosa('abrir','central','no');eq('al hall no se baja sin permiso',E.sala==='primero');
E=await cosa('abrir','fondo','segundo');eq('la del fondo llega al segundo',E.sala==='segundo');
E=await cosa('abrir','laboratorio');eq('con Ferrando no se entra al laboratorio',E.sala==='segundo');
await cosa('abrir','luz');E=(await st()).E;eq('la luz del pasillo también avisa',E.marcas['segundo.pasos']===1);await cosa('usar','obra');E=(await st()).E;eq('a la segunda, viene',E.marcas['segundo.pasos']===2);
await cosa('abrir','escondite');E=(await st()).E;eq('escondido no lo ven',E.sala==='segundo'&&!E.marcas['segundo.pasos']);
E=await cosa('abrir','computacion','si');eq('si abre igual, va a dirección',E.sala==='direccion');
await p.evaluate(()=>{Juego.correr(async()=>{Juego.api.dar('llaveDireccion');Juego.api.marcar('direccion.llave')})});await p.waitForTimeout(200);await libre();E=await cosa('abrir','puerta');eq('y vuelve adonde estaba',E.sala==='segundo');
E=await cosa('abrir','fondo','patio');eq('la del fondo baja al patio',E.sala==='patio');
E=await cosa('abrir','taller');eq('por el portón se entra al pasillo del taller',E.sala==='talleres');for(const c of['hojalateria','electricidad','soldadura'])await cosa('abrir',c);E=await cosa('hablar','carpinteria');E=await cosa('abrir','porton');eq('y se vuelve',E.sala==='patio');
// con Ferrando afuera, entrar al laboratorio no puede dejar a Larralde sin su paquete
await poner({'laboratorio.libre':true});await cosa('abrir','escaleraDos','segundo');E=await cosa('abrir','laboratorio');eq('primero sale Larralde',E.sala==='segundo');E=await cosa('abrir','computacion','si');eq('y ahí vigila Elisa',E.sala==='direccion');
await poner({'laboratorio.libre':true,'laboratorio.salio':true,'laboratorio.paquete':true});await cosa('abrir','escaleraDos','segundo');E=await cosa('abrir','laboratorio');eq('después se puede entrar',E.sala==='laboratorio');
await fin()})().catch(e=>{console.log('FALLO',e);process.exit(1)});
