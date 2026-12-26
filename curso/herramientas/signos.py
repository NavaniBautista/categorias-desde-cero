#!/usr/bin/env python3
"""Dibuja la letra «Signos», con los dos signos propios del curso: el corazón de Yoneda y la estrella del lugar vacío.

    pip install fonttools brotli shapely
    python3 curso/herramientas/signos.py

Escribe dos archivos en docs/css/fonts. Son iguales, salvo por el corazón: en signos-dia.woff2 está vacío y en
signos-noche.woff2 está lleno. La página usa uno u otro según el fondo, así que en las fórmulas se escribe un solo signo.
"""
from pathlib import Path
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from math import cos, pi, sin
from shapely.geometry import Polygon

SALIDA = Path(__file__).resolve().parents[2] / 'docs' / 'css' / 'fonts'
EM = 1000

def bezier(p, a, b, q, n=40):
    return [tuple((1 - t) ** 3 * p[k] + 3 * (1 - t) ** 2 * t * a[k] + 3 * (1 - t) * t * t * b[k] + t ** 3 * q[k] for k in (0, 1)) for t in (i / n for i in range(n))]

def corazon():
    """El contorno de afuera. Se dibuja la mitad izquierda y la derecha es su espejo."""
    m, punta, hueco = 460, (460, -72), (460, 578)
    izq = bezier(punta, (330, 62), (52, 214), (52, 486)) + bezier((52, 486), (52, 640), (152, 728), (266, 728)) + bezier((266, 728), (356, 728), (430, 670), hueco) + [hueco]
    return Polygon(izq + [(2 * m - x, y) for x, y in reversed(izq[1:-1])]).buffer(0)

def estrella(cx=380, cy=306, r=372, dentro=.43):
    puntas = [(cx + (r if i % 2 == 0 else r * dentro) * cos(pi / 2 + i * pi / 5), cy + (r if i % 2 == 0 else r * dentro) * sin(pi / 2 + i * pi / 5)) for i in range(10)]
    return Polygon(puntas).buffer(-12, join_style='mitre').buffer(12, quad_segs=8)

def dibuja(figura):
    """Un glifo a partir de un polígono con sus huecos. Los de afuera van con las manecillas y los huecos en contra."""
    pluma = TTGlyphPen(None)
    for k, aro in enumerate([figura.exterior, *figura.interiors]):
        v = list(aro.coords)[:-1]
        if aro.is_ccw == (k == 0): v = v[::-1]
        v = [(round(x), round(y)) for x, y in v]; v = [p for i, p in enumerate(v) if p != v[i - 1]]
        pluma.moveTo(v[0])
        for p in v[1:]: pluma.lineTo(p)
        pluma.closePath()
    return pluma.glyph()

def letra(archivo, lleno):
    fuera = corazon(); cor = fuera if lleno else fuera.difference(fuera.buffer(-56, quad_segs=24))
    f = FontBuilder(EM, isTTF=True); f.setupGlyphOrder(['.notdef', 'space', 'corazon', 'estrella'])
    # ♡ y ♥ llevan el mismo dibujo, y ★ es la estrella.
    f.setupCharacterMap({0x20: 'space', 0x2661: 'corazon', 0x2665: 'corazon', 0x2605: 'estrella'})
    vacio = TTGlyphPen(None).glyph(); f.setupGlyf({'.notdef': vacio, 'space': vacio, 'corazon': dibuja(cor), 'estrella': dibuja(estrella())})
    f.setupHorizontalMetrics({'.notdef': (500, 0), 'space': (250, 0), 'corazon': (920, 52), 'estrella': (760, 26)})
    f.setupHorizontalHeader(ascent=900, descent=-200)
    nombre = 'Signos ' + ('noche' if lleno else 'dia')
    f.setupNameTable({'familyName': nombre, 'styleName': 'Regular', 'copyright': 'NeoCats. Categorías desde cero.'})
    f.setupOS2(sTypoAscender=900, sTypoDescender=-200, usWinAscent=900, usWinDescent=200); f.setupPost()
    f.font.flavor = 'woff2'; f.save(SALIDA / archivo); print(archivo, (SALIDA / archivo).stat().st_size, 'bytes')

if __name__ == '__main__':
    letra('signos-dia.woff2', False); letra('signos-noche.woff2', True)
