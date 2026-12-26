#!/usr/bin/env python3
"""Filma la tabla y algunas figuras para el README, y retrata la lámina de Yoneda y la imagen que se ve al compartir el enlace.

    python3 curso/herramientas/filmar.py                 todo
    python3 curso/herramientas/filmar.py espacios        una figura
    python3 curso/herramientas/filmar.py tabla           solo imagenes/tabla.gif
    python3 curso/herramientas/filmar.py lamina          solo imagenes/lamina-dia.webp y lamina-noche.webp
    python3 curso/herramientas/filmar.py compartir       solo docs/assets/portada.png

Necesita Playwright con Chrome y ffmpeg. Cada figura es una función del tiempo, así que se piden los
cuadros uno por uno y siempre salen iguales.
"""
import asyncio, http.server, os, re, shutil, subprocess, sys, tempfile, threading
from functools import partial
from pathlib import Path
from playwright.async_api import async_playwright

RAIZ = Path(__file__).resolve().parents[2]
FPS = 12.5
# figura: pasos que se filman, contados desde 0
FIGURAS = {'enrolla': None, 'espacios': None, 'prisma': None, 'asociaedro': [1, 2, 3, 4]}
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')

PAGINA = '''<!doctype html><html lang="es"><meta charset="utf-8">
<link rel="stylesheet" href="/docs/css/katex.min.css"><link rel="stylesheet" href="/docs/css/curso.css">
<style>html{scrollbar-gutter:auto}body{margin:0}#cuadro{width:880px;background:var(--lamina);padding:14px 14px 0;box-sizing:border-box}
#cuadro .arte{margin:0;padding:0;border:0;background:none}#cuadro .panel{min-width:0}
#cuadro p{margin:0;padding:6px 26px 22px;font:400 25px/1.4 var(--sf);color:var(--texto);height:calc(4.2em + 28px);overflow:hidden;box-sizing:border-box}#cuadro p b{font-family:var(--rm);color:var(--tinta)}
#cartel{width:1200px}#cartel svg{display:block}</style>
<div id="cuadro"><div class="arte"></div><p></p></div><div id="cartel" hidden></div>
<script type="module">
import {pintar} from '/curso/componentes/dibujo.js';
import {catalogo} from '/curso/componentes/catalogo.js';
import {CARTAS,carta,frijol} from '/curso/componentes/tabla.js';
let e,relato;const arte=document.querySelector('.arte'),p=document.querySelector('#cuadro p');
window.elige=(n,noche,r)=>{document.documentElement.dataset.tema=noche?'noche':'dia';pintar(noche);e=catalogo[n];relato=r;arte.className='arte '+e.forma;return e.pasos.map(x=>x.ms)};
window.cuadro=(i,u)=>{arte.innerHTML=e.dibuja(e.en(i,u)).map(x=>`<div class="panel">${x}</div>`).join('');p.innerHTML=`<b>${relato[i][0]}.</b> ${relato[i][1]}`};
// La tabla acostada, con la carta que se canta un poco más grande. hechas: cuántas llevan frijol.
window.ORDEN=[3,9,5,14,1,11,7,2,12,0,15,8,4,10,13,6];
window.cartel=({k=-1,u=0,hechas=0,alto=600,titulo,verso,cae=1})=>{
 document.querySelector('#cuadro').hidden=true;const z=document.querySelector('#cartel');z.hidden=false;pintar(false);
 const s=1.12,w=120*s,h=172*s,x0=(1200-8*w-7*10)/2,y0=alto-2*h-10-30,una=i=>{const j=ORDEN.indexOf(i),c=j===k,cx=x0+(i%8)*(w+10)+w/2,cy=y0+Math.floor(i/8)*(h+10)+h/2,q=c?1.1:1;
  return `<g transform="translate(${cx} ${cy}) rotate(${c?-2:0}) scale(${s*q}) translate(-60 -86)">${carta(i,c?u:undefined)}${j<hechas?frijol(80,106,j===hechas-1?cae:1):''}</g>`};
 const orden=[...CARTAS.keys()].sort((a,b)=>(ORDEN[k]===a)-(ORDEN[k]===b));
 z.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 ${alto}" width="1200" height="${alto}"><rect width="1200" height="${alto}" fill="#e4007c"/><text x="${x0+4}" y="${y0*.5+8}" font-size="70" fill="#fff" style="font-family:var(--rm);font-weight:700">Categorías desde cero</text><text x="${x0+6}" y="${y0*.5+62}" font-size="27" fill="#fff" style="font-family:var(--sf)">${titulo?`<tspan style="font-weight:700">${titulo}</tspan>&#160; `:''}${verso}</text>${orden.map(una).join('')}</svg>`};
window.nombre=k=>[CARTAS[ORDEN[k]].nombre,CARTAS[ORDEN[k]].verso];window.lista=true;
</script>'''

class Servidor(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path.startswith('/filmar'):
            cuerpo = PAGINA.encode()
            self.send_response(200); self.send_header('Content-Type', 'text/html; charset=utf-8'); self.send_header('Content-Length', str(len(cuerpo))); self.end_headers(); self.wfile.write(cuerpo)
        else:
            super().do_GET()
    def log_message(self, *a): pass

def relato(nombre):
    """Los pasos de la figura, tal como los cuenta la página ya construida."""
    h = (RAIZ/'docs/index.html').read_text(encoding='utf8')
    fig = h[h.index(f'id="fig-{nombre}"'):]
    fig = fig[:fig.index('</figure>')]
    return re.findall(r'<li data-voz="[^"]*"[^>]*>\s*<strong>(.*?)</strong>\s*<span>(.*?)</span></li>', fig, re.S)

def gif(carpeta, cuadros, salida, ancho, colores=128):
    lista = carpeta/'lista.txt'
    lista.write_text(''.join(f"file '{c}'\nduration {d:.3f}\n" for c, d in cuadros) + f"file '{cuadros[-1][0]}'\n")
    filtro = f'scale={ancho}:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors={colores}:stats_mode=full[p];[b][p]paletteuse=dither=none:diff_mode=rectangle'
    salida.parent.mkdir(exist_ok=True)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', str(lista), '-vf', filtro, '-fps_mode', 'vfr', '-loop', '0', str(salida)], check=True)
    print(salida.relative_to(RAIZ), round(salida.stat().st_size/1024), 'KB')

async def figura(pagina, nombre, noche, tmp):
    r = relato(nombre)
    await pagina.evaluate("()=>{document.querySelector('#cuadro').hidden=false;document.querySelector('#cartel').hidden=true}")
    ms = await pagina.evaluate('([n,o,r])=>elige(n,o,r)', [nombre, noche, r])
    pasos = FIGURAS[nombre] or range(len(ms))
    carpeta = tmp/f'{nombre}-{noche}'; carpeta.mkdir()
    zona, cuadros, k = pagina.locator('#cuadro'), [], 0
    for i in pasos:
        n = max(2, round(ms[i]/1000*FPS))
        for j in range(1, n+1):
            await pagina.evaluate('([i,u])=>cuadro(i,u)', [i, j/n])
            f = carpeta/f'{k:04}.png'; await zona.screenshot(path=str(f)); k += 1
            cuadros.append((f, 1/FPS if j < n else 1.9))
    gif(carpeta, cuadros, RAIZ/f'imagenes/{nombre}-{"noche" if noche else "dia"}.gif', 880)

async def tabla(pagina, tmp):
    """El cantor saca las dieciséis cartas y cada una se queda con su frijol."""
    carpeta = tmp/'tabla'; carpeta.mkdir(); cuadros = []
    async def toma(dura, **k):
        await pagina.evaluate('k=>cartel(k)', k); f = carpeta/f'{len(cuadros):04}.png'
        await pagina.locator('#cartel').screenshot(path=str(f)); cuadros.append((f, dura))
    for k in range(16):
        nombre, verso = await pagina.evaluate('k=>nombre(k)', k); n = 14
        for j in range(n): await toma(.08, k=k, u=(j+1)/n*.999, hechas=k, titulo=nombre, verso=verso)
        for e in (1.5, 1.2, 1): await toma(.08 if e > 1 else .3, k=k, u=.999, hechas=k+1, cae=e, titulo=nombre, verso=verso)
    await toma(2.6, k=-1, hechas=16, titulo='¡Lotería!', verso='De las relaciones de todos los días al lema de Yoneda')
    gif(carpeta, cuadros, RAIZ/'imagenes/tabla.gif', 1200, 96)

async def compartir(pagina):
    n = len(re.findall(r'<section class="leccion"[^>]*>\s*<h3><span class="num">', (RAIZ/'docs/index.html').read_text(encoding='utf8')))
    await pagina.evaluate('k=>cartel(k)', {'alto': 630, 'hechas': 4, 'titulo': '', 'verso': f'{n} lecciones animadas, de las relaciones de todos los días al lema de Yoneda'})
    await pagina.locator('#cartel').screenshot(path=str(RAIZ/'docs/assets/portada.png')); print('docs/assets/portada.png')

async def lamina(nav, url):
    """La lámina de la lección 15.4, tal como se ve en la página ya construida."""
    for noche in (False, True):
        ctx = await nav.new_context(viewport={'width': 1180, 'height': 900}, color_scheme='dark' if noche else 'light', reduced_motion='reduce', device_scale_factor=1.6)
        p = await ctx.new_page(); await p.goto(url+'/docs/index.html'); await p.wait_for_function('document.querySelector("#cuenta").textContent')
        # Olivia sale un poco por arriba de la hoja, así que se retrata todo lo que ocupan las dos, sin fondo.
        await p.add_style_tag(content='.alta{display:none!important}html,body{background:none!important}body *{visibility:hidden}#signos .lamina .hoja,#signos .lamina .hoja *{visibility:visible}')
        await p.evaluate("Promise.all([document.fonts.ready,(i=>(i.loading='eager',i.decode()))(document.querySelector('#signos .lamina img'))]).then(()=>0)")
        zona = await p.evaluate("""()=>{const h=document.querySelector('#signos .lamina .hoja'),i=h.querySelector('img');h.scrollIntoView({block:'center'});
          const a=h.getBoundingClientRect(),y=Math.floor(Math.min(a.top,i.getBoundingClientRect().top))-2;return {x:Math.floor(a.left),y,width:Math.ceil(a.width)+1,height:Math.ceil(a.bottom-y)+1}}"""); await p.wait_for_timeout(300)
        f = RAIZ/f'imagenes/lamina-{"noche" if noche else "dia"}.webp'; foto = await p.screenshot(clip=zona, omit_background=True)
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', '-', '-c:v', 'libwebp', '-quality', '90', '-pix_fmt', 'yuva420p', str(f)], input=foto, check=True)
        print(f.relative_to(RAIZ), round(f.stat().st_size/1024), 'KB'); await ctx.close()

async def main():
    pide = sys.argv[1:]
    s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), partial(Servidor, directory=str(RAIZ)))
    threading.Thread(target=s.serve_forever, daemon=True).start(); url = f'http://127.0.0.1:{s.server_port}'
    tmp = Path(tempfile.mkdtemp(prefix='filmar-'))
    async with async_playwright() as p:
        nav = await p.chromium.launch(executable_path=CHROME, args=['--no-sandbox', '--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE 127.0.0.1'])
        pagina = await nav.new_page(viewport={'width': 1300, 'height': 1000})
        await pagina.goto(url+'/filmar'); await pagina.wait_for_function('window.lista')
        await pagina.evaluate("Promise.all(['700 20px LM','400 20px Figtree','700 20px Figtree'].map(f=>document.fonts.load(f))).then(()=>document.fonts.ready).then(()=>0)")
        if not pide or 'compartir' in pide: await compartir(pagina)
        if not pide or 'lamina' in pide: await lamina(nav, url)
        if not pide or 'tabla' in pide: await tabla(pagina, tmp)
        for n in FIGURAS:
            if not pide or n in pide:
                for noche in (False, True): await figura(pagina, n, noche, tmp)
        await nav.close()
    shutil.rmtree(tmp)

asyncio.run(main())
