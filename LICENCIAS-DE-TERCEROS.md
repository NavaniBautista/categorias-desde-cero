# Licencias de terceros

Esto es lo que el repositorio incluye y no fue escrito para el curso.

| Qué | Dónde está | De quién es | Licencia |
| --- | --- | --- | --- |
| KaTeX | `docs/css/katex.min.css`, `docs/css/fonts/KaTeX_*`, `curso/herramientas/katex.mjs` | Khan Academy y colaboradores | [MIT](docs/css/LICENCIA-KATEX.txt) |
| Latin Modern | `docs/css/fonts/lmroman*` | GUST | [GUST Font License](docs/css/GUST-FONT-LICENSE.TXT) |
| Figtree | `docs/css/fonts/figtree.woff2` | The Figtree Project Authors | [SIL OFL 1.1](docs/css/OFL-Figtree.txt) |

## Con qué se grabó la voz

Las grabaciones de `docs/voz` se generaron para este curso con modelos que no están en el repositorio. `curso/herramientas/narrar.py` los descarga si hacen falta.

| Qué | De quién es | Licencia |
| --- | --- | --- |
| [Supertonic 3](https://github.com/supertone-inc/supertonic), la voz | Supertone Inc. | Pesos con BigScience Open RAIL-M y código con MIT. Pide decir que la voz es generada por una máquina, y la página lo dice |
| [Parakeet TDT 0.6B v3](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3), el que transcribe para revisar | NVIDIA | CC BY 4.0 |
| [UTMOS](https://github.com/tarepan/SpeechMOS), el que compara qué toma suena más natural | Saruwatari y Koyama Lab, Universidad de Tokio | MIT |
| [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx), que hace funcionar los dos primeros | k2-fsa | Apache 2.0 |

## Trabajo en el que se basa

Nada de lo siguiente está copiado aquí. Se tomaron ideas o palabras, y se cita la fuente en cada lugar.

| Obra | Qué se tomó |
| --- | --- |
| [*The Joy of Abstraction*](https://www.cambridge.org/core/books/joy-of-abstraction/00D9AFD3046A406CB85D1AFF5450E657), de Eugenia Cheng (Cambridge University Press, 2022) | El orden de los temas y la notación |
| 17 tesis, notas y artículos de la UNAM, enlistados al [final del curso](https://navanibautista.github.io/categorias-desde-cero/#fuentes) | La terminología en español |

## Lo que es propio

La lámina del lema de Yoneda es de NeoCats, que también aportó el dibujo de Olivia Caramello (`docs/assets/olivia.webp`). La letra del corazón y la estrella (`docs/css/fonts/signos-*`) se dibujó para este curso con `curso/herramientas/signos.py`.

El motor de la página es el mismo de [Juegos abiertos desde cero](https://github.com/NavaniBautista/juegos-abiertos-desde-cero), también de NeoCats.

Si encuentras algo mal atribuido, [abre un aviso](https://github.com/NavaniBautista/categorias-desde-cero/issues) y se corrige.
