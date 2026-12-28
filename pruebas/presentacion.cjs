// El logo de TecniMan aparece primero, se saltea con un toque o una tecla y termina solo en el título.
const {abrir}=require('./ver.cjs');
(async()=>{const{p,fin}=await abrir();const eq=(n,c)=>{console.log(c?'ok ':'MAL',n);if(!c)process.exitCode=1},titulo=()=>p.isVisible('#empezar');
const otra=async()=>{await p.evaluate(()=>{location.hash='presentacion'});await p.reload();await p.waitForTimeout(900)};
await otra();eq('primero el logo',!await titulo());await p.waitForTimeout(3500);await p.screenshot({path:__dirname+'/capturas/logo.png'});
await p.mouse.click(400,200);await p.waitForTimeout(150);eq('un toque lo saltea y no empieza el juego',await titulo()&&(await p.evaluate(()=>Juego._().modo))==='titulo');
await otra();await p.keyboard.press('a');await p.waitForTimeout(150);eq('una tecla también',await titulo());
await otra();await p.waitForTimeout(7500);eq('y termina solo',await titulo());await p.waitForTimeout(1500);await p.screenshot({path:__dirname+'/capturas/titulo.png'});
await fin()})().catch(e=>{console.log('FALLO',e);process.exit(1)});
