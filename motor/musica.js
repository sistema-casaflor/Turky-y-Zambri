// Los temas del juego, uno por lugar. Son todos propios. Los toca motor/sonido.js.
// Un lugar elige el suyo con ambiente:{musica:'patio'}. Para escuchar uno solo, en la consola: Sonido.ambiente({musica:'patio'})
//
// Cómo se escribe un tema:
//   compas  lo que dura un compás, en segundos.
//   v       volumen del tema.  eco: [segundos, cuánto], si tiene.
//   voces   quién acompaña y con qué dibujo. El dibujo se reparte en partes iguales dentro del compás; con | cambia de un compás al otro.
//             bajo: grados del acorde (1 3 5 6 7 8, y b es medio tono abajo de la fundamental) · acorde: x toca · arpegio: 0 1 2 3… son las notas del acorde, de grave a aguda
//             golpes: g bombo, e escobilla, m madera, t tic, y yunque, c crujido, v viento
//   partes  A, B…: los acordes y la melodía. Notas: d4, bb4, c#5. El guión sostiene la nota y el punto es silencio.
//   forma   el orden en que suenan las partes, con qué voces y, si hace falta, cuántos semitonos se corre la melodía. Es larga a propósito: así no cansa.
window.Temas={
// La vereda y los créditos: milonga lenta en re menor. Es el primero, y de acá salen todos los demás.
calle:{compas:2.88,v:1,melodia:'bandoneon',
  voces:{bajo:{con:'cuerda',d:'1 . . 5 . . 1 .',largo:.936,v:.24},acorde:{con:'cuerda',d:'. . x . x . . x',largo:.576,v:.045}},
  partes:{A:{bajos:[38,43,45,38,46,43,45,38],notas:[[62,65,69],[62,67,70],[61,64,67],[62,65,69],[62,65,70],[62,67,70],[61,64,69],[62,65,69]],
    melodia:'a4 - - d5 - c5 d5 - | bb4 - - - . a4 g4 bb4 | a4 - - e4 - g4 f4 e4 | f4 - - - - . . . | d5 - - f5 - e5 d5 - | bb4 - d5 - c5 - bb4 g4 | a4 - - c#5 - e5 - c#5 | d5 - - - - . . .'}},
  forma:[['A','bajo acorde'],['A','bajo acorde melodia'],['A','bajo acorde melodia']]},

// El hall: en puntas de pie.
hall:{compas:2.1,v:1,melodia:'clarinete',
  voces:{bajo:{con:'cuerda',d:'1 . 5 . 8 . 5 b',largo:.3,v:.24},acorde:{con:'cuerda',d:'. . x . . . x .',largo:.25,v:.05},golpes:{d:'. . e . . . e e',v:.6}},
  partes:{
    A:{acordes:'Dm | Dm | Gm6 | Dm | Bb7 | A7 | Dm | A7',
      melodia:'. . d4 f4 g#4 - a4 - | . . f4 . d4 . . . | . . g4 bb4 c#5 - d5 - | . . a4 . f4 . . . | d5 - c5 bb4 ab4 - f4 . | e4 - g4 . bb4 . a4 . | d4 . . a4 . . g#4 a4 | c#5 - - - - . . .'},
    B:{acordes:'F | C7 | F | D7 | Gm | Dm | E7 | A7',
      melodia:'a4 - - g4 a4 - c5 - | bb4 - - a4 g4 . . . | a4 - - g4 a4 - f5 - | f#5 - eb5 . c5 . . . | d5 - - c5 bb4 - g4 - | a4 - - f4 d4 . . . | g#4 - b4 - d5 - e5 - | c#5 - - e5 - . a4 .'}},
  forma:[['A','bajo golpes'],['A','bajo acorde golpes melodia'],['B','bajo acorde golpes melodia'],['A','bajo acorde melodia',-12],['B','bajo acorde golpes'],['A','bajo acorde golpes melodia']]},

// Los pasillos del primero y del segundo: aulas cerradas y una campanita lejos.
pasillo:{compas:2.2,v:1.08,eco:[.41,.3],melodia:'vibrafono',
  voces:{bajo:{con:'cuerda',d:'1 . . 5 . . 8 .',largo:.5,v:.22},arpegio:{con:'cuerda',d:'. 1 2 . 1 2 . 1',largo:.3,v:.055},golpes:{d:'. . . . m . . . | . . . . m . m .',v:.5}},
  partes:{
    A:{acordes:'Am | Am | F | E7 | Am | Dm | E7 | Am',
      melodia:'e5 - - - f5 - e5 - | c5 - - - . . . . | a4 - - c5 - - f5 - | e5 - - - . . . . | e5 - - - f5 - e5 - | f5 - - d5 - - a4 - | g#4 - - b4 - - d5 - | c5 - - - - . . .'},
    B:{acordes:'Dm | G7 | C | F | Bdim | E7 | Am | E7',
      melodia:'. . a4 d5 f5 - e5 d5 | b4 - - - . . . . | . . g4 c5 e5 - d5 c5 | a4 - - - . . . . | . . f4 b4 d5 - c5 b4 | g#4 - - e4 - - g#4 - | a4 - - - - - - - | . . . . . . . .'}},
  forma:[['A','bajo arpegio golpes'],['A','bajo arpegio golpes melodia'],['B','bajo arpegio golpes melodia'],['B','bajo golpes'],['A','bajo arpegio melodia'],['B','bajo arpegio golpes melodia']]},

// El patio: un vals para nadie. Alguien silba y el eco contesta.
patio:{compas:1.95,v:0.85,eco:[.49,.45],melodia:'silbido',
  voces:{bajo:{con:'cuerda',d:'1 . . . . .',largo:1.5,v:.24},acorde:{con:'cuerda',d:'. . x . x .',largo:.5,v:.04},arpegio:{con:'cuerda',d:'. . 0 1 2 3',largo:.9,v:.05}},
  partes:{
    A:{acordes:'Gm | Gm | Cm | Gm | Eb | Cm | D7 | D7',
      melodia:'d5 - - - eb5 d5 | bb4 - - - - - | c5 - - - d5 c5 | g4 - - - - - | bb4 - - - c5 bb4 | g4 - - eb5 - - | d5 - - - c5 a4 | f#4 - - - . .'},
    B:{acordes:'Bb | F7 | Bb | G7 | Cm | Gm | D7 | Gm',
      melodia:'f5 - - - g5 f5 | eb5 - - c5 - - | d5 - - - eb5 d5 | b4 - - - - - | eb5 - - - d5 c5 | d5 - - bb4 - - | a4 - - c5 - f#4 | g4 - - - - .'}},
  forma:[['A','bajo arpegio'],['A','bajo acorde melodia'],['B','bajo acorde melodia'],['A','bajo arpegio melodia'],['B','bajo arpegio'],['B','bajo acorde melodia']]},

// El taller y su pasillo: milonga con yunque.
taller:{compas:1.52,v:1,melodia:'guitarra',
  voces:{bajo:{con:'cuerda',d:'1 . . 5 . . 8 .',largo:.32,v:.25},acorde:{con:'cuerda',d:'. . x . . x . .',largo:.2,v:.045},golpes:{d:'g . m . y . m . | g . m . y . m m',v:.7},martillo:{tipo:'golpes',d:'y . . y . . y .',v:.45}},
  partes:{
    A:{acordes:'Em | Em | B7 | B7 | Em | Am | B7 | Em',
      melodia:'e4 g4 b4 e5 - d5 b4 g4 | a4 - g4 - e4 . . . | d#4 f#4 a4 c5 - b4 a4 f#4 | b4 - - - . . b4 . | e5 - d5 b4 - g4 a4 b4 | c5 - a4 e4 - a4 b4 c5 | b4 - a4 f#4 - d#4 e4 f#4 | e4 - - - . . . .'},
    B:{acordes:'G | D7 | G | E7 | Am | Em | F#7 | B7',
      melodia:'b4 . b4 d5 - b4 g4 . | a4 . a4 c5 - a4 f#4 . | b4 . b4 d5 - g5 d5 . | e5 - d5 - g#4 - b4 . | c5 . c5 e5 - c5 a4 . | b4 . b4 e5 - b4 g4 . | a#4 - c#5 - e5 - c#5 - | d#5 - - b4 - - . .'}},
  forma:[['A','bajo golpes'],['A','bajo acorde golpes melodia'],['B','bajo acorde golpes melodia'],['A','bajo acorde martillo'],['B','bajo golpes melodia'],['A','bajo acorde golpes melodia'],['B','martillo bajo'],['A','bajo acorde melodia']]},

// El laboratorio: siete por ocho, porque a Ferrando siempre le falta uno.
laboratorio:{compas:1.89,v:1,eco:[.27,.25],melodia:'vibrafono',
  voces:{bajo:{con:'cuerda',d:'1 . . . 5 . .',largo:.7,v:.21},arpegio:{con:'gota',d:'0 . 2 . 1 3 .',largo:.22,v:.05},golpes:{d:'. . t . . . t',v:.5}},
  partes:{
    A:{acordes:'Dm | Faug | F | Bdim | Bb | Gm6 | E7 | A7',
      melodia:'a4 - d5 - e5 - f5 | e5 - c#5 - a4 - - | a4 - c5 - f5 - e5 | d5 - b4 - f4 - - | d5 - bb4 - d5 - f5 | e5 - d5 - bb4 - g4 | g#4 - b4 - d5 - e5 | c#5 - - - - . .'},
    B:{acordes:'Gm | C7 | F | Bb | Edim | A7 | Dm | A7',
      melodia:'. . g4 bb4 d5 - g5 | e5 - - bb4 - - . | . . f4 a4 c5 - f5 | d5 - - bb4 - - . | . . e4 g4 bb4 - e5 | c#5 - - g4 - - . | f4 - a4 - d5 - - | e5 - c#5 - a4 . .'}},
  forma:[['A','arpegio golpes'],['A','bajo arpegio golpes melodia'],['B','bajo arpegio golpes melodia'],['A','bajo arpegio'],['B','bajo golpes melodia'],['A','bajo arpegio golpes melodia'],['B','arpegio melodia',-12]]},

// Computación: la misma milonga, tocada por una 486.
computacion:{compas:2.08,v:1.6,melodia:'parlantito',
  voces:{bajo:{con:'chip',d:'1 . . 5 . . 8 5',largo:.2,v:.055,piso:36},arpegio:{con:'chip',d:'0 1 2 3 2 1 0 1 2 3 2 1 0 1 2 1',largo:.09,v:.02},golpes:{d:'g . . t e . . t | g . . t e . t t',v:.5}},
  partes:{
    A:{acordes:'Dm | Bb | C | A7 | Dm | Bb | Gm | A7',
      melodia:'d5 . d5 f5 - e5 d5 . | f5 - - d5 - - bb4 - | c5 . c5 e5 - d5 c5 . | e5 - - c#5 - - a4 - | d5 . d5 f5 - g5 a5 . | bb5 - a5 - f5 - d5 - | g5 - f5 - d5 - bb4 - | a4 - c#5 - e5 - . .'},
    B:{acordes:'Gm | Dm | A7 | Dm | Gm | Dm | E7 | A7',
      melodia:'bb4 - d5 - g5 - - - | f5 - - e5 d5 - a4 - | c#5 - e5 - g5 - - - | f5 - - - d5 - - . | bb5 - a5 g5 - d5 - - | a5 - f5 d5 - a4 - - | b4 - d5 - g#4 - b4 - | a4 - - - . . . .'}},
  forma:[['A','arpegio'],['A','bajo arpegio golpes melodia'],['B','bajo arpegio golpes melodia'],['A','bajo golpes melodia',-12],['B','bajo arpegio'],['A','bajo arpegio golpes melodia']]},

// La preceptoría: una marcha de trámites, con el reloj trabado, que cada cuatro compases se come un tic.
preceptoria:{compas:2,v:1.15,melodia:'fagot',
  voces:{bajo:{con:'cuerda',d:'1 . . . 5 . . .',largo:.4,v:.23},acorde:{con:'cuerda',d:'. . x . . . x .',largo:.18,v:.05},golpes:{d:'m . t . m . t . | m . t . m . t . | m . t . m . t . | m . t . . . . t',v:.7}},
  partes:{
    A:{acordes:'Cm | G7 | Cm | Cm | Fm | Cm | D7 | G7',
      melodia:'c4 . c4 . eb4 . g4 . | f4 . d4 . b3 . . . | c4 . c4 . eb4 . c5 . | g4 - - - . . . . | ab4 . ab4 . g4 . f4 . | eb4 . g4 . c4 . . . | f#4 . f#4 . a4 . c5 . | b4 - - - g4 . . .'},
    B:{acordes:'Eb | Bb7 | Eb | C7 | Fm | Cm | G7 | Cm',
      melodia:'g4 - - ab4 bb4 . eb5 . | d5 - - c5 bb4 . ab4 . | g4 - - ab4 bb4 . g5 . | e5 - - - . . . . | f5 - - eb5 c5 . ab4 . | eb5 - - d5 c5 . g4 . | b4 . d5 . f4 . g4 . | c5 . g4 . c4 . . .'}},
  forma:[['A','golpes bajo'],['A','bajo acorde golpes melodia'],['B','bajo acorde golpes melodia'],['A','acorde golpes'],['B','bajo golpes melodia',-12],['A','bajo acorde golpes melodia'],['B','bajo acorde golpes']]},

// El tercer piso: viento, algo que cruje y una melodía que se cae de a medio tono.
tercero:{compas:3.4,v:0.8,eco:[.6,.35],melodia:'bandoneon',
  voces:{bajo:{con:'cuerda',d:'1 . . . . . 5 .',largo:2.2,v:.24},acorde:{con:'cuerda',d:'. . . x . . . .',largo:1.6,v:.035},golpes:{d:'v . . . . . . . | . . . . . c . . | v . . . . . . . | . . . . . . . . | v . . c . . . . | . . . . . . . c',v:.8}},
  partes:{
    A:{acordes:'Dm | C#dim | F | Bdim | Bb | Gm6 | E7 | A7',
      melodia:'a4 - - - - - g#4 a4 | g4 - - - - - - . | f4 - - - - - e4 f4 | d4 - - - - - - . | d5 - - - - c5 bb4 - | bb4 - - a4 - - g4 - | g#4 - - - b4 - - - | a4 - - - - - . .'},
    B:{acordes:'Gm | Dm | Edim | A7 | Bb | F | E7 | A7',
      melodia:'d5 - - bb4 - - g4 - | a4 - - f4 - - d4 - | g4 - - - bb4 - - - | a4 - - c#5 - - - . | d5 - - f5 - - d5 - | c5 - - a4 - - - . | b4 - - g#4 - - e4 - | e4 - - - c#4 - - .'}},
  forma:[['A','bajo golpes'],['A','bajo acorde golpes melodia'],['B','bajo acorde golpes melodia'],['A','acorde golpes']]},

// Dirección: el blues de los presos.
direccion:{compas:2.7,v:1,melodia:'armonica',
  voces:{bajo:{con:'cuerda',d:'1 . . 3 . . 5 . . 6 . .',largo:.6,v:.24},acorde:{con:'cuerda',d:'. . . x . x . . . x . .',largo:.25,v:.04},golpes:{d:'g . . e . e g . . e . e',v:.55}},
  partes:{
    A:{acordes:'Dm | Gm | Dm | Dm | Gm | Gm | Dm | Dm | Bb7 | A7 | Dm | A7',
      melodia:'a4 - - - - c5 a4 - - g4 - f4 | g4 - - - - - - - - . . . | a4 - - - - c5 d5 - - c5 - a4 | d5 - - - - - . . . . . . | f5 - - - - d5 c5 - - bb4 - g4 | bb4 - - - - - g4 - - - - . | a4 - - - - c5 a4 - - g4 - f4 | d4 - - - - - - - - . . . | ab4 - - - - bb4 d5 - - f5 - d5 | c#5 - - - - a4 g4 - - e4 - g4 | f4 - - d4 - - - - - - - . | . . . a4 - g#4 a4 - - - - .'},
    B:{acordes:'Gm | Gm | Dm | Dm | Edim | A7 | Dm | A7',
      melodia:'d5 - - - - d5 d5 - - bb4 - g4 | d5 - - - - - - - - . . . | d5 - - - - d5 d5 - - a4 - f4 | a4 - - - - - - - - . . . | bb4 - - - - bb4 bb4 - - g4 - e4 | c#5 - - - - - a4 - - - - . | d5 - - a4 - - f4 - - d4 - - | . . . . . . . . . . . .'}},
  forma:[['B','bajo golpes'],['A','bajo acorde golpes melodia'],['B','bajo acorde golpes melodia'],['A','bajo acorde golpes']]}
};
