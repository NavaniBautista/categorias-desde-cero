# La página del curso

El texto está en `contenido/`, las figuras en `componentes/escenas/` y `generar.mjs` arma con todo eso la carpeta `docs/`. Solo hace falta Node 22. No hay paquetes que instalar.

```sh
npm run construir     # arma docs/
npm run comprobar     # dice si docs/ corresponde al código
npm run ver           # la abre en http://127.0.0.1:8000/
npm test              # figuras y retos
npm run publicar      # sube main, y docs/ a la rama gh-pages
```

`npm run borrador` construye aunque falten lecciones, enlaces o grabaciones, útil mientras se escribe.

## Escribir una lección

Cada capítulo es un archivo `.curso` de texto sencillo. Lo primero del renglón dice qué es. Lo demás es un párrafo. Los campos se separan con una barra entre espacios.

| Renglón | Qué hace |
| --- | --- |
| `=== Título \| texto` | Abre una parte del curso |
| `# id \| número \| título \| corto \| letra \| resumen` | Abre un capítulo. La letra (X, Y, H, S, P, M, T, Z, Q o N) le da su color. Sin número, el capítulo no lleva carta |
| `## id \| título \| corto \| capítulos` | Abre una lección. Al final van los capítulos del libro de Cheng |
| `### título` | Un subtítulo |
| `$ objetos a b \| primera f \| …` | Dice qué es cada letra, para que salga con su color. Ver [Los colores](#los-colores) |
| `~ texto` | Entrada del capítulo |
| `* texto` | Lista |
| `% figura \| nombre \| pie \| pregunta` | Una figura. Le siguen un `- título \| texto \| voz` por cada paso y un `+ reto \| qué se logra` |
| `? pregunta \| a \| b \| c \| correcta \| solución \| pista` | Un ejercicio. La correcta es 0, 1 o 2 |
| `?? pregunta \| respuesta` | Una pregunta para pensar, con la respuesta doblada |
| `= fórmula` | Una ecuación centrada |
| `^ qué muestra \| objetos \| flechas` | Un diagrama fijo, para una definición o una demostración |
| `@ Título. \| texto` … `@/` | Una definición. Dentro, `- etiqueta \| texto` pone un renglón de Datos, Estructura o Propiedades |
| `> título` … `>/` | Una demostración que se despliega. Cada paso empieza con `+ ` |
| `! título \| texto`, `!! título \| texto` | Una caja y una advertencia |
| `: título \| texto` | Una nota al margen |
| `\| a \| b \|` | Una tabla. El primer renglón es el encabezado |
| `<lamina> dibujo \| ancho alto \| descripción \| pie` … `</lamina>` | Una lámina, con texto de un lado y un dibujo de `docs/assets` del otro. Dentro, `# título`, `* lista`, `= fórmula` y, para la lista de abajo, `$ signo \| qué es` |
| `<glosario>`, `<fuentes>` | El glosario y la lista de fuentes |

Dentro del texto sirven `**negritas**`, `*cursivas*`, `$fórmulas$`, `[enlaces](https://…)` y `[@4,7]`, que cita las fuentes 4 y 7.

## Escribir lo que dice la voz

El tercer campo de cada paso es para oírse, no para leerse. Tres reglas lo hacen funcionar.

* **Solo palabras.** Nada de cifras, símbolos ni fórmulas. Se escribe «equis», «de a hacia be» o «efe sobre a».
* **Frases cortas y completas.** Terminan en punto, signo de interrogación o de admiración. La voz respira entre una y otra.
* **Lo que se está viendo.** Primero dónde mirar, luego qué pasa y al final qué se concluye.

Después se graba. `narrar.py` solo vuelve a grabar los pasos cuyo texto cambió.

```sh
pip install sherpa-onnx numpy
python3 curso/herramientas/narrar.py
```

La primera vez descarga los modelos, unos 700 MB. Las grabaciones quedan en `docs/voz`, con su duración y la huella de su texto en `indice.json`. La figura estira cada movimiento para que dure lo que dura su frase.

## Dibujar un diagrama fijo

Un objeto es su letra con su columna y su renglón. Una flecha dice de dónde a dónde va y su letrero. El color sale solo, porque el diagrama lee qué es cada letra. Así se escribe el del producto.

```
^ El producto y su única flecha | x 1.1 0, a 0 1.1, v:a×b 1.1 1.1, b 2.2 1.1 | x>a f o, x>b g, x>v k -, v>a p, v>b q o
```

`-` la hace punteada, `o` pasa el letrero al otro lado, `c30` la curva y `lazo90` la regresa a su objeto. Una letra de color, como `S`, le pone otro. Las demás señas están al principio de [`diagrama.mjs`](diagrama.mjs). La descripción es para quien usa lector de pantalla.

## Cuándo se detiene el generador

El generador se detiene si a un paso le falta su grabación o si su texto cambió después de grabarlo. También si una figura tiene más pasos que su relato, si un enlace no lleva a ningún lado, si una ruta pide una lección que no existe o si el glosario cita una fuente desconocida.

## Las fórmulas

Son de LaTeX. Estos comandos se agregaron para el curso.

| Comando | Qué escribe |
| --- | --- |
| `\C \D \E` · `\I \J` | Categorías en letra manuscrita, la de `\mathscr`, y formas en letra de pizarrón |
| `\Set \Mnd \Grp \Pst \Top \Cat \Mat` | Las categorías con nombre propio |
| `\op` | El superíndice de la categoría opuesta |
| `\Pow \NN \ZZ \RR \mcd \mcm` | Partes de un conjunto, números, mcd y mcm |
| `\yo` | El corazón, que es el funtor de Yoneda. Sale vacío de día y lleno de noche |
| `\hueco` | La estrella, un lugar vacío para un objeto cualquiera |
| `\Hom` | Los morfismos, para escribir $\mathrm{Hom}_{\mathscr{C}}(a,b)$ en lugar de $\mathscr{C}(a,b)$ |
| `\va{f}` · `\solo{k}` | Una flecha con su nombre arriba. La segunda es verde y punteada, la única que existe |
| `\nat` | La flecha doble de una transformación natural |
| `\S{h}`, `\N{a}` | Una pieza con otro color, aunque la letra tenga el suyo. `\N` la deja sin color |

El corazón y la estrella son una letra propia. La dibuja `herramientas/signos.py`.

## Los colores

El color dice qué clase de cosa es cada signo. Se usa igual en el dibujo, en la fórmula y en los controles, de día y de noche.

| Letra | Color | Qué es |
| --- | --- | --- |
| M | magenta | una categoría |
| O | gris | un objeto |
| X | azul fuerte | un morfismo, el primero |
| Y | celeste | el segundo |
| H | turquesa | el tercero |
| XY, YH, XH | de un color al otro | una compuesta, de la primera a la última |
| I | azul, en línea delgada | una identidad |
| S | verde | el único que existe |
| Z | rojo | un funtor |
| T, V | morado, morado claro | una transformación natural, y la segunda |
| P | amarillo | un lugar vacío, y lo que escoge quien mueve la figura |
| Q | naranja | lo que falta o falla |
| N | tinta | lo demás. Una flecha N va en azul apagado |

Cada letra tiene tres tonos. `C.X` es el de la línea, `C.Xt` el del texto y `C.Xs` el del fondo.

**En las fórmulas y en los diagramas** el color se pone solo. El renglón `$` dice qué es cada letra. Vale para todo el capítulo si va antes de la primera lección, y solo para la suya si va dentro de una.

```
$ objetos a b c | primera f | segunda g | tercera h | única k | funtores F G | transformaciones α | segundas β | sin color n
```

Las categorías, las identidades, las flechas y los dos signos propios no hay que declararlos. De ese mismo renglón sale el letrero que aparece al señalar un signo, que está en `componentes/lupa.js`. Lo que dice cada uno se escribe en `componentes/signos.js`.

**En los dibujos** la letra se escribe junto a cada pieza, como en `mat(x, y, '[Y:g]∘[X:f]')`.

Hay dos reglas más. En una lección, una letra conserva su color de principio a fin, en el texto y en la figura. Y si en una figura hay dos objetos que comparar, uno va en azul y el otro en amarillo, para que lo que comparten salga verde.

## Hacer una figura

Una escena es una función del estado que devuelve SVG. No recuerda nada del cuadro anterior, así que cualquier instante se puede dibujar, filmar o probar por separado.

```js
export const ejemplo = escena({
  tam: [640, 340],
  controles: [barra('n', 'Vueltas', 0, 12, 1, 'X')],
  inicio: { n: 4, t: 0 },          // el estado antes del primer paso
  libre: { t: 1 },                 // cómo se ve al explorar
  pasos: [{ ms: 1500, a: { t: 1 } }, { ms: 1200, a: { n: 8 } }],
  dibuja({ n, t }) { return [lamina('', …, { w: 640, h: 340, desc: 'qué se ve' })] },
  lee({ n }) { return `Con ${n} vueltas…` },
  meta: ({ n }) => n === 6         // cuándo está resuelto el reto
})
```

`componentes/dibujo.js` trae lo básico: puntos, líneas, texto y fórmulas cortas. `componentes/flechas.js` trae flechas, lazos, objetos, conjuntos y flechas dobles. La figura se da de alta en `componentes/catalogo.js`.

Después de cambiar un dibujo corre `python3 curso/herramientas/medir.py`. Mide lo que ocupa en todos sus pasos y le quita el margen vacío, para que en el teléfono se vea lo más grande posible. Ahí la letra chica también crece un poco, así que conviene revisar los letreros con `--telefono`.

Los `import` y los `export` van en un solo renglón, porque `empacar.mjs` junta todos los archivos en uno sin ayuda de otros programas.

## Las cartas

Están en `componentes/tabla.js`. Cada una tiene nombre, verso, color de fondo y un dibujo que depende del tiempo. La carta 7 es la del capítulo 7.

## Revisar

| Comando | Qué revisa |
| --- | --- |
| `npm test` | Cada cuadro de cada figura, y que cada reto tenga solución y no empiece resuelto |
| `python3 curso/herramientas/recorrer.py` | La página en un navegador: juego, ejercicios, figuras, letreros de los signos, búsqueda, rutas, teclado, modo noche y anchos de pantalla |
| `python3 curso/herramientas/letreros.py ejemplo` | Los letreros de una figura que quedan encima de otros o cruzados por una línea. Con `--telefono`, al ancho de un teléfono |
| `python3 curso/herramientas/narrar.py ejemplo` | Graba la voz de una figura y dice si algo se entiende mal |
| `python3 curso/herramientas/filmar.py` | Vuelve a filmar las animaciones del README, la lámina y la imagen para compartir |

`recorrer.py`, `letreros.py`, `medir.py` y `filmar.py` necesitan Playwright con Chrome. `narrar.py` y `filmar.py` necesitan ffmpeg.
