# Cómo contribuir

Sirve cualquier mejora: una explicación más clara, un error, una figura que no se entiende, una fuente mexicana para una palabra que todavía no la tiene.

## Avisar de un error

Abre un [aviso](https://github.com/NavaniBautista/categorias-desde-cero/issues/new) y di en qué lección está. Si es de una figura, cuenta qué moviste. Si es de matemáticas, di qué debería decir y por qué.

## Cambiar algo

1. Haz una copia del repositorio y una rama.
2. Cambia el texto en `curso/contenido` o la figura en `curso/componentes/escenas`. La [guía de la página](curso/LEEME.md) explica los formatos.
3. Corre `npm run construir` para actualizar `docs/`, y luego `npm test`. Si cambiaste lo que dice la voz en un paso, antes hay que grabarlo otra vez con `python3 curso/herramientas/narrar.py`. Si no puedes, usa `npm run borrador` y dilo en la propuesta.
4. Manda la propuesta. Explica qué cambió y por qué.

La carpeta `docs/` se confirma junto con el cambio. Así la página publicada siempre corresponde al código.

## Agregar una palabra o una fuente

El glosario está en `curso/contenido/glosario.tsv` y las fuentes en `curso/contenido/fuentes.tsv`. Una palabra solo lleva el número de una fuente si **alguien la encontró ahí**. Si no, se deja un guion.

## Cómo escribimos

* Español de México, de tú, como lo diría alguien frente a un pizarrón. Frases completas, que se enlacen unas con otras. Primero un caso y después el nombre de la idea.
* Se dice lo que pasa, sin anunciar que es importante o bonito y sin cerrar cada párrafo con una frase célebre.
* Cuando una condición parece de sobra, se muestra qué se rompe sin ella. Cuando un teorema se puede malentender, se dice también lo que no afirma.
* Un término técnico se explica la primera vez que aparece.
* Los ejemplos son de la vida diaria siempre que la idea sea exactamente la misma. Si solo se parece, se dice que es una comparación.
* Un ejercicio se contesta usando lo que enseñó su lección. Las opciones equivocadas son errores que de verdad se cometen, y la solución dice en qué falla cada una.
* Lo que está en el libro de Eugenia Cheng no se copia ni se traduce. Se explica con ejemplos propios y se dice en qué capítulo leer más.
* El color dice qué clase de cosa es cada signo, y significa siempre lo mismo. La lista está en la [guía](curso/LEEME.md#los-colores).
