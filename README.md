# Tuky y Zambri

[![Tuky y Zambri. Ramos Mejía, 1998](portada.png)](https://sistema-casaflor.github.io/Turky-y-Zambri/)

**Jugar: https://sistema-casaflor.github.io/Turky-y-Zambri/**

El link es siempre el mismo. Cuando alguien suma un cambio, en unos minutos lo ven todos al recargar la página.

## Cómo sumar tu parte

Cada uno se queda con un lugar del colegio y trabaja solo en su carpeta, por ejemplo `lugares/patio/`. Avisá en el grupo cuál elegiste, así no se repite.

### La primera vez

1. Creá una cuenta en [GitHub](https://github.com/signup) y pasale tu usuario a Bat para que te invite. Aceptá la invitación que llega por mail.
2. Instalá [GitHub Desktop](https://desktop.github.com) y entrá con tu cuenta.
3. **File → Clone Repository**, elegí `Turky-y-Zambri` y apretá **Clone**. Ya tenés el juego en tu computadora: se abre con doble clic en `index.html`.

### Cada vez que trabajes

1. **Traé lo último.** En GitHub Desktop, elegí la rama `main` y apretá **Fetch origin**. Si aparece **Pull origin**, apretalo.
2. **Abrí tu rama.** **Branch → New Branch**, con tu nombre y lo que vas a hacer: `cieri-patio`. Una rama es una copia donde podés romper todo sin que nadie se entere.
3. **Trabajá con tu IA.** Abrile la carpeta del juego y pegale el mensaje de abajo.
4. **Miralo.** Abrí `index.html` y jugalo.
5. **Subilo.** Escribí qué hiciste, apretá **Commit** y después **Publish branch** (o **Push origin**).
6. **Pedí sumarlo.** Apretá **Create Pull Request** y confirmá en la página que se abre. Un jugador automático recorre el juego entero.
7. **Sumalo.** Con el tilde verde, apretá **Merge pull request**. Con una cruz roja, no lo sumes: pasale el error a tu IA.

### Mensaje para tu IA

Sirve para Claude, ChatGPT, Gemini, Cursor o la que uses:

> Vamos a trabajar en una aventura gráfica hecha entre amigos. Antes de tocar nada, leé `AGENTS.md` y respetalo. Mi lugar es **el patio** y mi carpeta es `lugares/patio/`. No cambies nada de los otros lugares ni de `motor/`. Primero proponeme la escena, los chistes y el acertijo. Cuando te diga que sí, armala.

Si tu IA no puede abrir carpetas, subile `AGENTS.md`, `index.html` y `lugares/entrada/guion.js`, y guardá en tu carpeta lo que te devuelva.

## Si algo sale mal

- **Dice "conflict".** Dos personas tocaron el mismo renglón. No fuerces nada: pedile a tu IA que lo resuelva conservando las dos partes.
- **Se rompió el juego.** Todo queda guardado. En el Pull Request que lo rompió, el botón **Revert** lo deshace.
- **No ves un cambio.** Esperá unos minutos y recargá la página.
- **Aparece `.DS_Store`.** Es un archivo de la Mac. El repositorio ya lo ignora.

El repositorio es público: no subas datos personales ni fotos de nadie.
