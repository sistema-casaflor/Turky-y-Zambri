// La pantalla: jugar a pantalla completa y con el teléfono acostado. No sabe nada del juego.
//   Pantalla.entrar()     pide pantalla completa y, en un teléfono, la pone horizontal. Va adentro de un clic
//   Pantalla.alternar()   entra o sale
//   Pantalla.girar        ¿está puesto el cartel que pide girar el teléfono?
// El iPhone no le da pantalla completa a las páginas: ahí hay que agregar el juego al inicio (manifest.webmanifest).
{
const raiz=document.documentElement,dedo=matchMedia('(pointer:coarse)'),parado=matchMedia('(orientation:portrait) and (max-width:599px)');
const pedir=raiz.requestFullscreen||raiz.webkitRequestFullscreen,salir=document.exitFullscreen||document.webkitExitFullscreen;
const activa=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
// abierto desde el ícono del inicio: ya no hay barras que sacar
const instalada=()=>navigator.standalone===true||['standalone','fullscreen'].some(m=>matchMedia(`(display-mode:${m})`).matches)&&!activa();
const iphone=/iPhone|iPod/.test(navigator.userAgent);
const acostar=async()=>{if(dedo.matches)try{await screen.orientation.lock('landscape')}catch{}};
const P=window.Pantalla={
  get puede(){return !!pedir&&!instalada()},
  get activa(){return activa()},
  get faltaIcono(){return iphone&&!pedir&&!instalada()},
  async entrar(){if(P.puede&&!activa())try{await pedir.call(raiz,{navigationUI:'hide'})}catch{}await acostar()},
  alternar:()=>activa()?salir.call(document):P.entrar(),
  girar:false,alCambiar:()=>{},
};

// ---------- el cartel para girar el teléfono ----------
const cartel=document.getElementById('girar');let asiEstaBien=false,dibujado=false;
function revisar(){const antes=P.girar;P.girar=dedo.matches&&parado.matches&&!asiEstaBien;cartel.hidden=!P.girar;
  if(P.girar&&!dibujado&&window.Juego?.personajes?.tuky){dibujado=true;const c=Dibujo.figura('tuky',{t:900});cartel.querySelector('.tuky').append(c.c)}
  if(antes!==P.girar)P.alCambiar()}
// donde el navegador lo permite, lo gira el juego solo, aunque el teléfono tenga trabada la rotación
cartel.querySelector('.solo').hidden=!(pedir&&screen.orientation?.lock);
cartel.querySelector('.solo').onclick=()=>P.entrar();
cartel.querySelector('.parado').onclick=()=>{asiEstaBien=true;revisar()};
parado.addEventListener('change',revisar);addEventListener('load',revisar);
for(const n of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(n,()=>P.alCambiar());
}
