// Corre todas las pruebas, de a cuatro a la vez. Para una sola: node pruebas/guardado.cjs
const {spawn}=require('child_process');
const lista=[...['direccion','final','acertijos','mirar1','mirar2','entrada'].flatMap(p=>['960x680','390x780'].map(t=>`jugar ${t} ${p}`)),'guardado','revistas','lugares','menu','pausa','pistas','pasillos','charla','presentacion','pantalla','musica','jugar 844x390 entrada','jugar 844x390 acertijos'];
let mal=0;
const una=()=>{const t=lista.shift();if(!t)return;const[n,...a]=t.split(' '),t0=Date.now();let texto='';
  return new Promise(r=>{const c=spawn(process.execPath,[`${__dirname}/${n}.cjs`,...a]);for(const s of[c.stdout,c.stderr])s.on('data',d=>texto+=d);
    c.on('close',k=>{if(k)mal++;console.log(`\n${k?'MAL':'ok '} ${t} (${Math.round((Date.now()-t0)/1000)} s)\n${texto.trimEnd()}`);r()})}).then(una)};
Promise.all([una(),una(),una(),una()]).then(()=>{console.log(mal?`\n${mal} pruebas con problemas.`:'\nTodo bien.');process.exit(mal?1:0)});
