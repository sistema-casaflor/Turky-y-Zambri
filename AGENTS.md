# Guía para trabajar en Tuky y Zambri

Para cualquier IA o persona que toque el código. Los pasos con GitHub están en `README.md`.

Aventura gráfica para el navegador, en español rioplatense, con JavaScript sin librerías. Se abre `index.html` y listo. Lo que está en `main` es lo que se publica.

## Para no pisarse

- Trabajá solo en la carpeta de tu lugar, `lugares/<lugar>/`. No reformatees ni ordenes archivos ajenos.
- En `index.html`, poné tus `<script>` debajo de un renglón `Lugar N: libre` y cambiá "libre" por el nombre del lugar. No toques los otros renglones.
- Si hace falta cambiar `motor/` o el lugar de otro, que sea un cambio chico, en un Pull Request aparte y avisando en el grupo.
- Trabajá en una rama y sumala con un Pull Request. Nunca subas directo a `main`.
- El repositorio es público: nada de datos personales, fotos de personas ni contraseñas, tampoco en comentarios o commits.

## Dónde está cada cosa

- `motor/`: verbos, inventario, diálogos, sonido, dibujo. Casi nunca hay que tocarlo.
- `motor/pantalla.js`: pantalla completa, el cartel para girar el teléfono y el aviso para el iPhone, que no le da pantalla completa a una página: ahí se agrega al inicio (`manifest.webmanifest`, `iconos/`).
- `motor/musica.js`: un tema por lugar, escritos con notas y acordes (`d4 f4 - a4`, `Dm | A7`). Arriba está explicado cómo se escriben. Los toca `motor/sonido.js`.
- `motor/personajes.js`: cómo se ve y de qué color habla cada personaje.
- `lugares/entrada/`: la vereda y el hall. `arte.js` dibuja, `guion.js` tiene los textos y acertijos, y `revistas.js` sigue desde el encuentro con los seis hasta que llegan los profesores.
- `lugares/revistas/`: las tres «Hechos» y su visor. `await Hechos.leer(1)` abre la número 1 en letra grande, de a un artículo; el botón «Original» muestra la hoja escaneada. Los textos están en `textos.js`: una nota `{lapiz:'…'}` es una pista escrita en el margen (ayuda, pero no dice la solución). Cada nombre tapado va como barra negra. Las páginas van con las barras negras puestas: nunca subir una versión sin tapar, porque aparecen personas reales.
- `lugares/entrada/presentacion.js`: el logo de Los Profetas de TecniMan y las letras del título. Se saltea con un toque; las pruebas automáticas la ven con `#presentacion`.
- `creditos.js`: el final. Los nombres salen de la lista `Juego.alumnos`, en `motor/personajes.js`.

## Teclas

`.` pasa el diálogo. Mientras hablan se puede hacer cualquier cosa: con un verbo o un objeto elegido, el toque corta la charla. `Espacio` pausa y sigue. `F` entra y sale de pantalla completa. `Esc` sale de pantalla completa y, si no, abre y cierra el menú, que se amplía en la lista `MENU` de `motor/motor.js`. Para esperar en una escena usar `await j.esperar(ms)`, que respeta la pausa. `await j.caminar(x, y)` lleva al personaje caminando y `await j.correr(x, y)`, corriendo: son cuatro cuadros exagerados que ya sirven para todos.

## En el teléfono

Se juega acostado: la escena al medio, los verbos a la izquierda, los objetos y el menú a la derecha, y las caras abajo. Es la clase `lado` de `estilo.css`, y las medidas salen de `medir()`, en `motor/motor.js`. Un lugar nuevo no tiene que hacer nada. Lo que se toca con el dedo mide 40 puntos o más; las capturas y el control están en `pruebas/pantalla.cjs`. En las pruebas, «Empezar» no pide pantalla completa. El sonido del teléfono arranca y vuelve con un toque, y en el iPhone se pide como el de un video para que la palanca de silencio no lo calle (`motor/sonido.js`).

## Cómo sumar un lugar

1. Crear `lugares/patio/guion.js` y agregar su `<script>` en uno de los renglones libres de `index.html`.
2. Registrar la pantalla. La escena mide 320 × 160. Las llaves de afuera evitan que los nombres choquen con los de otro lugar:

```js
{
Juego.objeto('pelota', {
  nombre: 'pelota', mirar: 'Está desinflada. Como yo los lunes.',
  icono: p => p.o(12, 12, 8, 8, '#a8323a')   // dibujo de 24 × 24
});
Juego.sala('patio', {
  inicio: [40, 130],              // dónde aparece Tuky
  piso: [10, 122, 310, 150],      // por dónde camina: x1, y1, x2, y2
  ambiente: { musica: 'patio', lluvia: 0 },
  fondo: g => { g.grad(0, 0, 320, 160, ['#10183e', '#4a4480']); },
  pista: async j => j.decir('tuky', 'Miraría la pelota.'),
  cosas: {
    pelota: {
      nombre: 'pelota', zona: [150, 120, 12, 12], pie: [140, 130],
      mirar: 'Una pelota quieta.',
      agarrar: async j => { j.dar('pelota'); await j.decir('tuky', 'Ahora es mía.'); }
    }
  }
});
}
```

3. Para llegar desde otro lugar: `await j.irA('patio')`. Para verlo sin jugar todo, abrir el juego y escribir `Juego.api.irA('patio')` en la consola del navegador.
4. `lugares/entrada/` es el ejemplo completo: diálogos con opciones, objetos que se combinan y dibujo.

Un lugar puede ser más ancho que la pantalla: con `ancho: 950` la cámara sigue al que se maneja, y todas las medidas son las del lugar entero. El ejemplo es el patio. Doble clic en el piso: va corriendo.
Lo que está más adelante que el que camina, como el árbol de la vereda, va también en `delante: [{ y: 138, forma: g => … }]`: `y` es dónde apoya en el piso, y `forma` lo mismo que se dibujó en el fondo.
Un texto suelto lo dice el personaje que se maneja. Una lista de textos va rotando. Una función es una escena.
Todo lo que se agarra con `j.dar` tiene que estar registrado con `Juego.objeto`.
Para recordar algo que pasó: `j.marcar('patio.abrio')` y `j.marca('patio.abrio')`. Para contar veces: `j.cuenta('patio.visitas')`. Empezar siempre con el nombre del lugar.

## La música

Cada lugar elige su tema con `ambiente: { musica: 'patio' }`: están en `motor/musica.js` y son `calle` (la vereda y los créditos), `hall`, `pasillo`, `patio`, `taller`, `laboratorio`, `computacion`, `preceptoria`, `tercero` y `direccion`. Un nombre que no existe suena como `calle`.

- Tienen que ser melodías propias: nunca copiar ni versionar la de otro juego, porque la página es pública. Todos son parientes de la milonga de la vereda, que a Bat le gusta como está.
- Al cambiar de lugar o de personaje, un tema baja mientras sube el otro. Al volver, sigue desde la parte siguiente. Si los dos lugares comparten tema, no se corta.
- Cuando se acerca un docente la música se apaga y queda un corazón. Lo maneja `lugares/ronda.js` con `Sonido.tension(0…3)`: no hay que hacer nada en cada lugar.
- Para escuchar uno sin jugar, en la consola: `Sonido.ambiente({musica:'patio'})`. `pruebas/musica.cjs` controla que las notas estén bien escritas y que todos suenen parejo.

## Cómo se dibuja

El estilo es de dibujito animado de aventura gráfica de los noventa: contorno oscuro, formas torcidas, colores fuertes, sombras planas. Todo se dibuja con código propio, sin copiar gráficos de otros juegos.

- Las medidas son siempre las de la escena, 320 × 160, y se pueden usar decimales: por dentro se pinta al doble (640 × 320).
- El pincel (`motor/dibujo.js`): `g.f(puntos, color)` curva cerrada (`[x,y,1]` marca una esquina), `g.poli` con rectas, `g.v(puntos, grosor, color)` trazo, `g.e(cx, cy, rx, ry, color)` elipse, `g.r` rectángulo, `g.luz` y `g.grad`.
- `Aula` (`lugares/comun.js`) tiene lo que se repite: `puerta`, `ventana`, `mesa`, `silla`, `conducto`, `cartel`, `paquete`. `Arte` (`lugares/entrada/arte.js`) tiene `pieza` (forma con contorno), `muro`, `damero`, `tablas`, `piedra` y `letras`.
- Todo va a la medida de los personajes: una puerta mide unos 95 puntos, con el dintel cerca de y=24. `A.agrandar(g, x, kx, ky, f)` dibuja algo más grande, apoyado en el piso; si se usa, acomodar también la `zona`.
- Los personajes miden unos 60 puntos y están en `motor/personajes.js`. Todo se tiene que entender a oscuras, con la linterna y en un celular.

## Probar antes de subir

El juego no tiene armado ni compilación: lo que está en la carpeta es lo que se publica.

```
npm install
npx playwright install chromium
npm test
```

Un jugador automático visita todos los lugares, recorre el juego completo en tamaño compu y celular, y revisa pistas, pausa, menú y partida guardada. También corre solo en cada Pull Request.
Las capturas y todos los diálogos quedan en `pruebas/capturas/`. Si cambia un acertijo, hay que actualizar `pruebas/jugar.cjs`.

## Varios personajes

Desde la fuga se maneja a los seis: abajo aparecen las caras (`#caras`), y con las teclas `1` a `6` también se cambia.

- `j.yo('texto')` lo dice el personaje que se esté manejando. `j.quien` es su nombre interno (`'cieri'`, `'fridel'`…).
- `j.esta('fridel', 'patio')` dice si alguien está en un lugar. `j.pasar('fusible', 'torriani', 'taller')` le da un objeto, si está ahí.
- Cada uno tiene su inventario. Las marcas (`j.marcar`) son de todos: así lo que hace uno cambia el lugar de otro.
- Las respuestas propias de cada personaje cuando no pasa nada especial están en `lugares/comun.js` (`Juego.respuestas`), junto con los dibujos que se comparten (`Aula`), el conducto y dónde empieza cada uno (`Juego.repartir`).
- En una cosa, `conTodo:(j,objeto)=>…` recibe cualquier objeto que le usen encima.

El ejemplo para copiar: `lugares/laboratorio/guion.js` y `lugares/taller/guion.js`.

## Acertijos de cerca, revistas y objetos que se pasan

Todos son de escuela técnica. La pista está en una Hechos que se encuentra y se lee, o a la vista en el lugar. No hace falta ser técnico para resolverlos, pero lo que dicen tiene que ser cierto.

- `lugares/tecnica/mesa.js` abre un acertijo en primer plano: `await Mesa.abrir({titulo, estado, dibujar, zonas, tocar})`. Los que hay están en `lugares/tecnica/acertijos.js`, y sirven de ejemplo.
- Las revistas se encuentran de a una y nunca están a la vista: siempre hay que abrir, levantar o resolver algo antes. Hay una sola Hechos 1 (de cuña, abajo del banco escolar del taller: sale con remaches), una sola Hechos 2 (adentro de la fuente del laboratorio: sale con el destornillador de la cajonera) y una número 3 por lugar. Al encontrarla se abre sola, se vuelve a leer desde el inventario y la 1 y la 2 se pasan por el conducto.
- `lugares/tecnica/cosas.js` tiene los objetos nuevos. `await Juego.hallarHechos(j, 'taller', 1, 'texto')` da una revista escondida y la abre. `Juego.dos(j)` agrega a una pista dónde buscar la 2, mientras no apareció.
- Los que coinciden en dirección se pasan objetos, usándolos sobre el compañero. Un objeto con `grande:'por qué no entra'` no pasa por el conducto: hay que entregarlo en mano, y para eso los dos se tienen que dejar atrapar.
- Los chistes salen de las Hechos o de lo que cuente alguno de los seis.

| Lugar | Acertijo | Dónde está la pista |
|---|---|---|
| laboratorio | resistencia de 470 ohms para un led | Hechos 2, «Los leds vudú», y el código de colores |
| laboratorio | abrir la fuente, donde está la Hechos 2 | la fuente suena a papel; el destornillador está en la cajonera, con luz |
| taller | cambiar dos fases del torno | la tapa del tablero y Hechos 1, «El Orgasmo Cósmico» |
| taller | destrabar el cajón del banco, moviendo la morsa | mirando el banco |
| preceptoría | legajo 11011010, en binario: 218 | Hechos 2, «Informe sobre Docentes» |
| patio | candado del kiosco: 1720 | Hechos 2, «Glosario» |
| tercer piso (`tercero`) | dos lamparitas: en serie no avisan a nadie | Hechos 1, «Misterios del reino del Juan 23» |
| computación | el armario se abre con la tarjeta Juan 23, que está en el kiosco | Hechos 2, «Mensaje en clave» |
| computación | la PC: sacar el disquete, apretar una tecla y pasar el mensaje en clave a la letra Symbol | Hechos 2, «Mensaje en clave», y la pista de Bato |

- El teclado de la PC está en preceptoría y no entra por el conducto: Cieri y Santamaría se tienen que encontrar en dirección.
- El Leprus de Bato distrae a un docente por vez, desde la PC de computación. Es todo de mentira. Los efectos están en la lista `LEPRUS`, arriba de `lugares/computacion/guion.js`: para sumar uno, se agrega un renglón. Un lugar está contagiado cuando `j.marca('leprus')` vale su nombre.

## La ronda, la linterna y la dirección

Docentes y chicos no conversan: los chicos están escondidos. «Hablar» con un docente es escucharlo hablar solo (`SOLOS`, en `lugares/ronda.js`). Solo se cruzan cuando los atrapan y en dirección.

Todo pasa a oscuras. A los docentes no se los ve hasta que entran: se los escucha del otro lado de la puerta, más fuerte y más seguido cuanto más cerca, con la palabra del ruido escrita (`SUENA`). Está en `lugares/ronda.js`, y cada lugar se suma al final de su guión con `Ronda.armar('patio', {...})`: qué puerta tiene, dónde está la llave de luz, dónde esconderse y dónde sale el conducto.

- Si algo pide luz: `if(!await Ronda.hayLuz(j,'No se lee nada.'))return;`. Con la luz prendida, la segunda cosa que se hace trae al docente. Mirar no cuenta, y no corre ningún reloj.
- Si algo hace ruido: `await Ronda.ruido(j)`. El docente viene enseguida y hay que esconderse.
- `quieto:j=>…` dice cuándo el docente está distraído, y `libre:j=>…` cuándo ya no está y se puede salir.
- Al que ven lo mandan a `lugares/direccion/`. La llave cuelga alta: uno solo no llega, con otro que haga patita sí, y salen todos. Con tres o más presos también se puede gritar «¡Ferrando!»: viene corriendo, abre y se escapan. Para rescatar a uno solo hay que dejarse atrapar (abrir la puerta igual) o mandarle la llave por el conducto. Si cae el que la lleva, la vuelven a colgar. Siempre tiene que haber una forma de salir.

## Las charlas se pueden cortar

Si el jugador hace algo mientras hablan, lo que falta de la escena pasa de golpe (igual marca, da y quita todo) y se hace lo que pidió. Si llega a un `j.elegir`, se corta ahí. No hay que hacer nada especial: alcanza con usar `j.decir`, `j.narrar`, `j.esperar` y `j.caminar`.
Para una escena de la historia que se tiene que ver entera, empezar con `j.historia()`; `j.historia(false)` la vuelve a soltar. Usarlo poco.
Las respuestas que adelantan un acertijo aparecen recién cuando el personaje ya dijo en voz alta que le hace falta eso.

## La partida guardada

Se guarda sola en el navegador de cada uno, en cada paso. Al escribir una escena, sacar un objeto (`j.quitar`) recién cuando ya no haga falta: si alguien cierra en el medio, vuelve a ese punto. `pruebas/guardado.cjs` lo controla.

## Reglas de la casa

- Los profesores son personajes de ficción: se usan solo los nombres del juego (Tuky, Elisa Zambri, Joan, Ferrando y Rizzo, con dos zetas), nunca otros nombres ni apellidos. La única excepción la pidió Bat: Elisa le dice a Tuky «Gerardo», «Gerardito» o «amor», nunca «Tuky». Cieri también le dice «Gerardo» una vez, en el encuentro.
- El curso es siempre «sexto B».
- El humor sale de la torpeza de Tuky, de Elisa aventurera y de las anécdotas reales de sexto B.
- Elisa habla de los griegos. Tuky es filósofo y da filosofía, nunca psicología. Cita filósofos: la idea tiene que ser de verdad, el disparate es de él.

## Lo que ya se sabe de la historia

- Es 1998, de noche. Tuky le dice a Elisa que entra a buscar unas pruebas. Es una excusa: no hay ninguna. Va a sacar la "Hechos" número 3, porque escuchó el rumor de que sexto B la iba a dejar abajo de los pupitres. Lo dice apenas entra.
- Ya conoce la 1 y la 2, y las lleva encima. Desde la nota "El orgasmo cósmico", que se ríe de un gráfico suyo con el tiempo al revés, quedó traumatizado. El chiste es el error técnico, nunca la vida de los profesores.
- Busca atrás de un trofeo y rompe la vitrina. Se escucha un ruido abajo de la escalera y salen los seis, dos con la número 3 abajo del brazo: Cieri, Santamaría, Larralde, Torriani, Fridel y Marquevichi, de 6to B del industrial.
- Les saca las que tienen y pregunta si hay más. Fridel contesta que no, "y menos en el taller, el patio, el laboratorio, computación, la preceptoría y el tercer piso que se cae". En la escuela no hay gimnasio: no nombrarlo. El tercer piso quedó a medio hacer. Se escapan al patio.
- Recién ahí Tuky le confiesa la verdad a Elisa, que se hace la sorprendida. Van juntos a buscar a Joan (el director, gordo, de traje y corbata, pelo negro corto), a Ferrando (técnicas digitales, pelado, medio alto, torpe, de sport y con zapatillas) y a Rizzo (el cura, que da catequesis, bajito, regordete, piel colorada, pelo negro). Rizzo no dice «amén»: Bat pidió sacarlos todos.
- Entran todos con el colegio a oscuras y ahí empieza el juego de los seis. El objetivo común es recuperar las copias y no dejar huellas. Cada uno inventa además el suyo.
- La anécdota del banco es real y está guardada: Bat la quiere usar en otro momento, así que por ahora el juego no la nombra. Destrozaron un banco en mil pedazos, Elisa fue a buscar al preceptor y a los pocos minutos estaba entero, porque lo cambiaron por otro («Magistralmente. No se notaba ni una marca.» «¿Te estás riendo?» «Es alergia.»). No inventar otras travesuras de los chicos: mejor preguntar por una de verdad.
- En la planta baja están la dirección (la puerta del hall), dos escaleras de frente que se juntan arriba y, en el medio, la arcada que da al patio.
- El primer piso (`primero`) es un pasillo con seis aulas; al fondo, cerca de la escalera de los descansos, está la preceptoría. Se llega por la escalera grande del hall (ahí está Joan), por la recta del patio y por la del fondo. En el segundo (`segundo`) están el laboratorio y computación. El taller tiene cuatro aulas: carpintería (donde está Torriani), hojalatería, electricidad y soldadura, sobre un pasillo (`talleres`). Los tres pasillos están en `lugares/pasillos/`. Las aulas cerradas están libres para el que quiera escribirlas.
- El patio es techado, cerrado y enorme, un rectángulo largo como una cancha de básquet, casi vacío. Al fondo no hay nadie. Entrando desde el hall, en la pared izquierda están, en orden: una escalera recta al primer piso, el portón del taller, el aro (a mitad del largo) y, al fondo, una escalera de tramos rectos que se repliega en cada descanso y llega al primer y al segundo piso. En la pared del fondo, bien a la derecha y después de caminar, el kiosco, cerrado y con la persiana baja. Nada más.
- Hay una sola Hechos 3 escondida en cada lugar (en el código se llama `paquete`), y un docente que merodea del otro lado de la puerta. Los docentes no tienen que ver a los chicos. Nadie pierde por tardar.

| Lugar | Lo continúa | Merodea | La revista termina en |
|---|---|---|---|
| preceptoría | Cieri | Joan | trámites pendientes, con sello |
| patio | Fridel | Rizzo | atrás del tablero de básquet |
| laboratorio | Larralde | Ferrando | el fichero de disquetes de computación |
| computación | Santamaría | Elisa | la cartera de Elisa |
| taller | Torriani | Tuky | la pared de cartón |
| tercer piso (`tercero`) | Marquevichi | Rizzo | una bolsa de cemento |

- La ayuda entre varios, ya hecha: Larralde manda un fusible por el conducto y el taller tiene luz y torno. El torno deja embobado a Tuky. Y si gritan «¡Ferrando!» entre todos, Ferrando sale a buscarlos y el laboratorio queda libre (esto último es una anécdota real).
- Los escondites se arman con `Juego.sacarPaquete` y `Juego.salvar`, en `lugares/comun.js`.
- Las que sacó Tuky están bajo llave en la sala de profesores, que todavía no existe.
- Entre ellos se dicen Lean (Cieri), Bato (Santamaría), Larry (Larralde), Trobi (Torriani) Marquitos (Fridel) y Pablo (Marquevichi, rubio, de ojos celestes y sin anteojos; el buzo verde es inventado).
