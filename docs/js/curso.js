'use strict';
(()=>{
const m_dibujo_js=(()=>{
// Biblioteca de dibujo. Todo devuelve texto SVG, así la misma función sirve al construir la página y al animarla.
// Regla del curso: el color dice qué clase de cosa es cada signo.
//   M magenta, las categorías       O gris, los objetos            X azul fuerte, los morfismos
//   Z rojo, los funtores            T morado, las transformaciones naturales (V, la segunda, en morado claro)
//   P amarillo, el lugar vacío ★ y lo que escoge quien mueve la figura
// Entre los morfismos, el tono dice qué papel juega cada uno.
//   X azul fuerte, el primero       Y azul claro, el segundo       H turquesa, el tercero
//   XY, YH, XH, una compuesta: empieza con el color de la primera y termina con el de la última. R es su azul parejo
//   I azul delgado, las identidades                 S verde, el único que existe
//   Q naranja, lo que falta o falla                 N lo demás. Una flecha N va en azul apagado

const dia={papel:'#ffffff',lamina:'#fcfbfe',tinta:'#1f1838',grafito:'#4a4460',suave:'#6f6886',linea:'#d9d4e6',niebla:'#f3f1f8',caja:'#ffffff',borde:'#1f1838',sobre:'#ffffff',flecha:'#8a9bc9',estrella:'#ffc61a',orilla:'#b57600',
 X:'#1546e0',Y:'#1593df',H:'#0a8f8a',R:'#1670e8',I:'#5c86f2',S:'#0a9d4f',P:'#f0ac00',Q:'#f07100',Z:'#e3141b',M:'#d4149a',O:'#8c8c92',T:'#8a35ec',V:'#b57bf6',N:'#6f6886',
 Xt:'#0f3fd1',Yt:'#0a6cb0',Ht:'#086a66',Rt:'#0b55c0',It:'#0f3fd1',St:'#05713a',Pt:'#855a00',Qt:'#ad4800',Zt:'#cf0f16',Mt:'#bd0f88',Ot:'#6b6b70',Tt:'#7420d4',Vt:'#8f45dc',Nt:'#3f3a56',
 Xs:'#e1e9ff',Ys:'#dbf0ff',Hs:'#d3f3f0',Rs:'#deebff',Is:'#e8eeff',Ss:'#d9f5e4',Ps:'#fff1c2',Qs:'#ffe9d4',Zs:'#ffe4e2',Ms:'#fde3f4',Os:'#f0f0f2',Ts:'#f0e4ff',Vs:'#f7eeff',Ns:'#efedf5'};
const noche={papel:'#17132a',lamina:'#1c1733',tinta:'#f2effa',grafito:'#c0b9d6',suave:'#9f97ba',linea:'#40395f',niebla:'#262042',caja:'#241e3f',borde:'#ddd7ee',sobre:'#17132a',flecha:'#6d7db3',estrella:'#ffd23f',orilla:'none',
 X:'#6f96ff',Y:'#5ccbff',H:'#3ccfc4',R:'#5fabff',I:'#5f7fe0',S:'#4fdb8b',P:'#ffd23f',Q:'#ff9d4d',Z:'#ff4a46',M:'#ff63c8',O:'#8b8b96',T:'#a97bff',V:'#d4b6ff',N:'#a59dc0',
 Xt:'#8fadff',Yt:'#8edcff',Ht:'#7fe8df',Rt:'#93c6ff',It:'#8fadff',St:'#7ae6a8',Pt:'#ffdc6e',Qt:'#ffb478',Zt:'#ff6a66',Mt:'#ff8fd8',Ot:'#b4b4bc',Tt:'#c4a5ff',Vt:'#e2cfff',Nt:'#cbc4de',
 Xs:'#1c2e66',Ys:'#123b57',Hs:'#113f42',Rs:'#18355f',Is:'#1b2950',Ss:'#143c30',Ps:'#45391b',Qs:'#482a18',Zs:'#521b22',Ms:'#4a1a41',Os:'#2a2834',Ts:'#37235f',Vs:'#43306b',Ns:'#2b2547'};
const C={...dia};
const pintar=oscuro=>Object.assign(C,oscuro?noche:dia);
// Dibuja con otra paleta y la devuelve. Las cartas de la tabla siempre van impresas sobre papel claro.
function conPaleta(cambios,f){const antes={...C};Object.assign(C,dia,cambios);try{return f()}finally{Object.assign(C,antes)}}
const TIPOS=['X','Y','H','R','I','S','P','Q','Z','M','O','T','V','N'];
// Un color a medio camino entre otros dos. Las hojas de estilo mezclan los suyos cuando el dibujo no se vuelve a pintar.
const tono=(a,b,t)=>a[0]!=='#'||b[0]!=='#'?(t<.5?a:b):'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');

// ---------- Números y tiempo ----------
const n2=x=>Math.round(x*100)/100;
const entre=(x,a=0,b=1)=>x<a?a:x>b?b:x;
const mezcla=(a,b,t)=>a+(b-a)*t;
const punto2=(p,q,t)=>[mezcla(p[0],q[0],t),mezcla(p[1],q[1],t)];
const suave=t=>t<=0?0:t>=1?1:t<.5?4*t*t*t:1-((2-2*t)**3)/2;
const sale=t=>t<=0?0:t>=1?1:1-(1-t)**3;
const fase=(t,a,b)=>suave((t-a)/(b-a));
// Un pulso: sube al llegar a a, se queda y baja al llegar a b.
const pulso=(t,a,b,k=.22)=>Math.min(fase(t,a,a+k),1-fase(t,b-k,b));
const cifra=(v,n=2)=>{const r=Math.round(v*10**n)/10**n;return String(Object.is(r,-0)?0:r).replace('-','−')};
const veces=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const junta=(n,f)=>veces(n,f).join('');
const uno=(k,n)=>veces(n,i=>i===k?1:0);
const cual=w=>w.reduce((k,x,i)=>x>w[k]?i:k,0);
const xml=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
// Letras matemáticas dentro de los textos que se leen junto a la figura.
const v=s=>CAL[s]||PIZ[s]||SIG[s]?rotula(s):`<i>${rotula(s)}</i>`;
// El mismo letrero sin adornos, para lectores de pantalla.
const llana=s=>String(s).replace(/<[^>]+>/g,'').replace(/[𝒜ℬ𝒞𝒟ℰ𝒫𝒢𝕀𝕁ℕℤℝℚ]/gu,c=>CAL[c]||PIZ[c]).replaceAll('♡','corazón').replaceAll('★','estrella');
// Las letras de categoría, el corazón y la estrella escritos en un nombre o en una frase, con su tipo de letra y su color.
const rotula=s=>String(s).replace(/[𝒜ℬ𝒞𝒟ℰ𝒫𝒢𝕀𝕁ℕℤℝℚ♡★]/gu,c=>`<i class="${CAL[c]?(c==='𝒫'?'cal s-fun':'cal s-cat'):PIZ[c]?('𝕀𝕁'.includes(c)?'piz s-cat':'piz'):SIG[c]}">${CAL[c]||PIZ[c]||c}</i>`);
const lista=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+(/^i|^hi/i.test(a.at(-1))?' e ':' y ')+a.at(-1);

// ---------- Texto ----------
// La letra chica crece en pantallas angostas: --l y --m valen 1, y en el teléfono un poco más.
const talla=t=>t<18?`style="font-size:calc(${n2(t)}px*var(--${t<=15?'l':'m'},1))"`:`font-size="${n2(t)}"`;
const texto=(x,y,s,color=C.tinta,t=16,ancla='middle',extra='')=>`<text x="${n2(x)}" y="${n2(y)}" fill="${color}" text-anchor="${ancla}" ${talla(t)}${extra?' '+extra:''}>${xml(s)}</text>`;
const fuerte=(x,y,s,color=C.tinta,t=16,ancla='middle',extra='')=>texto(x,y,s,color,t,ancla,'font-weight="650"'+(extra?' '+extra:''));
// Encima de una línea: con borde del color del papel.
const rotulo=(x,y,s,color=C.tinta,t=15,ancla='middle')=>texto(x,y,s,color,t,ancla,`font-weight="600" stroke="${C.lamina}" stroke-width="5" stroke-linejoin="round" paint-order="stroke"`);
const romana=(x,y,s,color=C.tinta,t=20,ancla='middle',extra='')=>`<text class="rm" x="${n2(x)}" y="${n2(y)}" fill="${color}" text-anchor="${ancla}" ${talla(t)}${extra?' '+extra:''}>${xml(s)}</text>`;
const codigo=(x,y,s,color=C.tinta,t=15,ancla='middle',extra='')=>`<text class="mt" xml:space="preserve" x="${n2(x)}" y="${n2(y)}" fill="${color}" text-anchor="${ancla}" ${talla(t)}${extra?' '+extra:''}>${xml(s)}</text>`;

// Fórmulas cortas dentro del dibujo, con la notación y los colores del curso.
//   [Y:g]∘[X:f]   un tramo con el color de una letra      a_x, a_{xy}, α_[O:x]   subíndices y exponentes
//   𝒞 𝒟 ℬ         categorías, en la letra de \mathscr        𝕀 ℕ ℤ                  letras de pizarrón
//   <Set>         nombres en negritas                      {abc}                 letra derecha
//   ♡ ★           el corazón de Yoneda y el lugar vacío     → ⇒                   flechas
// Las categorías, el corazón, la estrella y las flechas traen su color puesto.
const CAL={'𝒜':'A','ℬ':'B','𝒞':'C','𝒟':'D','ℰ':'E','𝒫':'P','𝒢':'G'},PIZ={'𝕀':'I','𝕁':'J','ℕ':'N','ℤ':'Z','ℝ':'R','ℚ':'Q'},SIG={'♡':'s-yon','★':'s-est'};
const SUYO={'♡':'Z','→':'X','⇢':'S','⇒':'T','𝕀':'M','𝕁':'M'};
// Ancho y vuelo de esas letras, en medidas de su tipo: el vuelo es lo que se inclina sobre la letra que sigue.
const ANCHO={A:.803,B:.908,C:.666,D:.774,E:.562,G:.61,P:1.013},VUELO={A:.229,B:.041,C:.169,D:.094,E:.186,G:.173,P:.081};
const memoMat=new Map();
function tramos(s){
 let v=memoMat.get(s);if(v)return v;
 v=[];const a=[...s];let i=0;
 const pon=(t,cl,niv,color)=>{const u=v.at(-1);if(u&&u.cl===cl&&u.niv===niv&&u.color===color)u.t+=t;else v.push({t,cl,niv,color})};
 const letra=(c,niv,color)=>{
  if(CAL[c])pon(CAL[c],'mc',niv,color||(c==='𝒫'?'Z':'M'));else if(PIZ[c])pon(PIZ[c],'mb',niv,color||SUYO[c]||'');
  else if(c==='★')pon(c,'me',niv,'');else if(c==='♡')pon(c,'my',niv,color||'Z');
  else if(/[A-Za-zÀ-ÿα-ωΔΓΛΣΦΨΩ]/.test(c)&&!/[ΔΓΛΣΦΨΩ]/.test(c))pon(c,'mi',niv,color);
  else if(c==="'")pon(niv?'’':'′','mr',niv||1,color);
  else pon(c,'mr',niv,color||SUYO[c]||'');
 };
 const hasta=x=>{let t='';i++;while(i<a.length&&a[i]!==x)t+=a[i++];i++;return t};
 const lee=(fin,niv,color)=>{
  while(i<a.length&&a[i]!==fin){
   const c=a[i];
   if(c==='['&&a[i+2]===':'){const k=a[i+1];i+=3;lee(']',niv,k);i++;continue}
   if(c==='<'){pon(hasta('>'),'mn',niv,color);continue}
   if(c==='{'){pon(hasta('}'),'mr',niv,color);continue}
   if(c==='_'||c==='^'){
    const n=c==='_'?-1:1,base=v.at(-1);i++;
    // El «op» de una categoría lleva el color de su categoría.
    if(a.slice(i,i+4).join('')==='{op}'){i+=4;pon('op','mr',n,base?.cl==='mc'||base?.cl==='mb'?base.color:color)}
    else if(a[i]==='{'){i++;lee('}',n,color);i++}
    else if(a[i]==='['){const k=a[i+1];i+=3;lee(']',n,k);i++}
    else letra(a[i++],n,color);
    continue;
   }
   letra(c,niv,color);i++;
  }
 };
 lee(undefined,0,'');
 if(memoMat.size>1500)memoMat.clear();
 memoMat.set(s,v);return v;
}
function mat(x,y,s,{color=C.tinta,t=22,ancla='middle',halo=false,extra=''}={}){
 let niv=0;
 const cuerpo=q=>{niv=0;let vuela=0;return tramos(s).map(p=>{
  const dx=vuela&&p.niv>=0?vuela*t:0;vuela=p.cl==='mc'?VUELO[p.t.at(-1)]*(p.niv?.7:1):0;
  const dy=(p.niv===niv?0:(p.niv===-1?.2:p.niv===1?-.36:0)-(niv===-1?.2:niv===1?-.36:0))*t;niv=p.niv;
  return `<tspan class="${p.cl}"${p.niv?' font-size=".7em"':''}${dx?` dx="${n2(dx)}"`:''}${dy?` dy="${n2(dy)}"`:''}${p.color&&!q?` fill="${C[p.color+'t']}"`:''}>${xml(p.t)}</tspan>`}).join('')};
 const at=`x="${n2(x)}" y="${n2(y)}" text-anchor="${ancla}" ${talla(t)}`;
 const orla=halo===true?C.lamina:halo; // el borde lleva el color del fondo sobre el que se escribe
 return (halo?`<text ${at} aria-hidden="true" fill="${orla}" stroke="${orla}" stroke-width="6" stroke-linejoin="round" paint-order="stroke">${cuerpo(true)}</text>`:'')+`<text ${at} fill="${color}"${halo?' paint-order="stroke"':''}${extra?' '+extra:''}>${cuerpo(false)}</text>`;
}
// Ancho aproximado de una fórmula, para acomodar fondos.
const anchoMat=(s,t=22)=>tramos(s).reduce((w,p)=>w+[...p.t].reduce((q,c)=>q+(p.cl==='mc'?ANCHO[c]+VUELO[c]:p.cl==='me'?.76:p.cl==='my'?.92:/[ilj.,()'′:|!]/.test(c)?.32:/[mwMW]/.test(c)?.85:/[A-Z−+=→×∘]/.test(c)?.7:/\s/.test(c)?.25:.53),0)*(p.niv?.7:1),0)*t;

// ---------- Formas ----------
const rect=(x,y,w,h,f=C.papel,s='none',g=1,r=0,extra='')=>w<=0||h<=0?'':`<rect x="${n2(x)}" y="${n2(y)}" width="${n2(w)}" height="${n2(h)}" rx="${n2(r)}" fill="${f}" stroke="${s}" stroke-width="${g}"${extra?' '+extra:''}/>`;
const punto=(x,y,r=5,f=C.tinta,s='none',g=1.5,extra='')=>r<=0?'':`<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="${f}" stroke="${s}" stroke-width="${n2(g)}"${extra?' '+extra:''}/>`;
const ovalo=(x,y,a,b,f=C.papel,s='none',g=1.5,extra='')=>a<=0||b<=0?'':`<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${n2(a)}" ry="${n2(b)}" fill="${f}" stroke="${s}" stroke-width="${g}"${extra?' '+extra:''}/>`;
const trazo=(d,s=C.tinta,g=1.6,f='none',extra='')=>`<path d="${d}" stroke="${s}" stroke-width="${n2(g)}" stroke-linejoin="round" stroke-linecap="round" fill="${f}"${extra?' '+extra:''}/>`;
const linea=(ps,s=C.tinta,g=1.6,f='none',extra='')=>ps.length<2?'':trazo('M'+ps.map(p=>n2(p[0])+' '+n2(p[1])).join('L')+(f==='none'?'':'Z'),s,g,f,extra);
const op=(o,b)=>o<=.004||!b?'':o>=.996?b:`<g opacity="${n2(o)}">${b}</g>`;
const mover=(x,y,b,e=1,g=0)=>`<g transform="translate(${n2(x)} ${n2(y)})${e===1?'':` scale(${Math.round(e*1000)/1000})`}${g?` rotate(${n2(g)})`:''}">${b}</g>`;
const crece=(x,y,b,e)=>e===1?b:`<g transform="translate(${n2(x)} ${n2(y)}) scale(${Math.round(e*1000)/1000}) translate(${n2(-x)} ${n2(-y)})">${b}</g>`;

// La estrella del lugar vacío y el corazón de Yoneda, con la misma forma que en las fórmulas. El corazón está vacío de día y lleno de noche.
const estrella=(x,y,r=12,{o=1,hueca=false,g}={})=>op(o,linea(Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.43:r;return [x+q*Math.cos(a),y+q*Math.sin(a)]}),hueca?C.P:C.orilla,g??(hueca?1.4:r*.13),hueca?C.lamina:C.estrella,hueca?'stroke-dasharray="2.5 3"':''));
function corazonDe(x,y,w,h,{color=C.Z,g=4,lleno=C.Zs}={}){
 const p=(a,b)=>n2(x+(a-460)/816*w)+' '+n2(y+(728-b)/800*h);
 return trazo(`M${p(460,-72)}C${p(330,62)} ${p(52,214)} ${p(52,486)}C${p(52,640)} ${p(152,728)} ${p(266,728)}C${p(356,728)} ${p(430,670)} ${p(460,578)}C${p(490,670)} ${p(564,728)} ${p(654,728)}C${p(768,728)} ${p(868,640)} ${p(868,486)}C${p(868,214)} ${p(590,62)} ${p(460,-72)}z`,color,g,C.papel==='#ffffff'?C.caja:lleno);
}

// ---------- Caminos medidos ----------
function medido(ps){
 const l=[0];for(let i=1;i<ps.length;i++)l[i]=l[i-1]+Math.hypot(ps[i][0]-ps[i-1][0],ps[i][1]-ps[i-1][1]);
 return {ps,l,largo:l.at(-1)||1e-6};
}
const memo=new Map();
const guarda=(k,f)=>{let v=memo.get(k);if(v)return v;v=f();if(memo.size>1200)memo.clear();memo.set(k,v);return v};
// Quebrada con esquinas redondas.
const camino=(ps,r=14)=>guarda('q'+r+'|'+ps.join(';'),()=>{
 const out=[ps[0]];
 for(let i=1;i<ps.length-1;i++){
  const a=ps[i-1],b=ps[i],c=ps[i+1],u=Math.hypot(b[0]-a[0],b[1]-a[1])||1,w=Math.hypot(c[0]-b[0],c[1]-b[1])||1,q=Math.min(r,u/2,w/2);
  const p=[b[0]+(a[0]-b[0])*q/u,b[1]+(a[1]-b[1])*q/u],z=[b[0]+(c[0]-b[0])*q/w,b[1]+(c[1]-b[1])*q/w];
  for(let j=0;j<=7;j++){const t=j/7,s=1-t;out.push([s*s*p[0]+2*s*t*b[0]+t*t*z[0],s*s*p[1]+2*s*t*b[1]+t*t*z[1]])}
 }
 out.push(ps.at(-1));return medido(out);
});
// Recorta los extremos de una curva para que no toque los letreros de sus puntas.
function recorta(ps,a,b,ra,rb){
 const d=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]),corte=(p,q,o,r)=>{let u=0,v=1;for(let i=0;i<14;i++){const m=(u+v)/2;if(d(punto2(p,q,m),o)<r)u=m;else v=m}return punto2(p,q,v)};
 let i=0,j=ps.length-1;
 while(i<ps.length-1&&d(ps[i],a)<ra)i++;
 while(j>0&&d(ps[j],b)<rb)j--;
 if(i>j)return [ps[Math.floor(ps.length/2)],ps[Math.floor(ps.length/2)]];
 return [...(i?[corte(ps[i-1],ps[i],a,ra)]:[]),...ps.slice(i,j+1),...(j<ps.length-1?[corte(ps[j+1],ps[j],b,rb)]:[])];
}
// De a hacia b. c es la panza de la curva: positiva hacia la izquierda de quien camina.
const curva=(a,b,c=0,ra=0,rb=0)=>guarda('c'+[a,b,c,ra,rb].join('|'),()=>{
 const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,q=[(a[0]+b[0])/2+dy/L*2*c,(a[1]+b[1])/2-dx/L*2*c],n=c?40:2;
 return medido(recorta(veces(n+1,i=>{const t=i/n,s=1-t;return [s*s*a[0]+2*s*t*q[0]+t*t*b[0],s*s*a[1]+2*s*t*q[1]+t*t*b[1]]}),a,b,ra,rb));
});
// Un lazo que sale de p en la dirección ang (grados, el cero a la derecha) y regresa.
const lazoDe=(p,ang,r=24,R=19)=>guarda('l'+[p,ang,r,R].join('|'),()=>{
 const A=ang*Math.PI/180,o=[p[0]+(R+r*.62)*Math.cos(A),p[1]-(R+r*.62)*Math.sin(A)];
 return medido(recorta(veces(49,i=>{const t=A+Math.PI-(i/48)*2*Math.PI;return [o[0]+r*Math.cos(t),o[1]-r*Math.sin(t)]}).filter((q,i)=>i===0||i===48||Math.hypot(q[0]-p[0],q[1]-p[1])>=R*.2),p,p,R,R));
});
function sobre(c,u){
 const g=entre(u)*c.largo;let i=1;while(i<c.ps.length-1&&c.l[i]<g)i++;
 const d=c.l[i]-c.l[i-1],t=d?(g-c.l[i-1])/d:0,a=c.ps[i-1],b=c.ps[i];
 return [mezcla(a[0],b[0],t),mezcla(a[1],b[1],t),Math.atan2(b[1]-a[1],b[0]-a[0])];
}
function tramo(c,u,v){
 if(v<=u)return [];
 const a=u*c.largo,b=v*c.largo,p=sobre(c,u),q=sobre(c,v);
 return [[p[0],p[1]],...c.ps.filter((_,i)=>c.l[i]>a&&c.l[i]<b),[q[0],q[1]]];
}
// Punta de flecha con la forma de TikZ (Stealth).
function punta(x,y,a,color,k=12){
 const p=(d,h)=>[x+d*Math.cos(a)-h*Math.sin(a),y+d*Math.sin(a)+h*Math.cos(a)];
 return linea([[x,y],p(-k,k*.42),p(-k*.7,0),p(-k,-k*.42)],color,.6,color);
}

// ---------- Fichas: valores que viajan ----------
const ancho=(s,t)=>[...String(s)].reduce((w,c)=>w+(/[ilj.,()'′:|!]/.test(c)?.3:/[mwMW]/.test(c)?.86:/[A-ZÑ−+=$→]/.test(c)?.68:.56),0)*t;
const clara=T=>T==='P'?'#1f1838':C.sobre;
function ficha(x,y,s,T,{t=16,e=1,sombra=true}={}){
 const w=Math.max(t*1.75,ancho(s,t)+t*1.05),h=t*1.7;
 return mover(x,y,(sombra?rect(-w/2-t*.42,-h/2-t*.42,w+t*.84,h+t*.84,C[T],'none',0,h/2+t*.42,'opacity=".18"'):'')+rect(-w/2,-h/2,w,h,C[T],C.lamina,2,h/2)+fuerte(0,t*.35,s,clara(T),t),e);
}
// Etiqueta quieta.
function valor(x,y,s,T,{t=15,o=1}={}){
 const w=ancho(s,t)+t*.95,h=t*1.55;
 return op(o,rect(x-w/2,y-h/2,w,h,C[T+'s'],C[T],1.3,h/2)+fuerte(x,y+t*.35,s,C[T+'t'],t));
}
const marco=(x,y,w,h,{o=1,color=C.suave,r=12,g=1.7}={})=>op(o,rect(x,y,w,h,'none',color,g,r,'stroke-dasharray="6 5"'));

// ---------- Señales ----------
const si=(x,y,r=12,o=1)=>op(o,punto(x,y,r,C.S,C.lamina,2)+trazo(`M${n2(x-r*.44)} ${n2(y+r*.02)}l${n2(r*.33)} ${n2(r*.36)} ${n2(r*.56)} ${n2(-r*.7)}`,C.sobre,r*.21));
const no=(x,y,r=12,o=1)=>op(o,punto(x,y,r,C.Q,C.lamina,2)+trazo(`M${n2(x-r*.36)} ${n2(y-r*.36)}l${n2(r*.72)} ${n2(r*.72)}m0 ${n2(-r*.72)}l${n2(-r*.72)} ${n2(r*.72)}`,C.sobre,r*.21));
// Una propiedad que se cumple o no. ok va de 0 a 1.
const juicio=(x,y,ok,s,{t=16,r=10}={})=>si(x,y,r,ok)+no(x,y,r,1-ok)+texto(x+r+8,y+t*.35,s,ok>.5?C.tinta:C.grafito,t,'start',ok>.5?'font-weight="600"':'');
const llave=(x,X,y,h=7,color=C.suave)=>trazo(`M${n2(x)} ${n2(y)}v${h}H${n2((x+X)/2)}v${h}v${-h}H${n2(X)}v${-h}`,color,1.5);

// ---------- Láminas ----------
const lamina=(titulo,cuerpo,{pie='',w=560,h=340,desc=''}={})=>`<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${xml(titulo+(desc?'. '+desc:pie?'. '+pie:''))}" viewBox="0 0 ${w} ${h}">${titulo?fuerte(w/2,24,titulo,C.tinta,18):''}${cuerpo}${pie?texto(w/2,h-10,pie,C.grafito,16):''}</svg>`;
function ejes({x0=0,x1=1,y0=0,y1=1,xs=[],ys=[],m=[56,48,470,280],nx='',ny='',fx=cifra,fy=cifra,rejilla=true}={}){
 const [l,u,r,b]=m,x=v=>l+(v-x0)*(r-l)/(x1-x0),y=v=>b-(v-y0)*(b-u)/(y1-y0);
 let a='';
 for(const t of ys)a+=(rejilla?linea([[l,y(t)],[r,y(t)]],C.linea,1):'')+texto(l-10,y(t)+5,fy(t),C.suave,14,'end');
 for(const t of xs)a+=linea([[x(t),b],[x(t),b+5]],C.suave,1)+texto(x(t),b+21,fx(t),C.suave,14);
 a+=linea([[l,b],[r,b]],C.suave,1.3)+linea([[l,u],[l,b]],C.suave,1.3);
 if(nx)a+=texto((l+r)/2,b+42,nx,C.grafito,15);
 if(ny)a+=texto(l-44,u-14,ny,C.grafito,15,'start');
 return {x,y,arte:a,l,u,r,b};
}

// ---------- Controles de una escena ----------
const barra=(clave,nombre,min,max,paso,tipo='N',ver=v=>cifra(v))=>({clase:'barra',clave,nombre,min,max,paso,tipo,ver,cuenta:Math.round((max-min)/paso)});
const elige=(clave,nombre,opciones,tipo='N')=>({clase:'elige',clave,nombre,opciones,tipo});
const valorEn=(p,i)=>Math.round((p.min+i*p.paso)*1e9)/1e9;
const indiceDe=(p,v)=>entre(Math.round((v-p.min)/p.paso),0,p.cuenta);

return {C,pintar,conPaleta,TIPOS,tono,n2,entre,mezcla,punto2,suave,sale,fase,pulso,cifra,veces,junta,uno,cual,xml,v,llana,rotula,lista,texto,fuerte,rotulo,romana,codigo,mat,anchoMat,rect,punto,ovalo,trazo,linea,op,mover,crece,estrella,corazonDe,medido,camino,curva,lazoDe,sobre,tramo,punta,ancho,ficha,valor,marco,si,no,juicio,llave,lamina,ejes,barra,elige,valorEn,indiceDe};
})();
const m_flechas_js=(()=>{
// Objetos, flechas y conjuntos: las piezas con las que se dibuja una categoría.
const {C,n2,entre,mezcla,fase,op,punto,rect,trazo,linea,texto,fuerte,mat,curva,lazoDe,sobre,tramo,punta,ficha,veces,medido,anchoMat,tono}=m_dibujo_js;

const enGrados=(x,y,r,g)=>[x+r*Math.cos(g*Math.PI/180),y-r*Math.sin(g*Math.PI/180)];
// n puntos en círculo, empezando arriba y hacia la derecha.
const ronda=(n,x,y,r,g0=90)=>veces(n,i=>enGrados(x,y,r,g0-360*i/n));

// Un camino que pasa de un color a otro. En un dibujo fijo, donde los colores son variables, lo hace un degradado.
let serie=0;
function dosTonos(P,a,b,g,{u=1,raya=0}={}){
 if(u<=0)return '';
 const guion=de=>raya?`stroke-dasharray="${n2(raya)} ${n2(raya*.9)}" stroke-dashoffset="${n2(de)}"`:'';
 if(a[0]!=='#'){const [x,y]=P.ps[0],[X,Y]=P.ps.at(-1),id='tono'+ ++serie;return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${n2(x)}" y1="${n2(y)}" x2="${n2(X)}" y2="${n2(Y)}"><stop offset=".2" stop-color="${a}"/><stop offset=".8" stop-color="${b}"/></linearGradient>`+linea(tramo(P,0,u),`url(#${id})`,g,'none',guion(0))}
 const n=Math.max(1,Math.ceil(16*u)),paso=u/n;
 return veces(n,i=>linea(tramo(P,i*paso,(i+1)*paso),tono(a,b,entre(((i+.5)*paso-.2)/.6)),g,'none',guion(i*paso*P.largo))).join('');
}
// Pinta una flecha sobre un camino ya medido. T es el color de su papel. Con dos letras, como XY, es una compuesta.
function pinta(P,{T='X',n='',lado=1,u=1,g=2.8,guion=false,mono=false,epi=false,o=1,t=21,sep=14,pos=.5,tenue=0,ficha:v,uf=0,color,colorT,halo=true,brillo=0,cabeza,ligera=0}={}){
 if(o<=.004||(u<=0&&!tenue))return '';
 if(T==='R')T='XY';
 const dos=!color&&T.length===2,fin_=dos?T[1]:T,col=color||(T==='N'?C.flecha:C[fin_]),k=cabeza??(4.6+g*2.7),raya=guion?`stroke-dasharray="${n2(g*2.6)} ${n2(g*2.3)}"`:'';
 const una=(w,q)=>{
  if(w<=0)return '';
  const [x,y,a]=sobre(P,w),atras=k*.62/P.largo,fin=Math.max(0,w-atras*(epi?1.9:1));
  let s=(dos?dosTonos(P,C[T[0]],C[T[1]],g,{u:fin,raya:guion?g*2.6:0}):linea(tramo(P,0,fin),q,g,'none',raya))+punta(x,y,a,dos&&C[T[0]][0]==='#'?tono(C[T[0]],C[T[1]],entre((w-.2)/.6)):q,k);
  if(epi){const [X,Y,A]=sobre(P,Math.max(0,w-atras*1.05));s+=punta(X,Y,A,q,k)}
  if(mono){const [X,Y,A]=sobre(P,0),z=(d,h)=>[X+d*Math.cos(A)-h*Math.sin(A),Y+d*Math.sin(A)+h*Math.cos(A)];s+=linea([z(-k*.5,-k*.42),[X,Y],z(-k*.5,k*.42)],q,g)}
  return s;
 };
 let s=(brillo>.01?op(brillo*.3,linea(tramo(P,0,1),col,g+9)):'')+(tenue&&u<1?op(tenue,una(1,col)):'')+una(entre(u),col);
 if(n){
  const [x,y,a]=sobre(P,pos),nx=Math.sin(a)*lado,ny=-Math.cos(a)*lado,c=Math.abs(nx)>.62,q=entre((u-pos*.8)/.2),cola=c||ny>=0?0:t*(/_/.test(n)?.2:/[fgjpqy]/.test(n)?.1:0); // las letras con cola o con subíndice se suben un poco
  s+=op(tenue&&u<1?Math.max(tenue*1.6,q):q,mat(x+nx*(c?sep*.8:sep*.55),y+ny*(c?sep*.4:sep)+t*(.3+(c?0:ny>0?.22:-.02))-cola,n,{color:colorT||(dos?C.tinta:C[T==='N'?'Xt':T+'t']),t,ancla:c?(nx>0?'start':'end'):'middle',halo}));
 }
 if(v!==undefined&&uf>0&&uf<1){const [x,y]=sobre(P,uf);s+=op(.3,linea(tramo(P,Math.max(0,uf-60/P.largo),uf),col,g+7))+ficha(x,y,v,fin_,{t:Math.min(16,t*.76),e:Math.min(1,.55+5*uf,.55+5*(1-uf))})}
 return op(o,s);
}
// La flecha n: a → b. c curva la flecha hacia la izquierda de quien camina.
const va=(a,b,{c=0,ra=20,rb=20,...q}={})=>pinta(curva(a,b,c,ra,rb),q);
// Una flecha que sale de p y regresa a p.
const vuelve=(p,ang,{r=22,R=20,...q}={})=>pinta(lazoDe(p,ang,r,R),{sep:13,...q});
const via=(a,b,{c=0,ra=20,rb=20}={})=>curva(a,b,c,ra,rb);
const viaLazo=(p,ang,{r=22,R=20}={})=>lazoDe(p,ang,r,R);
const porCamino=(ps,q)=>pinta(medido(ps),q);

// Un objeto: su letra, en gris, dentro de un círculo. T lo enciende con el color de un papel.
function obj(p,n,{T='',o=1,t=22,r=17,brillo=0,color,sub,e=1,fondo=true}={}){
 const [x,y]=p,w=Math.max(r,anchoMat(n,t)/2+7);
 const forma=(q,f,s,g)=>w>r+2?rect(x-w-q,y-r-q,2*(w+q),2*(r+q),f,s,g,r+q):punto(x,y,r+q,f,s,g);
 return op(o,(brillo>.01?op(brillo*.55,forma(6,T?C[T]:C.suave,'none',0)):'')+(fondo?forma(0,T?C[T+'s']:C.caja,T?C[T]:C.O,T?2.4:1.7):'')+mat(x,y+t*.33,n,{color:color||C.Ot,t})+(sub?texto(x,y+r+17,sub,C.grafito,14):''));
}
// Una 2-celda: flecha doble de p a q.
function doble(p,q,{T='T',n='',u=1,g=2.4,lado=1,t=21,sep=16,o=1,ancho:w=5.5,halo=true}={}){
 if(u<=0||o<=.004)return '';
 const dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,f=L*entre(u),k=13,h=w/2,col=C[T];
 const z=(d,s)=>[p[0]+ux*d-uy*s,p[1]+uy*d+ux*s],fin=Math.max(0,f-k*.55);
 const m=z(L/2,-lado*sep),c=Math.abs(uy)>.6;
 return op(o,linea([z(0,-h),z(fin,-h)],col,g)+linea([z(0,h),z(fin,h)],col,g)+linea([z(f-k,-k*.62),z(f,0),z(f-k,k*.62)],col,g)
  +(n?op(entre((u-.4)/.3),mat(m[0]+(c?0:0),m[1]+t*.33,n,{color:C[T+'t'],t,ancla:c?((-lado*-uy)*1>0?'start':'end'):'middle',halo})):''));
}
// La esquina de un cuadrado cartesiano. sx, sy dicen hacia dónde abre.
const esquina=(x,y,{s=18,sx=1,sy=1,T='N',o=1,g=2.4}={})=>op(o,linea([[x+sx*s,y],[x+sx*s,y+sy*s],[x,y+sy*s]],C[T],g));

// Un conjunto: una bolsa con su nombre arriba.
function bolsa(x,y,w,h,{n='',T='N',o=1,t=22,r,brillo=0,guion=false}={}){
 const q=r??Math.min(w,h)*.34;
 return op(o,(brillo>.01?op(brillo*.35,rect(x-6,y-6,w+12,h+12,C[T],'none',0,q+6)):'')+rect(x,y,w,h,C[T+'s'],C[T],2,q,guion?'stroke-dasharray="7 6"':'')+(n?mat(x+w/2,y-10,n,{color:C[T+'t'],t}):''));
}
// Un elemento: punto con letrero. pos: i, d, a (arriba), b (abajo) o c (dentro de una ficha).
function elem(p,n='',{T='N',r=7,o=1,pos='d',t=17,brillo=0,texto:llano=false,color}={}){
 const [x,y]=p,col=color||C[T];
 if(pos==='c')return op(o,(brillo>.01?op(brillo*.3,punto(x,y,r+7,col)):'')+punto(x,y,r,C.caja,col,2.2)+(llano?fuerte(x,y+t*.35,n,C[T+'t'],t):mat(x,y+t*.33,n,{t,color:C[T+'t']})));
 const d=r+8,[X,Y,a]=pos==='i'?[x-d,y+t*.34,'end']:pos==='a'?[x,y-d,'middle']:pos==='b'?[x,y+d+t*.62,'middle']:[x+d,y+t*.34,'start'];
 return op(o,(brillo>.01?op(brillo*.3,punto(x,y,r+7,col)):'')+punto(x,y,r,col,C.lamina,1.5)+(n===''?'':llano?texto(X,Y,n,C.tinta,t,a):mat(X,Y,n,{t,ancla:a})));
}
// A dónde manda una función a un elemento.
const hilo=(a,b,{T='X',ra=11,rb=12,g=2.2,c=0,...q}={})=>va(a,b,{T,ra,rb,g,c,cabeza:9.5,...q});

// Una tabla de cuadros de color. f(i,j) da {T, n} o un color directo.
function cuadros(x,y,l,n,m,f,{sep=3,r=6,t=17}={}){
 let s='';
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){const c=f(i,j);if(!c)continue;const X=x+j*l,Y=y+i*l;
  s+=op(c.o??1,rect(X+sep/2,Y+sep/2,l-sep,l-sep,c.f||C[(c.T||'N')+'s'],c.s||C[c.T||'N'],c.g??1.4,r)+(c.n!==undefined?(c.mat?mat(X+l/2,Y+l/2+t*.33,c.n,{t,color:c.color||C[(c.T||'N')+'t']}):fuerte(X+l/2,Y+l/2+t*.35,c.n,c.color||C[(c.T||'N')+'t'],t)):''))}
 return s;
}
// Una figura humana sencilla.
const persona=(x,y,{color=C.tinta,e=1,o=1}={})=>op(o,`<g transform="translate(${n2(x)} ${n2(y)}) scale(${e})">${punto(0,-13,8.5,color)}${trazo('M-15 16v-4a12 12 0 0 1 12-12h6a12 12 0 0 1 12 12v4z',color,1,color)}</g>`);

return {enGrados,ronda,dosTonos,va,vuelve,via,viaLazo,porCamino,obj,doble,esquina,bolsa,elem,hilo,cuadros,persona};
})();
const m_guion_js=(()=>{
// Una escena es una función pura del estado: ningún cuadro depende del anterior.
// Los pasos dicen a qué estado se llega; el reproductor interpola. Así cada instante se puede imprimir y probar.
const {mezcla,entre,suave}=m_dibujo_js;

const mezclar=(a,b,t)=>Array.isArray(a)?a.map((x,i)=>mezcla(x,b[i],t)):mezcla(a,b,t);
const igual=(a,b)=>Array.isArray(a)?a.every((x,i)=>Math.abs(x-b[i])<1e-6):Math.abs(a-b)<1e-6;

function escena(def){
 const {inicio,pasos,cartel=pasos.length-1,ajuste={},libre={},controles=[],sueltos=[]}=def;
 const estados=[];let ultimo=inicio;
 for(const [i,p] of pasos.entries()){
  const sig={...ultimo};
  for(const [k,v] of Object.entries(p.a)){
   if(!(k in inicio))throw Error('Estado desconocido '+k+' en el paso '+i);
   sig[k]=typeof v==='function'?v(1):v;
  }
  estados.push(sig);ultimo=sig;
 }
 for(const k of [...Object.keys(ajuste),...Object.keys(libre),...controles.map(c=>c.clave),...sueltos])if(!(k in inicio))throw Error('Falta el valor inicial de '+k);
 const antes=i=>i>0?estados[i-1]:inicio;
 // Estado en la fracción u del paso i. Cada variable puede ocupar solo una ventana del paso.
 function en(i,u){
  if(u>=1)return estados[i];
  const {a,ventana={},parejo}=pasos[i],de=antes(i),s={...de};
  for(const [k,v] of Object.entries(a)){
   const [p,q]=ventana[k]||[0,1],t=entre((u-p)/(q-p));
   s[k]=typeof v==='function'?v(t):mezclar(de[k],v,parejo||k==='t'?t:suave(t));
  }
  return s;
 }
 const quieto=i=>pasos[i].quieto===undefined?estados[i]:en(i,pasos[i].quieto);
 const tocadas=new Set([...controles.map(c=>c.clave),...sueltos]);
 const base={...estados[cartel],...ajuste};
 // Al explorar, lo que no depende de un control pasa a la vista completa.
 const abierto={};
 for(const k of Object.keys(inicio))if(!tocadas.has(k))abierto[k]=k in libre?libre[k]:base[k];
 return {controles,sueltos,asas:[],forma:'una',...def,estados,antes,en,quieto,base,abierto};
}

return {mezclar,igual,escena};
})();
const m_escenas_comun_js=(()=>{
// Cuentas y dibujos que comparten varias escenas.
const {C,mat,punto,op,entre,fase,veces}=m_dibujo_js;
const {va}=m_flechas_js;

const mcd=(a,b)=>b?mcd(b,a%b):a;
const mcm=(a,b)=>a*b/mcd(a,b);
const divisores=n=>veces(n,i=>i+1).filter(d=>n%d===0);
// Primos de n con su exponente: 12 → [[2,2],[3,1]].
function primos(n){const v=[];for(let p=2;p*p<=n;p++){let e=0;while(n%p===0){n/=p;e++}if(e)v.push([p,e])}if(n>1)v.push([n,1]);return v}
const SUBE=['⁰','¹','²','³','⁴','⁵','⁶','⁷','⁸','⁹'];
const factores=n=>n===1?'1':primos(n).map(([p,e])=>p+(e>1?SUBE[e]:'')).join('·');
// Un color por primo: en el dibujo, cada primo es una dirección.
const TPRIMO=p=>({2:'X',3:'Y',5:'H',7:'S',11:'T',13:'Q'})[p]||'P';
const RUMBO=[[1,-.28],[-.62,-.5],[0,-1.15]];
// El dibujo de los divisores de n dentro de una caja: [{d,p:[x,y]}], y las flechas inmediatas [i,j,primo].
function reticula(n,[x,y,w,h],{lmax=98,rumbo=RUMBO}={}){
 const ps=primos(n),ds=divisores(n),k=ps.length;
 const R=k===1?[[0,-1]]:k===2?[[-.85,-.75],[.85,-.75]]:rumbo;
 const crudo=ds.map(d=>{let u=[0,0];ps.forEach(([p],i)=>{let e=0,q=d;while(q%p===0){q/=p;e++}u=[u[0]+e*R[i][0],u[1]+e*R[i][1]]});return u});
 const xs=crudo.map(c=>c[0]),ys=crudo.map(c=>c[1]),a=Math.min(...xs),b=Math.max(...xs),c=Math.min(...ys),d=Math.max(...ys);
 const l=Math.min(lmax,b>a?w/(b-a):1e9,d>c?h/(d-c):1e9),cx=x+w/2-l*(a+b)/2,cy=y+h/2-l*(c+d)/2;
 const nodos=ds.map((q,i)=>({d:q,p:[cx+l*crudo[i][0],cy+l*crudo[i][1]]})),flechas=[];
 ds.forEach((q,i)=>ps.forEach(([p])=>{const j=ds.indexOf(q*p);if(j>=0)flechas.push([i,j,p])}));
 return {nodos,flechas,primos:ps};
}
const bolita=(p,s,{T='',o=1,r=17,t=17,brillo=0,color}={})=>op(o,(brillo>.01?op(brillo*.45,punto(p[0],p[1],r+7,T?C[T]:C.suave)):'')+punto(p[0],p[1],r,T?C[T+'s']:C.caja,T?C[T]:C.suave,T?2.4:1.7)+mat(p[0],p[1]+t*.34,s,{t,color:color||(T?C[T+'t']:C.tinta)}));
// Dibuja una retícula de divisores. t la hace aparecer de abajo hacia arriba.
function pintaReticula(R,{t=1,r=17,g=2.6,T=()=>'',o=()=>1,of=()=>1,brillo=()=>0,tam=17}={}){
 const n=R.nodos.length,sale=i=>fase(t,i/n*.75,i/n*.75+.25);
 return R.flechas.map(([i,j,p])=>{const u=Math.min(sale(i),fase(t,j/n*.75,j/n*.75+.25));return va(R.nodos[i].p,R.nodos[j].p,{T:TPRIMO(p),ra:r+3,rb:r+4,g,u:u||0,o:of(i,j)})}).join('')
  +R.nodos.map((q,i)=>bolita(q.p,String(q.d),{o:sale(i)*o(i),r,t:tam,T:T(i),brillo:brillo(i)})).join('');
}
// Un corazón, para decir que a alguien le gusta algo.
const corazon=(x,y,s,color,o=1)=>op(o,`<path transform="translate(${x} ${y}) scale(${s})" d="M0 9C-13 0-11-10-5-10C-2-10 0-8 0-6C0-8 2-10 5-10C11-10 13 0 0 9z" fill="${color}"/>`);
const mod=(a,n)=>((a%n)+n)%n;
const plural=(n,uno,varios)=>n===1?'1 '+uno:n+' '+varios;

return {mcd,mcm,divisores,primos,factores,TPRIMO,reticula,bolita,pintaReticula,corazon,mod,plural};
})();
const m_escenas_idea_js=(()=>{
// Capítulo 1. Quitar detalles, ver patrones y cambiar de mundo.
const {C,lamina,texto,fuerte,romana,mat,rect,punto,linea,trazo,op,fase,pulso,mezcla,punto2,cual,entre,barra,elige,camino,valor,veces,junta,si,no,ficha,sobre,n2,rotulo}=m_dibujo_js;
const {enGrados,cuadros,va,porCamino}=m_flechas_js;
const {escena}=m_guion_js;
const {mod}=m_escenas_comun_js;

// ---------- 1.1 Un mapa que olvida ----------
const EST={A1:[[58,240],[60,176]],A2:[[120,206],[124,176]],T1:[[198,196],[190,176]],A3:[[262,146],[270,176]],T2:[[338,158],[350,176]],A4:[[420,192],[425,176]],A5:[[500,134],[500,176]],
 B1:[[150,66],[190,66]],B2:[[214,116],[190,120]],B3:[[172,262],[190,236]],T3:[[320,286],[350,286]],B5:[[482,268],[500,286]],C1:[[374,62],[350,66]],C2:[[318,106],[350,120]],C3:[[396,226],[350,232]]};
const LINEAS=[['X',['A1','A2','T1','A3','T2','A4','A5']],['Z',['B1','B2','T1','B3','T3','B5']],['S',['C1','C2','T2','C3','T3']]];
const RUTA=['A1','A2','T1','B3','T3','B5'],METROS=[650,820,700,1500,1600],FIJAS=new Set(['A1','A5','B1','B5','C1','T1','T2','T3']);
const PREG=['¿Cuántos metros son?','¿Cuántas estaciones faltan?','¿Dónde transbordo?'],HACEN=[2,1,0],RESP=['5 270 metros','5 estaciones','una vez, donde se cruzan la azul y la roja'];
const NIVEL=['Transbordos','Estaciones','Distancias','Fotografía'],SOBRA=['','las estaciones de paso','las distancias','las calles y los parques'];
const mapa=escena({
 tam:[560,340],
 controles:[elige('q','Pregunta',PREG,'P'),barra('d','Detalle',0,3,1,'X',v=>NIVEL[Math.round(v)])],
 inicio:{d:3,q:[0,1,0],fin:0},libre:{fin:0},ajuste:{d:3,q:[0,1,0],fin:0},
 pasos:[{ms:900,a:{d:3}},{ms:1700,a:{d:2,q:[1,0,0]}},{ms:1900,a:{d:1,q:[0,1,0]}},{ms:1700,a:{d:0,q:[0,0,1]}},{ms:1500,a:{fin:1}}],
 dibuja({d,q,fin}){
  const s=fase(d,2,3),g=1-fase(d,1,2),paso=fase(d,0,1),dist=fase(d,1.4,2),P=k=>punto2(EST[k][0],EST[k][1],g);
  let c=op(s,rect(20,40,520,282,C.niebla,'none',0,12)
   +junta(9,i=>{const a=[24+i*62,42],b=[4+i*70,320],x=entre(b[0],24,536);return linea([a,punto2(a,b,b[0]===a[0]?1:(x-a[0])/(b[0]-a[0]))],C.caja,7)})+junta(6,i=>linea([[22,66+i*50],[538,52+i*50]],C.caja,7))
   +trazo('M352 206q52-26 92 6t34 62q-44 26-92 2t-34-70z','none',0,C.Ss)+trazo('M44 92q34-34 76-14t22 62q-30 30-72 12t-26-60z','none',0,C.Xs)
   +texto(424,250,'parque',C.St,14,'middle',`stroke="${C.Ss}" stroke-width="4" paint-order="stroke"`)+texto(92,118,'lago',C.Xt,14,'middle',`stroke="${C.Xs}" stroke-width="4" paint-order="stroke"`));
  const traza=ks=>camino(ks.map(P),10+14*g);
  // La ruta de la casa a la escuela
  c+=op(1-fin*.8,linea(traza(RUTA).ps,C.P,17,'none','opacity=".5"')+LINEAS.map(([T,ks])=>linea(traza(ks).ps,C.lamina,10)+linea(traza(ks).ps,C[T],6)).join(''));
  const vistas=new Set(),queda=new Set(['A1','T1','T3','B5']);
  for(const [T,ks] of LINEAS)for(const k of ks){if(vistas.has(k))continue;vistas.add(k);const [x,y]=P(k),t=k[0]==='T',o=(FIJAS.has(k)?1:paso)*(queda.has(k)?1:1-fin*.85);c+=op(o,punto(x,y,t?10:6.5,C.caja,t?C.tinta:C[T],t?3:2.6))}
  c+=op(dist,METROS.map((m,i)=>{const a=P(RUTA[i]),b=P(RUTA[i+1]),x=(a[0]+b[0])/2,y=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),l=i===2||i===1?1:-1;return rotulo(x+dy/L*(i===2?32:i===1?8:24)*l,y-dx/L*(i===1?20:22)*l+5,m+' m',C.Pt,15)}).join(''));
  const A=P('A1'),B=P('B5');
  c+=rotulo(A[0],A[1]+28,'casa',C.tinta,16)+rotulo(B[0]+2,B[1]+(g>.5?30:29),'escuela',C.tinta,16);
  c+=op(fin,['A1','T1','T3','B5'].map((k,i,v)=>i?porCamino(traza([[v[i-1]],[k]].flat()).ps.length?recortado(P(v[i-1]),P(k)):[],{T:'X',g:4}):'').join(''));
  return [lamina('',c,{desc:'Plano del metro con tres líneas y una ruta de la casa a la escuela'})];
 },
 lee({q,d}){const k=cual(q),n=Math.round(d),m=HACEN[k];return n<m?`Con este mapa <b>ya no se puede</b> contestar. Le falta ${['las estaciones de paso','las distancias'][m-1]}.`:n===m?`<b>Justo lo necesario.</b> La respuesta es ${RESP[k]}.`:`Se puede contestar: ${RESP[k]}. Pero todavía sobran ${veces(n-m,i=>SOBRA[n-i]).join(' y ')}.`},
 meta:({q,d})=>Math.round(d)===HACEN[cual(q)]
});
const recortado=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=16/L;return [punto2(a,b,u),punto2(a,b,1-u)]};

// ---------- 1.2 El mismo patrón ----------
const TC=['N','X','S','P'];
// Un cuadrado o un rectángulo con una esquina marcada, ya movido.
function pieza(x,y,tipo,k,l=26){
 const w=tipo?l*1.15:l,h=tipo?l*.72:l,[sx,sy,g]=tipo?[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0]][k]:[1,1,90*k];
 return `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${g}) scale(${sx} ${sy})">${rect(-w/2,-h/2,w,h,C.caja,C.tinta,1.8,3)}${trazo(`M${-w/2} ${-h/2}h${l*.5}l${-l*.5} ${l*.42}z`,'none',0,C.T)}</g>`;
}
// Con qué número se llama cada movimiento, según el nombre que reciba el primero.
const NOMBRA=[[0,1,2,3],[0,2,1,3],[0,3,2,1]];
const op4=(tipo,a,b)=>tipo?a^b:(a+b)%4;
const patron=escena({
 tam:[620,330],
 controles:[elige('b','Compara el reloj con',['giros de un cuadrado','volteos de un rectángulo'],'T'),elige('m','Al primer movimiento llámalo',['1','2','3'],'X')],
 inicio:{t:0,u:0,b:[1,0],m:[1,0,0],ver:0,ojo:0,ojo2:0},libre:{t:1,u:1,ver:1,ojo:0,ojo2:0},cartel:2,
 pasos:[{ms:2600,a:{t:1,ojo:1},ventana:{t:[0,.78],ojo:[.8,1]}},{ms:2600,a:{u:1,ojo:0,ojo2:1},ventana:{ojo:[0,.12],u:[0,.78],ojo2:[.8,1]}},{ms:1500,a:{ver:1,ojo2:0},ventana:{ojo2:[0,.3]}},{ms:1500,a:{m:[0,1,0]}},{ms:1700,a:{b:[0,1],m:[1,0,0]}}],
 dibuja({t,u,b,m,ver,ojo,ojo2}){
  const l=46,x0=64,y0=84,x1=372,tipo=cual(b),N=NOMBRA[cual(m)],quien=N.map((_,k)=>N.indexOf(k));
  let c=fuerte(x0+2*l,40,'Horas en un reloj de 4',C.tinta,17)+fuerte(x1+2*l,40,tipo?'Volteos de un rectángulo':'Giros de un cuadrado',C.tinta,17);
  c+=junta(4,k=>romana(x0+k*l+l/2,y0-10,String(k),C.tinta,19)+romana(x0-16,y0+k*l+l/2+6,String(k),C.tinta,19)+pieza(x1+k*l+l/2,y0-17,tipo,quien[k])+pieza(x1-23,y0+k*l+l/2,tipo,quien[k]));
  let mal=0;const cel=(X,f,T,marca)=>cuadros(X,y0,l,4,4,(i,j)=>{const o=fase(T,(i*4+j)/20,(i*4+j)/20+.2);return {o,...f(i,j,marca)}},{t:20,r:7});
  c+=cel(x0,(i,j)=>{const v=(i+j)%4;return {T:TC[v],n:String(v)}},t);
  c+=cel(x1,(i,j)=>{const v=N[op4(tipo,quien[i],quien[j])];return {T:TC[v]}},u);
  c+=op(u,junta(4,i=>junta(4,j=>pieza(x1+j*l+l/2,y0+i*l+l/2,tipo,op4(tipo,quien[i],quien[j]),21))));
  for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(N[op4(tipo,quien[i],quien[j])]!==(i+j)%4){mal++;c+=op(ver*u,rect(x1+j*l+1,y0+i*l+1,l-2,l-2,'none',C.Q,3.4,8))}
  c+=op(ver,mal?no(292,y0+2*l,17)+texto(292,y0+2*l+44,mal+' casillas',C.Qt,15)+texto(292,y0+2*l+62,'distintas',C.Qt,15):si(292,y0+2*l,17)+texto(292,y0+2*l+44,'iguales',C.St,15));
  c+=op(1-ver,romana(292,y0+2*l+9,'?',C.suave,30))+texto(x0+2*l,y0+4*l+30,'renglón más columna',C.grafito,15)+texto(x1+2*l,y0+4*l+30,'primero la columna, luego el renglón',C.grafito,15);
  // La casilla de la que habla el paso, con su renglón y su columna.
  const mira=(X,i,j,o)=>op(o,rect(X-2,y0+i*l-2,(j+1)*l+4,l+4,'none',C.tinta,2.2,9)+rect(X+j*l-2,y0-2,l+4,(i+1)*l+4,'none',C.tinta,2.2,9)+rect(X+j*l+1,y0+i*l+1,l-2,l-2,'none',C.tinta,4,8));
  c+=mira(x0,2,3,ojo)+mira(x1,2,1,ojo2);
  return [lamina('',c,{w:620,h:330,desc:'Dos tablas de cuatro por cuatro coloreadas según el resultado'})];
 },
 lee({b,m}){const k=cual(m)+1;return cual(b)?`Por más nombres que pruebes, estas tablas no coinciden. En el rectángulo, repetir un movimiento <b>siempre lo cancela</b>, y en el reloj 1 + 1 no es 0.`:k===2?`Si el giro de 90° se llama <b>2</b>, entonces 2 + 2 debería ser media vuelta, que ahora se llama 1. Pero en el reloj 2 + 2 = 0.`:`Si el giro de 90° se llama <b>${k}</b>, las dos tablas son la misma con otros nombres.`},
 meta:({b,m})=>cual(b)===0&&cual(m)===2
});

// ---------- 1.3 Sumas en otros relojes ----------
const RELOJES=[[0,'números de siempre'],[12,'reloj de 12'],[7,'días de la semana'],[2,'pares e impares'],[1,'el mundo cero']];
const relojes=escena({
 tam:[600,340],
 controles:[barra('n','Horas del reloj',1,12,1,'N'),barra('a','Empieza en',0,12,1,'N'),barra('b','Avanza',0,12,1,'X')],
 inicio:{n:12,a:9,b:5,t:0},libre:{t:1},ajuste:{n:12,a:9,b:5,t:1},
 pasos:[{ms:2200,a:{t:1}},{ms:2600,a:{n:()=>7,a:()=>5,b:()=>9,t:u=>u}},{ms:2000,a:{n:()=>2,a:()=>1,b:()=>1,t:u=>u}},{ms:1800,a:{n:()=>1,a:()=>1,b:()=>1,t:u=>u}}],
 dibuja({n,a,b,t}){
  n=Math.max(1,Math.round(n));const A=Math.round(a),B=Math.round(b),o=[180,176],r=118,ang=k=>90-360*k/n,k0=mod(A,n),fin=mod(A+B,n);
  let c=punto(...o,r+24,C.caja,C.linea,2);
  // La espiral de la suma: cada vuelta completa se acerca un poco al centro.
  const total=B*t,ps=veces(Math.max(2,Math.ceil(total*Math.max(4,40/n))+1),i=>{const q=i/Math.max(1,Math.ceil(total*Math.max(4,40/n))),h=total*q;return enGrados(...o,r-30-13*h/n,ang(A+h))});
  if(total>.02)c+=porCamino(ps,{T:'X',g:4.6});
  c+=junta(n,k=>{const p=enGrados(...o,r,ang(k)),es=k===fin&&t>.98,sal=k===k0;return punto(...p,n>9?16:19,es?C.Ss:sal?C.Ns:C.niebla,es?C.S:sal?C.N:C.linea,es||sal?3:1.6)+mat(p[0],p[1]+6.5,String(k),{t:19,color:es?C.St:C.tinta})});
  c+=linea([o,enGrados(...o,48,ang(A+total))],C.tinta,5)+punto(...o,7,C.tinta);
  const s=A+B,x=352;
  c+=mat(x,66,`${A}+[X:${B}]=`,{t:33,ancla:'start'})+op(fase(t,.9,1),mat(x+[...`${A}+${B}=`].length*18.5+8,66,`[S:${fin}]`,{t:33,ancla:'start'}));
  c+=texto(x,104,'La misma cuenta en otros mundos',C.grafito,15,'start');
  c+=RELOJES.map(([m,nombre],i)=>{const y=136+i*36,yo=m===n,v=m?mod(s,m):s;return rect(x-10,y-22,232,31,yo?C.Ss:'none',yo?C.S:'none',1.6,8)+texto(x,y,nombre,yo?C.St:C.grafito,16,'start',yo?'font-weight="650"':'')+op(yo?fase(t,.9,1):1,fuerte(x+210,y,String(v),yo?C.St:C.tinta,18,'end'))}).join('');
  return [lamina('',c,{w:600,h:340,desc:'Un reloj de '+n+' horas y una suma que da vueltas'})];
 },
 lee({n,a,b}){n=Math.round(n);const s=a+b,v=mod(s,n),q=Math.floor(s/n);return `${a} + ${b} son ${s} pasos desde el cero. ${n===1?'Con una sola hora todo cae en el mismo lugar.':q===0?`No alcanza a dar la vuelta, así que queda en <b>${v}</b>.`:`${q===1?'Es una vuelta':'Son '+q+' vueltas'} al reloj de ${n} y sobran <b>${v}</b>.`}`},
 meta:({n,a,b})=>a===8&&b===8&&mod(16,Math.round(n))===1
});

return {mapa,patron,relojes};
})();
const m_escenas_relaciones_js=(()=>{
// Capítulo 2. Relaciones dibujadas como flechas.
const {C,lamina,texto,fuerte,mat,rect,punto,linea,op,fase,pulso,mezcla,punto2,cual,entre,barra,elige,veces,junta,n2,rotulo,uno,anchoMat}=m_dibujo_js;
const {va,vuelve,persona,enGrados,porCamino}=m_flechas_js;
const {escena}=m_guion_js;
const {reticula,pintaReticula,factores,primos,divisores,TPRIMO}=m_escenas_comun_js;

// ---------- 2.1 Una familia ----------
const GENTE={sol:[400,318],luna:[200,318],ines:[200,196],raul:[400,196],clara:[72,196],rosa:[528,196],elena:[134,72],tomas:[266,72],carmen:[334,72],pablo:[466,72]};
// Cada pareja con sus hijas e hijos.
const CASAS=[['elena','tomas',['clara','ines']],['carmen','pablo',['raul','rosa']],['ines','raul',['luna','sol']]];
const NOMBRE={sol:'Sol',luna:'Luna',ines:'Inés',raul:'Raúl',clara:'Clara',rosa:'Rosa',elena:'Elena',tomas:'Tomás',carmen:'Carmen',pablo:'Pablo'};
const PASO={mama:{sol:'ines',luna:'ines',ines:'elena',raul:'carmen',clara:'elena',rosa:'carmen'},papa:{sol:'raul',luna:'raul',ines:'tomas',raul:'pablo',clara:'tomas',rosa:'pablo'},hermana:{sol:'luna',luna:'sol',ines:'clara',raul:'rosa',clara:'ines'}};
const REL=['mama','papa','hermana'],DICE=['mamá','papá','hermana'];
const JUNTAS=[['abuela materna','abuelo materno','tía materna'],['abuela paterna','abuelo paterno','tía paterna'],['mamá','papá','ella misma']];
const flex=(a,b)=>{const [x,y]=GENTE[a],[X,Y]=GENTE[b];return Math.abs(y-Y)<5?(X>x?26:26):0};
const familia=escena({
 tam:[600,370],
 controles:[elige('f','Primero',DICE,'X'),elige('g','Después',DICE,'Y')],
 inicio:{f:[1,0,0],g:[1,0,0],t:0},libre:{t:3},
 pasos:[{ms:1300,a:{t:1}},{ms:1300,a:{t:2}},{ms:1500,a:{t:3}},{ms:2600,a:{f:[0,0,1],t:u=>u<.12?3:3*(u-.12)/.88},ventana:{f:[0,.12]}},{ms:2600,a:{g:[0,0,1],t:u=>u<.12?3:3*(u-.12)/.88},ventana:{g:[0,.12]}}],
 dibuja({f,g,t}){
  let c='';const F={ra:27,rb:29};
  c+=CASAS.map(([a,b,hijos])=>{const [x,y]=GENTE[a],X=GENTE[b][0],m=(x+X)/2,q=y+63,hs=hijos.map(h=>GENTE[h]);
   return linea([[x+24,y],[X-24,y]],C.linea,2)+linea([[m,y],[m,q]],C.linea,2)+linea([[hs[0][0],hs[0][1]-29],[hs[0][0],q],[hs[1][0],q],[hs[1][0],hs[1][1]-29]],C.linea,2)}).join('');
  const on={};let arriba='',curvas='';
  f.forEach((w,i)=>{if(w<.01)return;const m=PASO[REL[i]].sol;on[m]=Math.max(on[m]||0,w*fase(t,.8,1));
   const sube=k=>GENTE[k][1]<GENTE.sol[1]-5;
   arriba+=va(GENTE.sol,GENTE[m],{...F,rb:sube(m)?47:29,T:'X',g:4,c:flex('sol',m),u:entre(t),o:w,n:`{${DICE[i]}}`,t:19,sep:i===0?30:15,lado:i===1?-1:i===0?1:-1});
   g.forEach((v,j)=>{const q=w*v;if(q<.01)return;const z=PASO[REL[j]][m];on[z]=Math.max(on[z]||0,q*fase(t,1.8,2));
    arriba+=va(GENTE[m],GENTE[z],{...F,rb:GENTE[z][1]<GENTE[m][1]-5?47:29,T:'Y',g:4,c:flex(m,z),u:entre(t-1),o:q,n:`{${DICE[j]}}`,t:19,sep:j===2?15:26,lado:1});
    curvas+=z==='sol'?vuelve(GENTE.sol,-8,{r:26,R:28,T:'I',g:4,u:entre(t-2),o:q}):va(GENTE.sol,GENTE[z],{ra:30,rb:GENTE[z][1]<200?54:32,T:'XY',g:4,c:z==='ines'||z==='raul'?-34:GENTE[z][0]>400?-26:(z==='clara'?-20:-14),guion:true,u:entre(t-2),o:q});
   })});
  const quien=Object.keys(GENTE).map(k=>{const [x,y]=GENTE[k],o=on[k]||0;return (o>.01?op(o*.9,punto(x,y-2,26,C.Ps)):'')+persona(x,y-2,{e:.92,color:k==='sol'||o>.5?C.tinta:C.suave})+rotulo(x,y+34,NOMBRE[k],C.tinta,15)}).join('');
  return [lamina('',c+curvas+quien+arriba,{w:600,h:370,desc:'Un árbol familiar con Sol, su hermana, sus papás, sus tías y sus abuelos'})];
 },
 lee({f,g}){const i=cual(f),j=cual(g),m=PASO[REL[i]].sol,z=PASO[REL[j]][m];return `La ${DICE[i]==='papá'?'flecha':'flecha'} <b>${DICE[j]} ∘ ${DICE[i]}</b> lleva de Sol a ${NOMBRE[z]}: ${DICE[j]==='papá'?'el':'la'} ${DICE[j]} ${DICE[i]==='papá'?'del papá':'de la '+DICE[i]}. ${i===2&&j===2?'Regresa a la propia Sol.':i===2?`Es la misma flecha que ${DICE[j]}, porque son hermanas.`:`O sea, su ${JUNTAS[i][j]}.`}`},
 meta:({f,g})=>cual(f)<2&&cual(g)===2
});

// ---------- 2.2 Simetrías de un triángulo ----------
const SIM=['nada','giro','giro doble','volteo vertical','volteo derecho','volteo izquierdo'];
// Cada simetría como permutación de los lugares 0 (arriba), 1 (derecha), 2 (izquierda): perm[i] es adónde va lo que estaba en i.
const PERM=[[0,1,2],[1,2,0],[2,0,1],[0,2,1],[2,1,0],[1,0,2]];
const comp=(g,f)=>f.map(i=>g[i]),cualPerm=p=>PERM.findIndex(q=>q.every((x,i)=>x===p[i]));
const EJE=[0,0,0,90,-30,210];
// Matriz de la simetría k avanzada una fracción u.
function matriz(k,u){
 if(k<3){const a=-120*k*u*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return [c,s,-s,c]}
 const a=EJE[k]*Math.PI/180,q=1-2*u,c=Math.cos(a),s=Math.sin(a);return [c*c+q*s*s,(1-q)*c*s,(1-q)*c*s,s*s+q*c*c];
}
const COL=['T','Q','S'];
function triangulo(x,y,r,donde,k=0,u=0,o=1,T='R'){
 // donde[i]: qué vértice está en el lugar i antes de aplicar k.
 const m=matriz(k,u),P=i=>{const g=(90-120*i)*Math.PI/180,a=Math.cos(g),b=Math.sin(g);return [x+r*(m[0]*a+m[1]*b),y-r*(m[2]*a+m[3]*b)]},ps=[0,1,2].map(P);
 return op(o,linea(ps,C.tinta,2.6,C.niebla)+(k>2&&u>0?op(fase(u,0,.15),linea([enGrados(x,y,r*1.42,EJE[k]),enGrados(x,y,-r*.8,EJE[k])],C[T+'t'],2,'none','stroke-dasharray="6 6"')):k&&u>0?porCamino(veces(25,i=>enGrados(x,y,20,90-120*k*i/24)),{T,g:2.6,u:fase(u,0,.9),cabeza:9.5}):'')+ps.map((p,i)=>punto(p[0],p[1],15,C[COL[donde[i]]],C.lamina,2.5)+fuerte(p[0],p[1]+5.5,String(donde[i]+1),C.sobre,16)).join(''));
}
const tras=(donde,k)=>{const v=[];donde.forEach((d,i)=>{v[PERM[k][i]]=d});return v};
const simetrias=escena({
 tam:[640,320],
 controles:[elige('f','Primero f',SIM,'X'),elige('g','Después g',SIM,'Y')],
 inicio:{f:uno(1,6),g:uno(3,6),t:0},libre:{t:3},ajuste:{f:uno(1,6),g:uno(3,6),t:3},
 accion:{nombre:'Mover otra vez',clave:'t',de:0,hasta:3,ms:4200,sola:true},
 pasos:[{ms:1600,a:{t:1}},{ms:1600,a:{t:2}},{ms:1800,a:{t:3}},{ms:4200,a:{f:()=>uno(3,6),g:()=>uno(1,6),t:u=>3*u}},{ms:4200,a:{f:()=>uno(3,6),g:()=>uno(4,6),t:u=>3*u}}],
 dibuja({f,g,t}){
  const i=cual(f),j=cual(g),X=[104,320,536],y=136,r=62,uno_=[0,1,2],dos=tras(uno_,i),tres=tras(dos,j),k=cualPerm(comp(PERM[j],PERM[i]));
  const u1=fase(t,.12,.92),u2=fase(t,1.12,1.92),u3=fase(t,2.1,2.9),fl={ra:76,rb:78,g:3.6,t:23,sep:18};
  let c=triangulo(X[0],y,r,uno_,k,t>2&&t<3?u3:0)
   +va([X[0],y+20],[X[1],y+20],{...fl,T:'X',n:'f',u:u1})+triangulo(X[1],y,r,uno_,i,u1,.25+.75*fase(t,0,.2),'X')+op(u1,fuerte(X[1],y+82,SIM[i],C.Xt,16))
   +va([X[1],y+20],[X[2],y+20],{...fl,T:'Y',n:'g',u:u2})+triangulo(X[2],y,r,dos,j,u2,fase(t,1,1.2),'Y')+op(u2,fuerte(X[2],y+82,SIM[j],C.Yt,16));
  c+=va([X[0],y+40],[X[2],y+40],{T:'XY',n:'[Y:g]∘[X:f]',c:-62,ra:66,rb:88,g:3.6,t:23,u:u3,lado:-1,sep:18})+op(u3,fuerte(X[1]+58,y+131,'= '+SIM[k],C.Rt,18,'start'));
  return [lamina('',c,{w:640,h:320,desc:'Un triángulo con las esquinas numeradas se mueve dos veces'})];
 },
 lee({f,g}){const i=cual(f),j=cual(g),k=cualPerm(comp(PERM[j],PERM[i])),r=cualPerm(comp(PERM[i],PERM[j]));return `${SIM[i][0].toUpperCase()+SIM[i].slice(1)} y luego ${SIM[j]} es lo mismo que <b>${SIM[k]}</b>. ${k===r?'En el otro orden sale igual.':`En el otro orden sale ${SIM[r]}.`}`},
 meta:({f,g})=>{const i=cual(f),j=cual(g);return i!==j&&cualPerm(comp(PERM[j],PERM[i]))===0}
});

// ---------- 2.3 Divisores ----------
const forma=n=>{const e=primos(n).map(x=>x[1]).sort((a,b)=>b-a);return e.length===1?(e[0]===1?'un solo escalón':`una torre de ${e[0]+1} pisos`):e.length===2?(e[0]===1?'un cuadrado':`una cuadrícula de ${e[0]+1} por ${e[1]+1}`):e[0]===1?'un cubo':`una caja de ${e.map(x=>x+1).join(' por ')}`};
const cubo=n=>{const p=primos(n);return p.length===3&&p.every(x=>x[1]===1)};
const divisoresDe=escena({
 tam:[560,360],
 controles:[barra('n','Número',2,72,1,'N')],
 inicio:{n:12,t:0,k:0},libre:{t:1,k:0},ajuste:{n:12,t:1,k:0},
 pasos:[{ms:2200,a:{t:1}},{ms:1300,a:{k:1}},{ms:2200,a:{n:()=>8,k:()=>0,t:u=>u}},{ms:2600,a:{n:()=>30,t:u=>u}},{ms:2800,a:{n:()=>60,t:u=>u}}],
 dibuja({n,t,k}){
  n=Math.round(n);const R=reticula(n,[150,56,260,250],{lmax:100}),chico=R.nodos.length>9,r=chico?15.5:18;
  const a=R.nodos[0].p,z=R.nodos.at(-1).p;
  let c=pintaReticula(R,{t,r,g:chico?2.2:2.8,tam:chico?15.5:18});
  c+=va(a,z,{T:'XY',guion:true,c:n===12?-86:-40,ra:r+5,rb:r+6,u:k,g:3});
  c+=op(fase(t,.6,1),R.primos.map(([p],i)=>{const y=88+i*30;return linea([[34,y],[62,y]],C[TPRIMO(p)],4)+texto(72,y+5.5,'por '+p,C[TPRIMO(p)+'t'],17,'start','font-weight="600"')}).join(''));
  return [lamina('',texto(24,40,`Divisores de ${n}`,C.tinta,19,'start','font-weight="650"')+c,{w:560,h:360,desc:'Los divisores de '+n+' unidos por flechas'})];
 },
 lee({n}){n=Math.round(n);const d=divisores(n).length;return `${n}${primos(n).length===1&&primos(n)[0][1]===1?' es primo':' = '+factores(n)}. Tiene ${d} divisores y el dibujo es <b>${forma(n)}</b>.`},
 meta:({n})=>{n=Math.round(n);return n!==30&&cubo(n)}
});

// ---------- 2.4 Cuadriláteros ----------
const TIPO=['cuadrado','rectángulo','rombo','paralelogramo','cuadrilátero'],LUG=[[440,300],[362,216],[518,216],[440,132],[440,48]],FL=[[0,1],[0,2],[1,3],[2,3],[3,4]];
const tipoDe=({al,p,k})=>k<.999?4:al>89.9?(p<1.001?0:1):p<1.001?2:3;
const TAMBIEN=[[0,1,2,3,4],[1,3,4],[2,3,4],[3,4],[4]];
const cuadrilateros=escena({
 tam:[610,340],
 controles:[barra('al','Ángulo',60,90,5,'P',v=>cifraG(v)),barra('p','Largo entre ancho',1,1.8,.1,'P'),barra('k','Lado de arriba',.5,1,.1,'P',v=>Math.round(v*100)+' %')],
 inicio:{al:70,p:1.5,k:.7},ajuste:{al:70,p:1.5,k:.7},
 pasos:[{ms:900,a:{k:.7}},{ms:1500,a:{k:1}},{ms:1500,a:{al:90}},{ms:1700,a:{al:65,p:1}},{ms:1600,a:{al:90}}],
 dibuja(S){
  const {al,p,k}=S,tipo=tipoDe(S),w=116*p,h=116,a=al*Math.PI/180,ps=[[0,0],[w,0],[w-(1-k)*w*.35+Math.cos(a)*h,-Math.sin(a)*h*(1-(1-k)*.62)],[Math.cos(a)*h+(1-k)*w*.65,-Math.sin(a)*h]],cx=ps.reduce((s,q)=>s+q[0],0)/4,cy=ps.reduce((s,q)=>s+q[1],0)/4,P=ps.map(q=>[150+q[0]-cx,176+q[1]-cy]);
  const es=new Set(TAMBIEN[tipo]);
  let c=linea(P,C.P,4,C.Ps);
  // Señales de lo que comparte la figura: lados paralelos, iguales y ángulos rectos.
  const medio=(i,j)=>punto2(P[i],P[j],.5),dirs=(i,j)=>{const d=[P[j][0]-P[i][0],P[j][1]-P[i][1]],L=Math.hypot(...d);return [d[0]/L,d[1]/L]};
  const raya=(i,j,n)=>{const m=medio(i,j),d=dirs(i,j);return veces(n,q=>{const s=(q-(n-1)/2)*6,x=m[0]+d[0]*s,y=m[1]+d[1]*s;return linea([[x-d[1]*8,y+d[0]*8],[x+d[1]*8,y-d[0]*8]],C.grafito,2.6)}).join('')};
  if(tipo===0||tipo===2)c+=raya(0,1,1)+raya(1,2,1)+raya(2,3,1)+raya(3,0,1);else if(k>.999)c+=raya(0,1,2)+raya(2,3,2)+raya(1,2,1)+raya(3,0,1);
  if(tipo<2)c+=P.map((q,i)=>{const u=dirs(i,(i+1)%4),v=dirs(i,(i+3)%4),s=15;return linea([[q[0]+u[0]*s,q[1]+u[1]*s],[q[0]+(u[0]+v[0])*s,q[1]+(u[1]+v[1])*s],[q[0]+v[0]*s,q[1]+v[1]*s]],C.grafito,2.4)}).join('');
  c+=fuerte(150,306,TIPO[tipo],C.Pt,20);
  c+=FL.map(([i,j])=>{const on=es.has(i)&&es.has(j);return va(LUG[i],LUG[j],{T:on?'X':'N',g:on?3.6:2.2,ra:24,rb:24,o:on?1:.5})}).join('');
  c+=TIPO.map((n,i)=>{const on=es.has(i),q=i===tipo,w=n.length*8.6+22;return rect(LUG[i][0]-w/2,LUG[i][1]-16,w,32,q?C.Ps:on?C.Xs:C.caja,q?C.P:on?C.X:C.linea,q?2.6:1.6,16)+texto(LUG[i][0],LUG[i][1]+5.5,n,q?C.Pt:on?C.Xt:C.suave,16,'middle',on?'font-weight="620"':'')}).join('');
  return [lamina('',c,{w:610,h:340,desc:'Un cuadrilátero que cambia de forma y el diagrama de sus tipos'})];
 },
 lee(S){const t=tipoDe(S);return `Es un <b>${TIPO[t]}</b>${TAMBIEN[t].length>1?`, y siguiendo flechas también es ${TAMBIEN[t].slice(1).map(i=>TIPO[i]).join(', ').replace(/, ([^,]*)$/,' y $1')}`:'. Es el nombre más general, así que de ahí no sale ninguna flecha'}.`},
 meta:S=>tipoDe(S)===0
});
const cifraG=v=>Math.round(v)+'°';

return {familia,simetrias,divisoresDe,cuadrilateros};
})();
const m_escenas_igualdad_js=(()=>{
// Capítulo 3. Reglas claras: medir, cuantificar y decir que dos cosas son iguales para algo.
const {C,lamina,texto,fuerte,romana,mat,rect,punto,linea,trazo,op,fase,pulso,mezcla,punto2,cual,entre,barra,elige,veces,junta,n2,rotulo,cifra,juicio,camino,sobre,tramo}=m_dibujo_js;
const {va,vuelve,enGrados,ronda,cuadros,persona,porCamino}=m_flechas_js;
const {escena}=m_guion_js;
const {corazon,mod}=m_escenas_comun_js;

// ---------- 3.1 Dos maneras de medir ----------
const A=[1,1],B=[7,4],taxi=(p,q)=>Math.abs(p[0]-q[0])+Math.abs(p[1]-q[1]),ave=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
const cuadra=(x,y)=>[44+x*42,292-y*42];
// Un camino por calles que dobla en la columna q.
const calles=(p,q,k)=>{const m=mezcla(p[0],q[0],k);return [p,[m,p[1]],[m,q[1]],q].map(v=>cuadra(...v))};
const distancias=escena({
 tam:[620,330],
 controles:[barra('cx','Parada C, a lo ancho',0,8,1,'P'),barra('cy','Parada C, a lo alto',0,5,1,'P')],
 inicio:{cx:3,cy:5,u:0,v:0,k:1,p:0},libre:{u:1,v:1,k:1,p:1},ajuste:{cx:3,cy:5,u:1,v:1,k:1,p:1},
 pasos:[{ms:1300,a:{u:1}},{ms:1500,a:{v:1}},{ms:2600,a:{k:u=>.5+.5*Math.cos(u*2*Math.PI)}},{ms:1500,a:{p:1}},{ms:1900,a:{cx:4,cy:3}}],
 asas:[{nombre:'Parada C',tipo:'P',donde:s=>s.p>.5?cuadra(s.cx,s.cy):null,pon:(s,x,y)=>({cx:entre((x-44)/42,0,8),cy:entre((292-y)/42,0,5)}),tecla:(s,dx,dy)=>({cx:entre(s.cx+dx,0,8),cy:entre(s.cy+dy,0,5)})}],
 dibuja({cx,cy,u,v,k,p}){
  const D=[cx,cy],a=cuadra(...A),b=cuadra(...B),d=cuadra(cx,cy);
  let c=rect(26,64,372,246,C.niebla,'none',0,12)+junta(9,i=>linea([cuadra(i,0),cuadra(i,5)],C.caja,8))+junta(6,j=>linea([cuadra(0,j),cuadra(8,j)],C.caja,8));
  const trozo=(ps,T,f,o=1,g=5)=>f<=0?'':op(o,linea(tramo(camino(ps,9),0,f),C[T],g));
  c+=trozo(calles(A,B,k),'S',v,1-p*.78)+trozo([a,b],'X',u,1-p*.78);
  c+=op(p,trozo(calles(A,D,1),'S',1)+trozo(calles(D,B,1),'S',1)+trozo([a,d],'X',1)+trozo([d,b],'X',1));
  c+=[[a,'A','N'],[b,'B','N']].map(([q,n])=>punto(q[0],q[1],14,C.tinta,C.lamina,2.5)+romana(q[0],q[1]+5.5,n,C.papel,16)).join('')+op(p,punto(d[0],d[1],14,C.P,C.lamina,2.5)+romana(d[0],d[1]+5.5,'C','#1f1838',16));
  // Las cuentas a la derecha: directo contra pasando por C.
  const x=424,esc=11.4,mide=(y,T,quien,f,directo,l1,l2)=>op(f,fuerte(x,y,quien,C[T+'t'],16,'start')+rect(x,y+9,directo*esc,14,C[T],'none',0,4)+texto(x+directo*esc+7,y+21,cifra(directo,1),C[T+'t'],15,'start','font-weight="620"')
   +op(p,rect(x,y+29,l1*esc-1.5,14,C[T+'s'],C[T],1.6,4)+rect(x+l1*esc+1.5,y+29,l2*esc-1.5,14,C[T+'s'],C[T],1.6,4)+texto(x+(l1+l2)*esc+7,y+41,cifra(l1+l2,1),C[T+'t'],15,'start','font-weight="620"')));
  c+=mide(112,'X','En línea recta',u,ave(A,B),ave(A,D),ave(D,B))+mide(206,'S','Por las calles',v,taxi(A,B),taxi(A,D),taxi(D,B));
  c+=op(p,texto(x,284,'arriba, directo de A a B',C.grafito,14,'start')+texto(x,302,'abajo, pasando por C',C.grafito,14,'start'));
  return [lamina('',c,{w:620,h:330,desc:'Una ciudad cuadriculada con dos maneras de medir'})];
 },
 lee({cx,cy,p}){if(p<.5)return `De A a B hay <b>${cifra(ave(A,B),1)}</b> cuadras en línea recta y <b>${taxi(A,B)}</b> por las calles.`;const D=[Math.round(cx),Math.round(cy)],t=taxi(A,D)+taxi(D,B)-taxi(A,B),v=ave(A,D)+ave(D,B)-ave(A,B);return `Pasar por C alarga ${v<.005?'<b>0</b>':'<b>'+cifra(v,2)+'</b>'} el vuelo en línea recta y <b>${t}</b> el camino por las calles. ${v<.005?'C está en el tramo recto de A a B.':t===0?'Para el taxi, C queda de paso.':'Para los dos es una desviación.'}`},
 meta:({cx,cy})=>{const D=[Math.round(cx),Math.round(cy)];return taxi(A,D)+taxi(D,B)===taxi(A,B)&&ave(A,D)+ave(D,B)>taxi(A,B)-.01}
});

// ---------- 3.2 Para todo y existe ----------
const QUIEN=['Sol','Luna','Beto','Caro'],PAN=['concha','oreja','cuerno','dona'];
const M0=[1,0,1,0, 0,0,0,0, 0,1,1,0, 0,0,1,1],fila=(m,i)=>[0,1,2,3].map(j=>m[4*i+j]>.5),col=(m,j)=>[0,1,2,3].map(i=>m[4*i+j]>.5);
const frases=m=>[[0,1,2,3].every(i=>fila(m,i).some(Boolean)),[0,1,2,3].some(j=>col(m,j).every(Boolean)),[0,1,2,3].some(i=>fila(m,i).every(Boolean))];
const FRASE=['A cada quien le gusta algún pan','Hay un pan que les gusta a todos','Hay alguien a quien le gustan todos'],SIMB=['∀x\u00a0∃y\u00a0\u00a0(x→y)','∃y\u00a0∀x\u00a0\u00a0(x→y)','∃x\u00a0∀y\u00a0\u00a0(x→y)'];
const cuantores=escena({
 tam:[680,330],
 controles:[],sueltos:['m'],
 inicio:{m:M0,f:[0,0,0]},libre:{f:[0,0,0]},ajuste:{m:M0,f:[0,0,0]},
 pasos:[{ms:900,a:{f:[0,0,0]}},{ms:1500,a:{f:[1,0,0]}},{ms:1600,a:{m:[1,0,1,0, 0,0,1,0, 0,1,1,0, 0,0,1,1]}},{ms:1500,a:{f:[0,1,0]}},{ms:1700,a:{m:[1,1,1,1, 0,0,1,0, 0,1,0,0, 0,0,1,1],f:[0,0,1]}}],
 zonas:({m})=>veces(16,k=>({x:80+(k%4)*66,y:74+Math.floor(k/4)*52,w:66,h:52,nombre:`${QUIEN[Math.floor(k/4)]} y ${PAN[k%4]}: ${m[k]>.5?'le gusta':'no le gusta'}. Cambiar`,puesta:m[k]>.5,parche:{m:m.map((v,i)=>i===k?(v>.5?0:1):v)},ms:240})),
 dibuja({m,f}){
  const x0=80,y0=74,l=52,a=66,F=frases(m);
  let c=PAN.map((p,j)=>texto(x0+j*a+a/2,y0-12,p,C.grafito,15)).join('')+QUIEN.map((q,i)=>texto(x0-12,y0+i*l+l/2+6,q,C.tinta,17,'end','font-weight="600"')).join('');
  c+=junta(16,k=>rect(x0+(k%4)*a+2,y0+Math.floor(k/4)*l+2,a-4,l-4,C.caja,C.linea,1.4,8));
  c+=m.map((v,k)=>corazon(x0+(k%4)*a+a/2,y0+Math.floor(k/4)*l+l/2-1,1.35*Math.max(.01,v),C.X,v)).join('');
  // Se busca por renglones o por columnas.
  c+=op(f[0],veces(4,i=>{const ok=fila(m,i).some(Boolean);return rect(x0-2,y0+i*l+1,4*a+4,l-2,'none',ok?C.S:C.Q,2.6,9)}).join(''));
  c+=op(f[1],veces(4,j=>{const ok=col(m,j).every(Boolean);return ok?rect(x0+j*a+1,y0-3,a-2,4*l+6,'none',C.S,3.4,9):''}).join('')||'');
  c+=op(f[2],veces(4,i=>{const ok=fila(m,i).every(Boolean);return ok?rect(x0-2,y0+i*l+1,4*a+4,l-2,'none',C.S,3.4,9):''}).join('')||'');
  const X=384;
  c+=FRASE.map((s,i)=>{const y=92+i*78;return op(f[i],rect(X-12,y-28,314,62,C.Ps,'none',0,10))+juicio(X+4,y-5,F[i]?1:0,s,{t:15.5})+mat(X+24,y+23,SIMB[i],{t:20,ancla:'start',color:C.grafito})}).join('');
  c+=texto(x0+2*a,y0+4*l+30,'pulsa una casilla para cambiar un gusto',C.suave,14);
  return [lamina('',c,{w:680,h:330,desc:'Una tabla de quién come qué pan y tres frases que pueden ser ciertas o falsas'})];
 },
 lee({m}){const F=frases(m),s=[0,1,2,3].filter(i=>!fila(m,i).some(Boolean)).map(i=>QUIEN[i]);return F[1]?'Si un mismo pan les gusta a todos, entonces a cada quien le gusta alguno. <b>De la segunda frase se sigue la primera.</b>':F[0]?'A cada quien le gusta algo, pero no hay un pan que sirva para todos. <b>El orden de ∀ y ∃ importa.</b>':`La primera frase falla por ${s.join(' y ')}, a quien no le gusta ninguno.`},
 meta:({m})=>{const F=frases(m);return F[2]&&!F[0]}
});

// ---------- 3.3 Relaciones de equivalencia ----------
const E0=[1,1,0,0, 0,1,0,0, 0,0,0,1, 0,0,1,0],LETRAS=['a','b','c','d'],POS=[[92,96],[92,236],[236,96],[236,236]];
const R=(r,i,j)=>r[4*i+j]>.5,todos=f=>[0,1,2,3].every(f);
const props=r=>[todos(i=>R(r,i,i)),todos(i=>todos(j=>!R(r,i,j)||R(r,j,i))),todos(i=>todos(j=>todos(k=>!(R(r,i,j)&&R(r,j,k))||R(r,i,k))))];
const clases=r=>{const v=[];for(let i=0;i<4;i++){const k=v.findIndex(c=>R(r,c[0],i));k<0?v.push([i]):v[k].push(i)}return v};
const equivalencia=escena({
 tam:[640,340],
 controles:[],sueltos:['r'],
 inicio:{r:E0,ver:[0,0,0],isla:0},libre:{ver:[0,0,0],isla:1},ajuste:{r:E0,ver:[0,0,0],isla:1},
 pasos:[{ms:900,a:{isla:0}},{ms:1600,a:{r:[1,1,0,0, 0,1,0,0, 0,0,1,1, 0,0,1,1],ver:[1,0,0]}},{ms:1600,a:{r:[1,1,0,0, 1,1,0,0, 0,0,1,1, 0,0,1,1],ver:[0,1,0]}},{ms:1600,a:{r:[1,1,1,0, 1,1,0,0, 1,0,1,0, 0,0,0,1],ver:[0,0,1]}},{ms:1600,a:{r:[1,1,1,0, 1,1,1,0, 1,1,1,0, 0,0,0,1]}},{ms:1400,a:{isla:1,ver:[0,0,0]}}],
 zonas:({r})=>veces(16,k=>({x:392+(k%4)*36,y:74+Math.floor(k/4)*36,w:36,h:36,nombre:`Flecha de ${LETRAS[Math.floor(k/4)]} hacia ${LETRAS[k%4]}: ${r[k]>.5?'sí':'no'}. Cambiar`,puesta:r[k]>.5,parche:{r:r.map((v,i)=>i===k?(v>.5?0:1):v)},ms:260})),
 dibuja({r,ver,isla}){
  const P=props(r),eq=P.every(Boolean),K=clases(r),T=['X','S','T','P'];
  let c='';
  if(eq)c+=op(isla,K.map((v,q)=>{const ps=v.map(i=>POS[i]),g=94;return ps.length===1?punto(...ps[0],50,C[T[q]+'s']):linea(ps.length===2?ps:ps.length===4?[ps[0],ps[1],ps[3],ps[2]]:ps,C[T[q]+'s'],g,ps.length>2?C[T[q]+'s']:'none')}).join(''));
  const de=i=>eq?K.findIndex(v=>v.includes(i)):-1,ANG=[150,210,30,330];
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){const w=r[4*i+j];if(w<.01)continue;const t=eq&&isla>.5?T[de(i)]:'N';
   c+=i===j?vuelve(POS[i],ANG[i],{T:t,r:17,R:19,o:w,g:2.6,cabeza:10}):va(POS[i],POS[j],{T:t,c:R(r,j,i)?-9:0,ra:21,rb:22,o:w,g:2.6,cabeza:11})}
  // Lo que falta para cada propiedad, en naranja punteado.
  const falta=(i,j,o)=>i===j?vuelve(POS[i],ANG[i],{T:'Q',r:17,R:19,o,g:2.4,guion:true,cabeza:10}):va(POS[i],POS[j],{T:'Q',c:-9,ra:21,rb:22,o,g:2.4,guion:true,cabeza:11});
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){if(r[4*i+j]>.4)continue;let o=0;if(i===j)o=ver[0];if(R(r,j,i))o=Math.max(o,ver[1]);if([0,1,2,3].some(k=>k!==i&&k!==j&&R(r,i,k)&&R(r,k,j)))o=Math.max(o,ver[2]);c+=falta(i,j,o)}
  c+=POS.map((p,i)=>punto(...p,18,C.caja,eq&&isla>.5?C[T[de(i)]]:C.suave,2.2)+mat(p[0],p[1]+7,LETRAS[i],{t:23})).join('');
  const x0=392,y0=74,l=36;
  c+=LETRAS.map((n,i)=>mat(x0+i*l+l/2,y0-9,n,{t:19,color:C.grafito})+mat(x0-15,y0+i*l+l/2+6,n,{t:19,color:C.grafito})).join('');
  c+=cuadros(x0,y0,l,4,4,(i,j)=>({f:C.caja,s:C.linea}),{sep:3,r:6})+r.map((v,k)=>{const i=Math.floor(k/4),t=eq&&isla>.5?T[de(i)]:'N';return op(v,rect(x0+(k%4)*l+1.5,y0+i*l+1.5,l-3,l-3,C[t],'none',0,6))}).join('');
  c+=['Reflexiva','Simétrica','Transitiva'].map((s,i)=>juicio(392,250+i*29,P[i]?1:0,s,{t:16.5})).join('');
  return [lamina('',c,{w:640,h:340,desc:'Cuatro puntos con flechas entre ellos y la tabla de la relación'})];
 },
 lee({r}){const P=props(r),K=clases(r);return P.every(Boolean)?`Se cumplen las tres reglas. La relación parte a los cuatro en <b>${K.length===1?'una clase':K.length+' clases'}</b>: ${K.map(v=>'{'+v.map(i=>LETRAS[i]).join(', ')+'}').join(', ')}.`:`Todavía no es de equivalencia. Le falta ser ${['reflexiva','simétrica','transitiva'].filter((_,i)=>!P[i]).join(', ').replace(/, ([^,]*)$/,' y $1')}.`},
 meta:({r})=>props(r).every(Boolean)&&clases(r).length===3
});

// ---------- 3.4 Enrollar la recta ----------
const CLASE=['X','P','S','T','Y','Q','H','N','V','O','M','Z'];
const enrolla=escena({
 tam:[600,350],
 controles:[barra('e','Enrollar',0,1,.05,'N',v=>Math.round(v*100)+' %'),barra('n','Vuelta de n',3,12,1,'N'),barra('a','a',0,20,1,'N'),barra('b','b',0,20,1,'N')],
 inicio:{e:0,n:12,a:1,b:13},ajuste:{e:1,n:12,a:4,b:19},
 pasos:[{ms:900,a:{e:0}},{ms:3000,a:{e:1}},{ms:900,a:{b:13}},{ms:2600,a:{n:()=>5,a:()=>4,b:()=>14,e:u=>u}},{ms:2600,a:{n:()=>7,a:()=>3,b:()=>9,e:u=>u}}],
 dibuja({e,n,a,b}){
  n=Math.round(n);const A=Math.round(a),B=Math.round(b),N=21,o=[300,178],paso=n<5?6.2:Math.max(4.2,26/n),bola=mezcla(12.5,Math.min(12.5,paso*n/2-.4),e);
  const lugar=k=>{const L=[30+k*27,178],g=90-360*k/n,r=(n<5?42:56)+k*paso,Q=enGrados(...o,r,g);return punto2(L,Q,e)};
  const fino=veces(141,i=>lugar(i/140*(N-1)));
  let c=op(fase(e,.7,1),veces(n,k=>linea([enGrados(...o,44,90-360*k/n),enGrados(...o,166,90-360*k/n)],C[CLASE[k]+'s'],13)).join(''));
  c+=linea(fino,C.suave,2);
  const juntos=mod(A-B,n)===0&&A!==B;
  if(A!==B)c+=op(fase(e,.85,1)*(juntos?1:.35),va(lugar(A),lugar(B),{T:juntos?'X':'N',ra:18,rb:19,g:3.4,guion:!juntos}));
  c+=junta(N,k=>{const p=lugar(k),T=CLASE[mod(k,n)],es=k===A||k===B;return (es?punto(...p,bola+5,'none',C.tinta,3.4):'')+punto(...p,bola,C[T+'s'],C[T],1.8)+mat(p[0],p[1]+bola*.4,String(k),{t:bola*1.16,color:C[T+'t']})});
  return [lamina('',c,{w:600,h:350,desc:'La recta de los enteros se enrolla en un reloj de '+n})];
 },
 lee({n,a,b}){n=Math.round(n);const A=Math.round(a),B=Math.round(b),d=B-A,q=mod(d,n);return A===B?`a y b son el mismo número, así que están juntos en cualquier reloj.`:`La diferencia es ${d<0?'−'+-d:d}. ${q===0?`Es múltiplo de ${n}, así que <b>${A} ≡ ${B} (mod ${n})</b>.`:`No es múltiplo de ${n}, así que ${A} y ${B} caen en rayos distintos.`}`},
 meta:({n,a,b})=>Math.round(a)===4&&Math.round(b)===19&&15%Math.round(n)===0
});

return {distancias,cuantores,props,equivalencia,enrolla};
})();
const m_escenas_categoria_js=(()=>{
// Capítulo 4. La definición: datos, estructura y propiedades.
const {C,lamina,texto,fuerte,mat,rect,punto,linea,op,fase,pulso,mezcla,punto2,cual,entre,barra,elige,veces,junta,n2,rotulo,cifra,juicio,uno,si,no,ficha,sobre,v}=m_dibujo_js;
const {va,vuelve,obj,via,enGrados}=m_flechas_js;
const {escena}=m_guion_js;

// ---------- 4.1 Objetos y flechas ----------
const OB=['a','b','c','d'],LUG=[[96,110],[330,84],[384,262],[130,276]];
// [de, a, nombre, panza, ángulo si es lazo]
const FLE=[[0,1,'f',26],[0,1,'g',-6],[0,1,'h',-38],[1,2,'k',-14],[2,1,'r',-24],[2,3,'s',0],[0,3,'t',18],[3,3,'u',0,225],[2,0,'v',12]];
const entreDos=(i,j)=>FLE.filter(f=>f[0]===i&&f[1]===j);
const datos=escena({
 tam:[620,350],
 controles:[elige('x','Salen de',OB,'P'),elige('y','Llegan a',OB,'P')],
 inicio:{o:0,t:0,x:[1,0,0,0],y:[0,1,0,0],h:0},libre:{o:1,t:1,h:1},cartel:2,
 pasos:[{ms:1200,a:{o:1}},{ms:2200,a:{t:1}},{ms:1300,a:{h:1}},{ms:1500,a:{x:[0,1,0,0],y:[1,0,0,0]}},{ms:1500,a:{x:[0,0,0,1],y:[0,0,0,1]}}],
 dibuja({o,t,x,y,h}){
  const i=cual(x),j=cual(y),suyas=entreDos(i,j);
  let c=FLE.map((f,k)=>{const u=fase(t,k/12,k/12+.28),es=f[0]===i&&f[1]===j,T=h>.5&&es?'X':'N',oo=es?1:mezcla(1,.38,h),q={T,n:f[2],u:u||0,o:oo,g:es&&h>.5?3.8:2.7};return f[4]!==undefined?vuelve(LUG[f[0]],f[4],{...q,r:25,R:21}):va(LUG[f[0]],LUG[f[1]],{...q,c:f[3],lado:f[3]>=0?1:-1,ra:23,rb:24})}).join('');
  c+=LUG.map((p,k)=>obj(p,OB[k],{o:fase(o,k/6,k/6+.4),r:19,t:25,T:h>.5&&(k===i||k===j)?'P':'',brillo:h*(k===i||k===j?.8:0)})).join('');
  const X=438;
  c+=op(h,rect(X-14,70,186,210,C.caja,C.linea,1.6,14)+mat(X+79,106,`𝒞([O:${OB[i]}], [O:${OB[j]}])`,{t:27})+(suyas.length?suyas.map((f,k)=>mat(X+79,150+k*36,`[X:${f[2]}] : [O:${OB[i]}] → [O:${OB[j]}]`,{t:23})).join(''):texto(X+79,166,'no hay ninguna',C.suave,16))+texto(X+79,264,suyas.length===1?'una flecha':suyas.length?suyas.length+' flechas':'conjunto vacío',C.grafito,15));
  return [lamina('',c,{w:620,h:350,desc:'Cuatro objetos y nueve flechas'})];
 },
 lee({x,y}){const i=cual(x),j=cual(y),n=entreDos(i,j).length,m=entreDos(j,i).length;return `De ${v(OB[i])} a ${v(OB[j])} hay <b>${n===0?'ninguna flecha dibujada':n===1?'una flecha':n+' flechas'}</b>${i===j?'. Una flecha puede salir y llegar al mismo objeto.':`. De regreso, de ${v(OB[j])} a ${v(OB[i])}, hay ${m===0?'ninguna':m===1?'una':m}.`}`},
 meta:({x,y})=>{const i=cual(x),j=cual(y);return i!==j&&entreDos(i,j).length===1&&entreDos(j,i).length===1}
});

// ---------- 4.2 Identidades y composición ----------
// Cada letra conserva su color, sea la primera o la segunda que se escoge. La compuesta pasa del color de una al de la otra.
const N2=['f','g','h','r'],T2=['X','Y','H','H'],DE=[0,1,2,2],AL=[1,2,3,1],P2=[[70,136],[220,136],[370,136],[520,136]],PAN2=[0,24,0,24];
const COMP={'0,1':['a','c'],'1,2':['b','d'],'1,3':['b','b'],'3,1':['c','c']};
const estructura=escena({
 tam:[590,280],
 controles:[elige('f','Primero',N2,'P'),elige('g','Después',N2,'P')],
 inicio:{i:0,f:uno(0,4),g:uno(1,4),s:0,t:0},libre:{i:1,s:1,t:1},cartel:2,
 accion:{nombre:'Componer otra vez',clave:'t',de:0,hasta:1,ms:2200},
 pasos:[{ms:1500,a:{i:1}},{ms:1200,a:{s:1}},{ms:2400,a:{t:1}},{ms:1700,a:{f:()=>uno(1,4),g:()=>uno(0,4),t:()=>1,s:u=>u}},{ms:2400,a:{f:()=>uno(1,4),g:()=>uno(3,4),t:u=>u}}],
 dibuja({i,f,g,s,t}){
  const a=cual(f),b=cual(g),embona=AL[a]===DE[b],qt={ra:24,rb:25,t:25};
  let c=P2.map((p,k)=>vuelve(p,k===0?120:k===3?60:90,{T:'I',n:s>.5?'':`1_${OB[k]}`,r:20,R:21,u:i||0,g:2.6,cabeza:11,t:21,o:1-s*.6})).join('');
  c+=N2.map((n,k)=>{const on=k===a||k===b,w=on?T2[k]:'N';return va(P2[DE[k]],P2[AL[k]],{...qt,T:s>.4?w:'N',n,c:PAN2[k],g:on&&s>.4?4.2:2.8,o:on?1:mezcla(1,.42,s),lado:1,sep:16})}).join('');
  c+=P2.map((p,k)=>obj(p,OB[k],{r:19,t:25})).join('');
  if(embona){
   const A=P2[DE[a]],B=P2[AL[a]],Z=P2[AL[b]],u=fase(t,.55,1),nom=`[${T2[b]}:${N2[b]}]∘[${T2[a]}:${N2[a]}]`,TC=T2[a]===T2[b]?T2[a]:T2[a]+T2[b];
   c+=op(s,A===Z?vuelve(A,270,{T:TC,r:34,R:22,u,g:4.4}):va(A,Z,{T:TC,c:-96,...qt,u,g:4.4}));
   const V=t<.3?[via(A,B,{c:PAN2[a],ra:24,rb:25}),t/.3]:t<.6?[via(B,Z,{c:PAN2[b],ra:24,rb:25}),(t-.3)/.3]:null;
   if(V&&t>0){const [x,y]=sobre(V[0],V[1]);c+=punto(x,y,8,C.P,C.lamina,2.4)}
   c+=op(s*fase(t,.8,1),mat(295,262,`${nom} : [O:${OB[DE[a]]}] → [O:${OB[AL[b]]}]`,{t:26}));
  }else c+=op(s,no(136,252,12)+texto(158,258,`${N2[a]} llega a ${OB[AL[a]]} y ${N2[b]} sale de ${OB[DE[b]]}. No embonan.`,C.Qt,17,'start','font-weight="600"'));
  return [lamina('',c,{w:590,h:280,desc:'Cuatro objetos en fila con flechas entre vecinos'})];
 },
 lee({f,g}){const a=cual(f),b=cual(g),al=AL[b]===DE[a];return AL[a]===DE[b]?`${v(N2[a])} termina donde ${v(N2[b])} empieza, así que existe <b>${v(N2[b]+' ∘ '+N2[a])}</b>. ${a===b?'':al?`También existe ${v(N2[a]+' ∘ '+N2[b])}, pero es otra flecha.`:`En cambio, ${v(N2[a]+' ∘ '+N2[b])} no tiene sentido.`}`:`No hay compuesta. Para componer, la punta de la primera debe tocar la cola de la segunda.`},
 meta:({f,g})=>{const a=cual(f),b=cual(g);return a!==b&&AL[a]===DE[b]&&AL[b]===DE[a]}
});

// ---------- 4.3 Unidad y asociatividad ----------
const FUN=[['+ 3',x=>x+3],['× 2',x=>2*x],['× (−1)',x=>-x]];
const propiedades=escena({
 tam:[640,350],
 controles:[barra('x','Número',-5,6,1,'P'),elige('f','f',FUN.map(q=>q[0]),'X'),elige('g','g',FUN.map(q=>q[0]),'Y')],
 inicio:{x:2,f:[1,0,0],g:[0,1,0],t:0,m:0,n:0,i:0},libre:{t:3,m:1,n:1,i:0},
 pasos:[{ms:2000,a:{t:3}},{ms:1500,a:{m:1}},{ms:1500,a:{n:1}},{ms:1700,a:{i:1}},{ms:1600,a:{i:0,x:-4}}],
 dibuja({x,f,g,t,m,n,i}){
  const X=Math.round(x),F=FUN[cual(f)],G=FUN[cual(g)],H=['− 1',q=>q-1],w=[X,F[1](X)];w.push(G[1](w[1]));w.push(H[1](w[2]));
  const y=190,P=[[88,y],[249,y],[410,y],[571,y]],q={ra:24,rb:25,t:24,g:3.6};
  let c=va(P[0],P[1],{...q,T:'X',n:'f'})+va(P[1],P[2],{...q,T:'Y',n:'g'})+va(P[2],P[3],{...q,T:'H',n:'h'});
  c+=[F[0],G[0],H[0]].map((s,k)=>texto((P[k][0]+P[k+1][0])/2,y+24,s,C[['Xt','Yt','Ht'][k]],15)).join('');
  c+=va(P[0],P[2],{...q,T:'XY',c:70,u:m,n:'[Y:g]∘[X:f]',sep:16,t:21})+va(P[0],P[3],{...q,T:'XH',c:126,u:fase(m,.5,1),n:'[H:h]∘([Y:g]∘[X:f])',sep:18,t:22,g:4.4});
  c+=va(P[1],P[3],{...q,T:'YH',c:-46,u:n,n:'[H:h]∘[Y:g]',sep:17,lado:-1,t:21})+va(P[0],P[3],{...q,T:'XH',c:-104,u:fase(n,.5,1),n:'([H:h]∘[Y:g])∘[X:f]',sep:20,lado:-1,t:22,g:4.4});
  c+=op(i,vuelve(P[0],180,{T:'I',n:'1_a',r:20,R:21,g:3,t:20})+vuelve(P[1],270,{T:'I',n:'1_b',r:19,R:21,g:3,t:20}));
  const k=Math.min(3,Math.floor(t+1e-6));
  c+=P.map((p,j)=>obj(p,OB[j],{r:18,t:24})+op(fase(t,j-.25,j),(()=>{const l=Math.max(34,String(w[j]).length*11+20);return rect(p[0]-l/2,p[1]-49,l,25,C.Ps,C.P,1.6,12.5)+fuerte(p[0],p[1]-31,cifra(w[j]),C.Pt,17)})())).join('');
  if(t>0&&t<3){const e=t-k,s=via(P[k],P[k+1],{ra:24,rb:25}),[a,b]=sobre(s,e);c+=ficha(a,b,cifra(w[k]),'P',{t:15})}
  return [lamina('',c,{w:640,h:350,desc:'Tres flechas seguidas y las dos maneras de agruparlas'})];
 },
 lee({x,f,g}){const X=Math.round(x),F=FUN[cual(f)],G=FUN[cual(g)],r=G[1](F[1](X)),s=F[1](G[1](X)),sig=[-3,0,1,5].every(q=>G[1](F[1](q))===F[1](G[1](q)));return `Con cualquier paréntesis, ${cifra(X)} termina en <b>${cifra(r-1)}</b>. ${F===G?`Aquí ${v('f')} y ${v('g')} son la misma.`:sig?`Y además ${v('g ∘ f = f ∘ g')}, con cualquier número.`:`Pero el orden sí cuenta: ${v('g ∘ f')} da ${cifra(r)} y ${v('f ∘ g')} da ${cifra(s)}${r===s?', que coinciden solo por casualidad':''}.`}`},
 meta:({f,g})=>{const a=cual(f),b=cual(g);return a!==b&&[-3,0,1,5].every(v=>FUN[b][1](FUN[a][1](v))===FUN[a][1](FUN[b][1](v)))}
});

// ---------- 4.4 ¿Es una categoría? ----------
const EXTRA=[[0,2],[1,3],[0,3],[2,0]],PC=[[90,250],[90,96],[290,96],[290,250]],BASE4=[[0,1],[1,2],[2,3]];
const PZ=[-22,22,0,-22];
const faltan=q=>{const E=[...BASE4,...EXTRA.filter((_,i)=>q[i]>.5)],hay=(a,b)=>a===b||E.some(e=>e[0]===a&&e[1]===b),v=new Map();for(const [a,b] of E)for(const [c,d] of E)if(b===c&&!hay(a,d))v.set(a+','+d,[a,d,b]);return [...v.values()]};
const detective=escena({
 tam:[620,340],
 controles:[],sueltos:['q'],
 inicio:{q:[0,0,0,0],i:0,ver:0},libre:{i:1,ver:1},ajuste:{q:[0,0,0,0],i:1,ver:1},
 pasos:[{ms:1200,a:{i:1}},{ms:1300,a:{ver:1}},{ms:1500,a:{q:[1,0,0,0]}},{ms:1500,a:{q:[1,1,0,0]}},{ms:1500,a:{q:[1,1,1,0]}},{ms:1600,a:{q:[1,1,1,1]}}],
 zonas:({q})=>EXTRA.map(([a,b],k)=>({x:404,y:82+k*44,w:184,h:38,nombre:`Flecha de ${OB[a]} a ${OB[b]}: ${q[k]>.5?'puesta':'quitada'}`,puesta:q[k]>.5,parche:{q:q.map((v,i)=>i===k?(v>.5?0:1):v)},ms:300})),
 dibuja({q,i,ver}){
  const F=faltan(q),Q={ra:22,rb:23,t:22};
  let c=PC.map((p,k)=>vuelve(p,[215,145,35,325][k],{T:'I',r:18,R:20,u:i,g:2.6,cabeza:11})).join('');
  c+=BASE4.map(([a,b],k)=>va(PC[a],PC[b],{...Q,T:'XYH'[k],n:'fgh'[k],g:3.4,lado:k===0?-1:1})).join('');
  const cu={'0,2':-14,'1,3':14,'0,3':0,'2,0':-14};
  c+=EXTRA.map(([a,b],k)=>va(PC[a],PC[b],{...Q,T:['XY','YH','XH','X'][k],c:cu[a+','+b],u:q[k],g:3.4})).join('');
  const cr={'0,2':-14,'1,3':14,'0,3':0,'2,0':-14,'1,0':-26,'2,1':-26,'3,0':-26,'3,1':-14,'3,2':-26};
  c+=op(ver,F.map(([a,b])=>va(PC[a],PC[b],{...Q,T:'Q',c:cr[a+','+b]??20,guion:true,g:2.6})).join(''));
  c+=PC.map((p,k)=>obj(p,OB[k],{r:18,t:24})).join('');
  c+=fuerte(496,62,'Agrega flechas',C.tinta,16.5)+EXTRA.map(([a,b],k)=>{const y=82+k*44,on=q[k];return rect(404,y,184,38,on>.5?C.Rs:C.caja,on>.5?C.R:C.suave,on>.5?2.4:1.5,10)+mat(496,y+26,`${OB[a]} → ${OB[b]}`,{t:22,color:on>.5?C.Rt:C.grafito})}).join('');
  c+=op(ver,juicio(414,290,F.length?0:1,F.length?(F.length===1?'Falta una compuesta':`Faltan ${F.length} compuestas`):'Ya es una categoría',{t:16.5}));
  return [lamina('',c,{w:620,h:340,desc:'Un cuadrado de objetos al que le faltan flechas compuestas'})];
 },
 lee({q}){const F=faltan(q);if(!F.length)return 'Cada par de flechas que embona tiene su compuesta. <b>Es una categoría</b> con cuatro objetos y diez flechas, contando identidades.';const [a,b,m]=F[0];return `Se puede ir de ${v(OB[a])} a ${v(OB[m])} y de ${v(OB[m])} a ${v(OB[b])}, pero no hay flecha <b>${v(OB[a]+' → '+OB[b])}</b>.${q[3]>.5?` Con ${v('c → a')} también hacen falta ${v('b → a')} y ${v('c → b')}, que no están en los botones.`:''}`},
 meta:({q})=>!faltan(q).length
});

// ---------- 4.5 Un cuadrado que conmuta ----------
const conmuta=escena({
 tam:[600,340],
 controles:[barra('x','Número',-3,8,1,'P'),barra('a','Arriba suma',1,6,1,'X'),barra('m','De lado multiplica',2,4,1,'H'),barra('c','Abajo suma',1,20,1,'Y')],
 inicio:{x:2,a:3,m:2,c:5,t:0,s:0},libre:{t:1,s:1},ajuste:{x:2,a:3,m:2,c:5,t:1,s:1},
 pasos:[{ms:900,a:{t:0}},{ms:2200,a:{t:1}},{ms:2200,a:{s:1}},{ms:1800,a:{c:6}},{ms:2400,a:{x:7}}],
 dibuja({x,a,m,c,t,s}){
  const [X,A,M,K]=[x,a,m,c].map(Math.round),ok=K===M*A,P=[[130,84],[440,84],[130,250],[440,250]],q={ra:42,rb:43,t:20,g:4};
  const v1=X+A,z1=M*v1,v2=M*X,z2=v2+K;
  let g=va(P[0],P[1],{...q,T:'X',n:`{+ ${A}}`})+va(P[1],P[3],{...q,T:'H',n:`{× ${M}}`})+va(P[0],P[2],{...q,T:'H',n:`{× ${M}}`,lado:-1})+va(P[2],P[3],{...q,rb:70,T:'Y',n:`{+ ${K}}`,lado:-1});
  const caja=(p,v,T,o)=>rect(p[0]-30,p[1]-23,60,46,C.caja,C.suave,1.8,12)+op(o,fuerte(p[0],p[1]+8,cifra(v),C[T+'t'],23));
  g+=caja(P[0],X,'P',1)+caja(P[1],v1,'X',fase(t,.4,.5))+caja(P[2],v2,'Y',fase(s,.4,.5));
  g+=rect(P[3][0]-62,P[3][1]-23,124,46,ok&&t>.98&&s>.98?C.Ss:C.caja,ok&&t>.98&&s>.98?C.S:C.suave,2,12)+op(fase(t,.92,1),fuerte(P[3][0]-31,P[3][1]+8,cifra(z1),C.Xt,23))+op(fase(s,.92,1),fuerte(P[3][0]+31,P[3][1]+8,cifra(z2),C.Yt,23))+op(Math.min(fase(t,.92,1),fase(s,.92,1)),mat(P[3][0],P[3][1]+8,z1===z2?'=':'≠',{t:24,color:z1===z2?C.St:C.Qt}));
  const viaja=(u,i,j,k,V,T)=>{if(u<=0||u>=1)return '';const e=u<.5?[via(P[i],P[j],{ra:42,rb:43}),u*2,V[0]]:[via(P[j],P[k],{ra:42,rb:43}),u*2-1,V[1]],[a_,b_]=sobre(e[0],e[1]);return ficha(a_,b_,cifra(e[2]),T,{t:17})};
  g+=viaja(t,0,1,3,[X,v1],'X')+viaja(s,0,2,3,[X,v2],'Y');
  g+=op(Math.min(fase(t,.95,1),fase(s,.95,1)),ok?si(285,166,17)+texto(285,206,'conmuta',C.St,17,'middle','font-weight="650"'):no(285,166,17)+texto(285,206,z1===z2?'solo con este número':'no conmuta',C.Qt,17,'middle','font-weight="650"'));
  return [lamina('',g,{w:600,h:340,desc:'Un cuadrado de cuatro operaciones y dos caminos'})];
 },
 lee({x,a,m,c}){const [X,A,M,K]=[x,a,m,c].map(Math.round),ok=K===M*A;return `Por arriba, ${M} × (${cifra(X)} + ${A}) = <b>${cifra(M*(X+A))}</b>. Por abajo, ${M} × ${X<0?'('+cifra(X)+')':X} + ${K} = <b>${cifra(M*X+K)}</b>. ${ok?'Coinciden con cualquier número.':'No coinciden.'}`},
 meta:({a,m,c})=>Math.round(c)===Math.round(m)*Math.round(a)&&Math.round(m)>2
});

return {datos,estructura,propiedades,detective,conmuta};
})();
const m_escenas_ordenes_js=(()=>{
// Capítulos 5 y 6. Órdenes, monoides, grupos y caminos.
const {C,lamina,texto,fuerte,romana,mat,rect,punto,linea,trazo,op,fase,pulso,mezcla,punto2,cual,entre,barra,elige,veces,junta,n2,rotulo,cifra,juicio,uno,si,no,sobre,v,anchoMat,suave,lista,tono,medido}=m_dibujo_js;
const {va,vuelve,obj,via,enGrados,ronda,porCamino,cuadros,dosTonos}=m_flechas_js;
const {escena}=m_guion_js;
const {mcd,mod,reticula,pintaReticula,bolita}=m_escenas_comun_js;

// ---------- 5.1 Categorías disfrazadas ----------
const CASO=[['Simetrías del triángulo',['un objeto, el triángulo','seis, una por movimiento','no hacer nada','un movimiento y luego otro'],'Hay un solo objeto'],['Una relación de equivalencia',['cinco puntos','trece, x → y si x ~ y','x ~ x, por ser reflexiva','por ser transitiva'],'Toda flecha tiene regreso'],['Divisores de 6',['1, 2, 3 y 6','nueve, a → b si a divide a b','n divide a n','de a | b y b | c sale a | c'],'A lo más una flecha']];
const FILAS=['Objetos','Flechas','Identidades','Compuestas'];
const disfraces=escena({
 tam:[640,330],
 controles:[elige('e','Ejemplo',['triángulo','equivalencia','divisores'],'N')],
 inicio:{e:[1,0,0],k:0},libre:{k:4},ajuste:{e:[0,0,1],k:4},cartel:2,
 pasos:[{ms:2000,a:{k:4}},{ms:2300,a:{e:()=>[0,1,0],k:u=>4*u}},{ms:2300,a:{e:()=>[0,0,1],k:u=>4*u}}],
 dibuja({e,k}){
  let c='';const o=[150,176];
  c+=op(e[0],veces(6,i=>vuelve(o,90-60*i,{T:'XXXYYY'[i],r:27,R:40,g:3.2})).join('')+linea(ronda(3,...o,34).map(q=>[q[0],q[1]+5]),C.tinta,3,C.niebla));
  const I=[[56,100],[56,208],[188,84],[236,176],[158,206]],G=[[0,1],[2,3,4]];
  c+=op(e[1],linea([I[0],I[1]],C.Ss,78)+linea([I[2],I[3],I[4]],C.Ps,78,C.Ps)+G.map(g=>g.map(i=>g.map(j=>i===j?'':va(I[i],I[j],{T:'X',c:-7,ra:13,rb:14,g:2.6,cabeza:10})).join('')).join('')).join('')+I.map((q,i)=>vuelve(q,[150,210,60,340,230][i],{T:'I',r:11,R:11,g:2.2,cabeza:8})+punto(...q,8,C.tinta)).join(''));
  c+=op(e[2],pintaReticula(reticula(6,[64,82,172,184],{lmax:130}),{r:20,tam:20,g:3.2}));
  const i=cual(e),x=304,D=CASO[i];
  c+=fuerte(x,52,D[0],C.tinta,18,'start');
  c+=FILAS.map((f,j)=>{const y=82+j*48;return op(fase(k,j,j+.8),rect(x-10,y-4,350,42,C.niebla,'none',0,8)+romana(x,y+22,f,C[['Ot','Xt','It','Rt'][j]],16,'start')+texto(x+118,y+22,D[1][j],C.tinta,15,'start'))}).join('');
  c+=op(fase(k,3.4,4),texto(x,300,'Lo particular',C.suave,15,'start')+fuerte(x+106,300,D[2],C.tinta,16,'start'));
  return [lamina('',c,{w:640,h:330,desc:D[0]+', vista como categoría'})];
 },
 lee({e}){return ['Seis flechas distintas empiezan y terminan en el mismo lugar. <b>Saber de dónde sale una flecha y a dónde llega no alcanza para saber cuál es.</b>','De un punto a otro hay <b>una flecha o ninguna</b>. Si hay una de ida, también hay una de regreso.','Se puede subir pero no regresar. Si hay flecha de ida y de vuelta, es que <b>los dos son el mismo número</b>.'][cual(e)]},
 meta:({e})=>cual(e)===0
});

// ---------- 5.2 Una fila ----------
// Entre más largo el brinco, más se aleja del azul fuerte: pasa por el celeste y termina en turquesa.
const brinco=(s,n)=>{const t=(s-1)/Math.max(1,n-2);return t<.5?tono(C.X,C.Y,2*t):tono(C.Y,C.H,2*t-1)};
const enFila=escena({
 tam:[640,330],
 controles:[barra('n','Objetos',2,8,1,'N'),elige('m','Dibujar',['las inmediatas','todas'],'X')],
 inicio:{n:5,m:[1,0],i:0,t:0},libre:{i:1,t:1},ajuste:{n:5,m:[0,1],i:1,t:1},
 pasos:[{ms:1600,a:{t:1}},{ms:1800,a:{m:[0,1]}},{ms:1300,a:{i:1}},{ms:2000,a:{n:()=>8,t:u=>u}}],
 dibuja({n,m,i,t}){
  n=Math.round(n);const y=262,d=Math.min(96,540/(n-1)),x0=320-d*(n-1)/2,P=veces(n,k=>[x0+k*d,y]);
  let c='';
  for(let s=n-1;s>=1;s--)for(let a=0;a+s<n;a++){const u=s===1?fase(t,a/n*.6,a/n*.6+.4):t;c+=va(P[a],P[a+s],{color:brinco(s,n),c:s===1?0:Math.min(204,s*d*.33),ra:17,rb:18,g:s===1?3.4:2.6,cabeza:s===1?12:10,u,o:s===1?1:m[1]})}
  c+=P.map((p,k)=>vuelve(p,270,{T:'I',r:12,R:16,g:2.2,cabeza:8.5,o:i})).join('')+P.map((p,k)=>bolita(p,String(k+1),{r:15.5,t:17,o:fase(t,k/n*.6,k/n*.6+.25)})).join('');
  return [lamina('',c,{w:640,h:330,desc:n+' números en orden con sus flechas'})];
 },
 lee({n}){n=Math.round(n);const c=(n-1)*(n-2)/2;return `Con ${n} objetos hay ${n} identidades, ${n-1===1?'una flecha entre vecinos':n-1+' flechas entre vecinos'} y ${c===0?'ninguna compuesta':c===1?'una compuesta':c+' compuestas'}. En total, <b>${n*(n+1)/2} flechas</b>.`},
 meta:({n})=>Math.round(n)===6
});

// ---------- 5.3 Un orden parcial: los tamales ----------
const TAREA=['remojar hojas','batir masa','hacer guiso','untar','rellenar','doblar','cocer'],LT=[[84,268],[84,158],[84,52],[252,214],[384,140],[500,140],[500,52]],ANTES=[[0,3],[1,3],[3,4],[2,4],[4,5],[5,6]];
const llega=(a,b)=>a===b||ANTES.some(([p,q])=>p===a&&llega(q,b));
const orilla=(i,j)=>{const dx=LT[j][0]-LT[i][0],dy=LT[j][1]-LT[i][1],L=Math.hypot(dx,dy),w=TAREA[i].length*4.2+12;return Math.min(w*L/Math.max(.01,Math.abs(dx)),19*L/Math.max(.01,Math.abs(dy)))+4};
const CORTO=['hojas','masa','guiso','untar','rellenar','doblar','cocer'];
const tamales=escena({
 tam:[620,330],
 controles:[elige('a','Tarea',CORTO,'P'),elige('b','Comparar con',CORTO,'P')],
 inicio:{t:0,a:uno(0,7),b:uno(6,7),s:0},libre:{t:1,s:1},ajuste:{t:1,a:uno(0,7),b:uno(6,7),s:1},
 pasos:[{ms:2200,a:{t:1}},{ms:1500,a:{s:1}},{ms:1500,a:{a:uno(1,7),b:uno(2,7)}},{ms:1500,a:{a:uno(5,7),b:uno(3,7)}}],
 dibuja({t,a,b,s}){
  const A=cual(a),B=cual(b),ida=llega(A,B)&&A!==B,reg=llega(B,A)&&A!==B,camino=(p,q)=>ANTES.filter(([i,j])=>llega(p,i)&&llega(j,q));
  const de=ida?A:B,hasta=ida?B:A,on=ida||reg?camino(de,hasta):[];
  let c=ANTES.map(([i,j],k)=>{const es=s>.4&&on.some(e=>e[0]===i&&e[1]===j);return va(LT[i],LT[j],{T:es?'X':'N',ra:orilla(i,j),rb:orilla(j,i)+3,g:es?4:2.6,u:fase(t,k/9,k/9+.35)})}).join('');
  c+=LT.map((p,i)=>{const w=TAREA[i].length*8.4+22,T=s>.4&&(i===A||i===B)?'P':'';return op(fase(t,i/12,i/12+.2),rect(p[0]-w/2,p[1]-18,w,36,T?C[T+'s']:C.caja,T?C[T]:C.suave,T?3:1.6,18)+texto(p[0],p[1]+5.5,TAREA[i],T?C[T+'t']:C.tinta,16,'middle',T?'font-weight="650"':''))}).join('');
  c+=op(s,rect(296,266,310,46,ida||reg?C.Xs:A===B?C.niebla:C.Ss,'none',0,12)+texto(451,295,A===B?'es la misma tarea':ida?`${CORTO[A]} va antes que ${CORTO[B]}`:reg?`${CORTO[B]} va antes que ${CORTO[A]}`:'no se pueden comparar',ida||reg?C.Xt:A===B?C.grafito:C.St,17,'middle','font-weight="650"'));
  return [lamina('',c,{w:620,h:330,desc:'Las tareas para hacer tamales, con una flecha de la que va antes a la que va después'})];
 },
 lee({a,b}){const A=cual(a),B=cual(b);return A===B?'Una tarea comparada consigo misma da la identidad.':llega(A,B)||llega(B,A)?'Hay un camino de flechas de una a la otra, así que <b>una tiene que esperar</b>.':'No hay camino en ningún sentido. <b>Dos personas pueden hacerlas al mismo tiempo.</b>'},
 meta:({a,b})=>{const A=cual(a),B=cual(b);return (A===3||B===3)&&!llega(A,B)&&!llega(B,A)}
});

// ---------- 6.1 Un monoide de palabras ----------
const PAL=['','ja','je','jaja','jeja'],PN=['(nada)','ja','je','jaja','jeja'];
function fichas(x,y,s,T,l=24){return [...s].map((c,i)=>rect(x+i*l+1,y,l-2,31,C[T(i)+'s'],C[T(i)],1.8,6)+fuerte(x+i*l+l/2,y+21.5,c,C[T(i)+'t'],18)).join('')}
const palabras=escena({
 tam:[640,320],
 controles:[elige('f','Primero f',PN,'X'),elige('g','Después g',PN,'Y')],
 inicio:{t:0,f:uno(1,5),g:uno(2,5),s:0},libre:{t:1,s:1},ajuste:{t:1,f:uno(1,5),g:uno(2,5),s:1},
 pasos:[{ms:1800,a:{t:1}},{ms:1800,a:{s:.5}},{ms:1500,a:{s:1}},{ms:1500,a:{g:uno(0,5)}}],
 dibuja({t,f,g,s}){
  const a=cual(f),b=cual(g),F=PAL[a],G=PAL[b],o=[150,172],ig=F+G===G+F;
  let c=PAL.map((w,i)=>{const T=s>.05&&i===a?'X':s>.05&&i===b?'Y':i===0?'I':'N',on=i===a||i===b;return vuelve(o,90-72*i,{T,r:30,R:24,u:fase(t,i/8,i/8+.45),g:on&&s>.05?4:i?2.8:2.3,n:i?`{${w}}`:'1',t:i?18:21,sep:i?20:16,o:s>.05&&!on?.5:1})}).join('');
  c+=obj(o,'∗',{r:21,t:27});
  const x=322,u=fase(s,0,.5),z=fase(s,.5,1),des=(1-u)*70;
  c+=op(fase(s,0,.15),mat(x,72,'[Y:g]∘[X:f]',{t:26,ancla:'start'})+mat(x+58,72,'=',{t:26,ancla:'start'})+fichas(x+92,50,F,()=>'X')+`<g transform="translate(${n2(des)} 0)">${fichas(x+92+F.length*24,50,G,()=>'Y')}</g>`+(F+G===''?texto(x+94,72,'nada',C.It,18,'start','font-weight="600"'):''));
  c+=op(z,mat(x,152,'[X:f]∘[Y:g]',{t:26,ancla:'start'})+mat(x+58,152,'=',{t:26,ancla:'start'})+fichas(x+92,130,G,()=>'Y')+fichas(x+92+G.length*24,130,F,()=>'X')+(F+G===''?texto(x+94,152,'nada',C.It,18,'start','font-weight="600"'):'')
   +juicio(x+10,214,ig?1:0,ig?'dan la misma palabra':'son palabras distintas',{t:17}));
  c+=op(fase(s,0,.3),texto(x,270,'Componer es escribir una después de otra.',C.grafito,16,'start'));
  return [lamina('',c,{w:640,h:320,desc:'Un solo objeto con lazos que son palabras'})];
 },
 lee({f,g}){const a=cual(f),b=cual(g),F=PAL[a],G=PAL[b];return !F||!G?`La palabra vacía no agrega letras. <b>Es la identidad.</b>`:`Primero ${v('f')} y luego ${v('g')} se lee «${F+G}». ${F===G?'Las dos son la misma palabra.':F+G===G+F?'Al revés se lee igual, porque las dos son repeticiones de la misma sílaba.':`Al revés se lee «${G+F}».`}`},
 meta:({f,g})=>{const F=PAL[cual(f)],G=PAL[cual(g)];return F&&G&&F!==G&&F+G===G+F}
});

// ---------- 6.2 El grupo de un reloj ----------
const estrella=escena({
 tam:[620,340],
 controles:[barra('n','Horas',3,12,1,'N'),barra('k','Paso',0,11,1,'X')],
 inicio:{n:12,k:1,t:0,r:0},libre:{t:1,r:0},ajuste:{n:12,k:5,t:1,r:0},cartel:1,
 accion:{nombre:'Recorrer otra vez',clave:'t',de:0,hasta:1,ms:2600},
 pasos:[{ms:2200,a:{t:1}},{ms:3000,a:{k:()=>5,t:u=>u}},{ms:2400,a:{r:1}},{ms:2200,a:{k:()=>4,r:()=>0,t:u=>u}},{ms:1800,a:{k:()=>6,t:u=>u}}],
 dibuja({n,k,t,r}){
  n=Math.round(n);k=Math.round(k)%n;const o=[186,172],R=122,P=ronda(n,...o,R),vis=k?n/mcd(n,k):1;
  let c=punto(...o,R+22,C.caja,C.linea,1.8);
  if(k===0)c+=vuelve(P[0],90,{T:'I',r:15,R:16,u:t,g:3.4});
  else for(let i=0;i<vis;i++){const a=P[(i*k)%n],b=P[((i+1)*k)%n],u=entre(t*vis-i);if(vis===2)c+=va(a,b,{T:'X',c:14,ra:16,rb:17,u,g:3.8});else c+=va(a,b,{T:'X',ra:15,rb:16,u,g:3.6})}
  if(r>0&&k)for(let i=0;i<vis;i++){const a=P[mod(-i*k,n)],b=P[mod(-(i+1)*k,n)],u=entre(r*vis-i);c+=va(a,b,{T:'Y',ra:22,rb:23,u,g:2.6,c:vis===2?14:-9})}
  c+=P.map((p,i)=>bolita(p,String(i),{r:15,t:16.5,T:k&&i%mcd(n,k)===0?'X':i===0?'I':''})).join('');
  const x=356,q=k?n-k:0;
  c+=romana(x,70,`Paso ${k}`,C.Xt,25,'start')+texto(x,100,k===0?'quedarse quieto':`visita ${vis===n?'todas las horas':vis+' de '+n+' horas'}`,C.tinta,17,'start');
  c+=texto(x,150,'Para deshacerlo',C.grafito,16,'start')+romana(x,182,k===0?'nada':`paso ${q}`,C.Yt,25,'start')+texto(x,210,k===0?'':q===k?'es su propio inverso':`porque ${k} + ${q} = ${n}`,C.tinta,17,'start');
  c+=texto(x,256,'Al repetirlo vuelve al 0',C.grafito,16,'start')+romana(x,288,k===0?'de inmediato':vis===1?'en un paso':`en ${vis} pasos`,C.tinta,23,'start');
  return [lamina('',c,{w:620,h:340,desc:'Un reloj de '+n+' con la estrella que dibuja el paso '+k})];
 },
 lee({n,k}){n=Math.round(n);k=Math.round(k)%n;const g=mcd(n,k||n);return k===0?'El paso 0 es la identidad.':g===1?`El único divisor que comparten ${k} y ${n} es el 1, así que el paso ${k} <b>recorre todo el reloj</b>.`:`${k} y ${n} comparten el divisor ${g}. El recorrido se cierra antes y solo toca ${n/g} horas.`},
 meta:({n,k})=>{n=Math.round(n);k=Math.round(k);return n===12&&k%12!==1&&k%12!==11&&k%12!==5&&k%12!==0&&mcd(12,k%12)===1}
});

// ---------- 6.3 Puntos y caminos ----------
const PA=[78,176],PB=[430,176],FU=[250,176];
function semi(arriba,panza,n=48){return veces(n+1,i=>{const t=i/n,x=mezcla(PA[0],PB[0],t),h=Math.sin(Math.PI*t);return [x+Math.sin(t*9)*6*panza,176-(arriba?1:-1)*h*(88+34*panza*Math.sin(t*7+1))]})}
const caminos=escena({
 tam:[640,350],
 controles:[elige('i','De A a B',['por arriba','por abajo'],'X'),elige('r','De regreso',['por arriba','por abajo'],'Y'),barra('e','Jalar el hilo',0,1,.05,'N',v=>Math.round(v*100)+' %')],
 inicio:{i:[1,0],r:[1,0],e:0,t:0,b:0,z:0,p:0},libre:{t:1,b:0,z:1,p:0},ajuste:{i:[1,0],r:[1,0],e:0,t:1,b:0,z:1},
 pasos:[{ms:1700,a:{t:1}},{ms:3000,a:{p:u=>Math.sin(u*2*Math.PI)}},{ms:1700,a:{b:1}},{ms:3000,a:{z:1,e:u=>fase(u,.35,1),b:()=>0},},{ms:3400,a:{r:()=>[0,1],z:()=>1,e:u=>fase(u,.3,1)}}],
 dibuja({i,r,e,t,b,z,p}){
  const I=i[0]>.5,Q=r[0]>.5,vuelta=I!==Q;
  let c=rect(14,34,612,290,C.niebla,'none',0,16)+punto(...FU,50,C.Hs,C.H,3)+punto(...FU,41,'none',C.H,1.6)+texto(FU[0],FU[1]+5,'fuente',C.Ht,16,'middle','font-weight="650"');
  const ida=semi(I,p),reg=semi(Q,0).slice().reverse();
  c+=op(b*(1-z),porCamino(semi(false,0),{T:'N',g:4,guion:true}));
  if(z<.02||e<.02)c+=porCamino(recorte(ida),{T:'X',g:4.6,u:t||0});
  if(z>.01&&e<.02)c+=porCamino(recorte(reg.map(q=>[q[0],q[1]+(vuelta?0:(Q?16:-16))])),{T:'Y',g:4.6,u:z});
  if(z>.01&&e>=.02){
   // El hilo se recoge por donde vino. Si rodea la fuente, se atora en ella.
   const N=96,ap=reg.map(q=>[q[0],q[1]+(vuelta?0:(Q?14:-14)*(1-e))]),lazo=[...ida,...ap],en=(ps,u)=>{const f=entre(u)*(ps.length-1),k=Math.min(ps.length-2,Math.floor(f));return punto2(ps[k],ps[k+1],f-k)};
   const izq=[FU[0]-57,FU[1]],m=veces(N+1,j=>{const w=j/N;
    if(!vuelta){const f=(1-e*.995);return w<=.5?en(ida,2*w*f):en(ap,1-f+2*(w-.5)*f)}
    const meta=w<.14?punto2(PA,izq,w/.14):w>.86?punto2(izq,PA,(w-.86)/.14):enGrados(...FU,57,180-(I?1:-1)*360*(w-.14)/.72);
    return punto2(en(lazo,w),meta,e)});
   if(vuelta||e<.98)c+=dosTonos(medido(m),C.X,C.Y,4.6)+flechita(m,.3)+flechita(m,.72);
   else c+=vuelve(PA,180,{T:'I',r:13,R:18,g:3.4});
  }
  c+=[[PA,'A'],[PB,'B']].map(([q,n])=>punto(...q,16,C.tinta,C.lamina,2.5)+romana(q[0],q[1]+6,n,C.papel,17)).join('');
  if(z>.5)c+=rect(462,60,150,66,vuelta?C.Xs:C.Ss,'none',0,12)+texto(537,86,vuelta?'da una vuelta':'no da vueltas',vuelta?C.Xt:C.St,17,'middle','font-weight="650"')+texto(537,109,vuelta?'se atora':'se deshace',C.grafito,16);
  return [lamina('',c,{w:640,h:350,desc:'Una glorieta con una fuente en medio y caminos de A a B'})];
 },
 lee({i,r,z}){const I=i[0]>.5,Q=r[0]>.5;return z<.5?`Este camino va de A a B ${I?'por arriba':'por abajo'} de la fuente. Todavía no regresa.`:I===Q?`Ir y volver por el mismo lado se puede deshacer sin levantar el hilo. <b>Es lo mismo que no moverse.</b>`:`El hilo rodea la fuente ${I?'en el sentido de las manecillas':'en contra de las manecillas'}. Por más que jales, <b>no se puede quitar</b>.`},
 meta:({i,r})=>i[1]>.5&&r[0]>.5
});
const recorte=ps=>ps.slice(4,ps.length-4);
const flechita=(ps,u)=>{const k=Math.floor(u*(ps.length-2)),[a,b]=[ps[k],ps[k+1]],g=Math.atan2(b[1]-a[1],b[0]-a[0]);if(Math.hypot(b[0]-a[0],b[1]-a[1])<.6)return '';return trazo(`M${n2(b[0]-9*Math.cos(g)-6*Math.sin(g))} ${n2(b[1]-9*Math.sin(g)+6*Math.cos(g))}L${n2(b[0]+4*Math.cos(g))} ${n2(b[1]+4*Math.sin(g))}L${n2(b[0]-9*Math.cos(g)+6*Math.sin(g))} ${n2(b[1]-9*Math.sin(g)-6*Math.cos(g))}`,tono(C.X,C.Y,entre((u-.2)/.6)),4)};

return {disfraces,enFila,tamales,palabras,estrella,caminos};
})();
const m_escenas_conjuntos_js=(()=>{
// Capítulos 7 y 8. Funciones, y mundos hechos de conjuntos con estructura.
const {C,lamina,texto,fuerte,romana,mat,rect,punto,linea,trazo,ovalo,op,fase,pulso,mezcla,punto2,cual,entre,barra,elige,veces,junta,n2,rotulo,cifra,juicio,uno,si,no,sobre,v,ejes,lista}=m_dibujo_js;
const {va,obj,via,bolsa,elem,hilo,cuadros,persona}=m_flechas_js;
const {escena}=m_guion_js;
const {bolita}=m_escenas_comun_js;

// ---------- 7.1 Qué es una función ----------
const NINOS=['Sol','Luna','Beto','Caro'],SABOR=['mango','limón','fresa'],TS=['P','S','Z'];
const F0=[1,0,0, 0,0,0, 1,1,0, 0,0,1],elec=(m,i)=>[0,1,2].filter(j=>m[3*i+j]>.5);
const paleta=(x,y,T,o=1)=>op(o,rect(x-3.5,y+13,7,20,C.Ps,C.Pt,1.4,3)+rect(x-13,y-24,26,40,C[T],C[T+'t'],1.8,12)+linea([[x-5,y-14],[x-5,y+6]],C.sobre,2.6,'none','opacity=".6"'));
const paletas=escena({
 tam:[640,340],
 controles:[],sueltos:['m'],
 inicio:{m:F0,t:0},libre:{t:1},ajuste:{m:F0,t:1},
 pasos:[{ms:1700,a:{t:1}},{ms:1400,a:{m:[1,0,0, 0,1,0, 1,1,0, 0,0,1]}},{ms:1400,a:{m:[1,0,0, 0,1,0, 0,1,0, 0,0,1]}},{ms:1500,a:{m:[1,0,0, 0,1,0, 0,1,0, 0,1,0]}}],
 zonas:({m})=>veces(12,k=>({x:462+(k%3)*54,y:70+Math.floor(k/3)*46,w:52,h:44,nombre:`${NINOS[Math.floor(k/3)]} y la de ${SABOR[k%3]}: ${m[k]>.5?'sí':'no'}. Cambiar`,puesta:m[k]>.5,parche:{m:m.map((q,i)=>i===k?(q>.5?0:1):q)},ms:260})),
 dibuja({m,t}){
  const A=veces(4,i=>[100,82+i*62]),B=veces(3,j=>[322,98+j*78]);
  let c=bolsa(34,48,132,266,{n:'A',T:'O',r:44})+bolsa(262,48,120,266,{n:'B',T:'O',r:44});
  c+=m.map((q,k)=>{const i=Math.floor(k/3),j=k%3,malo=elec(m,i).length>1;return va(A[i],B[j],{T:malo?'Q':'X',ra:46,rb:27,g:3.4,u:fase(t,i/6,i/6+.45),o:q})}).join('');
  c+=A.map((p,i)=>persona(p[0]-20,p[1]+2,{e:.76,color:elec(m,i).length===1?C.grafito:C.Q})+texto(p[0]+1,p[1]+7,NINOS[i],C.tinta,15.5,'start','font-weight="600"')).join('')+B.map((p,j)=>paleta(p[0],p[1]-3,TS[j])).join('');
  c+=SABOR.map((s,j)=>texto(488+j*54,60,s,C.grafito,14)).join('')+NINOS.map((s,i)=>texto(454,98+i*46,s,C.grafito,15,'end')).join('');
  c+=veces(12,k=>{const i=Math.floor(k/3),j=k%3,x=462+j*54,y=70+i*46;return rect(x+1,y+1,50,42,C.caja,C.linea,1.5,8)+op(m[k],rect(x+1,y+1,50,42,C[TS[j]+'s'],C[TS[j]],2.4,8)+punto(x+26,y+22,8,C[TS[j]]))}).join('');
  const cu=[0,1,2,3].map(i=>elec(m,i).length);
  c+=juicio(420,284,cu.every(q=>q>=1)?1:0,'cada quien elige',{t:16})+juicio(420,312,cu.every(q=>q<=1)?1:0,'nadie elige dos',{t:16});
  return [lamina('',c,{w:640,h:340,desc:'Cuatro niños y tres sabores de paleta'})];
 },
 lee({m}){const cu=[0,1,2,3].map(i=>elec(m,i)),nada=cu.flatMap((q,i)=>q.length?[]:[NINOS[i]]),dos=cu.flatMap((q,i)=>q.length>1?[NINOS[i]]:[]),sin=SABOR.filter((_,j)=>!cu.some(q=>q.includes(j)));return nada.length||dos.length?`Todavía no es función.${nada.length?` ${lista(nada)} no ${nada.length>1?'eligen':'elige'}.`:''}${dos.length?` ${lista(dos)} ${dos.length>1?'eligen':'elige'} más de una.`:''}`:`<b>Es una función</b> de ${v('A')} hacia ${v('B')}.${sin.length?` Nadie pidió la de ${lista(sin)}, y eso está permitido.`:' Además salieron todos los sabores.'}`},
 meta:({m})=>{const cu=[0,1,2,3].map(i=>elec(m,i));return cu.every(q=>q.length===1)&&new Set(cu.map(q=>q[0])).size===1}
});

// ---------- 7.2 Inyectiva, suprayectiva, biyectiva ----------
const OPC=['1','2','3','4'];
const tipos=escena({
 tam:[620,330],
 controles:[barra('n','Elementos de B',2,4,1,'N'),elige('a','f(a)',OPC,'X'),elige('b','f(b)',OPC,'X'),elige('c','f(c)',OPC,'X')],
 inicio:{n:4,a:uno(0,4),b:uno(1,4),c:uno(3,4),t:0},libre:{t:1},ajuste:{n:4,a:uno(0,4),b:uno(0,4),c:uno(2,4),t:1},
 pasos:[{ms:1500,a:{t:1}},{ms:1500,a:{b:uno(0,4)}},{ms:1800,a:{n:2,c:uno(1,4)}},{ms:1800,a:{n:3,b:uno(1,4),c:uno(2,4)}}],
 dibuja({n,a,b,c:cc,t}){
  const N=Math.round(n),I=[a,b,cc].map(w=>Math.min(cual(w),N-1)),A=veces(3,i=>[110,96+i*76]),paso=mezcla(98,58,entre((n-2)/2)),y0=172-paso*(n-1)/2,B=veces(4,j=>[330,y0+j*paso]);
  const golpes=veces(4,j=>I.filter(q=>q===j).length),iny=golpes.every(q=>q<=1),sup=golpes.slice(0,N).every(q=>q>0);
  let c=bolsa(56,46,108,252,{n:'A',T:'O',r:46})+bolsa(276,46,108,252,{n:'B',T:'O',r:46});
  c+=I.map((j,i)=>hilo(A[i],B[j],{T:golpes[j]>1?'Q':'X',g:3.6,ra:20,rb:22,u:fase(t,i/5,i/5+.6)})).join('');
  c+=A.map((p,i)=>bolita(p,'abc'[i],{r:17,t:21})).join('')+B.map((p,j)=>op(entre(n-j),bolita(p,OPC[j],{T:golpes[j]>1?'Q':'',r:17,t:19,o:golpes[j]?1:.55}))).join('');
  const x=430;
  c+=juicio(x,112,iny?1:0,'inyectiva',{t:18})+texto(x+20,136,iny?'nadie comparte':'dos llegan al mismo',C.grafito,15,'start');
  c+=juicio(x,184,sup?1:0,'suprayectiva',{t:18})+texto(x+20,208,sup?'nadie se queda solo':'alguien se queda solo',C.grafito,15,'start');
  c+=juicio(x,256,iny&&sup?1:0,'biyectiva',{t:18})+texto(x+20,280,iny&&sup?'hay regreso':'no hay regreso',C.grafito,15,'start');
  return [lamina('',c,{w:620,h:330,desc:'Una función de tres elementos hacia '+N})];
 },
 lee({n,a,b,c}){const N=Math.round(n),I=[a,b,c].map(w=>Math.min(cual(w),N-1)),g=veces(N,j=>I.filter(q=>q===j).length),iny=g.every(q=>q<2),sup=g.every(Boolean);return `De 3 elementos a ${N} hay ${N**3} funciones. ${N===3?'De esas, 6 son biyectivas.':N<3?'Ninguna es inyectiva, porque no caben tres sin repetir.':'Ninguna es suprayectiva, porque tres no alcanzan para cubrir cuatro.'} ${iny&&sup?'<b>Esta es una de ellas.</b>':''}`},
 meta:({n,a,b,c})=>{const N=Math.round(n),I=[a,b,c].map(w=>Math.min(cual(w),N-1)),g=veces(N,j=>I.filter(q=>q===j).length);return N===3&&!g.every(Boolean)}
});

// ---------- 7.3 La función que cierra el triángulo ----------
const FF=[0,0,1,3],HH=[[0,0,1,0],[0,1,1,0]],CC=['sol','luna'];
const cierra=escena({
 tam:[640,350],
 controles:[elige('h','La flecha h es',['la primera','la segunda'],'H')],sueltos:['g'],
 inicio:{h:[1,0],g:[1,0,1,1],t:0,s:0},libre:{t:1,s:1},ajuste:{h:[1,0],g:[1,0,1,1],t:1,s:1},
 pasos:[{ms:1500,a:{t:1}},{ms:1400,a:{s:1}},{ms:1500,a:{g:[0,1,1,0]}},{ms:1500,a:{g:[0,1,0,0]}},{ms:1600,a:{h:[0,1]}}],
 zonas:({g})=>veces(4,j=>({x:330,y:74+j*66,r:21,nombre:`g(${j+1}) es ${CC[g[j]>.5?1:0]}. Cambiar`,puesta:g[j]>.5,parche:{g:g.map((q,i)=>i===j?(q>.5?0:1):q)},ms:320})),
 dibuja({h,g,t,s}){
  const A=veces(4,i=>[92,74+i*66]),B=veces(4,j=>[330,74+j*66]),Z=[[556,120],[556,226]],H=HH[cual(h)],TC=['P','T'];
  const mal=FF.map((j,i)=>(g[j]>.5?1:0)!==H[i]);
  let c=bolsa(44,36,96,276,{n:'',T:'O',r:40})+bolsa(282,36,96,276,{T:'O',r:40})+bolsa(508,68,96,210,{T:'O',r:40})+mat(92,334,'A',{t:23,color:C.Ot})+mat(330,334,'B',{t:23,color:C.Ot})+mat(556,304,'C',{t:23,color:C.Ot});
  c+=FF.map((j,i)=>hilo(A[i],B[j],{T:'X',ra:20,rb:22,g:3.2,u:fase(t,i/8,i/8+.6)})).join('');
  c+=op(s,g.map((q,j)=>[0,1].map(k=>hilo(B[j],Z[k],{T:'Y',ra:22,rb:26,g:3.2,o:(k?q:1-q)*(FF.includes(j)?1:.55)})).join('')).join(''));
  c+=A.map((p,i)=>bolita(p,'abcd'[i],{T:TC[H[i]],r:17,t:20})).join('')+B.map((p,j)=>bolita(p,String(j+1),{r:18,t:19,T:s>.5?TC[g[j]>.5?1:0]:'',o:1})).join('')+Z.map((p,k)=>punto(...p,21,C[TC[k]+'s'],C[TC[k]],2.6)+(k?trazo(`M${p[0]+3} ${p[1]-10}a10.5 10.5 0 1 0 7 15a8.5 8.5 0 0 1-7-15z`,'none',0,C.T):punto(...p,8,C.P)+veces(8,q=>{const a=q*Math.PI/4;return linea([[p[0]+11*Math.cos(a),p[1]+11*Math.sin(a)],[p[0]+15*Math.cos(a),p[1]+15*Math.sin(a)]],C.P,2.4)}).join(''))).join('');
  c+=mat(211,56,'f',{t:24,color:C.Xt})+op(s,mat(444,72,'g',{t:24,color:C.Yt}));
  c+=op(s,mal.map((q,i)=>q?no(A[i][0]-34,A[i][1],9):si(A[i][0]-34,A[i][1],9)).join(''));
  return [lamina('',c,{w:640,h:350,desc:'Tres conjuntos. El color de cada elemento de A dice a dónde debe llegar'})];
 },
 lee({h,g,s}){if(s<.5)return `Cada letra ya tiene decidido a dónde va con ${v('f')} y a dónde debe llegar con ${v('h')}. Falta decidir ${v('g')}.`;const H=HH[cual(h)],mal=FF.filter((j,i)=>(g[j]>.5?1:0)!==H[i]).length;return cual(h)?`${v('f')} manda a ${v('a')} y a ${v('b')} al mismo lugar, pero ${v('h')} los quiere separados. <b>No hay ninguna ${v('g')} que sirva.</b>`:mal===0?`Para todos los elementos de ${v('A')} se cumple ${v('g ∘ f = h')}. Al 3 no llega nadie, así que <b>puede ir a donde sea</b>.`:`Falla para ${mal===1?'un elemento':mal+' elementos'} de ${v('A')}. El color de cada uno dice a dónde debe llegar.`},
 meta:({h,g})=>FF.every((j,i)=>(g[j]>.5?1:0)===HH[cual(h)][i])&&g[2]>.5
});

// ---------- 8.1 Homomorfismos de monoides ----------
const VOC=['ola','mar','sal','casa'],distintas=s=>new Set(s).size,REGLA=[['cuántas letras',s=>s.length],['cuántas a',s=>[...s].filter(c=>c==='a').length],['cuántas letras distintas',distintas]];
const homomorfismo=escena({
 tam:[640,330],
 controles:[elige('q','Contar',REGLA.map(r=>r[0]),'X'),elige('u','Primera',VOC,'S'),elige('w','Segunda',VOC,'T')],
 inicio:{q:[1,0,0],u:uno(0,4),w:uno(1,4),t:0,s:0},libre:{t:1,s:1},ajuste:{q:[1,0,0],u:uno(0,4),w:uno(1,4),t:1,s:1},
 pasos:[{ms:1800,a:{t:1}},{ms:1800,a:{s:1}},{ms:1600,a:{q:[0,1,0]}},{ms:2200,a:{u:()=>uno(3,4),w:()=>uno(2,4),t:x=>entre(x*2),s:x=>entre(x*2-1)}}],
 dibuja({q,u,w,t,s}){
  const R=REGLA[cual(q)],U=VOC[cual(u)],W=VOC[cual(w)],a=R[1](U),b=R[1](W),d=R[1](U+W),P=[[168,72],[486,72],[168,254],[486,254]],ok=a+b===d;
  const ficha=(p,x,T,l=22)=>[...x].map((z,i)=>rect(p[0]+i*l+1,p[1]-16,l-2,32,C[T(i)+'s'],C[T(i)],1.8,6)+fuerte(p[0]+i*l+l/2,p[1]+6,z,C[T(i)+'t'],17)).join('');
  const an=(U.length+W.length)*22;
  let c=ficha([P[0][0]-an/2-14,72],U,()=>'S')+mat(P[0][0]-an/2+U.length*22,79,',',{t:24})+ficha([P[0][0]-an/2+U.length*22+14,72],W,()=>'T');
  c+=va(P[0],P[1],{T:'N',ra:102,rb:92,g:3.4,u:t})+op(t,texto(327,58,'juntar palabras',C.grafito,15)+ficha([P[1][0]-an/2,72],U+W,i=>i<U.length?'S':'T'));
  c+=va(P[1],P[3],{T:'X',ra:28,rb:32,g:3.6,u:fase(t,.4,1),n:'φ',t:24})+va(P[0],P[2],{T:'X',ra:28,rb:32,g:3.6,u:fase(s,0,.5),n:'φ, φ',lado:-1,t:24})+va(P[2],P[3],{T:'N',ra:56,rb:78,g:3.4,u:fase(s,.5,1)})+op(fase(s,.5,1),texto(320,240,'sumar',C.grafito,15));
  const num=(x,n,T,o)=>op(o,rect(x-20,236,40,38,C[T+'s'],C[T],2,10)+fuerte(x,262,n,C[T+'t'],22));
  c+=num(140,a,'S',fase(s,.4,.5))+num(196,b,'T',fase(s,.4,.5))+op(fase(s,.4,.5),mat(168,265,',',{t:24}));
  c+=num(458,a+b,'N',fase(s,.9,1))+num(514,d,'N',fase(t,.9,1))+op(Math.min(fase(s,.9,1),t),mat(486,263,ok?'=':'≠',{t:25,color:ok?C.St:C.Qt}));
  c+=op(Math.min(fase(s,.9,1),t),ok?si(327,163,17):no(327,163,17));
  return [lamina('',c,{w:640,h:330,desc:'Un cuadrado: juntar y contar, o contar y sumar'})];
 },
 lee({q,u,w,s}){const R=REGLA[cual(q)],U=VOC[cual(u)],W=VOC[cual(w)],a=R[1](U),b=R[1](W),d=R[1](U+W);if(s<.5)return `Por arriba se junta primero y se cuenta después. Con «${U+W}» sale <b>${d}</b>.`;return a+b===d?`${a} + ${b} = ${d}. Con estas dos palabras coincide. ${cual(q)===2?'Pero hay que probar con <b>todas</b>.':'Y con cualquier otra pareja también, así que <b>es un homomorfismo</b>.'}`:`${a} + ${b} = ${a+b}, pero en «${U+W}» hay ${d}. Se contó dos veces una letra repetida. <b>No es un homomorfismo.</b>`},
 meta:({q,u,w})=>{const f=REGLA[cual(q)][1],U=VOC[cual(u)],W=VOC[cual(w)];return f(U)+f(W)!==f(U+W)}
});

// ---------- 8.2 Funciones que respetan el orden ----------
const NIV=['1','2','3'];
const monotona=escena({
 tam:[620,340],
 controles:[elige('a','f(a)',NIV,'X'),elige('b','f(b)',NIV,'X'),elige('c','f(c)',NIV,'X')],
 inicio:{a:uno(0,3),b:uno(0,3),c:uno(1,3),t:0},libre:{t:1},ajuste:{a:uno(1,3),b:uno(2,3),c:uno(1,3),t:1},
 pasos:[{ms:1600,a:{t:1}},{ms:1600,a:{b:uno(2,3)}},{ms:1600,a:{b:uno(1,3),c:uno(2,3)}},{ms:1500,a:{a:uno(2,3),b:uno(2,3)}}],
 dibuja({a,b,c:cc,t}){
  const I=[a,b,cc].map(cual),A=[[90,250],[210,250],[150,92]],B=[[430,266],[430,172],[430,78]],pone=w=>w.reduce((s,q,i)=>s+q*B[i][1],0);
  const des=[0,0,0].map((_,i)=>{const k=I.slice(0,i).filter(q=>q===I[i]).length;return [0,14,-14][k]});
  let c=bolsa(40,46,220,256,{n:'A',T:'O',r:60})+bolsa(376,40,108,268,{n:'B',T:'O',r:46});
  c+=va(A[0],A[2],{T:'N',ra:22,rb:23,g:3.2})+va(A[1],A[2],{T:'N',ra:22,rb:23,g:3.2})+va(B[0],B[1],{T:'N',ra:21,rb:22,g:3.2})+va(B[1],B[2],{T:'N',ra:21,rb:22,g:3.2});
  c+=[a,b,cc].map((w,i)=>{const p=[B[0][0],pone(w)+des[i]*.6];return hilo(A[i],p,{T:'X',ra:22,rb:26,g:3,u:t,c:i===2?14:i===1?0:n2(-36*w[0]+14*w[1]+10*w[2])})}).join('');
  c+=A.map((p,i)=>bolita(p,'abc'[i],{r:18,t:22})).join('')+B.map((p,i)=>bolita(p,NIV[i],{r:18,t:20})).join('');
  const ok=[I[0]<=I[2],I[1]<=I[2]],biy=new Set(I).size===3;
  c+=[0,1].map(i=>juicio(512,98+i*50,ok[i]?1:0,'',{})+mat(530,105+i*50,`f(${'ab'[i]}) ≤ f(c)`,{t:19,ancla:'start',color:ok[i]?C.tinta:C.Qt})).join('');
  c+=(rect(502,206,112,66,ok[0]&&ok[1]&&biy?C.Ss:C.niebla,'none',0,10)+texto(558,234,biy?'uno a uno':'hay repetidos',C.grafito,15)+texto(558,256,ok[0]&&ok[1]?'respeta':'no respeta',ok[0]&&ok[1]?C.St:C.Qt,15.5,'middle','font-weight="650"'));
  return [lamina('',c,{w:620,h:340,desc:'Un orden con dos caminos hacia arriba y otro en fila'})];
 },
 lee({a,b,c}){const I=[a,b,c].map(cual),ok=I[0]<=I[2]&&I[1]<=I[2],biy=new Set(I).size===3;return !ok?`Una flecha de ${v('A')} tendría que bajar en ${v('B')}, y ahí no hay flechas hacia abajo. <b>No respeta el orden.</b>`:biy?`Respeta el orden y es biyectiva. Pero de regreso 1 ≤ 2, y ${v(I[0]===0?'a':'b')} y ${v(I[0]===0?'b':'a')} no se comparan. <b>El regreso no respeta el orden.</b>`:`Cada flecha de ${v('A')} va a dar a una flecha de ${v('B')}, o a una identidad si los dos extremos coinciden. <b>Respeta el orden.</b>`},
 meta:({a,b,c})=>{const I=[a,b,c].map(cual);return I.join()==='1,0,2'}
});

// ---------- 8.3 Continuidad ----------
const fc=(x,s)=>x<.5?.12+.5*x:.12+.5*x+s;
const continua=escena({
 tam:[640,350],
 controles:[barra('s','Tamaño del brinco',0,.4,.05,'Q'),barra('c','Centro de la ventana',.05,.95,.05,'S'),barra('r','Tamaño de la ventana',.04,.2,.02,'S')],
 inicio:{s:0,c:.35,r:.1,t:0,w:0},libre:{t:1,w:1},ajuste:{s:0,c:.5,r:.1,t:1,w:1},
 pasos:[{ms:1700,a:{t:1}},{ms:1500,a:{w:1}},{ms:2400,a:{c:u=>.35+.12*Math.sin(u*2*Math.PI)}},{ms:1700,a:{s:.3}},{ms:1900,a:{c:.7,r:.08}}],
 dibuja({s,c:z,r,t,w}){
  const E=ejes({x0:0,x1:1,y0:0,y1:1,m:[74,36,474,284],xs:[],ys:[]}),{x,y}=E,lo=z-r,hi=z+r;
  let c=E.arte;
  c+=op(w,rect(74,y(Math.min(1,hi)),400,y(Math.max(0,lo))-y(Math.min(1,hi)),C.Ss,'none')+linea([[74,y(hi)],[474,y(hi)]],C.S,1.6,'none','stroke-dasharray="6 5"')+linea([[74,y(lo)],[474,y(lo)]],C.S,1.6,'none','stroke-dasharray="6 5"')+linea([[66,y(lo)],[66,y(hi)]],C.S,7));
  // La imagen inversa: qué x caen en la ventana.
  const iz=[Math.max(0,(lo-.12)*2),Math.min(.5,(hi-.12)*2)],de=[Math.max(.5,(lo-.12-s)*2),Math.min(1,(hi-.12-s)*2)],hay=[iz[1]>iz[0]+1e-9,de[1]>de[0]+1e-9];
  const toca=.37+s>lo+1e-9&&.37+s<hi-1e-9,antes=.37>lo+1e-9&&.37<hi-1e-9,rota=toca&&!antes;
  const tramoX=(a,b)=>linea([[x(a),y(0)],[x(b),y(0)]],rota?C.Q:C.S,9)+linea([[x(a),y(0)],[x(a),y(fc(a+1e-9,s))]],C.suave,1.2,'none','stroke-dasharray="3 5"')+linea([[x(b),y(0)],[x(b),y(fc(b-1e-9,s))]],C.suave,1.2,'none','stroke-dasharray="3 5"');
  c+=op(w,s<.001&&hay[0]&&hay[1]?tramoX(iz[0],de[1]):(hay[0]?tramoX(iz[0],iz[1]):'')+(hay[1]?tramoX(de[0],de[1]):''));
  c+=linea(veces(26,i=>[x(.5*i/25*entre(t*2)),y(.12+.25*i/25*entre(t*2))]),C.X,4.4)+(t>.5?linea(veces(26,i=>[x(.5+.5*i/25*entre(t*2-1)),y(.37+s+.25*i/25*entre(t*2-1))]),C.X,4.4):'');
  if(s>.001)c+=op(t,linea([[x(.5),y(.37)],[x(.5),y(.37+s)]],C.Q,2,'none','stroke-dasharray="4 5"')+punto(x(.5),y(.37),6.5,C.lamina,C.X,3)+punto(x(.5),y(.37+s),6.5,C.X));
  c+=op(w,rota?punto(x(.5),y(0),8,C.Q,C.lamina,2):'');
  c+=mat(490,290,'X',{t:22,color:C.grafito})+mat(56,30,'Y',{t:22,color:C.grafito});
  const X=508;
  c+=op(w,texto(X,96,'ventana',C.St,16,'start','font-weight="650"')+texto(X,116,'en el eje vertical',C.grafito,14,'start')+texto(X,168,'su imagen inversa',rota?C.Qt:C.St,15,'start','font-weight="650"')+texto(X,188,'en el horizontal',C.grafito,14,'start')+juicio(X+10,232,rota?0:1,rota?'se rompe':'es abierta',{t:16}));
  c+=texto(274,322,s>.001?'La gráfica tiene un brinco':'La gráfica se dibuja sin levantar el lápiz',C.grafito,16);
  return [lamina('',c,{w:640,h:350,desc:'La gráfica de una función y una ventana en el eje vertical'})];
 },
 lee({s,c,r,w}){const lo=c-r,hi=c+r,toca=.37+s>lo+1e-9&&.37+s<hi-1e-9,antes=.37>lo+1e-9&&.37<hi-1e-9;return w<.5?'Todavía no hay ninguna ventana. La gráfica no tiene brincos.':s<.001?'Sin brinco, cualquier ventana abierta se regresa como un tramo abierto. <b>La función es continua.</b>':toca&&!antes?'La ventana ve el punto donde aterriza el brinco, pero no a sus vecinos de la izquierda. El tramo de abajo incluye ese punto, que es su orilla, así que <b>no es abierto</b>.':'Hay un brinco, pero con esta ventana no se nota. Basta con que se note en alguna para que la función no sea continua.'},
 meta:({s,c,r})=>{const lo=c-r,hi=c+r;return s>.001&&s<.06&&.37+s>lo+1e-9&&.37+s<hi-1e-9&&!(.37>lo+1e-9&&.37<hi-1e-9)}
});

// ---------- 8.4 Matrices como redes de caminos ----------
const redes=S=>{const p=Math.round(S.p),q=Math.round(S.q);return [[[1,p],[2,1],[0,1]],[[1,q,1],[0,1,2]]]};
const matrices=escena({
 tam:[660,350],
 controles:[barra('p','De la salida 2 a la escala 1',0,3,1,'X'),barra('q','De la escala 2 a la llegada 1',0,3,1,'Y'),elige('i','Salir de',['1','2'],'X'),elige('k','Llegar a',['1','2'],'Y')],
 inicio:{p:1,q:2,i:[1,0],k:[1,0],t:0,s:0,m:0},libre:{t:1,s:1,m:1},ajuste:{p:1,q:2,i:[1,0],k:[1,0],t:1,s:1,m:1},
 pasos:[{ms:1500,a:{t:1}},{ms:1600,a:{s:1}},{ms:1700,a:{m:1}},{ms:1600,a:{i:[0,1]}},{ms:1600,a:{k:[0,1]}}],
 dibuja({p,q,i,k,t,s,m}){
  const [F,G]=redes({p,q}),I=cual(i),K=cual(k),A=[[50,110],[50,220]],B=[[206,70],[206,165],[206,260]],D=[[362,110],[362,220]];
  const haz=(a,b,n,T,on,u)=>veces(n,h=>va(a,b,{T:on?T:'N',c:(h-(n-1)/2)*11,ra:19,rb:20,g:on?3.2:2,cabeza:on?11:9,o:on?1:.4,u})).join('');
  let c=F.map((f,j)=>f.map((n,a)=>haz(A[a],B[j],n,'X',m>.5&&a===I&&G[K][j]>0,t)).join('')).join('')+G.map((g,z)=>g.map((n,j)=>haz(B[j],D[z],n,'Y',m>.5&&z===K&&F[j][I]>0,t)).join('')).join('');
  c+=A.map((x,a)=>bolita(x,String(a+1),{T:m>.5&&a===I?'X':'',r:16,t:18})).join('')+B.map((x,j)=>bolita(x,String(j+1),{r:16,t:18})).join('')+D.map((x,z)=>bolita(x,String(z+1),{T:m>.5&&z===K?'Y':'',r:16,t:18})).join('');
  c+=[['salidas',50],['escalas',206],['llegadas',362]].map(([n,x])=>texto(x,38,n,C.grafito,16)).join('');
  c+=[['2',50],['3',206],['2',362]].map(([n,x])=>mat(x,322,n,{t:26,color:C.grafito})).join('')+va([50,315],[206,315],{T:'X',n:'F',ra:18,rb:19,g:2.8,t:20})+va([206,315],[362,315],{T:'Y',n:'G',ra:18,rb:19,g:2.8,t:20});
  const M=G.map(g=>[0,1].map(a=>g.reduce((z,n,j)=>z+n*F[j][a],0)));
  const tabla=(X,Y,R,T,on)=>{const w=R[0].length*32,h=R.length*32;return linea([[X+6,Y],[X,Y],[X,Y+h],[X+6,Y+h]],C.tinta,2)+linea([[X+w+4,Y],[X+w+10,Y],[X+w+10,Y+h],[X+w+4,Y+h]],C.tinta,2)+R.map((r,a)=>r.map((n,b)=>(on(a,b)?rect(X+5+b*32+1,Y+a*32+2,30,28,C[T+'s'],'none',0,6):'')+mat(X+5+b*32+16,Y+a*32+23,String(n),{t:21,color:on(a,b)?C[T+'t']:C.tinta})).join('')).join('')};
  const X=412;
  c+=op(s,mat(X+63,60,'G',{t:22,color:C.Yt})+tabla(X,72,G,'Y',a=>m>.5&&a===K)+mat(X+168,60,'F',{t:22,color:C.Xt})+tabla(X+131,72,F,'X',(a,b)=>m>.5&&b===I));
  c+=op(m,mat(X+50,226,'[Y:G]∘[X:F] =',{t:23})+tabla(X+104,186,M,'R',(a,b)=>a===K&&b===I)+mat(X+116,292,G[K].map((n,j)=>`[Y:${n}]·[X:${F[j][I]}]`).join(' + ')+` = [R:${M[K][I]}]`,{t:20}));
  return [lamina('',c,{w:660,h:350,desc:'Una red de caminos en dos tramos y sus matrices'})];
 },
 lee({p,q,i,k,s:tablas,m}){if(tablas<.5)return 'En esta red hay 2 salidas, 3 escalas y 2 llegadas.';if(m<.5)return `De la salida 1 a la escala 2 hay <b>2 caminos</b>. Por eso en ${v('F')} hay un 2 en la primera columna y el segundo renglón.`;const [F,G]=redes({p,q}),I=cual(i),K=cual(k),s=G[K].reduce((z,n,j)=>z+n*F[j][I],0);return `De la salida ${I+1} a la llegada ${K+1} hay <b>${s===1?'una ruta':s+' rutas'}</b>. Por cada escala se multiplican los caminos de los dos tramos, y luego se suman las tres escalas.`},
 meta:({p,q,i,k})=>{const [F,G]=redes({p,q}),I=cual(i),K=cual(k);return G[K].reduce((z,n,j)=>z+n*F[j][I],0)===7}
});

return {paletas,tipos,cierra,homomorfismo,monotona,continua,matrices};
})();
const m_escenas_especiales_js=(()=>{
// Capítulos 9 y 10. Isomorfismos, monos y epis; objetos universales y dualidad.
const {C,lamina,texto,fuerte,romana,mat,rect,punto,linea,trazo,op,fase,pulso,mezcla,punto2,cual,entre,barra,elige,veces,junta,n2,rotulo,cifra,juicio,uno,si,no,sobre,v,lista}=m_dibujo_js;
const {va,vuelve,obj,via,bolsa,hilo,enGrados,ronda}=m_flechas_js;
const {escena}=m_guion_js;
const {bolita,reticula,pintaReticula,primos,divisores,factores,TPRIMO}=m_escenas_comun_js;

// ---------- 9.1 Ida y vuelta ----------
const FI=[1,2,0],ABC=['a','b','c'],TF=['P','S','T'];
const YS=[116,190,264];
const iso=escena({
 tam:[660,372],
 controles:[elige('a','g(1)',ABC,'Y'),elige('b','g(2)',ABC,'Y'),elige('c','g(3)',ABC,'Y')],
 inicio:{a:uno(0,3),b:uno(1,3),c:uno(1,3),t:0,s:0,u:0},libre:{t:1,s:1,u:1},ajuste:{a:uno(0,3),b:uno(1,3),c:uno(2,3),t:1,s:1,u:1},
 pasos:[{ms:1500,a:{t:1}},{ms:1600,a:{s:1}},{ms:1500,a:{a:uno(2,3),b:uno(0,3),c:uno(1,3)}},{ms:1600,a:{u:1}}],
 dibuja({a,b,c:cc,t,s,u}){
  const G=[a,b,cc].map(cual),X=[70,240,410,580],q={ra:20,rb:22,g:3.4};
  let c=['A','B','A','B'].map((n,i)=>op([1,1,s,u][i],bolsa(X[i]-38,78,76,226,{n,T:'O',r:38}))).join('');
  const col=[...TF],pasoG=(x,o,f)=>veces(3,j=>va([x,YS[j]],[X[X.indexOf(x)+1],YS[G[j]]],{...q,T:'Y',o,u:f})).join('');
  c+=FI.map((j,i)=>va([X[0],YS[i]],[X[1],YS[j]],{...q,T:'X',u:t})).join('')+pasoG(X[1],s>0?1:0,s)+FI.map((j,i)=>va([X[2],YS[i]],[X[3],YS[j]],{...q,T:'X',o:u>0?1:0,u})).join('');
  c+=veces(3,i=>bolita([X[0],YS[i]],ABC[i],{T:TF[i],r:17,t:21})+bolita([X[1],YS[i]],String(i+1),{r:17,t:19})+bolita([X[2],YS[i]],ABC[i],{T:TF[i],r:17,t:21,o:s})+bolita([X[3],YS[i]],String(i+1),{r:17,t:19,o:u})).join('');
  const ida=[0,1,2].every(i=>G[FI[i]]===i),reg=[0,1,2].every(j=>FI[G[j]]===j);
  c+=op(s,linea([[X[0],316],[X[0],324],[X[2],324],[X[2],316]],C.suave,1.6)+(ida?si(188,348,10):no(188,348,10))+mat(204,354,`[Y:g]∘[X:f]${ida?' = ':' ≠ '}[X:1]_[O:A]`,{t:21,ancla:'start'}));
  c+=op(u,linea([[X[1],46],[X[1],38],[X[3],38],[X[3],46]],C.suave,1.6)+(reg?si(352,20,10):no(352,20,10))+mat(368,26,`[X:f]∘[Y:g]${reg?' = ':' ≠ '}[X:1]_[O:B]`,{t:21,ancla:'start'}));
  c+=mat(155,98,'f',{t:24,color:C.Xt})+op(s,mat(325,98,'g',{t:24,color:C.Yt}))+op(u,mat(495,98,'f',{t:24,color:C.Xt}));
  return [lamina('',c,{w:660,h:372,desc:'Ir con f, volver con g e ir otra vez con f'})];
 },
 lee({a,b,c,s}){if(s<.5)return `${v('f')} manda a cada letra a un número distinto. Falta escoger un regreso.`;const G=[a,b,c].map(cual),mal=[0,1,2].filter(i=>G[FI[i]]!==i);return mal.length?`Al ir y volver, ${lista(mal.map(i=>v(ABC[i])))} no ${mal.length>1?'regresan':'regresa'} a su lugar.`:`Todos regresan a su lugar, por los dos lados. <b>${v('f')} es un isomorfismo</b> y ${v('g')} es su inversa.`},
 meta:({a,b,c})=>{const G=[a,b,c].map(cual);return [0,1,2].every(i=>G[FI[i]]===i)}
});

// ---------- 9.2 Isomorfos, ¿en dónde? ----------
const perfil=n=>primos(n).map(p=>p[1]).sort((a,b)=>b-a).join();
// Empareja divisores de dos números con la misma forma, exponente por exponente.
function pareja(n,m){const P=primos(n).sort((a,b)=>b[1]-a[1]),Q=primos(m).sort((a,b)=>b[1]-a[1]);return d=>P.reduce((z,[p],i)=>{let e=0,q=d;while(q%p===0){q/=p;e++}return z*Q[i][0]**e},1)}
const LISTA=[6,8,10,12,15,18,27,30,32,42];
const isomundo=escena({
 tam:[660,350],
 controles:[barra('i','Primer número',0,9,1,'N',k=>String(LISTA[Math.round(k)])),barra('j','Segundo número',0,9,1,'N',k=>String(LISTA[Math.round(k)]))],
 inicio:{i:0,j:2,t:0,s:0},libre:{t:1,s:1},ajuste:{i:3,j:5,t:1,s:1},
 pasos:[{ms:1800,a:{t:1}},{ms:1500,a:{s:1}},{ms:2200,a:{i:()=>0,j:()=>1,t:u=>u}},{ms:2200,a:{i:()=>7,j:()=>9,t:u=>u}}],
 dibuja({i,j,t,s}){
  const n=LISTA[Math.round(i)],m=LISTA[Math.round(j)],A=reticula(n,[56,64,210,220],{lmax:96}),B=reticula(m,[394,64,210,220],{lmax:96}),ig=perfil(n)===perfil(m),mismo=A.nodos.length===B.nodos.length,f=ig?pareja(n,m):null;
  const TT=['X','P','S','T','Y','Q','H','N','V','O','P','S'];
  // Si dos parejas van a la misma altura, una línea pasa por arriba y la otra por abajo.
  const par=ig?A.nodos.map(q=>[q.p,B.nodos.find(w=>w.d===f(q.d)).p]):[],panza=([a,b],k)=>{const o=par.find(([p],i)=>i!==k&&Math.abs(p[1]-a[1])<4);return !o?0:a[0]<o[0][0]?36:b[0]>o[1][0]?-36:0};
  let c=op(s,par.map((q,k)=>linea(via(q[0],q[1],{ra:19,rb:19,c:panza(q,k)}).ps,C[TT[k]],2,'none','stroke-dasharray="3 6" opacity=".8"')).join(''));
  c+=pintaReticula(A,{t,r:17,T:k=>ig&&s>.5?TT[k]:'',g:2.8})+pintaReticula(B,{t,r:17,T:k=>ig&&s>.5?TT[A.nodos.findIndex(q=>f(q.d)===B.nodos[k].d)]:'',g:2.8});
  c+=fuerte(161,34,`Divisores de ${n}`,C.tinta,18)+fuerte(499,34,`Divisores de ${m}`,C.tinta,18);
  c+=op(s,juicio(96,322,mismo?1:0,`mismo número (${A.nodos.length}${mismo?'':' y '+B.nodos.length})`,{t:16.5})+juicio(388,322,ig?1:0,ig?'misma forma':'distinta forma',{t:16.5}));
  return [lamina('',c,{w:660,h:350,desc:`Los divisores de ${n} y los de ${m}`})];
 },
 lee({i,j}){const n=LISTA[Math.round(i)],m=LISTA[Math.round(j)],a=divisores(n).length,b=divisores(m).length,ig=perfil(n)===perfil(m);return n===m?'Es el mismo número.':ig?`Hay una traducción de ida y vuelta que respeta quién divide a quién. <b>Son isomorfos en $Pst$ y también en $Set$.</b>`.replace('$Pst$','<strong>Pst</strong>').replace('$Set$','<strong>Set</strong>'):a===b?`Como conjuntos son isomorfos, porque los dos tienen ${a} elementos. <b>Como copos no</b>, porque uno ${primos(n).length<primos(m).length?'es una torre y el otro no':'tiene ramas donde el otro no'}.`:'Ni siquiera tienen el mismo número de divisores. No son isomorfos en ninguno de los dos mundos.'},
 meta:({i,j})=>{const n=LISTA[Math.round(i)],m=LISTA[Math.round(j)];return divisores(n).length===divisores(m).length&&perfil(n)!==perfil(m)&&!(n+m===14&&n*m===48)}
});

// ---------- 9.3 Monos ----------
const FM=[[0,0,1,2],[0,1,2,3]],N4=['1','2','3','4'];
const mono=escena({
 tam:[660,330],
 controles:[elige('f','La flecha f',['junta a dos','no junta a nadie'],'X'),elige('s','s señala al',N4,'Y'),elige('r','t señala al',N4,'H')],
 inicio:{f:[1,0],s:uno(0,4),r:uno(2,4),t:0,u:0},libre:{t:1,u:1},ajuste:{f:[1,0],s:uno(0,4),r:uno(3,4),t:1,u:1},
 pasos:[{ms:1500,a:{t:1}},{ms:1600,a:{u:1}},{ms:1500,a:{r:uno(1,4)}},{ms:1600,a:{f:[0,1]}}],
 dibuja({f,s,r,t,u}){
  const F=FM[cual(f)],S=cual(s),R=cual(r),A=veces(4,i=>[300,70+i*62]),B=veces(4,i=>[526,70+i*62]),x=[92,163],N=cual(f)?4:3;
  let c=bolsa(40,104,104,118,{n:'m',T:'O',r:48})+bolsa(252,34,96,258,{n:'',T:'O',r:44})+bolsa(478,34,96,258,{n:'',T:'O',r:44})+mat(300,320,'a',{t:25,color:C.Ot})+mat(526,320,'b',{t:25,color:C.Ot});
  const fs=F[S],fr=F[R];
  c+=F.map((j,i)=>{const es=u>.5&&(i===S||i===R);return hilo(A[i],B[j],{T:'X',ra:20,rb:22,g:es?4:2.6,u:fase(t,i/7,i/7+.55),o:u>.5&&!es?.4:1})}).join('');
  c+=va(x,A[S],{T:'Y',ra:14,rb:23,c:12,g:4,u,n:'s',t:24,pos:.45})+va(x,A[R],{T:'H',ra:14,rb:23,c:-12,g:4,u,n:'t',t:24,lado:-1,pos:R===3?.44:.62});
  c+=punto(...x,9,C.tinta)+A.map((p,i)=>bolita(p,N4[i],{r:17,t:19,T:u>.5&&i===S&&i===R?'N':u>.5&&i===S?'Y':u>.5&&i===R?'H':''})).join('')+B.slice(0,N).map((p,j)=>bolita(p,'pqrs'[j],{r:17,t:21,T:u<=.5?'':j===fs&&j===fr?(S===R?'N':'Q'):j===fs?'Y':j===fr?'H':''})).join('')+mat(412,52,'f',{t:25,color:C.Xt});
  const ig=fs===fr,jun=S===R;
  c+=op(u,rect(26,244,196,72,ig&&!jun?C.Qs:C.niebla,'none',0,12)+mat(124,272,`[X:f]∘[Y:s] ${ig?'=':'≠'} [X:f]∘[H:t]`,{t:20})+mat(124,301,`[Y:s] ${jun?'=':'≠'} [H:t]`,{t:20}));
  return [lamina('',c,{w:660,h:330,desc:'Dos flechas s y t señalan elementos de a, y luego se aplica f'})];
 },
 lee({f,s,r,u}){if(u<.5)return `Esta ${v('f')} ${cual(f)?'no junta a nadie':'manda al 1 y al 2 al mismo lugar'}. Faltan dos flechas que lleguen a ${v('a')}.`;const F=FM[cual(f)],S=cual(s),R=cual(r);return S===R?'Son la misma flecha, así que esto no prueba nada. Elige dos distintas.':F[S]===F[R]?`${v('s')} y ${v('t')} son distintas, pero después de ${v('f')} ya no se distinguen. <b>${v('f')} no es mono.</b>`:cual(f)?`Con esta ${v('f')}, si ${v('s')} y ${v('t')} son distintas, siguen siéndolo después. <b>Es mono.</b>`:`Estas dos se siguen distinguiendo. Para saber si ${v('f')} es mono hay que probar con todas las parejas.`},
 meta:({f,s,r})=>{const F=FM[cual(f)];return cual(s)!==cual(r)&&F[cual(s)]===F[cual(r)]}
});

// ---------- 9.4 Epis ----------
const FE=[[0,1,3],[0,1,2,3]],casaDe=(x,y,T1,T2,o)=>{const m=q=>C[q];return op(o,linea([[x-28,y],[x,y-26],[x,y]],m(T1),1.5,m(T1))+linea([[x+28,y],[x,y-26],[x,y]],m(T2),1.5,m(T2))+rect(x-24,y,24,34,m(T1))+rect(x,y,24,34,m(T2))+rect(x-24,y,48,34,'none',C.tinta,2,1)+linea([[x-29,y+1],[x,y-27],[x+29,y+1]],C.tinta,2.6)+rect(x-6,y+15,12,19,C.papel,C.tinta,1.6,2))};
const epi=escena({
 tam:[660,340],
 controles:[elige('f','Desde la ventana se ven',['tres casas','todas'],'X')],sueltos:['s','r'],
 inicio:{f:[1,0],s:[0,1,0,1],r:[1,1,0,0],t:0,u:0},libre:{t:1,u:1},ajuste:{f:[1,0],s:[0,1,0,1],r:[1,1,0,0],t:1,u:1},
 pasos:[{ms:1700,a:{t:1}},{ms:1500,a:{u:1}},{ms:1500,a:{r:[0,1,0,1]}},{ms:1500,a:{r:[0,1,1,1]}},{ms:1600,a:{f:[0,1]}}],
 zonas:({s,r})=>[...veces(4,j=>({x:210+j*118,y:220,r:19,nombre:`Con s, la casa ${j+1} es ${s[j]>.5?'amarilla':'morada'}. Cambiar`,puesta:s[j]>.5,parche:{s:s.map((q,i)=>i===j?(q>.5?0:1):q)},ms:260})),...veces(4,j=>({x:210+j*118,y:276,r:19,nombre:`Con t, la casa ${j+1} es ${r[j]>.5?'amarilla':'morada'}. Cambiar`,puesta:r[j]>.5,parche:{r:r.map((q,i)=>i===j?(q>.5?0:1):q)},ms:260}))],
 dibuja({f,s,r,t,u}){
  const F=FE[cual(f)],X=veces(4,j=>210+j*118),TT=q=>q>.5?'P':'T',ojo=[70,96];
  let c=rect(24,52,92,88,C.caja,C.tinta,2.6,6)+linea([[70,52],[70,140]],C.tinta,2.4)+linea([[24,96],[116,96]],C.tinta,2.4)+texto(70,164,'la ventana',C.grafito,15);
  c+=rect(150,176,486,3,C.linea)+op(t,mat(136,58,'f',{t:24,color:C.Xt}));
  c+=X.map((x,j)=>{const ve=F.includes(j);return (ve?va([116,84],[x,93],{T:'X',ra:4,rb:5,g:3,c:14+j*9,u:fase(t,j/8,j/8+.5)}):'')+op(ve?1:.55,casaDe(x,122,'Ns','Ns',1)+casaDe(x,122,TT(s[j]),TT(r[j]),u))+texto(x,197,String(j+1),C.grafito,15,'middle','font-weight="650"')+(ve?'':rotulo(x,84,'no se ve',C.suave,14))}).join('');
  c+=op(u,mat(150,227,'s',{t:26,color:C.Yt})+mat(150,283,'t',{t:26,color:C.Ht})+X.map((x,j)=>[[s[j],220],[r[j],276]].map(([q,y])=>punto(x,y,16,C[TT(q)],C.lamina,2.5)).join('')+(TT(s[j])===TT(r[j])?linea([[x,239],[x,257]],C.S,4):linea([[x-7,241],[x+7,255]],C.Q,3.6)+linea([[x+7,241],[x-7,255]],C.Q,3.6))).join('')
   +texto(395,320,'la mitad izquierda de cada casa la pinta s, y la derecha, t',C.grafito,15));
  return [lamina('',c,{w:660,h:340,desc:'Cuatro casas pintadas de dos maneras y una ventana desde la que se ven algunas'})];
 },
 lee({f,s,r,u}){if(u<.5)return `Desde la ventana se ven ${cual(f)?'las cuatro casas':'tres de las cuatro casas'}. Falta pintarlas.`;const F=FE[cual(f)],dif=veces(4,j=>(s[j]>.5)!==(r[j]>.5)),ve=F.some(j=>dif[j]),d=dif.some(Boolean);return !d?`Las dos maneras de pintar son la misma. ${v('s = t')}.`:ve?`Desde la ventana se nota la diferencia, así que ${v('s ∘ f ≠ t ∘ f')}.`:`Son dos maneras distintas de pintar, pero desde la ventana <b>no se nota</b>. ${v('s ∘ f = t ∘ f')} con ${v('s ≠ t')}, así que ${v('f')} no es epi.`},
 meta:({f,s,r})=>{const F=FE[cual(f)],dif=veces(4,j=>(s[j]>.5)!==(r[j]>.5));return dif.some(Boolean)&&!F.some(j=>dif[j])}
});

// ---------- 9.5 Secciones y retracciones ----------
const COLU=[0,0,1,1,1,2],LET6=['u','v','w','x','y','z'],XC=[150,300,450],ALT=[0,1,0,1,2,0];
const lugarA=i=>[XC[COLU[i]],186-ALT[i]*54];
const seccion=escena({
 tam:[620,340],
 controles:[elige('a','s(1)',LET6,'Y'),elige('b','s(2)',LET6,'Y'),elige('c','s(3)',LET6,'Y')],
 inicio:{a:uno(1,6),b:uno(0,6),c:uno(5,6),t:0,u:0},libre:{t:1,u:1},ajuste:{a:uno(1,6),b:uno(0,6),c:uno(4,6),t:1,u:1},
 pasos:[{ms:1700,a:{t:1}},{ms:1700,a:{u:1}},{ms:1500,a:{b:uno(3,6)}},{ms:1500,a:{a:uno(0,6),b:uno(4,6)}}],
 dibuja({a,b,c:cc,t,u}){
  const S=[a,b,cc].map(cual),y=286;
  let c=rect(84,40,432,186,C.Os,C.O,2,30)+rect(84,256,432,58,C.Os,C.O,2,29)+mat(56,138,'a',{t:27,color:C.Ot})+mat(56,293,'b',{t:27,color:C.Ot});
  c+=[2,3,1].map((h,j)=>rect(XC[j]-27,186-(h-1)*54-27,54,(h-1)*54+54,C.caja,'none',0,27,'opacity=".7"')).join('');
  c+=va([540,140],[540,285],{T:'X',ra:10,rb:12,g:4,u:t,n:'f',t:26})+op(u,va([574,285],[574,140],{T:'Y',ra:10,rb:12,g:4,u,n:'s',t:26,lado:-1,sep:12}));
  c+=XC.map((x,j)=>va([x-10,205],[x-10,y],{T:'X',ra:2,rb:22,g:3,u:t,o:.9})).join('');
  const bien=S.map((i,j)=>COLU[i]===j);
  c+=S.map((i,j)=>va([XC[j]+10,y],lugarA(i),{T:bien[j]?'Y':'Q',ra:20,rb:23,g:3.6,u,c:bien[j]?-22-ALT[i]*8:-10})).join('');
  c+=LET6.map((n,i)=>bolita(lugarA(i),n,{r:18,t:21,T:u>.5&&S.includes(i)?'Y':''})).join('')+XC.map((x,j)=>bolita([x,y],String(j+1),{r:18,t:20,T:u>.5?(bien[j]?'S':'Q'):''})).join('');
  return [lamina('',c,{w:620,h:340,desc:'Seis elementos apilados en tres columnas sobre una base de tres'})];
 },
 lee({a,b,c,u}){if(u<.5)return 'Cada letra baja al número de su columna. Falta decidir a dónde sube cada número.';const S=[a,b,c].map(cual),mal=[0,1,2].filter(j=>COLU[S[j]]!==j);return mal.length?`Desde ${lista(mal.map(j=>String(j+1)))} se sube a otra columna, y al bajar no se regresa al mismo lugar. Todavía no es una sección.`:`Subir con ${v('s')} y bajar con ${v('f')} te deja donde estabas. <b>${v('f ∘ s')} = 1</b>. Hay 2 × 3 × 1 = 6 secciones como esta.`},
 meta:({a,b,c})=>{const S=[a,b,c].map(cual);return S.every((i,j)=>COLU[i]===j)&&!['1,3,5','0,4,5'].includes(S.join())}
});

// ---------- 10.1 Contar funciones ----------
const faro=escena({
 tam:[660,360],
 controles:[barra('m','Elementos de A',0,3,1,'N'),barra('n','Elementos de B',0,4,1,'N')],
 inicio:{m:2,n:3,t:0},libre:{t:1},ajuste:{m:2,n:3,t:1},cartel:0,
 pasos:[{ms:2000,a:{t:1}},{ms:2200,a:{m:()=>3,n:()=>2,t:u=>u}},{ms:1900,a:{m:()=>3,n:()=>1,t:u=>u}},{ms:1900,a:{m:()=>0,n:()=>4,t:u=>u}},{ms:1500,a:{m:()=>2,n:()=>0,t:u=>u}}],
 dibuja({m,n,t}){
  m=Math.round(m);n=Math.round(n);const tot=n===0?(m===0?1:0):n**m,cols=tot<=1?1:tot<=4?tot:tot<=9?Math.min(tot,5):tot<=16?8:tot<=27?9:11,filas=Math.max(1,Math.ceil(tot/cols)),W=Math.min(150,620/cols),H=Math.min(150,262/filas),e=Math.min(W/70,H/72);
  let c='';
  veces(tot,k=>{const i=k%cols,j=Math.floor(k/cols),x=330+(i-(Math.min(cols,tot-j*cols)-1)/2)*W,y=58+H*(j+.5)+(262-H*filas)/2,ya=q=>y+(q-(m-1)/2)*15*e,yb=q=>y+(q-(n-1)/2)*13*e,o=fase(t,k/tot*.7,k/tot*.7+.3);let z=k,d='';
   for(let q=0;q<m;q++){const w=z%n;z=Math.floor(z/n);d+=linea([[x-16*e,ya(q)],[x+16*e,yb(w)]],C.X,1.7*Math.max(1,e))}
   c+=op(o,rect(x-W*.44,y-H*.44,W*.88,H*.88,tot===1?C.Ss:C.caja,tot===1?C.S:C.linea,tot===1?3:1.2,8)+d+veces(m,q=>punto(x-16*e,ya(q),3.4*Math.max(1,e*.9),C.grafito)).join('')+veces(n,q=>punto(x+16*e,yb(q),3.4*Math.max(1,e*.9),C.grafito)).join(''))});
  if(!tot)c+=texto(330,190,'no hay ninguna',C.Qt,22,'middle','font-weight="650"')+texto(330,218,'los elementos de A no tienen a dónde ir',C.grafito,16);
  if(tot===1&&m===0)c+=op(t,texto(330,300,'no hay nadie que tenga que elegir',C.grafito,16));
  const dice=q=>q===0?'vacío':q===1?'un elemento':q+' elementos';
  c+=mat(330,38,`[O:A] → [O:B]`,{t:23})+texto(278,37,dice(m),C.grafito,16,'end')+texto(382,37,dice(n),C.grafito,16,'start')+texto(330,350,`${tot===0?'ninguna función':tot===1?'exactamente una función':tot+' funciones'}`,tot===1?C.St:C.tinta,18,'middle','font-weight="650"');
  return [lamina('',c,{w:660,h:360,desc:`Todas las funciones de ${m} elementos a ${n}`})];
 },
 lee({m,n}){m=Math.round(m);n=Math.round(n);const tot=n===0?(m===0?1:0):n**m;return n===1?`Si ${v('B')} tiene un solo elemento, todos van a él. <b>Hay exactamente una función</b>, sin importar cuántos sean en ${v('A')}.`:m===0?`Si ${v('A')} está vacío, <b>hay exactamente una función</b>, sin importar cómo sea ${v('B')}.`:n===0?'Si hay alguien que tiene que elegir y no hay de dónde, no hay ninguna función.':`Cada uno de los ${m} elige entre ${n}, así que hay ${Array(m).fill(n).join(' × ')}${m>1?' = '+tot:''} funciones.`},
 meta:({m,n})=>Math.round(n)===0&&Math.round(m)===0
});

// ---------- 10.2 Único salvo isomorfismo único ----------
const DOS=['u','v'];
const unico=escena({
 tam:[620,330],
 controles:[elige('p','Primero',DOS,'S'),elige('q','Después',DOS,'S')],
 inicio:{a:0,b:0,c:0,d:0,p:[1,0],q:[1,0]},libre:{a:1,b:1,c:1,d:1},ajuste:{a:1,b:1,c:1,d:1,p:[1,0],q:[1,0]},
 pasos:[{ms:1500,a:{a:1}},{ms:1500,a:{b:1}},{ms:1700,a:{c:1}},{ms:1700,a:{d:1}}],
 dibuja({a,b,c:k,d}){
  const T1=[196,170],T2=[424,170],otros=[[60,60],[310,44],[560,60],[60,284],[310,300],[560,284]],Q={ra:28,rb:29,t:25,g:4.2};
  let c=otros.map(p=>va(p,T1,{T:'S',ra:12,rb:33,g:2.2,u:a,o:.55})+va(p,T2,{T:'S',ra:12,rb:33,g:2.2,u:b,o:.55})).join('')+otros.map(p=>punto(...p,7,C.suave)).join('');
  c+=va(T2,T1,{...Q,T:'S',c:-24,u:a,n:'u',lado:-1})+va(T1,T2,{...Q,T:'S',c:-24,u:b,n:'v',lado:-1});
  c+=op(k,vuelve(T1,180,{T:'I',r:27,R:26,g:3.4,n:'[S:u]∘[S:v] = [X:1]_[O:T]',t:20,sep:16}))+op(d,vuelve(T2,0,{T:'I',r:27,R:26,g:3.4}));
  c+=op(d,mat(536,130,"[S:v]∘[S:u] = [X:1]_[O:T']",{t:20,halo:true}))+obj(T1,'T',{r:23,t:28,T:'O'})+obj(T2,"T'",{r:23,t:28,T:'O'});
  return [lamina('',c,{w:620,h:330,desc:'Dos objetos terminales y las flechas únicas entre ellos'})];
 },
 lee({p,q}){const a=cual(p),b=cual(q);return a===b?`Las dos ${a?'salen de '+v('T'):'salen de '+v("T'")}, así que no embonan. Elige otra pareja.`:a===1?`Primero ${v('v')} y luego ${v('u')} es una flecha de ${v('T')} a ${v('T')}. Ahí solo puede haber una, y ya la conocemos. <b>Es la identidad.</b>`:`Primero ${v('u')} y luego ${v('v')} va de ${v("T'")} a ${v("T'")}. Por la misma razón, es la identidad de ${v("T'")}.`},
 meta:({p,q})=>cual(p)===1&&cual(q)===0
});

// ---------- 10.3 Extremos en un copo ----------
const DOCE=[1,2,3,4,6,12],R12=reticula(12,[196,58,230,232],{lmax:104});
const extremos=escena({
 tam:[640,340],
 controles:[],sueltos:['k'],
 inicio:{k:[1,1,1,1,1,1],t:0},libre:{t:1},ajuste:{k:[1,1,1,1,1,1],t:1},
 pasos:[{ms:1600,a:{t:1}},{ms:1500,a:{k:[1,1,1,1,1,0]}},{ms:1500,a:{k:[0,1,1,1,1,1]}},{ms:1500,a:{k:[0,1,1,0,1,0]}},{ms:1500,a:{k:[0,1,0,1,0,0]}}],
 zonas:({k})=>R12.nodos.map((q,i)=>({x:q.p[0],y:q.p[1],r:21,nombre:`${q.d}: ${k[i]>.5?'está':'no está'}. Cambiar`,puesta:k[i]>.5,parche:{k:k.map((w,j)=>j===i?(w>.5?0:1):w)},ms:280})),
 dibuja({k,t}){
  const hay=DOCE.filter((_,i)=>k[i]>.5),ini=hay.find(d=>hay.every(e=>e%d===0)),ter=hay.find(d=>hay.every(e=>d%e===0)),P=d=>R12.nodos[DOCE.indexOf(d)].p;
  // Flechas inmediatas entre los que quedan.
  let c='';
  for(const a of hay)for(const b of hay)if(a<b&&b%a===0&&!hay.some(e=>e!==a&&e!==b&&e%a===0&&b%e===0))c+=va(P(a),P(b),{T:'N',ra:23,rb:24,g:2.8,u:t});
  c+=R12.nodos.map((q,i)=>{const on=k[i],T=q.d===ter?'S':'',hueco=q.d===ini&&!T&&t>.5;return op(mezcla(.3,1,on),(on<.5?punto(...q.p,19,C.lamina,C.suave,1.5,'stroke-dasharray="4 4"')+mat(q.p[0],q.p[1]+6.5,String(q.d),{t:19,color:C.suave}):hueco?punto(...q.p,25,'none',C.S,2,'stroke-dasharray="5 4"')+punto(...q.p,20,C.caja,C.S,3)+mat(q.p[0],q.p[1]+7,String(q.d),{t:21,color:C.St}):bolita(q.p,String(q.d),{r:20,t:21,T,brillo:T&&t>.8?.6:0})))}).join('');
  const x=478,ficha=(y,lleno,n,d)=>rect(x-12,y-26,150,60,d?(lleno?C.Ss:C.caja):C.niebla,d&&!lleno?C.S:'none',2,12)+texto(x,y-3,n,d?C.St:C.grafito,16,'start','font-weight="650"')+texto(x,y+21,d?`es el ${d}`:'no hay',d?C.St:C.suave,17,'start');
  c+=op(t,ficha(118,true,'terminal',ter)+ficha(236,false,'inicial',ini))+texto(312,330,'pulsa un número para quitarlo o ponerlo',C.suave,14);
  c+=texto(40,110,'Todos llegan',C.St,15,'start')+texto(40,130,'al terminal',C.St,15,'start')+texto(40,228,'El inicial',C.St,15,'start')+texto(40,248,'llega a todos',C.St,15,'start');
  return [lamina('',c,{w:640,h:340,desc:'Los divisores de 12, con algunos quitados'})];
 },
 lee({k}){const h=DOCE.filter((_,i)=>k[i]>.5),ini=h.find(d=>h.every(e=>e%d===0)),ter=h.find(d=>h.every(e=>d%e===0)),mx=h.filter(a=>!h.some(b=>b!==a&&b%a===0)),mn=h.filter(a=>!h.some(b=>b!==a&&a%b===0));return !h.length?'La categoría vacía no tiene inicial ni terminal, porque no tiene objetos.':`${ter?`El ${ter} recibe una flecha de cada uno, así que es <b>terminal</b>.`:`No hay terminal. ${lista(mx.map(String))} están hasta arriba, pero no se comparan.`} ${ini?`El ${ini} llega a todos, así que es <b>inicial</b>.`:`No hay inicial, porque ${lista(mn.map(String))} están hasta abajo y no se comparan.`}`},
 meta:({k})=>{const h=DOCE.filter((_,i)=>k[i]>.5);return h.length>1&&!h.some(d=>h.every(e=>e%d===0))&&!h.some(d=>h.every(e=>d%e===0))}
});

// ---------- 10.4 Voltear las flechas ----------
const IDEAS=[
 {n:'mono',d:'epi',p:[[90,150],[250,150],[410,150]],f:[[0,1,'Y',14,'s'],[0,1,'H',-14,'t'],[1,2,'X',0,'f']],s:['{si }[X:f]∘[Y:s] = [X:f]∘[H:t]{, entonces }[Y:s] = [H:t]','{si }[Y:s]∘[X:f] = [H:t]∘[X:f]{, entonces }[Y:s] = [H:t]']},
 {n:'terminal',d:'inicial',p:[[250,150],[100,70],[400,70],[100,236],[400,236]],f:[[1,0,'S',0,''],[2,0,'S',0,''],[3,0,'S',0,''],[4,0,'S',0,'']],s:['{de cada objeto llega una sola}','{a cada objeto sale una sola}'],k:0},
 {n:'producto',d:'coproducto',p:[[250,196],[90,196],[410,196],[250,60]],f:[[0,1,'X','','p'],[0,2,'Y','','q'],[3,1,'X',0,'f'],[3,2,'Y',0,'g'],[3,0,'S',0,'k']],s:['{se sale hacia }[O:a]{ y }[O:b]','{se llega desde }[O:a]{ y }[O:b]'],k:0},
 {n:'sección',d:'retracción',p:[[120,150],[380,150]],f:[[0,1,'Y',20,'s'],[1,0,'X',20,'f']],s:['[X:f]∘[Y:s] = [X:1]','[Y:s]∘[X:f] = [X:1]']},
 {n:'isomorfismo',d:'isomorfismo',p:[[120,150],[380,150]],f:[[0,1,'X',20,'f'],[1,0,'Y',20,'g']],s:['{hay ida y vuelta}','{hay vuelta e ida}']}];
const dual=escena({
 tam:[640,330],
 controles:[elige('c','Idea',IDEAS.map(q=>q.n),'N'),barra('u','Voltear',0,1,.05,'X',v=>Math.round(v*100)+' %')],
 inicio:{c:uno(0,5),u:0},ajuste:{c:uno(0,5),u:0},
 pasos:[{ms:900,a:{u:0}},{ms:2200,a:{u:1}},{ms:3000,a:{c:()=>uno(1,5),u:u=>fase(u,.3,1)}},{ms:3000,a:{c:()=>uno(2,5),u:u=>fase(u,.3,1)}}],
 dibuja({c:cc,u}){
  const q=IDEAS[cual(cc)],ob=q.p,Q={ra:22,rb:23,t:23,g:4};
  // La flecha se recoge hacia donde nacía y vuelve a crecer desde la otra punta.
  let c=q.f.map(([a,b,T,k,n],i)=>{const w=entre(u*1.5-i*.5/q.f.length),pq=k||0,opt={...Q,T,guion:n==='k',lado:pq<0?-1:1};return w<.5?va(ob[a],ob[b],{...opt,c:pq,n,u:1-2*w,tenue:.18}):va(ob[b],ob[a],{...opt,c:-pq,n,lado:-(opt.lado),u:2*w-1,tenue:.18})}).join('');
  c+=ob.map((p,i)=>q.k===i?obj(p,'',{r:17,T:'S'}):punto(...p,9,C.tinta)).join('');
  const lado=(x,n,cat,frase,on,T)=>op(mezcla(.38,1,on),rect(x,y0,176,68,C[T+'s'],'none',0,12)+mat(x+12,y0+27,cat,{t:22,ancla:'start',color:C[T+'t']})+fuerte(x+164,y0+27,n,C[T+'t'],17,'end')+texto(x+12,y0+53,frase,C.tinta,13,'start')),y0=0;
  const v0=1-fase(u,.3,.7),X=452;
  const panel=(y,n,cat,frase,on,T)=>op(mezcla(.36,1,on),rect(X,y,176,84,C[T+'s'],'none',0,12)+mat(X+14,y+32,cat,{t:25,ancla:'start',color:C[T+'t']})+fuerte(X+14,y+58,n,C[T+'t'],18,'start'));
  c+=panel(58,q.n,'𝒞','',v0,'M')+panel(168,q.d,'𝒞^{op}','',1-v0,'M');
  c+=rect(40,268,400,44,C.niebla,'none',0,12)+mat(240,297,q.s[u<.5?0:1].replaceAll(' ','\u00a0'),{t:20});
  return [lamina('',c,{w:640,h:330,desc:'Un diagrama cuyas flechas se voltean'})];
 },
 lee({c}){const q=IDEAS[cual(c)];return q.n===q.d?`Al voltear las flechas queda la misma idea. <b>Es su propia dual.</b>`:`Lo que en ${v('𝒞')} es ${q.n}, en la opuesta es <b>${q.d}</b>. Cada cosa que se demuestra de una vale para la otra, con las flechas volteadas.`},
 meta:({c,u})=>cual(c)===4&&u>.9
});

return {iso,isomundo,mono,epi,seccion,faro,unico,extremos,dual};
})();
const m_escenas_universales_js=(()=>{
// Capítulos 11 y 12. Productos, coproductos, productos fibrados y sumas amalgamadas.
const {C,lamina,texto,fuerte,romana,mat,rect,punto,linea,trazo,op,fase,pulso,mezcla,punto2,cual,entre,barra,elige,veces,junta,n2,rotulo,cifra,juicio,uno,si,no,sobre,v,lista,camino}=m_dibujo_js;
const {va,vuelve,obj,via,bolsa,hilo,enGrados,ronda,esquina,persona,porCamino}=m_flechas_js;
const {escena}=m_guion_js;
const {bolita,reticula,pintaReticula,mcd,mcm,divisores}=m_escenas_comun_js;

// ---------- 11.1 La comida corrida ----------
const AGUA=['jamaica','horchata','limón'],GUISO=['mole','rajas','tinga','nopal'],TA=['Z','N','S'],TG=['T','P','Q','S'];
const cx=i=>318+i*92,cy=j=>74+j*52;
// Una banderita marca la casilla del reto. La estrella se guarda para el lugar vacío del capítulo 15.
const bandera=(x,y,color,o=1)=>op(o,linea([[x,y+13],[x,y-12]],C.tinta,2.4)+linea([[x,y-12],[x+17,y-6],[x,y]],color,1.4,color));
const comida=escena({
 tam:[640,370],
 controles:[elige('f','Agua',AGUA,'X'),elige('g','Guisado',GUISO,'Y')],
 inicio:{t:0,p:0,q:0,k:0,f:uno(0,3),g:uno(2,4)},libre:{t:1,p:0,q:1,k:1},ajuste:{t:1,p:0,q:1,k:1,f:uno(1,3),g:uno(2,4)},
 pasos:[{ms:1700,a:{t:1}},{ms:1500,a:{p:1}},{ms:1700,a:{p:0,q:1}},{ms:1500,a:{k:1}},{ms:1900,a:{f:uno(1,3),g:uno(1,4)}}],
 dibuja({t,p,q,k,f,g}){
  const I=cual(f),J=cual(g),X=f.reduce((s,w,i)=>s+w*cx(i),0),Y=g.reduce((s,w,j)=>s+w*cy(j),0),P=[cx(0),cy(3)];
  let c=rect(cx(0)-40,cy(0)-26,264,208,C.niebla,'none',0,14);
  c+=junta(3,i=>junta(4,j=>op(fase(t,(i+j)/9,(i+j)/9+.4),rect(cx(i)-38,cy(j)-22,76,44,C.caja,C.linea,1.6,10)+punto(cx(i)-13,cy(j),7,C[TA[i]])+rect(cx(i)+5,cy(j)-7,14,14,C[TG[j]],'none',0,3))));
  c+=AGUA.map((a,i)=>punto(cx(i),306,7,C[TA[i]])+texto(cx(i),334,a,C.tinta,15)).join('')+GUISO.map((a,j)=>rect(250,cy(j)-7,14,14,C[TG[j]],'none',0,3)).join('');
  c+=linea([[cx(0)-36,318+24],[cx(2)+36,318+24]],C.linea,1.2)+mat(cx(1),363,'[O:a]',{t:23})+mat(cx(2)+66,cy(0)+4,'[O:a] × [O:b]',{t:22});
  // Las dos sombras de una casilla.
  const sombra=(x,y,o)=>op(o,linea([[x,y+22],[x,292]],C.X,3.4,'none','stroke-dasharray="6 6"')+linea([[x-38,y],[272,y]],C.Y,3.4,'none','stroke-dasharray="6 6"')+punto(x,306,12,'none',C.X,3)+rect(243,y-13,27,27,'none',C.Y,3,7));
  c+=sombra(cx(2),cy(1),p)+op(p,rect(cx(2)-39,cy(1)-23,78,46,'none',C.P,3.6,11));
  c+=sombra(X,Y,Math.min(q,k));
  c+=op(k,rect(X-39,Y-23,78,46,'none',C.S,4,11));
  c+=op(q,persona(70,112,{e:1.1,color:C.tinta})+mat(70,158,'[O:x]',{t:24}));
  c+=op(q*(1-k*.55),va([70,130],[186,cy(J)],{T:'Y',ra:36,rb:1,c:-6,g:3.8,n:'g',t:24})+va([70,130],[X,306],{T:'X',ra:40,rb:16,c:-52,g:3.8,n:'f',t:24,lado:-1}));
  c+=va([70,106],[X,Y],{T:'S',ra:30,rb:42,c:J===0?64:52,g:4,guion:true,u:k,n:'∃!k',t:25,pos:.3-.055*I});
  c+=mat(257,cy(3)+42,'[O:b]',{t:23,halo:true});
  c+=GUISO.map((a,j)=>texto(236,cy(j)+5,a,C.tinta,15,'end',`stroke="${C.lamina}" stroke-width="5" paint-order="stroke"`)).join('');
  c+=bandera(cx(2)+24,cy(3)-24,C.P,q>.5?1:0);
  return [lamina('',c,{w:640,h:370,desc:'Una cuadrícula con todas las parejas de agua y guisado'})];
 },
 lee({f,g,q,k}){if(q<.5)return 'Con 3 aguas y 4 guisados hay 3 × 4 = 12 casillas, una por cada comida posible.';return `${v('f(x)')} es agua de ${AGUA[cual(f)]} y ${v('g(x)')} es ${GUISO[cual(g)]}.${k<.5?' Falta encontrar la casilla con esas dos sombras.':''} ${k<.5?'':`La única casilla con esas dos sombras es <b>(${AGUA[cual(f)]}, ${GUISO[cual(g)]})</b>, así que ${v('k(x)')} tiene que ser esa.`}`},
 meta:({f,g})=>cual(f)===2&&cual(g)===3
});

// ---------- 11.2 Ni menos ni más ----------
const forzada=escena({
 tam:[640,340],
 controles:[elige('w','Candidato',['le falta una','justo','le sobra una'],'N'),elige('f','f(x)',['1','2','3'],'X'),elige('g','g(x)',['1','2','3'],'Y')],
 inicio:{w:uno(1,3),f:uno(0,3),g:uno(1,3),t:0},libre:{t:1},ajuste:{w:uno(1,3),f:uno(0,3),g:uno(1,3),t:1},
 pasos:[{ms:1700,a:{t:1}},{ms:1900,a:{w:uno(0,3),f:uno(2,3),g:uno(0,3)}},{ms:1900,a:{w:uno(2,3),f:uno(0,3),g:uno(2,3)}},{ms:1700,a:{w:uno(1,3)}}],
 dibuja({w,f,g,t}){
  const I=cual(f),J=cual(g),W=cual(w),gx=i=>286+i*84,gy=j=>66+j*68,falta=I===2&&J===0,sobra=I===1&&J===1,n=W===0&&falta?0:W===2&&sobra?2:1;
  let c=rect(236,28,268,212,C.niebla,'none',0,16);
  c+=junta(3,i=>junta(3,j=>{const h=i===2&&j===0?1-w[0]:1,d=i===1&&j===1?w[2]:0,es=i===I&&j===J,T=es?'S':'';return op(mezcla(.12,1,h),bolita([gx(i)-d*15,gy(j)],'',{r:15,T}))+(d>.01?op(d,bolita([gx(i)+15,gy(j)],'',{r:15,T})):'')+(h<.5?op(1-h,linea([[gx(i)-9,gy(j)-9],[gx(i)+9,gy(j)+9]],C.Q,3)+linea([[gx(i)+9,gy(j)-9],[gx(i)-9,gy(j)+9]],C.Q,3)):'')}));
  const x=[58,134];
  // La verde pasa entre el 1 y el 2 de b, corre por el pasillo de la cuadrícula y baja junto a la columna que le toca.
  const pasa=(ps,q)=>{const m=ps.length-1,cerca=(a,b,r)=>punto2(a,b,r/Math.hypot(b[0]-a[0],b[1]-a[1]));return porCamino(camino([cerca(ps[0],ps[1],17),...ps.slice(1,m),cerca(ps[m],ps[m-1],19)],22).ps,{g:3.6,t:24,...q})};
  c+=va(x,[186,gy(J)],{T:'Y',ra:17,rb:19,g:3.6,n:'g',t:24,u:t,lado:J===0?1:-1})+pasa([x,[58,329],[gx(I),329],[gx(I),296]],{T:'X',n:'f',lado:1,pos:.24,u:t});
  if(n===1)c+=pasa([x,[186,100],[gx(I)-42,100],...(J===2?[[gx(I)-42,172]]:[]),[gx(I),gy(J)]],{T:'S',guion:true,u:fase(t,.4,1),n:'∃!k',pos:(J===2?70:62)/(150+84*I+(J===2?90:30)),sep:J?17:16,lado:J?1:-1});
  if(n===2)c+=pasa([x,[186,106],[gx(I)-46,106],[gx(I)-15,gy(J)]],{T:'S',guion:true})+mat(318,146,'k',{t:24,color:C.St})+pasa([[58,130],[186,92],[gx(I)+15,92],[gx(I)+15,gy(J)]],{T:'Q',guion:true,n:"k'",pos:.2,sep:17});
  c+=veces(3,i=>bolita([gx(i),296],String(i+1),{r:15,t:18,T:i===I?'X':''})).join('')+veces(3,j=>bolita([186,gy(j)],String(j+1),{r:15,t:18,T:j===J?'Y':''})).join('')+mat(556,302,'[O:a]',{t:24})+mat(186,254,'[O:b]',{t:24,halo:true})+mat(534,60,'[O:v]',{t:26});
  c+=obj(x,'x',{r:17,t:23})+op(fase(t,.6,1),rect(505,112,134,66,n===1?C.Ss:C.Qs,'none',0,12)+fuerte(572,140,n===0?'no hay':n===1?'hay una':'hay dos',n===1?C.St:C.Qt,18)+texto(572,164,n===0?'falta existencia':n===1?'y es la única':'falta unicidad',C.grafito,14.5));
  return [lamina('',c,{w:640,h:340,desc:'Tres candidatos a producto, uno incompleto, uno justo y uno con repetidos'})];
 },
 lee({w,f,g}){const W=cual(w),I=cual(f)+1,J=cual(g)+1;return W===0?(I===3&&J===1?`Nadie en ${v('v')} tiene sombras 3 y 1. <b>No existe</b> ${v('k')}, así que este candidato no sirve.`:'Este pedido sí se puede atender, pero hay otro que no. Un producto tiene que atenderlos <b>todos</b>.'):W===2?(I===2&&J===2?`Hay dos con las mismas sombras. ${v('k')} existe, pero <b>no es única</b>.`:'Este pedido tiene una sola respuesta, pero hay otro con dos. Un producto tiene que dar <b>siempre una</b>.'):`Con la cuadrícula completa y sin repetidos, para cada par de sombras hay <b>exactamente una</b> respuesta.`},
 meta:({w,f,g})=>cual(w)===2&&cual(f)===1&&cual(g)===1
});

// ---------- 11.3 Máximo común divisor y mínimo común múltiplo ----------
const OA=[4,6,10,12],OB=[6,9,15,18];
const mcdmcm=escena({
 tam:[640,360],
 controles:[elige('a','a',OA.map(String),'X'),elige('b','b',OB.map(String),'P')],
 inicio:{a:uno(0,4),b:uno(0,4),t:0,d:0,m:0},libre:{t:1,d:1,m:1},ajuste:{a:uno(0,4),b:uno(0,4),t:1,d:1,m:1},
 pasos:[{ms:1800,a:{t:1}},{ms:1500,a:{d:.5}},{ms:1500,a:{d:1}},{ms:1500,a:{m:1}},{ms:2200,a:{a:()=>uno(1,4),b:()=>uno(2,4),t:u=>u}}],
 dibuja({a,b,t,d,m}){
  const A=OA[cual(a)],B=OB[cual(b)],M=mcm(A,B),D=mcd(A,B),R=reticula(M,[150,38,300,276],{lmax:106}),com=q=>A%q.d===0&&B%q.d===0,arr=q=>q.d%A===0&&q.d%B===0,r=R.nodos.length>9?16:18.5;
  const N=R.nodos,P=x=>N.find(q=>q.d===x).p;
  let c=op(fase(d,0,.5),N.filter(com).map(q=>punto(...q.p,r+9,C.Ss)).join(''));
  if(D!==A&&D!==B)c+=op(d>.9?1:0,va(P(D),P(A),{T:'S',ra:r+5,rb:r+6,g:4.6})+va(P(D),P(B),{T:'S',ra:r+5,rb:r+6,g:4.6}));
  if(M!==A&&M!==B)c+=op(m,va(P(A),P(M),{T:'T',ra:r+5,rb:r+6,g:4.6})+va(P(B),P(M),{T:'T',ra:r+5,rb:r+6,g:4.6}));
  c+=pintaReticula(R,{t,r,tam:r,g:2.4,T:i=>{const x=N[i].d;return d>.9&&x===D&&x!==A&&x!==B?'S':m>.5&&x===M&&x!==A&&x!==B?'T':x===A?'X':x===B?'P':d>.9&&x===D?'S':''},o:i=>1,of:(i,j)=>{const p=N[i].d,q=N[j].d;return .75*(D!==A&&D!==B&&p===D&&(q===A||q===B)&&d>.9?0:M!==A&&M!==B&&q===M&&(p===A||p===B)?1-m:1)}});
  const x=482,f=(y,T,n,k,z,o)=>op(o,rect(x-14,y-28,164,72,C[T+'s'],'none',0,12)+texto(x,y-4,n,C[T+'t'],15.5,'start','font-weight="650"')+mat(x,y+27,k,{t:25,ancla:'start',color:C[T+'t']})+fuerte(x+138,y+27,String(z),C[T+'t'],24,'end'));
  c+=f(96,'T','coproducto','{mcm}',M,m)+f(250,'S','producto','{mcd}',D,fase(d,.6,1));
  c+=mat(56,70,`[O:a] = [X:${A}]`,{t:24})+mat(56,102,`[O:b] = [P:${B}]`,{t:24});
  return [lamina('',c,{w:640,h:360,desc:`Los divisores de ${M}, con ${A} y ${B} señalados`})];
 },
 lee({a,b}){const A=OA[cual(a)],B=OB[cual(b)],M=mcm(A,B),D=mcd(A,B),k=divisores(M).filter(q=>A%q===0&&B%q===0);return `Dividen a ${A} y a ${B}: ${lista(k.map(String))}. Todos ellos dividen al ${D}, que es su <b>máximo común divisor</b>. Hacia arriba, el primero al que llegan los dos es ${M}.`},
 meta:({a,b})=>mcd(OA[cual(a)],OB[cual(b)])===6&&mcm(OA[cual(a)],OB[cual(b)])===36
});

// ---------- 11.4 Juntar sin confundir ----------
const FRU=[['mango','P'],['uva','T'],['kiwi','S']];
const juntar=escena({
 tam:[640,350],
 controles:[elige('w','Juntar con',['unión','unión ajena'],'S'),elige('f','f manda la uva de A al',['rojo','azul'],'X'),elige('g','g manda la uva de B al',['rojo','azul'],'Y')],
 inicio:{w:[0,1],f:[1,0],g:[0,1],t:0,s:0,k:0,e:0},libre:{t:1,s:1,k:1,e:1},ajuste:{w:[0,1],f:[1,0],g:[0,1],t:1,s:1,k:1,e:1},
 pasos:[{ms:1700,a:{t:1}},{ms:1500,a:{s:1}},{ms:1500,a:{e:1}},{ms:1600,a:{k:1}},{ms:1900,a:{w:[1,0]}},{ms:1600,a:{g:[1,0]}}],
 dibuja({w,f,g,t,s,k,e}){
  const un=w[0],A=[[130,104],[130,154]],B=[[130,264],[130,314]],m=[[318,98],[318,mezcla(164,199,un)],[318,mezcla(232,199,un)],[318,300]],Z=[[552,130],[552,256]],fi=cual(f),gi=cual(g),mal=un>.5&&fi!==gi;
  const fru=(p,i,b)=>punto(p[0],p[1],15,C[FRU[i][1]+'s'],C[FRU[i][1]],2.6)+punto(p[0],p[1],7,C[FRU[i][1]])+(b?texto(p[0]+(b<0?-24:24),p[1]+5,FRU[i][0],C.grafito,14.5,b<0?'end':'start'):'');
  let c=bolsa(18,54,146,128,{T:'O',r:30})+bolsa(18,214,146,128,{T:'O',r:30})+bolsa(262,54,112,288,{T:'S',r:50})+bolsa(504,82,96,222,{T:'O',r:44})+mat(91,46,'A',{t:24,color:C.Ot})+mat(91,206,'B',{t:24,color:C.Ot})
   +op(e,mat(42,80,'f',{t:23,color:C.Xt})+mat(42,240,'g',{t:23,color:C.Yt})+[[104,0],[154,fi],[264,gi],[314,1]].map(([y,z])=>punto(42,y,9,C[z?'X':'Z'],C.lamina,2)).join(''))+mat(318,38,un>.5?'[O:A] ∪ [O:B]':'[O:A] ⊔ [O:B]',{t:24})+mat(552,70,'[O:x]',{t:25});
  c+=va(A[0],m[0],{T:'X',ra:19,rb:20,g:3,u:t})+va(A[1],m[1],{T:'X',ra:19,rb:20,g:3,u:t})+va(B[0],m[2],{T:'Y',ra:19,rb:20,g:3,u:t})+va(B[1],m[3],{T:'Y',ra:19,rb:20,g:3,u:t});
  c+=op(k,va(m[0],Z[0],{T:'S',ra:19,rb:26,g:3.2,guion:true})+va(m[1],Z[fi],{T:mal?'Q':'S',ra:19,rb:26,g:3.2,guion:true})+va(m[2],Z[gi],{T:mal?'Q':'S',ra:19,rb:26,g:3.2,guion:true})+va(m[3],Z[1],{T:'S',ra:19,rb:26,g:3.2,guion:true}));
  const et=(p,n,T,q)=>op(s*q,rect(p[0]+17,p[1]-25,20,20,C[T],'none',0,6)+fuerte(p[0]+27,p[1]-10,n,C.sobre,14));
  c+=fru(A[0],0,-1)+fru(A[1],1,-1)+fru(B[0],1,-1)+fru(B[1],2,-1)+fru(m[0],0)+fru(m[1],1)+fru(m[2],1)+fru(m[3],2)+et(m[0],'A','X',1-un)+et(m[1],'A','X',1-un)+et(m[2],'B','Y',1-un)+et(m[3],'B','Y',1-un);
  c+=Z.map((p,i)=>punto(...p,21,C[i?'X':'Z'],C.lamina,3)).join('');
  c+=op(k,rect(406,310,220,32,mal?C.Qs:C.Ss,'none',0,10)+texto(516,331,mal?'la uva no puede ir a dos':'hay una sola manera',mal?C.Qt:C.St,16,'middle','font-weight="650"'));
  return [lamina('',c,{w:640,h:350,desc:'Dos bolsas de fruta que se vacían en una'})];
 },
 lee({w,f,g,e}){if(e<.5)return 'En la bolsa verde hay un lugar por cada fruta de las dos bolsas. En total son 2 + 2 = 4.';const u=cual(w)===0,ig=cual(f)===cual(g);return !u?`Cada uva recuerda de qué bolsa vino. Así ${v('f')} y ${v('g')} se pueden obedecer al mismo tiempo, digan lo que digan. <b>Esto es el coproducto.</b>`:ig?`Por suerte ${v('f')} y ${v('g')} están de acuerdo con la uva. Pero la unión solo sirve cuando hay suerte.`:`En la unión la uva aparece una sola vez. ${v('f')} la quiere en el ${cual(f)?'azul':'rojo'} y ${v('g')}, en el ${cual(g)?'azul':'rojo'}. <b>No se puede.</b>`},
 meta:({w,f,g})=>cual(w)===0&&cual(f)!==cual(g)
});

// ---------- 11.5 Producto de espacios ----------
const FORMA=[['un cuadrado','un cilindro acostado'],['un cilindro','una dona']];
function superficie(A,B,gira){
 // A y B: 0 segmento, 1 círculo. Devuelve la función (u,v) → [x,y,z] con x a la derecha, y hacia arriba y z hacia quien mira.
 const T=2*Math.PI,g=gira*Math.PI/180,cg=Math.cos(g),sg=Math.sin(g),inc=A&&B?.95:.42,ci=Math.cos(inc),si_=Math.sin(inc);
 const f=(u,w)=>A&&B?[(92+40*Math.cos(T*w))*Math.cos(T*u),40*Math.sin(T*w),(92+40*Math.cos(T*w))*Math.sin(T*u)]:A?[74*Math.cos(T*u),(w-.5)*190,74*Math.sin(T*u)]:B?[(u-.5)*210,68*Math.cos(T*w),68*Math.sin(T*w)]:[(u-.5)*190,(w-.5)*190,0];
 return (u,w)=>{let [x,y,z]=f(u,w);[x,z]=[x*cg+z*sg,-x*sg+z*cg];[y,z]=[y*ci+z*si_*-1,y*si_+z*ci];return [x,y,z]};
}
const espacios=escena({
 tam:[660,360],
 controles:[elige('A','A',['segmento','círculo'],'X'),elige('B','B',['segmento','círculo'],'P'),barra('a','Punto de A',0,1,.02,'X',q=>cifra(q)),barra('b','Punto de B',0,1,.02,'P',q=>cifra(q))],
 inicio:{A:[1,0],B:[1,0],a:.3,b:.65,g:-24,t:1},libre:{g:-24,t:1},ajuste:{A:[0,1],B:[1,0],a:.36,b:.62,g:-24,t:1},
 pasos:[{ms:2200,a:{t:u=>u}},{ms:2400,a:{A:()=>[0,1],t:u=>u}},{ms:2400,a:{B:()=>[0,1],t:u=>u}},{ms:4200,a:{a:u=>.3+.5*u,g:u=>-24+50*u}},{ms:3200,a:{b:u=>.65+u*.5-(u>.7?1:0)*0}}],
 dibuja({A,B,a,b,g,t}){
  const cA=A[1]>.5,cB=B[1]>.5,f=superficie(cA,cB,g),O=[424,176],Q=([x,y])=>[O[0]+x,O[1]-y],nu=cA?26:9,nv=cB?16:9,bb=((b%1)+1)%1===0&&b>0&&!cB?1:cB?((b%1)+1)%1:Math.min(1,b);
  const caras=[];
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const p=[f(i/nu,j/nv),f((i+1)/nu,j/nv),f((i+1)/nu,(j+1)/nv),f(i/nu,(j+1)/nv)],z=p.reduce((s,q)=>s+q[2],0)/4,o=fase(t,i/nu*.6+j/nv*.15,i/nu*.6+j/nv*.15+.25);
   const e1=[p[1][0]-p[0][0],p[1][1]-p[0][1],p[1][2]-p[0][2]],e2=[p[3][0]-p[0][0],p[3][1]-p[0][1],p[3][2]-p[0][2]],n=[e1[1]*e2[2]-e1[2]*e2[1],e1[2]*e2[0]-e1[0]*e2[2],e1[0]*e2[1]-e1[1]*e2[0]],L=Math.hypot(...n)||1;caras.push({p,z,o,l:Math.abs(n[2]/L*.75+n[1]/L*.45)})}
  caras.sort((x,y)=>x.z-y.z);
  const tono=l=>C.Ss;
  let c=caras.map(q=>q.o<=.01?'':`<path d="M${q.p.map(z=>{const [x,y]=Q(z);return x.toFixed(1)+' '+y.toFixed(1)}).join('L')}Z" fill="${tono()}" stroke="${C.S}" stroke-width=".8" stroke-opacity=".55" fill-opacity="${(q.o*.86).toFixed(2)}"${q.o<1?` opacity="${q.o.toFixed(2)}"`:''}/>`).join('');
  // La sombra de la luz: un velo oscuro según la inclinación.
  c+=op(t,'');
  const cur=(h,T)=>{const ps=veces(61,i=>h(i/60)),fr=veces(60,i=>[ps[i],ps[i+1]]);return fr.map(([p,q])=>{const at=(p[2]+q[2])/2<-6&&(cA||cB);return op(at?.35:1,linea([Q(p),Q(q)],C[T],4.4))}).join('')};
  c+=op(fase(t,.7,1),cur(u=>f(u,bb),'X')+cur(w=>f(a,w),'P'));
  const P=f(a,bb),[px,py]=Q(P);
  c+=op(fase(t,.7,1),punto(px,py,9,C.tinta,C.lamina,3));
  // Los dos espacios por separado, con su punto.
  const solo=(y,cir,q,T,n)=>rect(26,y-58,176,122,C[T+'s'],'none',0,14)+mat(48,y-28,n,{t:25,color:C[T+'t']})+(cir?punto(126,y+4,38,'none',C[T],4.4)+(()=>{const [x,z]=enGrados(126,y+4,38,360*q);return punto(x,z,9,C.tinta,C.lamina,3)})():linea([[66,y+10],[180,y+10]],C[T],4.4)+punto(66,y+10,4,C[T])+punto(180,y+10,4,C[T])+punto(mezcla(66,180,q),y+10,9,C.tinta,C.lamina,3));
  c+=solo(92,cA,a,'X','A')+solo(232,cB,bb,'P','B');
  c+=fuerte(424,342,FORMA[cA?1:0][cB?1:0].replace('un cilindro acostado','otro cilindro'),C.St,19)+mat(424,318,'[X:A] × [P:B]',{t:24});
  return [lamina('',c,{w:660,h:360,desc:'El producto de dos espacios es '+FORMA[cA?1:0][cB?1:0]})];
 },
 lee({A,B}){const a=A[1]>.5,b=B[1]>.5;return `Un punto de ${v('A × B')} es una pareja: un punto de ${v('A')} y uno de ${v('B')}. ${a&&b?'Por cada punto de un círculo hay otro círculo completo. <b>Es una dona</b>, o toro.':a||b?'Por cada punto del círculo hay un segmento. <b>Es un cilindro.</b>':'Por cada punto de un segmento hay otro segmento. <b>Es un cuadrado</b>, el plano de coordenadas de siempre.'}`},
 meta:({A,B})=>A[0]>.5&&B[1]>.5
});

// ---------- 12.1 Producto fibrado ----------
const TCO=['X','S','Q'],NCO=['azul','verde','naranja'];
const playera=(x,y,T)=>linea([[x-9,y-15],[x-24,y-7],[x-18,y+4],[x-12,y+1],[x-12,y+17],[x+12,y+17],[x+12,y+1],[x+18,y+4],[x+24,y-7],[x+9,y-15],[x,y-10]],C[T+'t'],1.8,C[T]),pantalon=(x,y,T)=>linea([[x-12,y-17],[x+12,y-17],[x+14,y+17],[x+3,y+17],[x,y-4],[x-3,y+17],[x-14,y+17]],C[T+'t'],1.8,C[T]);
const fibrado=escena({
 tam:[640,370],
 controles:[],sueltos:['s','t'],
 inicio:{s:[0,1,1,2],t:[1,0,2,0],u:0,p:0},libre:{u:1,p:1},ajuste:{s:[0,1,1,2],t:[1,0,2,0],u:1,p:1},
 pasos:[{ms:1700,a:{u:1}},{ms:1600,a:{p:1}},{ms:1500,a:{t:[1,0,2,1]}},{ms:1600,a:{s:[0,0,0,0],t:[1,1,2,1]}}],
 zonas:({s,t})=>[...veces(4,i=>({x:266+i*66,y:44,r:26,nombre:`Playera ${i+1}, ${NCO[Math.round(s[i])]}. Cambiar de color`,parche:{s:s.map((q,j)=>j===i?(Math.round(q)+1)%3:q)},ms:0})),...veces(4,j=>({x:198,y:106+j*58,r:26,nombre:`Pantalón ${j+1}, ${NCO[Math.round(t[j])]}. Cambiar de color`,parche:{t:t.map((q,i)=>i===j?(Math.round(q)+1)%3:q)},ms:0}))],
 dibuja({s,t,u,p}){
  const S=s.map(Math.round),B=t.map(Math.round),gx=i=>266+i*66,gy=j=>106+j*58;
  let c=rect(232,76,266,234,C.niebla,'none',0,14);
  c+=S.map((z,i)=>playera(gx(i),44,TCO[z])).join('')+B.map((z,j)=>pantalon(198,gy(j),TCO[z])).join('');
  c+=junta(4,i=>junta(4,j=>{const ok=S[i]===B[j],o=fase(u,(i+j)/9,(i+j)/9+.35);return op(o*(ok?1:mezcla(1,.22,p)),rect(gx(i)-30,gy(j)-26,60,52,ok&&p>.5?C[TCO[S[i]]+'s']:C.caja,ok&&p>.5?C[TCO[S[i]]]:C.linea,ok&&p>.5?3:1.4,10)+`<g transform="translate(${gx(i)} ${gy(j)}) scale(.58)">${playera(-20,0,TCO[S[i]])}${pantalon(22,0,TCO[B[j]])}</g>`)}));
  const n=S.reduce((z,a)=>z+B.filter(b=>b===a).length,0);
  // El cuadrado, con su esquina.
  const P=[[52,120],[144,120],[52,226],[144,226]],q={ra:15,rb:16,g:3,t:20};
  c+=op(p,va(P[0],P[1],{...q,T:'X',n:'p'})+va(P[0],P[2],{...q,T:'Y',n:'q',lado:-1})+va(P[1],P[3],{...q,T:'X',n:'s'})+va(P[2],P[3],{...q,T:'Y',n:'t',lado:-1})+esquina(66,134,{s:15,T:'N',g:3})+punto(...P[0],8,C.S)+mat(...P[1].map((z,i)=>z+i*7),'a',{t:22,color:C.Ot})+mat(P[2][0],P[2][1]+7,'b',{t:22,color:C.Ot})+mat(P[3][0],P[3][1]+7,'c',{t:22,color:C.Ot}));
  c+=op(p,fuerte(568,176,String(n),C.St,46)+texto(568,204,n===1?'pareja que':'parejas que',C.grafito,16)+texto(568,224,'combinan',C.grafito,16));
  c+=texto(365,336,'pulsa una prenda para cambiarla de color',C.suave,14);
  return [lamina('',c,{w:640,h:370,desc:'Parejas de playera y pantalón del mismo color'})];
 },
 lee({s,t,p}){if(p<.5)return 'Cualquier playera con cualquier pantalón. Son 4 × 4 = 16 parejas.';const S=s.map(Math.round),B=t.map(Math.round),c=[0,1,2].map(k=>[S.filter(q=>q===k).length,B.filter(q=>q===k).length]),n=c.reduce((z,[a,b])=>z+a*b,0);return `Color por color se multiplica y luego se suma: ${c.map(([a,b])=>`${a} × ${b}`).join(' + ')} = <b>${n}</b>. ${n===0?'Nada combina y el producto fibrado es el conjunto vacío.':`De las 16 parejas posibles quedan ${n}.`}`},
 meta:({s,t})=>{const S=s.map(Math.round),B=t.map(Math.round);return new Set([...S,...B]).size===2&&[0,1,2].reduce((z,k)=>z+S.filter(q=>q===k).length*B.filter(q=>q===k).length,0)===6}
});

// ---------- 12.2 Intersección y unión ----------
const lente=escena({
 tam:[640,360],
 controles:[barra('d','Distancia entre centros',20,150,5,'N'),barra('r','Radio de B',30,60,5,'P')],
 inicio:{d:60,r:50,p:0,q:0},libre:{p:1,q:1},ajuste:{d:60,r:50,p:1,q:1},
 pasos:[{ms:1500,a:{p:1}},{ms:1500,a:{q:1}},{ms:1900,a:{d:30,r:30}},{ms:1900,a:{d:80,r:50}}],
 dibuja({d,r,p,q}){
  const RA=56,k=.62;
  // Contornos de la lente y de la unión, calculados por muestreo.
  const cruza=d<RA+r-1e-6&&d>Math.abs(RA-r)+1e-6,x=(d*d+RA*RA-r*r)/(2*d),h=cruza?Math.sqrt(Math.max(0,RA*RA-x*x)):0;
  const figs=(cx0,cy0,e)=>{const A=[cx0-d*e/2,cy0],B=[cx0+d*e/2,cy0],ra=RA*e,rb=r*e,a=[A[0]+x*e,cy0-h*e],b=[A[0]+x*e,cy0+h*e];
   const lenteD=cruza?`M${n2(a[0])} ${n2(a[1])}A${n2(ra)} ${n2(ra)} 0 ${x<0?1:0} 1 ${n2(b[0])} ${n2(b[1])}A${n2(rb)} ${n2(rb)} 0 ${x>d?1:0} 1 ${n2(a[0])} ${n2(a[1])}z`:'';
   const circ=(c,s)=>`M${n2(c[0]-s)} ${n2(c[1])}a${n2(s)} ${n2(s)} 0 1 0 ${n2(2*s)} 0a${n2(s)} ${n2(s)} 0 1 0 ${n2(-2*s)} 0z`;
   const unionD=cruza?`M${n2(a[0])} ${n2(a[1])}A${n2(ra)} ${n2(ra)} 0 ${x<0?0:1} 0 ${n2(b[0])} ${n2(b[1])}A${n2(rb)} ${n2(rb)} 0 ${x>d?0:1} 0 ${n2(a[0])} ${n2(a[1])}z`:'';
   const dentro=d<=Math.abs(RA-r)+1e-6;
   return {A:circ(A,ra),B:circ(B,rb),L:cruza?lenteD:dentro?(r<RA?circ(B,rb):circ(A,ra)):'',U:cruza?unionD:dentro?(r<RA?circ(A,ra):circ(B,rb)):circ(A,ra)+circ(B,rb),fan:s=>trazo(circ(A,ra),C.linea,1.4)+trazo(circ(B,rb),C.linea,1.4)}};
  const L=[[170,92],[460,92],[170,268],[460,268]],F=L.map(o=>figs(o[0],o[1],k)),nada=!F[0].L;
  let c=L.map((o,i)=>rect(o[0]-92,o[1]-54,184,108,C.niebla,'none',0,14)).join('');
  c+=F.map((f,i)=>f.fan()).join('');
  c+=trazo(F[1].A,C.X,3,C.Xs)+trazo(F[2].B,C.P,3,C.Ps)+op(p,F[0].L?trazo(F[0].L,C.S,3,C.Ss):texto(170,97,'vacío',C.grafito,16,'middle',`stroke="${C.niebla}" stroke-width="6" paint-order="stroke"`))+op(q,trazo(F[3].U,C.T,3,C.Ts));
  const Q={g:3.8,t:22};
  const fl=(a,b,T,u,n)=>porMedio(L[a],L[b],T,u,Q);
  c+=fl(0,1,'N',p)+fl(0,2,'N',p)+fl(1,3,'N',q)+fl(2,3,'N',q);
  c+=mat(170,28,'A ∩ B',{t:22,color:C.St})+mat(460,28,'A',{t:22,color:C.Xt})+mat(170,348,'B',{t:22,color:C.Pt})+op(q,mat(460,348,'A ∪ B',{t:22,color:C.Tt}));
  c+=op(p,esquina(270,154,{s:15,T:'S',g:3}))+op(q,esquina(360,206,{s:15,sx:-1,sy:-1,T:'T',g:3}));
  return [lamina('',c,{w:640,h:360,desc:'Un cuadrado con dos discos, su intersección y su unión'})];
 },
 lee({d,r}){const t=d>=56+r-1e-6,de=d<=Math.abs(56-r)+1e-6;return t?`Los discos no se tocan. El producto fibrado es vacío, y entonces la suma amalgamada es <b>la unión ajena</b>, sin nada que pegar.`:de?`${v('B')} está dentro de ${v('A')}. La intersección es ${v('B')} y la unión es ${v('A')}.`:`Un punto de la intersección es una pareja formada por un punto de ${v('A')} y uno de ${v('B')} <b>que son el mismo</b>. La unión se obtiene pegando ${v('A')} y ${v('B')} a lo largo de ella.`},
 meta:({d,r})=>d>=56+r-1e-6
});
const porMedio=(a,b,T,u,q)=>{const hor=Math.abs(a[0]-b[0])>1;return va(hor?[a[0]+92,a[1]]:[a[0],a[1]+54],hor?[b[0]-92,b[1]]:[b[0],b[1]-54],{...q,T,ra:8,rb:9,u})};

// ---------- 12.3 Pegar por la orilla ----------
const RESU=[['dos arcos sueltos','un arco más largo','un círculo'],['dos discos sueltos','dos discos unidos en un punto','una esfera']];
const pegar=escena({
 tam:[640,350],
 controles:[elige('w','Piezas',['dos arcos','dos discos'],'N'),elige('k','Pegar',['nada','un punto','toda la orilla'],'S'),barra('u','Acercar',0,1,.05,'N',q=>Math.round(q*100)+' %')],
 inicio:{w:[1,0],k:uno(2,3),u:0,s:0},libre:{s:1},ajuste:{w:[1,0],k:uno(1,3),u:.45,s:1},
 pasos:[{ms:900,a:{s:0}},{ms:1400,a:{s:1}},{ms:2200,a:{u:1}},{ms:3000,a:{k:()=>uno(1,3),u:u=>fase(u,.25,1)}},{ms:3400,a:{w:()=>[0,1],k:()=>uno(2,3),u:u=>fase(u,.25,1)}}],
 dibuja({w,k,u,s}){
  const W=cual(w),K=cual(k),o=[262,176],r=92,e=suaveU(u);
  let c='';
  if(W===0){
   // Dos arcos del mismo largo. Al pegar un solo punto se abren y queda uno más largo.
   const sep=K===0?70:(1-Math.min(1,e*(K===1?1.8:1)))*70,ab=K===1?fase(e,.45,1):0,th=mezcla(Math.PI,1.4,ab),R=Math.PI*r/th;
   const arco=lado=>veces(41,i=>{const z=th*i/40;return [o[0]+lado*(sep+R*Math.sin(z)),o[1]-r+R*(1-Math.cos(z))]});
   const a=arco(-1),b=arco(1);
   c+=linea(a,C.X,8)+linea(b,C.P,8);
   const ex=[[a[0],b[0]],[a[40],b[40]]];
   c+=ex.map(([p,q],i)=>{const on=K===2||(K===1&&i===0);return (on?op(s,linea([p,q],C.S,3,'none','stroke-dasharray="5 6"')):'')+[p,q].map(z=>punto(z[0],z[1],on&&s>.3?10:7,on&&s>.3?C.S:C.tinta,C.lamina,2.6)).join('')}).join('');
  }else if(K<2){
   const q=r*.92,dx=K===0?106:mezcla(118,q,e),y=o[1],pa=[o[0]-dx+q,y],pb=[o[0]+dx-q,y];
   c+=punto(o[0]-dx,y,q,C.Xs,C.X,4)+punto(o[0]+dx,y,q,C.Ps,C.P,4)+(K?op(s,linea([pa,pb],C.S,3,'none','stroke-dasharray="5 6"'))+[pa,pb].map(z=>punto(...z,10,C.S,C.lamina,2.6)).join(''):'');
  }else{
   // Los discos se abomban hasta ser medias esferas y se cierran por la orilla. Se miran un poco desde la derecha.
   const sep=(1-e)*84,b=r*.32,pz=Math.max(b,r*fase(e,.1,1)),y1=o[1]-r,y2=o[1]+r,L=o[0]-sep,D=o[0]+sep,ar=(rx,s_,x,y)=>`A${n2(rx)} ${r} 0 0 ${s_} ${n2(x)} ${y}`;
   c+=trazo(`M${n2(L)} ${y1}${ar(pz,0,L,y2)}${ar(b,0,L,y1)}z`,C.X,4,C.Xs)+(pz>b+2?[.4,.72].map(q=>pz*q>b?trazo(`M${n2(L)} ${y1}${ar(pz*q,0,L,y2)}`,C.X,1.3,'none','opacity=".4"'):'').join(''):'');
   c+=`<ellipse cx="${n2(L)}" cy="${o[1]}" rx="${n2(b)}" ry="${r}" fill="${C.X}" fill-opacity="${n2(.22*fase(e,.1,.5))}" stroke="${s>.3?C.S:C.X}" stroke-width="5"/>`;
   c+=op(s*(sep>2?1:0),[-.92,-.5,.5,.92].map(q=>linea([[L,o[1]+q*r],[D,o[1]+q*r]],C.S,2,'none','stroke-dasharray="4 6"')).join(''));
   c+=trazo(`M${n2(D)} ${y1}${ar(b,0,D,y2)}${ar(pz,0,D,y1)}z`,C.P,4,C.Ps)+(pz>b+2?[.4,.72].map(q=>trazo(`M${n2(D)} ${y1}${ar(pz*q,1,D,y2)}`,C.P,1.3,'none','opacity=".4"')).join(''):'')+trazo(`M${n2(D)} ${y1}${ar(b,0,D,y2)}`,s>.3?C.S:C.P,5)+(e<.1?trazo(`M${n2(D)} ${y1}${ar(b,1,D,y2)}`,s>.3?C.S:C.P,5):'');
  }
  const P=[[512,96],[600,96],[512,186],[600,186]],q={ra:17,rb:18,g:3,t:20};
  c+=va(P[0],P[1],{...q,T:'X',n:'s'})+va(P[0],P[2],{...q,T:'Y',n:'t',lado:-1})+va(P[1],P[3],{...q,T:'X'})+va(P[2],P[3],{...q,T:'Y'})+mat(P[0][0],103,'c',{t:22,color:C.St})+mat(P[1][0],103,'a',{t:22,color:C.Xt})+mat(P[2][0],193,'b',{t:22,color:C.Pt})+punto(...P[3],9,C.T)+esquina(584,170,{s:14,sx:-1,sy:-1,T:'T',g:3});
  c+=fuerte(262,328,RESU[W][K],K&&u>.95?C.Tt:C.grafito,18)+texto(556,232,K===0?'c es vacío':K===1?'c es un punto':W?'c es un círculo':'c son dos puntos',C.St,16);
  return [lamina('',c,{w:640,h:350,desc:'Dos piezas que se pegan por la orilla y forman '+RESU[W][K]})];
 },
 lee({w,k}){const W=cual(w),K=cual(k);return `${K===0?'Si no se pega nada, la suma amalgamada es el coproducto':`Cada punto de ${v('c')} dice «este lugar de ${v('a')} y este de ${v('b')} ahora son el mismo»`}. Resulta <b>${RESU[W][K]}</b>.`},
 meta:({k})=>cual(k)===0
});
const suaveU=u=>u<=0?0:u>=1?1:u*u*(3-2*u);

return {comida,forzada,mcdmcm,juntar,espacios,fibrado,lente,pegar};
})();
const m_escenas_funtores_js=(()=>{
// Capítulos 13 y 14. Funtores y transformaciones naturales.
const {C,lamina,texto,fuerte,romana,mat,rect,punto,linea,trazo,op,fase,pulso,mezcla,punto2,cual,entre,barra,elige,veces,junta,n2,rotulo,cifra,juicio,uno,si,no,sobre,v,lista,suave,curva,tramo}=m_dibujo_js;
const {va,vuelve,obj,via,bolsa,hilo,doble,enGrados}=m_flechas_js;
const {escena}=m_guion_js;
const {bolita,reticula,pintaReticula,mcd,divisores}=m_escenas_comun_js;

// ---------- 13.1 Un funtor ----------
const PD=[[372,262],[496,204],[576,92],[392,100],[606,268]],AD=[[0,1],[1,2],[0,3],[3,2],[1,4]],NUM5=['1','2','3','4','5'];
const llegaD=(a,b)=>a===b||AD.some(([p,q])=>p===a&&llegaD(q,b));
const PCX=[[66,250],[132,120],[198,250]];
const funtor=escena({
 tam:[660,350],
 controles:[elige('x','F(x)',NUM5,'Z'),elige('y','F(y)',NUM5,'Z'),elige('z','F(z)',NUM5,'Z')],
 inicio:{x:uno(0,5),y:uno(1,5),z:uno(2,5),o:0,f:0,c:0},libre:{o:1,f:1,c:1},ajuste:{x:uno(0,5),y:uno(1,5),z:uno(2,5),o:1,f:1,c:1},
 pasos:[{ms:1700,a:{o:1}},{ms:1600,a:{f:1}},{ms:1500,a:{c:1}},{ms:1700,a:{y:uno(0,5)}},{ms:1700,a:{x:uno(3,5),y:uno(1,5)}}],
 dibuja({x,y,z,o,f,c:k}){
  const I=[x,y,z].map(cual),Q={ra:20,rb:21,t:22,g:3.4,halo:C.Ms},pos=w=>w.reduce((s,q,i)=>[s[0]+q*PD[i][0],s[1]+q*PD[i][1]],[0,0]),F=[x,y,z].map(pos);
  let c=rect(22,58,222,262,C.Ms,'none',0,20)+rect(326,40,316,280,C.Ms,'none',0,20)+mat(40,48,'𝒞',{t:32})+mat(346,31,'𝒟',{t:32});
  c+=AD.map(([a,b])=>va(PD[a],PD[b],{T:'N',ra:20,rb:21,g:2.2,o:.55})).join('');
  c+=va(PCX[0],PCX[1],{...Q,T:'X',n:'f'})+va(PCX[1],PCX[2],{...Q,T:'Y',n:'g'})+va(PCX[0],PCX[2],{...Q,T:'XY',n:'[Y:g]∘[X:f]',sep:13});
  // La imagen de cada flecha: una flecha, una identidad, o un hueco.
  const manda=(a,b,T,n,u,cv,lado=1)=>{const i=I[a],j=I[b];return i===j?vuelve(F[a],T==='X'?200:T==='Y'?340:270,{T:'I',r:15,R:20,u,g:3}):llegaD(i,j)?va(F[a],F[b],{T,ra:22,rb:23,g:4.6,c:cv,u,n,t:21,sep:17,lado,halo:C.Ms}):va(F[a],F[b],{T:'Q',ra:22,rb:23,g:3.2,c:cv,u,guion:true})};
  c+=op(o,PCX.map((p,i)=>linea(tramo(curva(p,F[i],[-58,40,-22][i],22,24),0,1),C.Z,1.8,'none','stroke-dasharray="3 7"')).join(''));
  c+=manda(0,2,'XY','',k,I[0]===I[1]||I[1]===I[2]?66:36)+manda(0,1,'X','[Z:F][X:f]',f,0)+manda(1,2,'Y','[Z:F][Y:g]',f,0,I[0]===I[1]?1:-1);
  c+=PCX.map((p,i)=>obj(p,'xyz'[i],{r:18,t:24})).join('')+PD.map((p,i)=>bolita(p,NUM5[i],{r:17,t:19,T:o>.5&&I.includes(i)?'Z':''})).join('');
  c+=op(o,va([252,190],[318,190],{T:'Z',ra:2,rb:2,g:5,n:'F',t:28,sep:16}));
  return [lamina('',c,{w:660,h:350,desc:'Un triángulo se manda a otra categoría'})];
 },
 lee({x,y,z,f,c}){const I=[x,y,z].map(cual),a=llegaD(I[0],I[1]),b=llegaD(I[1],I[2]);return !a||!b?`${v(a?'g':'f')} no tiene a dónde ir, porque en ${v('𝒟')} no hay flecha de ${I[a?1:0]+1} a ${I[a?2:1]+1}. <b>No es un funtor.</b>`:f<.5?'Ya se decidió a dónde va cada objeto. Falta decir a dónde va cada flecha.':c<.5?`Ya tienen imagen ${v('f')} y ${v('g')}. Falta la compuesta.`:I[0]===I[2]?'Todo cae en el mismo objeto, y ahí solo hay una flecha, la identidad. <b>Es un funtor</b>, el constante.':I[0]===I[1]||I[1]===I[2]?'Una de las flechas cayó en una identidad, porque ahí no hay otra. Está permitido. <b>Es un funtor.</b>':'Cada flecha tiene su imagen y la compuesta va a dar a la compuesta de las imágenes. <b>Es un funtor.</b>'},
 meta:({x,y,z})=>{const I=[x,y,z].map(cual);return llegaD(I[0],I[1])&&llegaD(I[1],I[2])&&I.includes(3)&&new Set(I).size===3}
});

// ---------- 13.2 Palabras libres ----------
const PALAB=['ab','aab','abba','bbb'];
const libre=escena({
 tam:[640,356],
 controles:[barra('p','La letra a vale',0,6,1,'X'),barra('q','La letra b vale',0,6,1,'P')],
 inicio:{p:4,q:1,t:0,s:0},libre:{t:1,s:1},ajuste:{p:4,q:1,t:1,s:1},
 pasos:[{ms:1500,a:{t:1}},{ms:2200,a:{s:1}},{ms:1600,a:{p:5,q:2}},{ms:1600,a:{p:0,q:1}}],
 dibuja({p,q,t,s}){
  const P=Math.round(p),Q=Math.round(q),val=c=>c==='a'?P:Q,TT=c=>c==='a'?'X':'P';
  let c=bolsa(34,72,96,176,{T:'O',r:42})+mat(82,58,'{letras}',{t:19,color:C.grafito})+['a','b'].map((n,i)=>bolita([82,118+i*82],n,{T:TT(n),r:21,t:26})).join('');
  c+=['a','b'].map((n,i)=>va([82,118+i*82],[222,118+i*82],{T:TT(n),ra:24,rb:26,g:4,u:t})+op(fase(t,.7,1),rect(200,95+i*82,46,46,C[TT(n)+'s'],C[TT(n)],2.4,12)+fuerte(223,127+i*82,String(val(n)),C[TT(n)+'t'],25))).join('')+mat(152,274,'{tú decides}',{t:18,color:C.grafito});
  c+=PALAB.map((w,k)=>{const y=70+k*66,l=36,x0=306,tot=[...w].reduce((z,n)=>z+val(n),0),u=i=>fase(s,(k*.12)+i*.09,(k*.12)+i*.09+.25);return [...w].map((n,i)=>rect(x0+i*l,y,l-4,30,C[TT(n)+'s'],C[TT(n)],1.8,7)+mat(x0+i*l+l/2-2,y+22,n,{t:23,color:C[TT(n)+'t']})+op(u(i),fuerte(x0+i*l+l/2-2,y+50,String(val(n)),C[TT(n)+'t'],17)+(i<w.length-1?texto(x0+i*l+l-2,y+50,'+',C.suave,15):''))).join('')+op(fase(s,.55+k*.08,.8+k*.05),va([x0+w.length*l,y+15],[536,y+15],{T:'S',ra:4,rb:4,g:3,guion:true})+rect(544,y-4,60,40,C.Ss,C.S,2.4,10)+fuerte(574,y+24,String(tot),C.St,24))}).join('');
  c+=mat(420,350,'{las palabras obedecen}',{t:18,color:C.grafito});
  return [lamina('',c,{w:640,h:356,desc:'Dos letras con valor y cuatro palabras que se suman solas'})];
 },
 lee({p,q,s}){const P=Math.round(p),Q=Math.round(q);if(s<.5)return `Ya se escogió ${v('a')} = ${P} y ${v('b')} = ${Q}. Falta ver cuánto valen las palabras.`;return `Con ${v('a')} = ${P} y ${v('b')} = ${Q}, la palabra ${v('abba')} vale <b>${2*P+2*Q}</b> y ${v('aab')} vale <b>${2*P+Q}</b>. ${P===Q&&P===1?'Así se cuentan letras.':P===1&&Q===0?'Así se cuentan solo las aes.':P===0&&Q===1?'Así se cuentan solo las bes.':'Nada de esto se escoge. Sale de sumar los valores de las letras.'}`},
 meta:({p,q})=>Math.round(p)===2&&Math.round(q)===3
});

// ---------- 13.3 La imagen inversa va al revés ----------
const FA=[0,0,1,2,2],PQ=['p','q','r','s'];
const alreves=escena({
 tam:[620,350],
 controles:[],sueltos:['k'],
 inicio:{k:[0,0,0,0],t:0,u:0},libre:{t:1,u:1},ajuste:{k:[1,0,0,0],t:1,u:1},
 pasos:[{ms:1700,a:{t:1}},{ms:1500,a:{k:[1,0,0,0],u:1}},{ms:1500,a:{k:[1,1,0,0]}},{ms:1500,a:{k:[1,1,1,1]}}],
 zonas:({k})=>veces(4,j=>({x:456,y:84+j*62,r:21,nombre:`${PQ[j]}: ${k[j]>.5?'elegido':'sin elegir'}. Cambiar`,puesta:k[j]>.5,parche:{k:k.map((q,i)=>i===j?(q>.5?0:1):q)},ms:280})),
 dibuja({k,t,u}){
  const A=veces(5,i=>[164,72+i*52]),B=veces(4,j=>[456,84+j*62]);
  let c=bolsa(106,40,116,268,{n:'',T:'O',r:50})+bolsa(398,40,116,268,{n:'',T:'O',r:50})+mat(164,338,'A',{t:25,color:C.Ot})+mat(456,338,'B',{t:25,color:C.Ot});
  c+=B.map((p,j)=>op(k[j]*u,punto(...p,29,C.P,'none',0,'opacity=".45"'))).join('')+A.map((p,i)=>op(k[FA[i]]*u,punto(...p,26,C.S,'none',0,'opacity=".4"'))).join('');
  c+=FA.map((j,i)=>hilo(A[i],B[j],{T:k[j]>.5&&u>.5?'S':'X',ra:20,rb:22,g:k[j]>.5&&u>.5?4:2.6,u:fase(t,i/8,i/8+.5)})).join('');
  c+=A.map((p,i)=>bolita(p,String(i+1),{r:16,t:18,T:k[FA[i]]>.5&&u>.5?'S':''})).join('')+B.map((p,j)=>bolita(p,PQ[j],{r:17,t:21,T:k[j]>.5&&u>.5?'P':''})).join('');
  c+=va([236,40],[384,40],{T:'X',ra:2,rb:2,g:4,n:'f',t:24,sep:19,u:t})+op(u,va([384,322],[236,322],{T:'S',ra:2,rb:2,g:4,n:'f^{-1}',t:23,lado:-1,sep:21}));
  c+=op(u,mat(52,326,'𝒫[O:A]',{t:25})+mat(566,326,'𝒫[O:B]',{t:25}));
  return [lamina('',c,{w:620,h:350,desc:'Una función de A hacia B, y una parte de B que se regresa a A'})];
 },
 lee({k}){const K=PQ.filter((_,j)=>k[j]>.5),I=[1,2,3,4,5].filter(i=>k[FA[i-1]]>.5);return !K.length?`En ${v('B')} no hay nada elegido, así que en ${v('A')} no se enciende nadie.`:`Si en ${v('B')} se elige {${K.map(v).join(', ')}}, en ${v('A')} ${I.length?`se encienden {${I.join(', ')}}, todos los que caen ahí`:'no se enciende nadie'}. ${!I.length?`A ${v('s')} no llega nadie, así que <b>su imagen inversa es vacía</b>.`:'La función va hacia la derecha y <b>las partes viajan hacia la izquierda</b>.'}`},
 meta:({k})=>k[3]>.5&&k[0]<.5&&k[1]<.5&&k[2]<.5
});

// ---------- 13.4 Pleno y fiel ----------
const DS=['1','2','3'],PAN=[[0],[26,-26],[42,0,-42]];
const plenofiel=escena({
 tam:[660,340],
 controles:[barra('n','Flechas en 𝒟',1,3,1,'N'),elige('a','F(f)',DS,'X'),elige('b','F(g)',DS,'Y')],
 inicio:{n:3,a:uno(0,3),b:uno(2,3),t:0},libre:{t:1},ajuste:{n:3,a:uno(0,3),b:uno(0,3),t:1},
 pasos:[{ms:1700,a:{t:1}},{ms:1600,a:{b:uno(0,3)}},{ms:2000,a:{n:()=>2,a:()=>uno(0,3),b:()=>uno(1,3),t:u=>u}},{ms:2000,a:{n:()=>1,a:()=>uno(0,3),b:()=>uno(0,3),t:u=>u}}],
 dibuja({n,a,b,t}){
  const N=Math.round(n),I=[Math.min(cual(a),N-1),Math.min(cual(b),N-1)],x=[56,168],y=[232,168],X=[404,168],Y=[616,168],P=PAN[N-1],Q={ra:22,rb:23,g:3.6,t:23,halo:C.Ms},pan=[34,-34];
  let c=rect(20,62,248,212,C.Ms,'none',0,22)+rect(366,62,284,212,C.Ms,'none',0,22)+mat(48,94,'𝒞',{t:30})+mat(396,94,'𝒟',{t:30});
  c+=va(x,y,{...Q,T:'X',c:pan[0],n:'f'})+va(x,y,{...Q,T:'Y',c:pan[1],n:'g',lado:-1});
  const fiel=I[0]!==I[1],pleno=new Set(I).size===N;
  c+=P.map((q,i)=>{const de=I.map((z,k)=>z===i?k:-1).filter(z=>z>=0),T=t>.6&&de.length?de.length===2?'XY':'XY'[de[0]]:'N';return va(X,Y,{...Q,ra:26,rb:27,T,c:q,g:t>.6&&de.length?4.4:2.8})}).join('');
  // Hilos de cada flecha a su imagen, saliendo del centro de una al centro de la otra.
  const ma=q=>[144,168-q*1],mb=q=>[510,168-q];
  c+=I.map((z,k)=>va(ma(pan[k]),mb(P[z]),{T:k?'Y':'X',ra:k?30:30,rb:9,c:k?-18:18,g:2,guion:true,u:t,cabeza:9})).join('');
  c+=obj(x,'x',{r:18,t:24})+obj(y,'y',{r:18,t:24})+obj(X,'[Z:F][O:x]',{r:18,t:22})+obj(Y,'[Z:F][O:y]',{r:18,t:22});
  c+=op(fase(t,.7,1),juicio(150,310,fiel?1:0,'fiel',{t:19})+texto(222,316,fiel?'no junta flechas':'juntó dos flechas',C.grafito,15.5,'start')+juicio(400,310,pleno?1:0,'pleno',{t:19})+texto(484,316,pleno?'las alcanza todas':'le falta alguna',C.grafito,15.5,'start'));
  return [lamina('',c,{w:660,h:340,desc:'Dos flechas paralelas que un funtor manda a otra categoría'})];
 },
 lee({n,a,b}){const N=Math.round(n),I=[Math.min(cual(a),N-1),Math.min(cual(b),N-1)],f=I[0]!==I[1],p=new Set(I).size===N;return f&&p?`Entre ${v('x')} y ${v('y')} hay tantas flechas como entre ${v('Fx')} y ${v('Fy')}, y se corresponden una a una. <b>Pleno y fiel.</b>`:f?'Dos flechas distintas siguen siendo distintas, pero hay alguna que no viene de ningún lado. <b>Fiel, no pleno.</b>':p?'No se escapa ninguna, pero dos se volvieron la misma. <b>Pleno, no fiel.</b>':'Junta dos y además deja otras sin alcanzar. <b>Ni pleno ni fiel.</b>'},
 meta:({n,a,b})=>{const N=Math.round(n),I=[Math.min(cual(a),N-1),Math.min(cual(b),N-1)];return N===2&&I[0]===1&&I[1]===0}
});

// ---------- 13.5 Quedarse con uno de cada clase ----------
const GR=[[0,1,2],[3,4],[5]],PE=[[96,96],[166,136],[92,186],[316,86],[372,150],[262,262]],CENT=[[120,140],[344,118],[262,262]];
const deGr=i=>GR.findIndex(g=>g.includes(i));
const esqueleto=escena({
 tam:[620,330],
 controles:[barra('u','Encoger las islas',0,1,.05,'N',q=>Math.round(q*100)+' %')],sueltos:['k'],
 inicio:{k:[1,1,1,1,1,1],u:0,t:0},libre:{t:1},ajuste:{k:[1,1,1,1,1,1],u:0,t:1},
 pasos:[{ms:1700,a:{t:1}},{ms:1700,a:{k:[0,1,0,1,0,1]}},{ms:2000,a:{k:[1,1,1,1,1,1],u:1}},{ms:1900,a:{u:0,k:[1,0,0,0,1,0]}}],
 zonas:({k,u})=>PE.map((p,i)=>{const q=punto2(p,CENT[deGr(i)],u);return {x:q[0],y:q[1],r:21,nombre:`Objeto ${'abcdef'[i]}: ${k[i]>.5?'se queda':'se va'}. Cambiar`,puesta:k[i]>.5,parche:{k:k.map((w,j)=>j===i?(w>.5?0:1):w)},ms:280}}),
 dibuja({k,u,t}){
  const P=PE.map((p,i)=>punto2(p,CENT[deGr(i)],u)),TG=['X','P','T'];
  let c=GR.map((g,j)=>{const ps=g.map(i=>P[i]);return ps.length===1?punto(...ps[0],38,C[TG[j]+'s']):linea(ps,C[TG[j]+'s'],76,ps.length>2?C[TG[j]+'s']:'none')}).join('');
  // Dentro de cada isla, ida y vuelta. Entre islas, flechas que bajan.
  for(const g of GR)for(const i of g)for(const j of g)if(i!==j)c+=op((1-u)*t,va(P[i],P[j],{T:'X',c:-6,ra:19,rb:20,g:2.2,cabeza:9,o:Math.min(1,.25+.75*k[i]*k[j])}));
  const E=[[0,1],[0,2],[1,2]];
  for(const [a,b] of E)for(const i of GR[a])for(const j of GR[b])c+=va(P[i],P[j],{T:'N',ra:20,rb:21,g:mezcla(1.6,3.6,u),cabeza:mezcla(8,13,u),o:(u>.97&&(i!==GR[a][0]||j!==GR[b][0])?0:mezcla(.4,1,u))*Math.min(1,.2+.8*k[i]*k[j])*t});
  c+=P.map((p,i)=>op(mezcla(.28,1,k[i])*(u>.97&&i!==GR[deGr(i)][0]?0:1),bolita(p,'abcdef'[i],{T:TG[deGr(i)],r:17,t:21}))).join('');
  const den=GR.map(g=>g.some(i=>k[i]>.5)),n=k.filter(q=>q>.5).length,x=452;
  c+=fuerte(x,84,'Lo que se queda',C.tinta,17,'start')+texto(x,110,u>.6&&n===6?'cada isla, un punto':n===1?'1 objeto de 6':n+' objetos de 6',C.grafito,16,'start')+den.map((q,j)=>juicio(x+10,150+j*32,q?1:0,'isla '+['azul','amarilla','morada'][j],{t:16})).join('');
  c+=rect(x-8,250,162,44,den.every(Boolean)?C.Ss:C.Qs,'none',0,11)+texto(x+73,277,den.every(Boolean)?'equivalente':'se perdió algo',den.every(Boolean)?C.St:C.Qt,16.5,'middle','font-weight="650"');
  return [lamina('',c,{w:620,h:330,desc:'Seis objetos en tres islas de isomorfos'})];
 },
 lee({k,u}){const den=GR.map(g=>g.some(i=>k[i]>.5)),n=k.filter(q=>q>.5).length;return !den.every(Boolean)?'Hay una isla sin nadie que la represente. Lo que quedó ya no es equivalente a la categoría original.':u>.6?'Cada isla se volvió un punto. Quedan tres objetos y ya no hay dos distintos que sean isomorfos.':n===3?'Uno por isla. Ya no hay dos objetos isomorfos distintos. A esto se le llama <b>esqueleto</b> y es equivalente a la categoría completa.':`Cada isla tiene quien la represente, así que la parte elegida es equivalente al total. ${n>3?'Todavía hay objetos de más.':''}`},
 meta:({k})=>GR.every(g=>g.filter(i=>k[i]>.5).length===1)&&!(k[1]>.5&&k[3]>.5)
});

// ---------- 14.1 Naturalidad ----------
const LST=[3,1,4,2],ALFA=[['voltear',l=>[...l].reverse()],['tomar los dos primeros',l=>l.slice(0,2)],['ordenar',l=>[...l].sort((a,b)=>a-b)]],EFE=[['duplicar',x=>2*x],['restar de 9',x=>9-x]];
const natural=escena({
 tam:[660,340],
 controles:[elige('a','α es',ALFA.map(q=>q[0]),'T'),elige('f','f es',EFE.map(q=>q[0]),'X')],
 inicio:{a:uno(0,3),f:[1,0],t:0,s:0},libre:{t:1,s:1},ajuste:{a:uno(0,3),f:[1,0],t:1,s:1},
 pasos:[{ms:2200,a:{t:1}},{ms:2200,a:{s:1}},{ms:2600,a:{a:()=>uno(1,3),t:u=>entre(u*2),s:u=>entre(u*2-1)}},{ms:2600,a:{a:()=>uno(2,3),t:u=>entre(u*2),s:u=>entre(u*2-1)}}],
 dibuja({a,f,t,s}){
  const A=ALFA[cual(a)][1],F=EFE[cual(f)][1],l=LST,al=A(l),fl=l.map(F),r1=al.map(F),r2=A(fl),ig=r1.join()===r2.join(),P=[[150,66],[510,66],[150,262],[510,262]];
  const cu=['X','P','T','S'],col=x=>cu[LST.indexOf(x)],fil=(p,w,origen,o,dy=0)=>op(o,w.map((q,i)=>{const n=w.length,x=p[0]+(i-(n-1)/2)*42,T=col(origen[i]);return punto(x,p[1]+dy,18,C[T+'s'],C[T],2.6)+fuerte(x,p[1]+dy+6,String(q),C[T+'t'],17)}).join(''));
  let c=fil(P[0],l,l,1)+va([246,66],[414,66],{T:'T',ra:0,rb:0,g:3.8,u:fase(t,0,.4),n:'[T:α]_[O:A]',t:23})+fil(P[1],al,al,fase(t,.35,.5))+va([510,92],[510,222],{T:'X',ra:0,rb:0,g:3.8,u:fase(t,.5,.9),n:'[Z:G][X:f]',t:22});
  c+=va([150,92],[150,236],{T:'X',ra:0,rb:0,g:3.8,u:fase(s,0,.4),n:'[Z:F][X:f]',t:22,lado:-1})+fil(P[2],fl,l,fase(s,.35,.5))+va([246,262],[414,262],{T:'T',ra:0,rb:0,g:3.8,u:fase(s,.5,.9),n:'[T:α]_[O:B]',t:23,lado:-1});
  // Lo que hace cada flecha, con palabras.
  const dA=['voltear','los dos primeros','ordenar'][cual(a)],dF=EFE[cual(f)][0];
  c+=op(fase(t,.1,.4),texto(330,88,dA,C.Tt,16))+op(fase(s,.6,.9),texto(330,252,dA,C.Tt,16))+op(fase(s,.1,.4),texto(162,170,dF,C.Xt,16,'start'))+op(fase(t,.6,.9),texto(498,170,dF,C.Xt,16,'end'));
  const org=A(fl).map(q=>LST[fl.indexOf(q)]);
  c+=fil(P[3],r1,al,fase(t,.88,1),-16)+fil(P[3],r2,org,fase(s,.88,1),26);
  c+=op(Math.min(fase(t,.95,1),fase(s,.95,1)),ig?si(330,150,18)+texto(330,192,'da lo mismo',C.St,17,'middle','font-weight="650"'):no(330,150,18)+texto(330,192,'no coinciden',C.Qt,17,'middle','font-weight="650"'));
  return [lamina('',c,{w:660,h:340,desc:'Un cuadrado de listas: transformar y aplicar, o aplicar y transformar'})];
 },
 lee({a,f,t,s}){const A=ALFA[cual(a)][1],F=EFE[cual(f)][1],r1=A(LST).map(F),r2=A(LST.map(F)),ig=r1.join()===r2.join(),k=cual(a);return t<.5?`Se empieza con la lista [${LST.join(', ')}].`:s<.5?`Por arriba sale [${r1.join(', ')}]. Falta el camino de abajo.`:ig?`Por los dos caminos sale [${r1.join(', ')}]. ${k===2?`Con duplicar funciona, pero falta probar <b>con todas</b> las ${v('f')}.`:'El método solo mira <b>lugares</b>, no lo que hay en ellos, así que da igual con qué se rellenen.'}`:`Por arriba sale [${r1.join(', ')}] y por abajo [${r2.join(', ')}]. Ordenar mira los valores, y ${v('f')} los cambió. <b>No es natural.</b>`},
 meta:({a,f})=>{const A=ALFA[cual(a)][1],F=EFE[cual(f)][1];return A(LST).map(F).join()!==A(LST.map(F)).join()}
});

// ---------- 14.2 Un dibujo que se desliza hasta otro ----------
const FORMAS=[{n:'una flecha',o:[[0,.5],[1,.5]],e:[[0,1]]},{n:'un triángulo',o:[[0,.95],[.45,0],[1,.8]],e:[[0,1],[1,2],[0,2]]},{n:'un cuadrado',o:[[.1,0],[1,.05],[0,.9],[.95,1]],e:[[0,1],[0,2],[1,3],[2,3],[0,3]]}];
const enF=q=>[56+q[0]*150,64+q[1]*130],enG=q=>[404+q[0]*168+q[1]*24,128+q[1]*116-q[0]*26];
const prisma=escena({
 tam:[660,350],
 controles:[elige('w','La forma de 𝒞',FORMAS.map(q=>q.n),'N'),barra('u','Deslizar',0,1,.02,'T',q=>Math.round(q*100)+' %'),barra('k','Revisar la flecha',1,5,1,'X')],
 inicio:{w:uno(1,3),u:0,k:1,f:0,g:0,a:0,c:0},libre:{f:1,g:1,a:1,c:1},ajuste:{w:uno(1,3),u:0,k:1,f:1,g:1,a:1,c:1},
 pasos:[{ms:1400,a:{f:1}},{ms:1400,a:{g:1}},{ms:1600,a:{a:1}},{ms:1500,a:{c:1}},{ms:2600,a:{k:3}},{ms:2600,a:{u:1}}],
 dibuja({w,u,k,f,g,a,c:cc}){
  const S=FORMAS[cual(w)],P=S.o.map(enF),Q=S.o.map(enG),K=Math.min(Math.round(k),S.e.length)-1,[i,j]=S.e[K],L=['x','y','z','w'];
  // El letrero del lado de abajo queda dentro del cuadrado que se revisa, y su orilla toma el color del cuadrado.
  const alto=(z,x)=>P[z][1]+(x-P[z][0])*(Q[z][1]-P[z][1])/(Q[z][0]-P[z][0]),dentro=z=>{const m=(P[z][0]+Q[z][0])/2;return alto(z,m)>alto(z===i?j:i,m)};
  let c=op(cc,linea([P[i],P[j],Q[j],Q[i]],'none',0,C.Xs)+linea([P[i],P[j],Q[j],Q[i],P[i]],C.X,2,'none','opacity=".5"'));
  c+=op(a,P.map((p,z)=>va(p,Q[z],{T:'T',ra:13,rb:14,g:3.4,n:(z===i||z===j)&&(u<.01||u>.99)?`[T:α]_[O:${L[z]}]`:'',t:21,sep:13,halo:cc>.5&&dentro(z)?C.Xs:true,o:cc>.5&&z!==i&&z!==j?.35:1})).join(''));
  const fig=(R,T,n,o,e)=>op(o,S.e.map(([p,q],z)=>va(R[p],R[q],{T:cc>.5&&z===K?'X':T,ra:12,rb:13,g:cc>.5&&z===K?4.6:3.2,o:1})).join('')+R.map(p=>punto(...p,7.5,C[T],C.lamina,2)).join(''));
  c+=fig(P,'Z','F',f)+fig(Q,'Z','G',g);
  if(u>.01&&u<.99){const M=P.map((p,z)=>punto2(p,Q[z],u));c+=op(.95,S.e.map(([p,q])=>va(M[p],M[q],{T:'P',ra:11,rb:12,g:4})).join('')+M.map(p=>punto(...p,7.5,C.P,C.lamina,2)).join(''))}
  c+=op(f,mat(44,40,'F',{t:28,color:C.Zt}))+op(g,mat(612,70,'G',{t:28,color:C.Zt}));
  c+=op(cc,rect(200,300,260,38,C.Xs,'none',0,11)+texto(330,325,`cuadrado ${K+1} de ${S.e.length}`,C.Xt,17,'middle','font-weight="650"'));
  return [lamina('',c,{w:660,h:350,desc:'Dos copias de '+S.n+' unidas por los componentes de una transformación natural'})];
 },
 lee({w,g,a,c}){const S=FORMAS[cual(w)],n=S.e.length;return g<.5?`${v('F')} dibuja en ${v('𝒟')} ${S.n}, la forma de ${v('𝒞')}.`:a<.5?`${v('F')} y ${v('G')} dibujan la misma forma en dos lugares.`:c<.5?`Hay una componente por cada objeto de ${v('𝒞')}. Son <b>${S.o.length}</b>.`:`${v('𝒞')} tiene ${n===1?'una flecha':n+' flechas'}, sin contar identidades, así que hay <b>${n===1?'un cuadrado':n+' cuadrados'}</b> que deben conmutar.${cual(w)===2?' El quinto es el de la diagonal, que se deduce de los otros.':cual(w)===1?' El tercero es el de la compuesta, y conmuta en cuanto conmutan los otros dos.':''}`},
 meta:({w,k})=>cual(w)===2&&Math.round(k)===5
});

// ---------- 14.3 Cuatro celdas, dos órdenes ----------
const intercambio=escena({
 tam:[660,350],
 controles:[elige('w','Primero se pegan',['las de arriba con las de abajo','las de la izquierda con las de la derecha'],'T'),barra('u','Juntar',0,1,.05,'N',q=>Math.round(q*100)+' %')],
 inicio:{w:[1,0],u:0},ajuste:{w:[1,0],u:.5},
 pasos:[{ms:900,a:{u:0}},{ms:1900,a:{u:.5}},{ms:1900,a:{u:1}},{ms:3600,a:{w:()=>[0,1],u:u=>u}}],
 dibuja({w,u}){
  const [V,O]=w,p=fase(u,0,.5),q=fase(u,.5,1),dv=36*(V*(1-p)+O*(1-q)),dh=56*(V*(1-q)+O*(1-p)),cx=330-30*O*(1-q),cy=148,L=192,H=84;
  // Cada celda es media lente. A la izquierda α y β, a la derecha γ y δ.
  const celda=(col,ab,T,n)=>{const x0=cx+(col?dh/2:-dh/2-L),x1=x0+L,y=cy+(ab?dv/2:-dv/2),s=ab?1:-1,m=[(x0+x1)/2,y+s*H*.5];
   return trazo(`M${n2(x0)} ${n2(y)}Q${n2(m[0])} ${n2(y+s*H*2)} ${n2(x1)} ${n2(y)}z`,'none',0,C[T+'s'])+va([x0,y],[x1,y],{T:'Z',ra:8,rb:9,g:2.8,cabeza:11})+va([x0,y],[x1,y],{T:'Z',ra:8,rb:9,g:2.8,cabeza:11,c:-s*H})+doble([m[0],m[1]-17],[m[0],m[1]+19],{T,g:2.8,ancho:7})+mat(m[0]+22,m[1]+9,n,{t:27,color:C[T+'t'],ancla:'start'})+punto(x0,y,6.5,C.M)+punto(x1,y,6.5,C.M)};
  let c=celda(0,0,'T','α')+celda(1,0,'T','γ')+celda(0,1,'V','β')+celda(1,1,'V','δ');
  // Lo que ya se pegó se nombra junto a su pieza, y al final queda una sola fórmula.
  const f=(x,y,s)=>mat(x,y,s,{t:26}),lados=1-fase(q,0,.4);
  c+=op(lados*mezcla(.45,1,p),op(entre(2*V-1),f(cx-dh/2-L/2,292,'[V:β]∘[T:α]')+f(cx+dh/2+L/2,292,'[V:δ]∘[T:γ]'))+op(entre(2*O-1),f(588,cy-dv/2-H/2+9,'[T:γ]∗[T:α]')+f(588,cy+dv/2+H/2+9,'[V:δ]∗[V:β]')));
  c+=op(fase(q,.5,1),op(entre(2*V-1),mat(330,300,'([V:δ]∘[T:γ]) ∗ ([V:β]∘[T:α])',{t:29}))+op(entre(2*O-1),mat(330,300,'([V:δ]∗[V:β]) ∘ ([T:γ]∗[T:α])',{t:29}))+texto(330,334,'la misma figura en los dos órdenes',C.grafito,16));
  return [lamina('',c,{w:660,h:350,desc:'Cuatro transformaciones que se pegan en vertical y en horizontal'})];
 },
 lee({w}){return cual(w)===0?`Primero se hace ${v('β ∘ α')} de un lado y ${v('δ ∘ γ')} del otro. Después se ponen una junto a la otra.`:`Primero se junta ${v('α')} con ${v('γ')} y ${v('β')} con ${v('δ')}. Después se pone una fila debajo de la otra. <b>Queda lo mismo.</b>`},
 meta:({w,u})=>cual(w)===1&&u>.98
});

// ---------- 14.4 Conos ----------
const D60=divisores(60),R60=reticula(60,[34,34,330,290],{lmax:100}),FORM=[['dos puntos',[12,20]],['tres puntos',[12,20,30]],['vacía',[]]];
const conos=escena({
 tam:[660,370],
 controles:[elige('w','La forma de 𝕀',FORM.map(q=>q[0]),'N'),barra('v','Vértice del cono',0,11,1,'P',k=>String(D60[Math.round(k)]))],
 inicio:{w:uno(0,3),v:1,t:0,s:0,m:0},libre:{t:1,s:1,m:1},ajuste:{w:uno(0,3),v:1,t:1,s:1,m:1},
 pasos:[{ms:1500,a:{t:1}},{ms:1500,a:{s:1}},{ms:1600,a:{m:1}},{ms:2000,a:{v:3}},{ms:2400,a:{w:()=>uno(2,3),v:()=>5,s:u=>u}}],
 dibuja({w,v:vi,t,s,m}){
  const D=FORM[cual(w)][1],V=D60[Math.round(vi)],cono=D.every(d=>d%V===0),lim=D.length?D.reduce(mcd):60,P=d=>R60.nodos.find(q=>q.d===d).p,otros=D60.filter(x=>D.every(d=>d%x===0));
  let c=op(m,otros.map(d=>punto(...P(d),24,C.Ss)).join(''));
  c+=op(s,D.map((d,i)=>d===V?'':d%V===0?va(P(V),P(d),{T:'T',ra:20,rb:21,g:4.4,c:i%2?-14:14}):va(P(V),P(d),{T:'Q',ra:20,rb:21,g:3,c:i%2?-14:14,guion:true})).join(''));
  c+=pintaReticula(R60,{r:15.5,tam:15.5,g:1.8,of:()=>.45,T:i=>{const d=R60.nodos[i].d;return s>.5&&d===V?(cono?'S':'Q'):t>.5&&D.includes(d)?'Z':''},brillo:i=>R60.nodos[i].d===lim&&m>.5&&V===lim?.8:0});
  // A la derecha, la forma abstracta.
  const x=520,n=D.length,Q=veces(n,i=>[x+(i-(n-1)/2)*78,196]),ap=[x,74];
  c+=rect(400,34,240,196,C.Ms,'none',0,18)+op(t,Q.map((p,i)=>obj(p,String(D[i]),{T:'Z',r:19,t:20})).join('')+(n?'':texto(x,150,'no hay nada que mirar',C.suave,16)))+mat(424,216,'𝕀',{t:24,color:C.grafito});
  c+=op(s,Q.map((p,i)=>va(ap,p,{T:D[i]%V===0?'T':'Q',ra:21,rb:23,g:3.8,guion:D[i]%V!==0})).join('')+obj(ap,String(V),{T:cono?'S':'Q',r:19,t:20}));
  c+=op(s,juicio(424,264,cono?1:0,cono?'es un cono':'no es un cono',{t:17})+juicio(424,298,cono&&V===lim?1:0,cono&&V===lim?'es el límite':'no es el límite',{t:17}));
  c+=op(m,texto(414,338,n?`los demás conos llegan al ${lim}`:'todo número es un cono',C.St,16,'start','font-weight="620"'));
  return [lamina('',c,{w:660,h:370,desc:'Los divisores de 60 con un cono sobre '+(n?D.join(' y '):'el diagrama vacío')})];
 },
 lee({w,v:vi,s}){const D=FORM[cual(w)][1],V=D60[Math.round(vi)],cono=D.every(d=>d%V===0),lim=D.length?D.reduce(mcd):60;return s<.5&&D.length?`El dibujo está en ${lista(D.map(String))}. Falta escoger un vértice.`:!cono?`${V} no divide a ${lista(D.filter(d=>d%V!==0).map(String))}, así que le falta una flecha.`:V===lim?(D.length?`${V} divide a todos, y cualquier otro que los divida a todos divide también a ${V}. <b>Es el límite.</b>`:'Sin nada que mirar, cualquier objeto es un cono. El límite es aquel al que llegan todos, <b>el objeto terminal</b>.'):`${V} tiene flecha a ${D.length?'todos':'todos los que hacen falta, que son ninguno'}, así que es un cono. Pero no es el mejor.`},
 meta:({w,v:vi})=>cual(w)===2&&Math.round(vi)===11
});

return {funtor,libre,alreves,plenofiel,esqueleto,natural,prisma,intercambio,conos};
})();
const m_escenas_yoneda_js=(()=>{
// Capítulos 15 y 16. Yoneda y las dimensiones que siguen.
const {C,lamina,texto,fuerte,romana,mat,rect,punto,linea,trazo,op,fase,pulso,mezcla,punto2,cual,entre,barra,elige,veces,junta,n2,rotulo,cifra,juicio,uno,si,no,sobre,v,lista,suave,camino,tramo,estrella,corazonDe}=m_dibujo_js;
const {va,vuelve,obj,via,doble,enGrados,ronda}=m_flechas_js;
const {escena}=m_guion_js;
const {bolita,divisores,mcd}=m_escenas_comun_js;

// La estrella pasa por una lista de lugares y descansa un poco en cada uno.
const paseo=(ps,e)=>{const i=Math.min(ps.length-2,Math.floor(e));return punto2(ps[i],ps[i+1],fase(e-i,.35,1))};

// ---------- 15.1 Lo que se ve desde cada objeto ----------
const OY=['a','b','c','d'],PY=[[60,232],[164,96],[284,232],[388,96]],SITIO=[266,314];
// 𝒞(fila, columna), con los nombres de todas las flechas. El tono de cada letra es el de su flecha.
const HOM=[[['1'],['f'],['gf','hf'],['kgf','khf']],[[],['1'],['g','h'],['kg','kh']],[[],[],['1'],['k']],[[],[],[],['1']]];
const TONO={f:'X',g:'Y',h:'H',k:'X'},nombra=q=>[...q].map(l=>`[${TONO[l]}:${l}]`).join('');
const miradas=escena({
 tam:[660,350],
 controles:[elige('x','Mirar desde',OY,'Z')],
 inicio:{x:uno(1,4),t:0,s:0,e:0},libre:{t:1,s:1,e:5},ajuste:{x:uno(1,4),t:1,s:1,e:5},
 pasos:[{ms:1600,a:{t:1}},{ms:5200,a:{s:1,e:u=>5*u},ventana:{s:[0,.12]}},{ms:5200,a:{x:uno(2,4),e:u=>5*u},ventana:{x:[0,.12]}},{ms:5200,a:{x:uno(3,4),e:u=>5*u},ventana:{x:[0,.12]}}],
 dibuja({x,t,s,e}){
  const X=cual(x),Q={ra:22,rb:23,t:23,g:3.2},on=(i,j)=>s>.5&&j<=X,flecha=(i,j,n,q)=>va(PY[i],PY[j],{...Q,T:on(i,j)?TONO[n]:'N',n,...q});
  // La estrella sale de su lugar en la fórmula, visita los cuatro objetos y regresa.
  const [px,py]=paseo([SITIO,...PY.map(p=>[p[0],p[1]-39]),SITIO],e),fuera=e>.35&&e<4.99;
  let c=op(s,PY.map((p,i)=>op(entre(1.25-Math.abs(e-i-1.1)*2),punto(...p,29,C.Ps))).join(''));
  c+=flecha(0,1,'f',{u:fase(t,0,.4)})+flecha(1,2,'g',{c:17,sep:23,u:fase(t,.2,.6)})+flecha(1,2,'h',{c:-17,sep:20,lado:-1,u:fase(t,.3,.7)})+flecha(2,3,'k',{u:fase(t,.6,1)});
  // El ojo que mira.
  const [ex,ey]=x.reduce((q,w,i)=>[q[0]+w*PY[i][0],q[1]+w*PY[i][1]],[0,0]);
  c+=op(s,trazo(`M${n2(ex-34)} ${n2(ey)}Q${n2(ex)} ${n2(ey-46)} ${n2(ex+34)} ${n2(ey)}Q${n2(ex)} ${n2(ey+46)} ${n2(ex-34)} ${n2(ey)}z`,C.Z,3,C.Zs));
  c+=PY.map((p,i)=>obj(p,OY[i],{r:18,t:25,T:s>.5&&i===X?'Z':''})).join('');
  c+=op(s,OY.map((n,i)=>{const y=70+i*62,l=HOM[i][X],w=fase(e,i+.7,i+1.05);return op(mezcla(.18,1,w),rect(446,y-24,200,50,l.length?C.Xs:C.niebla,'none',0,10)+rect(484,y-13,21,27,C.Ps,C.P,1.4,6)+mat(484,y+8,'𝒞(',{t:21,ancla:'end'})+mat(494.5,y+8,`[O:${n}]`,{t:21})+mat(506,y+8,`, [O:${OY[X]}])`,{t:21,ancla:'start'}))+op(w,l.length?l.map((q,k)=>mat(l.length===1?592:568+k*46,y+8,q==='1'?`[X:1]_[O:${n}]`:nombra(q),{t:20})).join(''):texto(592,y+6,'nada',C.suave,15))}).join('')
   +mat(SITIO[0]-10,322,`♡([O:${OY[X]}]) = 𝒞(`,{t:25,ancla:'end'})+mat(SITIO[0]+10,322,`, [O:${OY[X]}])`,{t:25,ancla:'start'})+(fuera?estrella(...SITIO,9.5,{hueca:true}):'')+estrella(px,py,fuera?mezcla(9.5,14,entre(Math.min(e-.35,5-e)*3)):9.5));
  return [lamina('',c,{w:660,h:350,desc:'Cuatro objetos y las flechas que llegan a '+OY[X]})];
 },
 lee({x,s}){const X=cual(x),n=HOM.map(r=>r[X].length);return s<.5?'Falta escoger un objeto para ver qué flechas le llegan.':`El perfil de ${v(OY[X])} es <b>${n.join(', ')}</b>. ${['Solo le llega su identidad.','Le llega una flecha de fuera, además de su identidad.','Las dos que vienen de '+v('a')+' pasan por '+v('b')+'.','Le llegan flechas de todos. Son las que llegaban a '+v('c')+', con '+v('k')+' al final, y además su identidad.'][X]}`},
 meta:({x})=>HOM.map(r=>r[cual(x)].length).join()==='1,0,0,0'
});

// ---------- 15.2 El encaje ----------
// Azul con amarillo da verde: los divisores que comparten quedan en verde.
const encaje=escena({
 tam:[660,340],
 controles:[barra('x','x',1,30,1,'X'),barra('y','y',1,30,1,'P')],
 inicio:{x:4,y:12,t:0,s:0},libre:{t:1,s:1},ajuste:{x:4,y:12,t:1,s:1},
 pasos:[{ms:1500,a:{t:1}},{ms:1600,a:{s:1}},{ms:2000,a:{x:()=>8,t:u=>u,s:u=>u}},{ms:2000,a:{x:()=>9,y:()=>10,t:u=>u,s:u=>u}}],
 dibuja({x,y,t,s}){
  const X=Math.round(x),Y=Math.round(y),A=divisores(X),B=divisores(Y),com=A.filter(d=>Y%d===0),sa=A.filter(d=>Y%d),sb=B.filter(d=>X%d),adentro=!sa.length,afuera=!sb.length,T=2*Math.PI;
  const llena=(l,cx,cy,rx,ry)=>l.map((d,i)=>{const n=l.length,k=n===1?0:Math.sqrt((i+.5)/n),a=i*2.399963;return [d,n<=3?[cx+(n===1?0:(i-(n-1)/2)*Math.min(39,rx*1.2)),cy]:[cx+rx*k*Math.cos(a),cy+ry*k*Math.sin(a)]]});
  let c='',pts=[];
  if(adentro&&afuera){c=punto(230,176,112,C.Ss,C.S,3);pts=llena(com,230,176,72,72)}
  else if(adentro){c=op(s,`<ellipse cx="236" cy="180" rx="196" ry="126" fill="${C.Ps}" stroke="${C.P}" stroke-width="3"/>`)+op(t,`<ellipse cx="156" cy="190" rx="92" ry="80" fill="${s>.5?C.Ss:C.Xs}" stroke="${C.X}" stroke-width="3"/>`);pts=[...llena(com,156,206,56,40),...llena(sb,336,180,64,70)]}
  else if(afuera){c=op(t,`<ellipse cx="236" cy="180" rx="196" ry="126" fill="${C.Xs}" stroke="${C.X}" stroke-width="3"/>`)+op(s,`<ellipse cx="316" cy="190" rx="92" ry="80" fill="${C.Ss}" stroke="${C.P}" stroke-width="3"/>`);pts=[...llena(com,316,206,56,40),...llena(sa,136,180,64,70)]}
  else{c=op(t,`<ellipse cx="166" cy="180" rx="130" ry="112" fill="${C.Xs}" stroke="${C.X}" stroke-width="3" fill-opacity=".85"/>`)+op(s,`<ellipse cx="306" cy="180" rx="130" ry="112" fill="${C.Ps}" stroke="${C.P}" stroke-width="3" fill-opacity=".7"/><path d="M236 85.6A130 112 0 0 1 236 274.4A130 112 0 0 1 236 85.6z" fill="${C.Ss}" stroke="${C.S}" stroke-width="3"/>`);pts=[...llena(com,236,180,30,62),...llena(sa,104,180,46,66),...llena(sb,368,180,46,66)]}
  c+=pts.map(([d,p])=>{const a=X%d===0,b=Y%d===0;return bolita(p,String(d),{T:a&&b&&s>.5?'S':a?'X':'P',r:16.5,t:17,o:a?t:s})}).join('');
  const lx=adentro&&!afuera?[156,146]:[70,66],ly=afuera&&!adentro?[316,146]:[402,66];
  c+=op(t,mat(...lx,`♡({${X}})`,{t:26,color:C.Xt}))+op(s,mat(...ly,`♡({${Y}})`,{t:26,color:C.Pt}));
  const p=[492,150],q=[610,150],hay=Y%X===0,reg=X%Y===0;
  c+=op(s,rect(450,84,198,128,C.niebla,'none',0,16)+obj(p,String(X),{T:'X',r:21,t:22,color:C.Xt})+obj(q,String(Y),{T:'P',r:21,t:22,color:C.Pt})+(X===Y?'':hay?va(p,q,{T:'X',ra:26,rb:27,g:4.4}):reg?va(q,p,{T:'X',ra:26,rb:27,g:4.4}):no(551,150,13))+texto(549,244,X===Y?'el mismo número':hay?`${X} divide a ${Y}`:reg?`${Y} divide a ${X}`:'no se comparan',hay||reg?C.Xt:C.grafito,17,'middle','font-weight="650"')+texto(549,270,X===Y?'el mismo conjunto':hay||reg?'una burbuja cabe en la otra':'las burbujas se cruzan',C.grafito,15));
  return [lamina('',c,{w:660,h:340,desc:`Los divisores de ${X} y los de ${Y} como dos burbujas`})];
 },
 lee({x,y,s}){const X=Math.round(x),Y=Math.round(y),D=mcd(X,Y);return s<.5?`El perfil del ${X} son sus divisores.`:X===Y?'Si las dos burbujas son iguales, <b>el número es el mismo</b>, porque el más grande de cada burbuja es el propio número.':Y%X===0?`Todo lo que divide a ${X} divide también a ${Y}. La flecha ${X} → ${Y} se convirtió en <b>una contención</b>.`:X%Y===0?`Todo lo que divide a ${Y} divide también a ${X}. La flecha va de ${Y} a ${X}.`:`Comparten los divisores de ${D}. Ese número es su máximo común divisor, el producto de esta categoría.`},
 meta:({x,y})=>{const X=Math.round(x),Y=Math.round(y);return X>10&&Y>10&&mcd(X,Y)===1}
});

// ---------- 15.3 El lema, con gráficas ----------
const GV=[[400,90],[560,90],[400,250],[560,250]],GN=['P','Q','R','S'],GE=[['m',0,1,0],['n',0,2,16],['o',0,2,-16],['i',2,3,0],['j',3,1,0],['l',3,3,0,320]];
const lema=escena({
 tam:[660,350],
 controles:[elige('w','Mirar con',['una flecha','un punto'],'Z'),elige('e','La flecha va a',GE.map(q=>q[0]),'T'),elige('p','El punto va a',GN,'T')],
 inicio:{w:[1,0],e:uno(3,6),p:uno(0,4),g:0,t:0,s:0},libre:{g:1,t:1,s:1},ajuste:{w:[1,0],e:uno(3,6),p:uno(0,4),g:1,t:1,s:1},
 pasos:[{ms:1700,a:{g:1}},{ms:1700,a:{t:1}},{ms:1600,a:{s:1}},{ms:1900,a:{e:uno(1,6)}},{ms:1900,a:{w:[0,1],p:uno(3,4)}}],
 dibuja({w,e,p,g,t,s}){
  const fl=cual(w)===0,E=cual(e),V=cual(p),[n,a,b,cv,ang]=GE[E],Q={ra:19,rb:20,t:23,g:3,halo:C.Zs},A=[78,126],B=[78,246];
  let c=rect(22,52,118,256,C.Zs,'none',0,22)+rect(330,38,310,282,C.Zs,'none',0,24)+mat(612,70,'F',{t:30,color:C.Zt});
  if(fl){
   const mid=ang!==undefined?enGrados(...GV[a],50,ang):punto2(GV[a],GV[b],.5);
   c+=va(A,B,{T:'X',ra:16,rb:17,g:5,n:'1_[O:E]',t:24,lado:-1,halo:C.Zs})+punto(...A,9,C.tinta)+punto(...B,9,C.tinta);
   c+=op(t,va([98,186],[mid[0]-12+(cv>0?14:cv<0?-14:0),mid[1]],{T:'T',ra:4,rb:8,g:3,c:a===b?-70:E===3?48:20,u:t}));
   c+=op(s,va(A,GV[a],{T:'S',ra:13,rb:21,g:2.4,guion:true,c:a===3?-30:26,u:s})+va(B,GV[b],{T:'S',ra:13,rb:21,g:2.4,guion:true,c:b===1?-46:-34,u:s}));
  }else{
   c+=punto(78,186,11,C.X)+mat(78,226,'[X:1]_[O:V]',{t:24})+va([78,186],GV[V],{T:'T',ra:16,rb:21,g:3,c:[26,64,-26,-64][V]});
  }
  c+=GE.map(([z,i,j,q,an],k)=>{const on=fl&&k===E&&t>.5;return op(fase(g,k/9,k/9+.4),an!==undefined?vuelve(GV[i],an,{T:on?'X':'N',r:20,R:18,g:on?5:3,n:z,t:23,halo:C.Zs}):va(GV[i],GV[j],{...Q,T:on?'X':'N',g:on?5:3,c:q,n:z,lado:q<0?-1:1}))}).join('');
  c+=GV.map((q,i)=>{const on=s>.5&&(fl?i===a||i===b:i===V);return bolita(q,GN[i],{r:16,t:21,T:on?(fl?'S':'T'):'',brillo:on?.5:0,o:fase(g,i/8,i/8+.3)})}).join('');
  c+=mat(81,336,fl?'♡([O:E])':'♡([O:V])',{t:25})+op(t,mat(235,336,fl?`[X:1]_[O:E] ↦ ${n}`:`[X:1]_[O:V] ↦ ${GN[V]}`,{t:23}));
  return [lamina('',c,{w:660,h:350,desc:'Una gráfica con cuatro puntos y seis flechas, y una flecha suelta que se manda a ella'})];
 },
 lee({w,e,p,t,s}){const fl=cual(w)===0,[n,a,b]=GE[cual(e)];return t<.5?'Falta decidir a dónde va la flecha suelta.':fl&&s<.5?`<b>1</b><sub>E</sub> va a ${v(n)}. Falta ver a dónde van sus extremos.`:fl?`Al decidir que <b>1</b><sub>E</sub> va a ${v(n)}, los extremos ya no se escogen. Van a ${v(GN[a])} y a ${v(GN[b])}. <b>Hay 6 maneras, una por cada flecha de la gráfica.</b>`:`Con un punto solo se decide a dónde va. <b>Hay 4 maneras, una por cada punto de la gráfica.</b>`},
 meta:({w,e})=>cual(w)===0&&GE[cual(e)][1]===GE[cual(e)][2]
});

// ---------- 15.4 El lema, signo por signo ----------
// La fórmula en piezas, para encenderlas por separado: letrero, ancho en medidas de su letra, aire antes, tamaño y con qué signos se enciende.
const TF=33,PIEZAS=(()=>{
 let x=0;const p=[['{Hom}',2.083,0,1,[3,4]],['[𝒞^{op}, <Set>]',4.27,.15,.66,[3,4]],['(',.389,.06,1,[1,2,3,4]],['♡',.92,.2,1,[1,3]],['𝒞',.836,.03,.66,[1,3]],['(',.389,.03,1,[0,1,3]],['[O:c]',.433,.16,1,[0,1,3]],[')',.389,.16,1,[0,1,3]],[',',.278,.2,1,[1,2,3]],['[Z:F]',.76,.26,1,[2,3]],[')',.389,.16,1,[1,2,3,4]],['≅',.778,.34,1,[4]],['[Z:F]',.76,.24,1,[2,4]],['(',.389,.02,1,[0,4]],['[O:c]',.433,.16,1,[0,4]],[')',.389,.16,1,[0,4]]]
  .map(([n,w,aire,e,con])=>{x+=aire*TF;const a=x;x+=w*e*TF;return {n,x:a,X:x,e,con}});
 return p.map(q=>({...q,x:q.x+360-x/2,X:q.X+360-x/2}));
})();
// Una categoría de tres objetos en fila, a → b → c. El corazón de c y otro funtor F, renglón por renglón.
const REN=[186,256,326],COL=[106,298],F3=[514,570,626],F2=[542,598],BAJA=[0,0,1];
const SIGNOS=['<i class="s-obj">c</i>','<span class="s-yon">♡</span>','<i class="s-fun">F</i>','<b>Hom</b>','<b>≅</b>'];
const signos=escena({
 tam:[720,420],
 controles:[elige('s','Signo',SIGNOS,'N'),elige('u','La identidad va al',['1','2','3'],'T')],
 inicio:{s:uno(0,5),u:uno(0,3),k:0,e:0,m:0,n:0,q:0},libre:{k:1,e:3,m:1,n:1,q:1},ajuste:{s:uno(4,5),u:uno(0,3),k:1,e:3,m:1,n:1,q:1},
 pasos:[{ms:1700,a:{k:1}},{ms:6000,a:{s:uno(1,5),e:u=>3*u},ventana:{s:[0,.1]}},{ms:1800,a:{s:uno(2,5),m:1}},{ms:2000,a:{s:uno(3,5),n:1}},{ms:4200,a:{s:uno(4,5),q:1,u:x=>x<.45?uno(0,3):uno(1,3)},ventana:{s:[0,.15],q:[0,.35]}}],
 dibuja({s,u,k,e,m,n,q}){
  const S=cual(s),U=cual(u),Y=62;
  // El cuadro de la pieza que se está explicando.
  const cuadro=(a,b,T,i,h=0,z=6)=>op(s[i],rect(PIEZAS[a].x-z,Y-34+h,PIEZAS[b].X-PIEZAS[a].x+2*z,50-h,C[T+'s'],C[T],1.8,11));
  let c=cuadro(0,0,'T',3,0,4)+cuadro(3,7,'Z',1)+cuadro(9,9,'Z',2)+cuadro(11,15,'N',4)+cuadro(6,6,'O',0,6,3.5)+cuadro(14,14,'O',0,6,3.5);
  c+=PIEZAS.map(p=>op(mezcla(.3,1,Math.max(...p.con.map(i=>s[i]))),mat(p.x,Y+(p.e<1?TF*.27:0),p.n,{t:TF*p.e,ancla:'start'}))).join('');
  // La categoría.
  const X0=COL[0],P=REN.map(y=>[X0,y]),halo=C.Ms;
  c+=op(k,rect(18,122,158,264,C.Ms,S===0?C.M:'none',2,22)+mat(46,156,'𝒞',{t:30}));
  // La estrella pasa por c, por b y por a, y el corazón anota lo que llega desde ahí.
  const [px,py]=paseo([[52,186],[52,256],[52,326],[52,326]],Math.min(e,2.99));
  c+=op(s[1]*k,P.map((p,i)=>op(entre(1.3-Math.abs(Math.min(e,2.2)-i-.1)*2.4),punto(...p,27,C.Ps,C.P,1.5))).join('')+linea([[px+16,py],[X0-24,py]],C.P,2.4,'none','stroke-dasharray="3 5"')+estrella(px,py,14));
  c+=op(k,va(P[2],P[1],{T:'X',ra:19,rb:20,g:3.4,n:'f',t:22,lado:-1,halo})+va(P[1],P[0],{T:'Y',ra:19,rb:20,g:3.4,n:'g',t:22,lado:-1,halo})+P.map((p,i)=>obj(p,'cba'[i],{r:18,t:25,T:i===0&&S===0?'O':'',brillo:i===0?s[0]:0})).join(''));
  // El corazón de c.
  const H=[COL[1],122],fila=i=>fase(e,i+.05,i+.3),ch=['[X:1]_[O:c]','[Y:g]','[Y:g]∘[X:f]'],ancho=[44,38,62];
  c+=op(fase(e,0,.12),corazonDe(...H,236,286,{g:S===1?5.5:4})+mat(H[0]+94,384,'♡([O:c])',{t:24}));
  c+=[1,2].map(i=>op(fila(i),va([H[0],REN[i-1]],[H[0],REN[i]],{T:'N',ra:20,rb:21,g:2.4,cabeza:10}))).join('');
  c+=REN.map((y,i)=>op(fila(i),rect(H[0]-ancho[i]/2,y-18,ancho[i],36,C.caja,i===0&&q>.5?C.T:C.X,i===0&&q>.5?3.2:2,18)+mat(H[0],y+8,ch[i],{t:22}))).join('');
  // El otro funtor.
  const B=[F3,F2,F2],v2=BAJA[U],toca=i=>n>.5&&(i[0]===0?i[1]===U:i[1]===v2),baja={T:'N',g:2,cabeza:9};
  c+=op(m,rect(454,122,252,264,C.Zs,S===2?C.Z:'none',2,22)+mat(694,154,'[Z:F]',{t:30,ancla:'end'})+REN.map((y,i)=>rect(B[i][0]-24,y-22,B[i].at(-1)-B[i][0]+48,44,C.caja,C.linea,1.6,22)).join('')
   +[0,1,2].map(j=>va([F3[j],REN[0]],[F2[BAJA[j]],REN[1]],{...baja,ra:15,rb:13})).join('')+[0,1].map(j=>va([F2[j],REN[1]],[F2[j],REN[2]],{...baja,ra:12,rb:13})).join('')
   +B.map((r,i)=>r.map((x,j)=>i===0?bolita([x,REN[0]],String(j+1),{r:14,t:18,T:toca([0,j])?'T':''}):punto(x,REN[i],9,toca([i,j])?C.T:C.O,C.caja,2)).join('')).join('')
   +REN.map((y,i)=>mat(697,y+7,`[Z:F]([O:${'cba'[i]}])`,{t:20,ancla:'end'})).join(''));
  // Una transformación natural. Lo que se escoge va seguido, y lo que queda forzado, punteado.
  const de=i=>[H[0]+ancho[i]/2,REN[i]],forzada=(i,a)=>va(de(i),[F2[v2],REN[i]],{T:'V',ra:3,rb:13,g:3,guion:true,u:fase(n,a,1),c:v2?-22:0});
  c+=op(n,va(de(0),[F3[U],REN[0]],{T:'T',g:3.6,ra:3,rb:18,u:n,c:[0,36,46][U]})+forzada(1,.3)+forzada(2,.5));
  return [lamina('',c,{w:720,h:420,desc:'La fórmula del lema de Yoneda y, abajo, una categoría de tres objetos, el corazón de uno de ellos y otro funtor'})];
 },
 lee({s,u}){const U=cual(u);return [`${v('c')} es un objeto de ${v('𝒞')}, el que tú quieras. En lo que sigue se queda fijo.`,`${v('♡')} junta las flechas que llegan a ${v('c')}. Son la identidad, ${v('g')} y ${v('g ∘ f')}. La estrella ${v('★')} dice desde dónde salen.`,`${v('F')} es otro funtor. También da un conjunto por cada objeto, y puede ser cualquiera.`,`<strong>Hom</strong> son las maneras de pasar de ${v('♡')} a ${v('F')} respetando las flechas. Son transformaciones naturales, y van en morado.`,`Si la identidad va al ${U+1}, lo demás ya no se escoge. <b>Hay tres maneras, una por cada elemento de ${v('F(c)')}.</b>`][cual(s)]},
 meta:({u})=>BAJA[cual(u)]===1
});

// ---------- 15.5 El código de barras ----------
const codigo=escena({
 tam:[660,330],
 controles:[barra('x','x',1,30,1,'X'),barra('y','y',1,30,1,'P')],
 inicio:{x:12,y:15,t:0,s:0,m:0},libre:{t:1,s:1,m:1},ajuste:{x:12,y:15,t:1,s:1,m:1},
 pasos:[{ms:1800,a:{t:1}},{ms:1800,a:{s:1}},{ms:1400,a:{m:1}},{ms:1700,a:{y:12}}],
 dibuja({x,y,t,s,m}){
  const X=Math.round(x),Y=Math.round(y),l=18.3,x0=89,px=d=>x0+(d-1)*l;
  const fila=(n,y0,T,u)=>rect(x0-7,y0-4,30*l+12,78,C.caja,C[T],2.4,8)+veces(30,i=>{const d=i+1,on=n%d===0,o=fase(u,i/40,i/40+.2);return op(o,rect(px(d),y0,on?9:2.4,70,on?C[T]:C.linea,'none',0,1.5))}).join('')+mat(72,y0+45,`♡({${n}})`,{t:23,ancla:'end',color:C[T+'t']});
  let c=fila(X,52,'X',t)+op(s,fila(Y,190,'P',s));
  let dif=0;c+=veces(30,i=>{const d=i+1,a=X%d===0,b=Y%d===0;if(a===b)return op(m*(a?1:0),linea([[px(d)+4.5,130],[px(d)+4.5,184]],C.S,3));dif++;return op(m,linea([[px(d)+4.5,136],[px(d)+4.5,178]],C.Q,2.8,'none','stroke-dasharray="4 5"'))}).join('');
  c+=veces(30,i=>i%5===4||i===0?texto(px(i+1)+4.5,284,String(i+1),C.grafito,14):'').join('');
  c+=op(m,texto(330,314,dif?`${dif===1?'una diferencia':dif+' diferencias'}, así que no son el mismo`:'el mismo código, el mismo número',dif?C.Qt:C.St,17,'middle','font-weight="650"'));
  return [lamina('',c,{w:660,h:330,desc:`Los divisores de ${X} y de ${Y} como códigos de barras`})];
 },
 lee({x,y,s}){const X=Math.round(x),Y=Math.round(y),a=divisores(X).length,b=divisores(Y).length;return s<.5?`El ${X} tiene ${a} barras gruesas, una por cada divisor.`:X===Y?'Los dos códigos coinciden barra por barra. <b>Y eso solo pasa cuando los números son iguales.</b>':a===b?`Los dos tienen ${a} barras gruesas, pero en lugares distintos. <b>Contar flechas no basta. Hay que saber de quién vienen.</b>`:`El ${X} tiene ${a} ${a===1?'barra gruesa':'barras gruesas'} y el ${Y} tiene ${b}. Cada diferencia es un número que divide a uno y al otro no.`},
 meta:({x,y})=>{const X=Math.round(x),Y=Math.round(y);return X!==Y&&divisores(X).length===divisores(Y).length&&X>5&&Y>5}
});

// ---------- 16.1 Subir de dimensión ----------
const DIMS=[['0-celdas','1-celdas','2-celdas','3-celdas'],['puntos','caminos','deformaciones','entre deformaciones'],['categorías','funtores','transformaciones','no hay más']];
const globo=escena({
 tam:[660,350],
 controles:[barra('n','Dimensión',0,3,1,'N'),elige('w','Ejemplo',['en general','un espacio','<b>Cat</b>'],'N')],
 inicio:{n:0,w:uno(0,3)},ajuste:{n:2,w:uno(0,3)},
 pasos:[{ms:900,a:{n:0}},{ms:1600,a:{n:1}},{ms:1600,a:{n:2}},{ms:1700,a:{n:3}},{ms:1500,a:{n:2,w:uno(2,3)}}],
 dibuja({n,w}){
  const A=[60,176],B=[390,176],u1=entre(n),u2=entre(n-1),u3=entre(n-2)*(1-w[2]),W=cual(w),H=88,cat=W===2;
  let c=op(u2,trazo(`M${A[0]} 176Q225 ${176-2*H} ${B[0]} 176Q225 ${176+2*H} ${A[0]} 176z`,'none',0,C.Ts));
  c+=va(A,B,{T:cat?'Z':'X',ra:22,rb:23,g:4.4,c:H*mezcla(.0,1,Math.max(u2,.0)),u:u1,n:u1>.5?'f':'',t:26})+op(u2,va(A,B,{T:cat?'Z':'Y',ra:22,rb:23,g:4.4,c:-H,n:'g',t:26,lado:-1}));
  const dx=u3*58;
  c+=op(u2,doble([225-dx,132],[225-dx,220],{T:'T',n:'α',g:3.4,ancho:8,t:26,lado:-1,sep:18,halo:C.Ts}))+op(u3,doble([225+dx,132],[225+dx,220],{T:'V',n:'β',g:3.4,ancho:8,t:26,lado:1,sep:18,halo:C.Ts}));
  c+=op(u3,[-5,0,5].map(q=>linea([[196,176+q],[246,176+q]],C.P,2.8)).join('')+linea([[240,164],[255,176],[240,188]],C.P,2.8)+mat(224,158,'Γ',{t:23,color:C.Pt}));
  const oq=cat?{r:18,t:25,T:'M',color:C.Mt}:{r:18,t:25};c+=obj(A,'a',oq)+obj(B,'b',oq);
  const x=430,T=cat?['M','Z','T','P']:['O','X','T','P'],k=Math.round(n);
  c+=veces(4,i=>{const y=62+i*66,on=i<=k,hoy=i===k;return op(on?1:.35,rect(x,y-26,218,54,hoy?C[T[i]+'s']:C.niebla,hoy?C[T[i]]:'none',2.2,12)+romana(x+22,y+8,String(i),C[T[i]+'t'],23)+texto(x+44,y-2,DIMS[0][i],W?C.grafito:C[T[i]+'t'],W?14:16.5,'start',W?'':'font-weight="650"')+(W?texto(x+44,y+17,DIMS[W][i],C[T[i]+'t'],16,'start','font-weight="650"'):texto(x+44,y+17,['objetos','flechas','flechas entre flechas','y así sucesivamente'][i],C.grafito,14,'start')))}).join('');
  return [lamina('',c,{w:660,h:350,desc:'Un punto, una línea, una superficie y un volumen'})];
 },
 lee({n,w}){const k=Math.round(n),W=cual(w);return [`${W===2?'En <strong>Cat</strong>, cada punto es una categoría completa.':'Una 0-celda es un punto. Aquí hay dos, todavía sin flechas.'}`,`Una 1-celda va de una 0-celda a otra.${W===2?' En <strong>Cat</strong> es un <b>funtor</b>.':W===1?' En un espacio es un camino.':''}`,`Una 2-celda va de una 1-celda a otra con los mismos extremos.${W===2?' En <strong>Cat</strong> es una <b>transformación natural</b>.':W===1?' En un espacio es la película de un camino que se deforma en otro.':''}`,W===2?'<strong>Cat</strong> llega hasta la dimensión 2. Más arriba solo habría identidades.':W===1?'En un espacio siempre se puede seguir. Las deformaciones también se deforman.':'Una 3-celda va de una 2-celda a otra con los mismos extremos. Después pueden venir las 4-celdas, y así.'][k]},
 meta:({n,w})=>cual(w)===1&&Math.round(n)===3
});

// ---------- 16.2 Cuerdas y cajas ----------
const cuerdas=escena({
 tam:[640,370],
 controles:[barra('p','Altura de la caja f',0,1,.05,'X',q=>Math.round(q*100)+' %'),barra('q','Altura de la caja g',0,1,.05,'Y',q=>Math.round(q*100)+' %')],
 inicio:{p:.5,q:.5,t:0,s:0},libre:{t:1,s:1},ajuste:{p:.2,q:.8,t:1,s:1},
 pasos:[{ms:1500,a:{t:1}},{ms:1500,a:{s:1}},{ms:1700,a:{p:.15,q:.85}},{ms:2400,a:{p:.85,q:.15}}],
 dibuja({p,q,t,s}){
  const x1=150,x2=290,y0=48,y1=312,yf=mezcla(96,264,p),yg=mezcla(96,264,q);
  const hebra=(x,y,Ta,Tb,na,nb,o)=>op(o,linea([[x,y0],[x,y-26]],C[Ta],6)+linea([[x,y+26],[x,y1]],C[Tb],6)+mat(x,y0-12,na,{t:24,color:C[Ta+'t']})+mat(x,y1+28,nb,{t:24,color:C[Tb+'t']}));
  let c=hebra(x1,yf,'O','O','a','b',t)+hebra(x2,yg,'O','O','c','d',s);
  const caja=(x,y,n,T,o)=>op(o,rect(x-36,y-26,72,52,C[T+'s'],C[T],3,10)+mat(x,y+9,n,{t:28,color:C[T+'t']}));
  c+=caja(x1,yf,'f','X',t)+caja(x2,yg,'g','Y',s)+op(s,mat(220,y0-12,'⊗',{t:22,color:C.suave})+mat(220,y1+28,'⊗',{t:22,color:C.suave}));
  c+=linea([[52,y0+6],[52,y1-6]],C.suave,2)+linea([[46,y1-16],[52,y1-4],[58,y1-16]],C.suave,2)+`<text transform="translate(36 180) rotate(-90)" text-anchor="middle" font-size="15" fill="${C.grafito}">el tiempo baja</text>`;
  const d=q-p,X=486,orden=d>.12?0:d<-.12?1:2;
  c+=op(s,rect(X-110,96,248,60,orden===0?C.Ps:C.niebla,'none',0,13)+mat(X+14,134,'(1⊗[Y:g]) ∘ ([X:f]⊗1)',{t:23,color:orden===0?C.tinta:C.grafito})+rect(X-110,176,248,60,orden===2?C.Ps:C.niebla,'none',0,13)+mat(X+14,214,'[X:f] ⊗ [Y:g]',{t:23,color:orden===2?C.tinta:C.grafito})+rect(X-110,256,248,60,orden===1?C.Ps:C.niebla,'none',0,13)+mat(X+14,294,'([X:f]⊗1) ∘ (1⊗[Y:g])',{t:23,color:orden===1?C.tinta:C.grafito})+mat(X+14,172,'=',{t:20,color:C.St})+mat(X+14,252,'=',{t:20,color:C.St}));
  return [lamina('',c,{w:640,h:370,desc:'Dos cuerdas verticales, cada una con una caja que sube y baja'})];
 },
 lee({p,q,s}){const d=q-p;if(s<.5)return `La caja ${v('f')} recibe ${v('a')} y entrega ${v('b')}.`;return `${d>.12?`Primero actúa ${v('f')} y después ${v('g')}.`:d<-.12?`Primero actúa ${v('g')} y después ${v('f')}.`:'Las dos actúan al mismo tiempo.'} Como están en cuerdas distintas, <b>el orden no importa</b>.`},
 meta:({p,q})=>q-p<-.12
});

// ---------- 16.3 El reloj de Eckmann y Hilton ----------
const reloj=escena({
 tam:[640,350],
 controles:[barra('g','Girar',0,360,5,'N',q=>Math.round(q)+'°')],
 inicio:{g:0},ajuste:{g:0},
 pasos:[{ms:900,a:{g:0}},{ms:1600,a:{g:90}},{ms:1600,a:{g:180}},{ms:1600,a:{g:270}},{ms:1600,a:{g:360}}],
 dibuja({g}){
  const o=[200,176],R=66,a=(90-g)*Math.PI/180,A=[o[0]+R*Math.cos(a),o[1]-R*Math.sin(a)],B=[o[0]-R*Math.cos(a),o[1]+R*Math.sin(a)];
  let c=rect(o[0]-136,o[1]-136,272,272,C.niebla,C.linea,2,18)+punto(...o,R,'none',C.linea,2.4,'stroke-dasharray="5 7"');
  // Las identidades llenan los huecos.
  c+=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([x,y])=>mat(o[0]+x*112,o[1]+y*108+7,'1',{t:21,color:C.linea})).join('');
  c+=[[A,'α','T'],[B,'β','V']].map(([p,n,T])=>rect(p[0]-44,p[1]-44,88,88,C[T+'s'],C[T],3.4,14)+mat(p[0],p[1]+11,n,{t:36,color:C[T+'t']})).join('');
  const HO=[[0,'[V:β] ∘ [T:α]','α arriba de β'],[90,'[T:α] ∗ [V:β]','β a la izquierda de α'],[180,'[T:α] ∘ [V:β]','β arriba de α'],[270,'[V:β] ∗ [T:α]','α a la izquierda de β']],k=((Math.round(g/90)%4)+4)%4,cerca=Math.abs(g-Math.round(g/90)*90)<8;
  const P=ronda(4,490,164,96);
  c+=punto(490,164,96,'none',C.linea,2)+HO.map(([z,f],i)=>{const on=i===k&&cerca,p=P[i];return rect(p[0]-46,p[1]-23,92,46,on?C.Ps:C.caja,on?C.P:C.suave,on?3:1.6,12)+mat(p[0],p[1]+8,f,{t:23,color:on?C.tinta:C.grafito})}).join('')+linea([[490,164],enGrados(490,164,58,90-g)],C.tinta,4.6)+punto(490,164,6,C.tinta);
  c+=texto(490,326,cerca?HO[k][2]:'en el camino',cerca?C.tinta:C.suave,16.5,'middle','font-weight="600"');
  return [lamina('',c,{w:640,h:350,desc:'Dos celdas que giran una alrededor de la otra'})];
 },
 lee({g}){const k=((Math.round(g/90)%4)+4)%4,c=Math.abs(g-Math.round(g/90)*90)<8;return !c?'Mientras gira, lo que rodea a las dos celdas son identidades, así que nada cambia.':g>355?'Una vuelta completa. Todo regresó a su lugar, pero el viaje de ida y el de vuelta fueron por lados distintos.':[`${v('α')} está arriba. Es la composición vertical ${v('β ∘ α')}.`,`Quedaron una junto a la otra. Es la composición horizontal ${v('α ∗ β')}. <b>Las dos composiciones coinciden.</b>`,`Ahora ${v('β')} está arriba. Es ${v('α ∘ β')}, y en todo el camino el resultado fue el mismo. <b>El orden no importa.</b>`,`Otra vez lado a lado, con los lugares cambiados. Es ${v('β ∗ α')}.`][k]},
 meta:({g})=>Math.abs(g-270)<3
});

// ---------- 16.4 El pentágono y lo que sigue ----------
const PENT=['((ab)c)d','(a(bc))d','a((bc)d)','a(b(cd))','(ab)(cd)'],PO=ronda(5,224,196,144,162),rec=(i,j)=>{const dx=PO[j][0]-PO[i][0],dy=PO[j][1]-PO[i][1],L=Math.hypot(dx,dy);return Math.min(56*L/Math.max(.01,Math.abs(dx)),24*L/Math.max(.01,Math.abs(dy)))};
// Los árboles binarios con n hojas, con las coordenadas de Loday: hojas a la izquierda por hojas a la derecha.
function arboles(n){if(n===1)return [{h:1,c:[],s:'x',k:[]}];const v_=[];for(let i=1;i<n;i++)for(const a of arboles(i))for(const b of arboles(n-i))v_.push({h:n,c:[...a.c,i*(n-i),...b.c],s:`(${a.s}${b.s})`,k:[...a.k,...b.k.map(([p,q])=>[p+i,q+i]),[0,n-1]]});return v_}
const ARB=arboles(5).map(q=>{let i=0;return {...q,s:q.s.slice(1,-1).replace(/x/g,()=>'abcde'[i++]),k:q.k.filter(([p,z])=>z-p<4).map(z=>z.join())}});
const BASE=[[1,-1,0,0],[1,1,-2,0],[1,1,1,-3]].map(b=>{const L=Math.hypot(...b);return b.map(z=>z/L)});
const V3=ARB.map(q=>BASE.map(b=>b.reduce((z,w,i)=>z+w*(q.c[i]-2.5),0)));
const CARAS=[...new Set(ARB.flatMap(q=>q.k))].map(k=>({k,v:ARB.map((q,i)=>q.k.includes(k)?i:-1).filter(i=>i>=0)})),ARIS=[];
for(let i=0;i<14;i++)for(let j=i+1;j<14;j++)if(ARB[i].k.filter(z=>ARB[j].k.includes(z)).length===2)ARIS.push([i,j]);
// Ordena los vértices de cada cara siguiendo aristas.
for(const f of CARAS){const r=[f.v[0]];while(r.length<f.v.length){const u=r.at(-1),s=f.v.find(w=>!r.includes(w)&&ARIS.some(([a,b])=>(a===u&&b===w)||(a===w&&b===u)));if(s===undefined)break;r.push(s)}f.v=r}
const asociaedro=escena({
 tam:[660,370],
 controles:[elige('n','Letras',['cuatro','cinco'],'N'),elige('w','Camino',['corto','largo'],'T'),barra('g','Girar',0,360,5,'N',q=>Math.round(q)+'°')],
 inicio:{n:[1,0],w:[1,0],g:20,t:0,s:0,u:0},libre:{t:1,s:1,u:1},ajuste:{n:[0,1],w:[1,0],g:35,t:1,s:1,u:1},
 accion:{nombre:'Recorrer el camino',clave:'u',de:0,hasta:1,ms:2600},
 pasos:[{ms:1600,a:{t:1}},{ms:1600,a:{s:1}},{ms:2200,a:{u:1}},{ms:2800,a:{w:()=>[0,1],u:u=>u}},{ms:5200,a:{n:()=>[0,1],g:u=>20+200*u}}],
 dibuja({n,w,g,t,s,u}){
  let c='';const largo=cual(w)===1;
  if(cual(n)===0){
   const E=[[0,1],[1,2],[2,3],[0,4],[4,3]],cor=[3,4],lar=[0,1,2],R=largo?lar:cor;
   c+=E.map(([a,b],i)=>va(PO[a],PO[b],{T:R.includes(i)&&u>0?'T':'N',ra:rec(a,b),rb:rec(b,a)+2,g:3.4,u:s||0,n:'[T:α]',t:22,lado:i<3?1:-1,tenue:0})).join('');
   c+=PO.map((p,i)=>op(fase(t,i/8,i/8+.4),rect(p[0]-52,p[1]-20,104,40,i===0||i===3?C.Ps:C.caja,i===0||i===3?C.P:C.O,i===0||i===3?3:1.6,20)+mat(p[0],p[1]+7,PENT[i],{t:21,color:C.Ot}))).join('');
   if(u>0){const ps=(largo?[0,1,2,3]:[0,4,3]).map(i=>PO[i]),k=Math.min(ps.length-2,Math.floor(u*(ps.length-1))),f=u*(ps.length-1)-k,q=punto2(ps[k],ps[k+1],f);c+=u<1?punto(q[0],q[1],10,C.P,C.lamina,3):''}
   const x=446;
   c+=op(s,fuerte(x,120,'De una punta a la otra',C.tinta,17,'start')+rect(x-10,140,212,46,!largo?C.Ts:C.niebla,'none',0,11)+texto(x+2,169,'camino corto, 2 pasos',!largo?C.Tt:C.grafito,16,'start','font-weight="620"')+rect(x-10,196,212,46,largo?C.Ts:C.niebla,'none',0,11)+texto(x+2,225,'camino largo, 3 pasos',largo?C.Tt:C.grafito,16,'start','font-weight="620"')+texto(x-6,276,'Coherencia: dan lo mismo.',C.St,16,'start','font-weight="650"'));
  }else{
   const a=g*Math.PI/180,ti=.5,o=[232,186],e=47,Q=V3.map(([x,y,z])=>{const X=x*Math.cos(a)-y*Math.sin(a),Y=x*Math.sin(a)+y*Math.cos(a);return [o[0]+e*X,o[1]-e*(z*Math.cos(ti)-Y*Math.sin(ti)),z*Math.sin(ti)+Y*Math.cos(ti)]});
   const pro=f=>f.v.reduce((z,i)=>z+Q[i][2],0)/f.v.length;let ip=0;
   const cs=CARAS.map(f=>({...f,T:f.v.length===4?'S':['X','P','T','Y','Q','H'][ip++%6],z:pro(f)})).sort((p,q)=>q.z-p.z);
   c+=cs.map(f=>linea(f.v.map(i=>Q[i]),C[f.T],2.6,C[f.T+'s'],`fill-opacity="${f.z>0?.35:.86}"`)).join('');
   const fr=Q.reduce((k,q,i)=>q[2]<Q[k][2]?i:k,0);
   c+=Q.map((q,i)=>q[2]<.4?punto(q[0],q[1],i===fr?10:5.5,i===fr?C.P:C.tinta,C.lamina,2):'').join('');
   const x=446;
   c+=fuerte(x,104,'Cinco letras',C.tinta,18,'start')+['14 maneras de agrupar','21 pasos entre ellas','9 caras en total'].map((z,i)=>texto(x,136+i*28,z,C.grafito,16.5,'start')).join('')+rect(x-10,222,214,42,C.Ns,'none',0,11)+texto(x+2,248,'6 pentágonos',C.tinta,16.5,'start','font-weight="650"')+rect(x-10,272,214,42,C.Ss,'none',0,11)+texto(x+2,298,'3 cuadrados',C.St,16.5,'start','font-weight="650"')+mat(232,356,ARB[fr].s,{t:23,color:C.Pt});
  }
  return [lamina('',c,{w:660,h:370,desc:cual(n)?'Un poliedro con seis pentágonos y tres cuadrados':'Un pentágono con las cinco maneras de poner paréntesis a cuatro letras'})];
 },
 lee({n,w,s,u}){return cual(n)?'Cada pentágono es el de cuatro letras visto en otro lugar. Cada cuadrado sale de tres letras que van juntas, y conmuta por la naturalidad. <b>No hace falta pedir nada nuevo.</b>':s<.5?'Son las cinco maneras de agrupar cuatro letras. En amarillo están las dos puntas del viaje.':cual(w)?'Por el camino largo son tres pasos. <b>El pentágono pide que den la misma flecha que el corto.</b>':u<.02?'Cada flecha mueve un solo par de paréntesis. De una punta a la otra hay dos caminos.':'Por el camino corto bastan dos pasos. <b>El pentágono pide que den la misma flecha que el largo.</b>'},
 meta:({n,g})=>{const a=g*Math.PI/180,z=V3.map(([x,y,h])=>h*Math.sin(.5)+(x*Math.sin(a)+y*Math.cos(a))*Math.cos(.5));return cual(n)===1&&ARB[z.indexOf(Math.min(...z))].s==='(ab)((cd)e)'}
});

return {miradas,encaje,lema,signos,codigo,globo,cuerdas,reloj,asociaedro};
})();
const m_recortes_js=(()=>{
// La parte del lienzo que usa cada figura, [x, y, ancho, alto]. Lo escribe curso/herramientas/medir.py.
const recortes={
 mapa:[9,29,541,303],
 patron:[33,12,585,299],
 relojes:[28,24,609,304],
 familia:[37,35,526,331],
 simetrias:[17,37,605,245],
 divisores:[2,13,448,321],
 cuadrilateros:[6,21,554,305],
 distancias:[17,55,594,264],
 cuantores:[17,35,678,290],
 equivalencia:[34,40,512,288],
 enrolla:[7,0,591,360],
 datos:[58,37,562,306],
 estructura:[21,43,553,236],
 propiedades:[0,21,608,320],
 detective:[30,35,583,275],
 conmuta:[55,48,480,241],
 disfraces:[8,25,645,288],
 fila:[24,70,591,237],
 tamales:[7,23,608,298],
 palabras:[27,39,646,244],
 estrella:[32,0,511,326],
 caminos:[5,25,630,308],
 paletas:[24,12,608,320],
 tipos:[46,10,586,335],
 cierra:[34,26,580,323],
 homomorfismo:[57,32,526,252],
 monotona:[30,5,600,313],
 continua:[40,5,623,331],
 matrices:[14,11,613,326],
 iso:[22,0,606,371],
 isomundo:[28,7,603,335],
 mono:[17,24,567,311],
 epi:[13,31,632,302],
 seccion:[39,30,565,295],
 faro:[13,7,633,356],
 unico:[29,28,555,288],
 extremos:[31,36,595,307],
 dual:[31,42,606,279],
 comida:[43,5,557,372],
 forzada:[31,19,617,326],
 mcdmcm:[13,14,628,330],
 juntar:[8,7,627,345],
 espacios:[17,25,551,331],
 fibrado:[22,19,601,330],
 lente:[59,0,512,364],
 pegar:[41,63,593,278],
 funtor:[13,0,655,342],
 libre:[24,31,591,332],
 alreves:[19,0,579,353],
 plenofiel:[11,53,648,278],
 esqueleto:[45,38,570,270],
 natural:[58,28,543,288],
 prisma:[26,10,607,337],
 intercambio:[64,35,555,312],
 conos:[35,25,614,327],
 miradas:[15,33,640,306],
 encaje:[25,33,642,284],
 lema:[13,29,636,325],
 signos:[8,18,708,402],
 codigo:[0,37,653,291],
 globo:[31,25,627,281],
 cuerdas:[12,6,621,349],
 reloj:[54,30,589,310],
 asociaedro:[24,10,641,362]
};

return {recortes};
})();
const m_catalogo_js=(()=>{
const {mapa,patron,relojes}=m_escenas_idea_js;
const {familia,simetrias,divisoresDe,cuadrilateros}=m_escenas_relaciones_js;
const {distancias,cuantores,equivalencia,enrolla}=m_escenas_igualdad_js;
const {datos,estructura,propiedades,detective,conmuta}=m_escenas_categoria_js;
const {disfraces,enFila,tamales,palabras,estrella,caminos}=m_escenas_ordenes_js;
const {paletas,tipos,cierra,homomorfismo,monotona,continua,matrices}=m_escenas_conjuntos_js;
const {iso,isomundo,mono,epi,seccion,faro,unico,extremos,dual}=m_escenas_especiales_js;
const {comida,forzada,mcdmcm,juntar,espacios,fibrado,lente,pegar}=m_escenas_universales_js;
const {funtor,libre,alreves,plenofiel,esqueleto,natural,prisma,intercambio,conos}=m_escenas_funtores_js;
const {miradas,encaje,lema,signos,codigo,globo,cuerdas,reloj,asociaedro}=m_escenas_yoneda_js;
const {recortes}=m_recortes_js;
const completas={mapa,patron,relojes,familia,simetrias,divisores:divisoresDe,cuadrilateros,distancias,cuantores,equivalencia,enrolla,datos,estructura,propiedades,detective,conmuta,disfraces,fila:enFila,tamales,palabras,estrella,caminos,paletas,tipos,cierra,homomorfismo,monotona,continua,matrices,iso,isomundo,mono,epi,seccion,faro,unico,extremos,dual,comida,forzada,mcdmcm,juntar,espacios,fibrado,lente,pegar,funtor,libre,alreves,plenofiel,esqueleto,natural,prisma,intercambio,conos,miradas,encaje,lema,signos,codigo,globo,cuerdas,reloj,asociaedro};
// Cada figura se muestra sin el margen que no usa. Solo cambia la ventana: las coordenadas del dibujo son las mismas.
const recorta=(e,v)=>v?{...e,vista:v,dibuja:S=>e.dibuja(S).map(s=>s.replace(/viewBox="[^"]*"/,`viewBox="${v.join(' ')}"`))}:e;
const catalogo=Object.fromEntries(Object.entries(completas).map(([k,e])=>[k,recorta(e,recortes[k])]));

return {catalogo};
})();
const m_voz_js=(()=>{
// La narración. Cada paso tiene su grabación en voz/<figura>-<paso>.mp3 y toda la página usa un solo reproductor,
// porque los teléfonos solo dejan sonar al que empezó con un toque. Si una grabación no llega, lee la voz del navegador.
// Las velocidades que se pueden elegir y la velocidad con la que empieza la página.
const RITMOS=[.6,1,1.5,2,3];
const RITMO=1.5;

function narrador(){
 const a=typeof Audio==='function'?new Audio():null,previa=a?new Audio():null,sinte=globalThis.speechSynthesis;
 let clave='',puesta='',texto='',estado='nada',reloj=0,ritmo=RITMO,leyendo=false;
 // Al acelerar, la voz va tan rápido como el dibujo. Al frenar se estira menos, porque muy alargada no se entiende.
 const paso=()=>Math.max(ritmo,.85),ruta=k=>'voz/'+k+'.mp3';
 const suelta=()=>{clearTimeout(reloj);if(leyendo){leyendo=false;sinte.cancel()}};
 function lee(){
  clearTimeout(reloj);if(estado!=='va')return;
  const orden=v=>/es[-_]MX/i.test(v.lang)?0:/es[-_](US|419)/i.test(v.lang)?1:2;
  const v=(sinte?.getVoices?.()||[]).filter(x=>/^es/i.test(x.lang)).sort((x,y)=>orden(x)-orden(y))[0];
  if(!v){estado='fin';return}
  const u=new SpeechSynthesisUtterance(texto);u.voice=v;u.lang=v.lang;u.rate=paso();
  u.onend=u.onerror=()=>{if(leyendo){leyendo=false;estado='fin'}};leyendo=true;sinte.cancel();sinte.speak(u);
 }
 function suena(desde){
  // Si la grabación sigue puesta, solo se mueve la aguja. Si no, se espera a que llegue para moverla.
  if(puesta!==clave||a.error){puesta=clave;a.src=ruta(clave);if(desde)a.addEventListener('loadedmetadata',()=>{if(puesta===clave)a.currentTime=desde},{once:true})}
  else if(Math.abs(a.currentTime-desde)>.05)a.currentTime=desde;
  a.playbackRate=a.defaultPlaybackRate=paso();
  const k=clave;a.play().catch(e=>{if(k===clave&&e.name!=='AbortError')lee()});
  reloj=setTimeout(()=>{if(k===clave&&estado==='va'&&a.currentTime<=(desde||0))lee()},6000);
 }
 if(a){
  a.preload=previa.preload='auto';
  a.addEventListener('ended',()=>{clearTimeout(reloj);estado='fin'});
  a.addEventListener('error',()=>{if(estado==='va')lee()});
 }
 return {
  paso,hablando:()=>estado==='va',
  di(k,t){suelta();clave=k;texto=t;estado='va';if(a)suena(0);else lee()},
  calla(){suelta();a?.pause();estado='nada'},
  // Al pausar se recuerda en qué segundo iba, por si mientras tanto suena otra figura.
  pausa(){if(estado!=='va')return null;const m={clave,texto,t:leyendo?0:a?.currentTime||0};suelta();a?.pause();estado='nada';return m},
  sigue(m){if(!m)return;suelta();({clave,texto}=m);estado='va';if(a)suena(m.t);else lee()},
  prepara(k){if(previa)previa.src=ruta(k)},
  ritmo(v){ritmo=v;if(a)a.playbackRate=a.defaultPlaybackRate=paso()}
 };
}

return {RITMOS,RITMO,narrador};
})();
const m_signos_js=(()=>{
// Qué clase de cosa es cada signo. De aquí salen el color de las fórmulas y lo que se lee al señalar un signo.
// En contenido/, un renglón que empieza con «$ » reparte las letras de un capítulo o de una lección:
//   $ objetos a b c | primera f | segunda g | tercera h | única k | funtores F G | transformaciones α | sin color x y
const CLASES={
 objetos:['s-obj','un objeto'],
 primera:['s-mor','un morfismo'],segunda:['s-mor2','un morfismo'],tercera:['s-mor3','un morfismo'],
 'única':['s-una','el único morfismo que cumple lo que se pide'],
 funtores:['s-fun','un funtor'],
 transformaciones:['s-nat','una transformación natural'],segundas:['s-nat2','una transformación natural'],
 'sin color':['','']
};
const NOMBRES={...Object.fromEntries(Object.values(CLASES).filter(c=>c[0])),
 's-cat':'una categoría','s-nom':'una categoría con nombre propio','s-yon':'el funtor de Yoneda','s-est':'un lugar vacío, para cualquiera',
 's-fle':'una flecha, va de uno hacia otro','s-idn':'una identidad, no mueve nada','s-ntr':'una transformación natural entre dos funtores','s-hom':'el conjunto de los morfismos'};
const PROPIAS={Set:'los conjuntos y sus funciones',Mnd:'los monoides y sus homomorfismos',Grp:'los grupos y sus homomorfismos',Pst:'los copos y las funciones que respetan el orden',Top:'los espacios y las funciones continuas',Cat:'las categorías pequeñas y sus funtores',CAT:'todas las categorías y sus funtores',Mat:'los números naturales y las matrices'};
// Lo que se lee al señalar un signo. De las clases que lleve, manda la más precisa, que en la lista está más abajo.
function nombreDe(clases,texto=''){
 const k=Object.keys(NOMBRES).filter(c=>clases.contains(c)).at(-1);if(!k)return '';
 const op=/op$/.test(texto);
 if(k==='s-nom')return (PROPIAS[texto.replace(/op$/,'').trim()]||NOMBRES[k])+(op?', con las flechas al revés':'');
 return k==='s-cat'&&op?'la categoría opuesta, con las flechas al revés':NOMBRES[k];
}

// «objetos a b | primera f» a {a:'s-obj', b:'s-obj', f:'s-mor'}. Las letras de antes se conservan si no se vuelven a nombrar.
function reparto(renglon,antes={}){
 const r={...antes};
 for(const p of renglon.split('|').map(x=>x.trim()).filter(Boolean)){
  const k=Object.keys(CLASES).find(c=>p===c||p.startsWith(c+' '));if(!k)throw Error('No sé qué clase es «'+p+'»');
  for(const l of p.slice(k.length).trim().split(/\s+/).filter(Boolean))r[l]=CLASES[k][0];
 }
 return r;
}

// Pinta las letras que van en cursiva dentro de una frase: <i>g ∘ f</i>.
const GRIEGA=/[α-ω]/,LETRA=/[A-Za-zα-ωΔ]/;
function tine(html,mapa){
 return html.replace(/<i>([^<]*)<\/i>/g,(_,t)=>'<i>'+letras(t,mapa)+'</i>');
}
function letras(t,mapa){
 let s='';const a=[...t];
 for(let i=0;i<a.length;i++){
  const c=a[i],k=a[i+1]==="'"&&mapa[c+"'"]!==undefined?c+"'":c,cl=mapa[k]??(k!==c?mapa[c]:undefined);
  // Una palabra completa no es una fórmula.
  if(LETRA.test(c)&&LETRA.test(a[i+1]||'')&&!GRIEGA.test(c)&&mapa[a[i+1]]===undefined&&cl===undefined){let w=c;while(LETRA.test(a[i+1]||''))w+=a[++i];s+=w;continue}
  if(c==='→')s+='<span class="s-fle s-mor">→</span>';
  else if(cl){let w=k;i+=k.length-1;s+=`<span class="${cl}">${w}</span>`}
  else s+=c;
 }
 return s;
}

return {CLASES,nombreDe,reparto,tine};
})();
const m_figuras_js=(()=>{
// Reproductor de escenas: explicación por pasos, controles que siempre responden y un reto que se comprueba solo.
const {xml,entre,suave,valorEn,indiceDe,cual,uno,rotula,llana}=m_dibujo_js;
const {mezclar,igual}=m_guion_js;
const {narrador,RITMO}=m_voz_js;
const {tine}=m_signos_js;

const quietud=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
const espera=ms=>Math.max(1700,900+ms);
// La ventana de cada panel: dónde empieza y cuánto mide.
const medidas=e=>e.tam||[520,340];
const ventana=(e,i)=>e.vista||[0,0,...(Array.isArray(medidas(e)[0])?medidas(e)[i]:medidas(e))];

const mando=(nombre,p,S)=>{
 const id='mando-'+nombre+'-'+p.clave,color=`style="--c:var(--${p.tipo});--ct:var(--${p.tipo}t);--cs:var(--${p.tipo}s)`;
 if(p.clase==='barra'){
  const i=indiceDe(p,S[p.clave]);
  return `<div class="barra" ${color}"><label for="${id}">${rotula(p.nombre)}</label><input id="${id}" data-clave="${p.clave}" type="range" min="0" max="${p.cuenta}" step="1" value="${i}" aria-valuetext="${xml(p.ver(S[p.clave]))}" style="--lleno:${100*i/p.cuenta}%"><output for="${id}">${xml(p.ver(S[p.clave]))}</output></div>`;
 }
 const k=cual(S[p.clave]);
 return `<div class="elige" role="group" aria-label="${xml(llana(p.nombre))}" ${color}"><span>${rotula(p.nombre)}</span><div>${p.opciones.map((o,i)=>`<button type="button" data-clave="${p.clave}" data-i="${i}" aria-pressed="${i===k}">${o}</button>`).join('')}</div></div>`;
};

// HTML inicial: muestra el paso más representativo y todo el relato se puede leer sin JavaScript.
function panelInicial(nombre,e,{iconos,pregunta,relato,reto,signos={}}){
 const S=e.base,n=relato.length;
 const arte=e.dibuja(S).map((p,i)=>{const [,,w,h]=ventana(e,i);return p.startsWith('<svg')?`<div class="panel"><div class="tinta" style="aspect-ratio:${w}/${h}">${p}</div></div>`:`<div class="panel texto"><div class="tinta libre">${p}</div></div>`}).join('');
 const marcas=relato.map(({titulo},i)=>`<button type="button" class="tramo" aria-label="Paso ${i+1} de ${n}. ${titulo.llano}" title="${titulo.llano}"><i></i></button>`).join('');
 const dicho=relato.map(({titulo,texto,voz,dura})=>`<li data-voz="${xml(voz)}"${dura?` data-dura="${dura}"`:''}><strong>${titulo.html}</strong><span>${texto}</span></li>`).join('');
 const mandos=e.controles.map(p=>mando(nombre,p,S)).join('');
 const accion=e.accion?`<button type="button" class="lanzar">${iconos.play}<span>${xml(e.accion.nombre)}</span></button>`:'';
 return `<div class="lab"><div class="arte ${e.forma}">${arte}</div>
<div class="guion"><div class="mando"><button type="button" class="redondo antes" aria-label="Paso anterior">${iconos.izq}</button><button type="button" class="toca" aria-label="Reproducir la explicación">${iconos.pausa}${iconos.play}${iconos.otra}</button><button type="button" class="redondo despues" aria-label="Paso siguiente">${iconos.der}</button></div>
<div class="relato"><div class="tramos" role="group" aria-label="Pasos de la explicación">${marcas}</div><ol aria-live="polite"><li class="pregunta activo"><strong>${pregunta}</strong><span>Pulsa ▶ para ver y oír la explicación en ${n} pasos, o avanza con las flechas a tu ritmo.</span></li>${dicho}</ol></div></div>
<div class="explora"><h4>Explora</h4><div class="mandos">${mandos}${accion}<p class="lee" aria-live="off">${tine(e.lee(S),signos)}</p></div></div>
<div class="reto"><h4>Reto</h4><p><span class="meta">${reto.texto}</span> <span class="logro" hidden>${iconos.check}${reto.listo}</span></p></div></div>`;
}

function montar(catalogo,almacen,{alEmpezar=()=>{}}={}){
 const visor=document.getElementById('visor'),hueco=visor.querySelector('.visor-hueco');
 const jugadores=[];
 let activo=null,abierto=null,ritmo=RITMO,habla=almacen.voz;
 const narra=narrador();
 const calma=()=>Boolean(quietud?.matches);
 // Con la voz callada hay que leer, y para eso la pausa solo se acorta arriba de la velocidad inicial.
 const lectura=()=>ritmo>1?Math.max(1,ritmo/RITMO):ritmo;

 function jugador(el){
  const nombre=el.dataset.lab,e=catalogo[nombre],{estados,pasos,controles,abierto:vista,accion,asas,zonas,meta}=e;
  const lab=el.querySelector('.lab'),n=pasos.length,signos=JSON.parse(el.dataset.signos||'{}');
  const tintas=[...lab.querySelectorAll('.tinta')],paneles=[...lab.querySelectorAll('.panel')];
  const marcas=[...lab.querySelectorAll('.tramo')],dicho=[...lab.querySelectorAll('.relato li')];
  const boton=lab.querySelector('.toca'),antes=lab.querySelector('.antes'),despues=lab.querySelector('.despues');
  const lee=lab.querySelector('.lee'),lanza=lab.querySelector('.lanzar'),reto=lab.querySelector('.reto');
  const barras=controles.filter(p=>p.clase==='barra').map(p=>{const caja=lab.querySelector('input[data-clave="'+p.clave+'"]');return {p,caja,sale:caja.nextElementSibling,visto:null}});
  const eligen=controles.filter(p=>p.clase==='elige').map(p=>({p,botones:[...lab.querySelectorAll('button[data-clave="'+p.clave+'"]')],visto:null}));
  const final=i=>calma()?e.quieto(i):estados[i];
  let S={...e.base},k=-1,modo='reposo',tarea=null,cuadro=0,pendiente=0,seguido=false,dicha=null;

  // Puntos que se arrastran y zonas que se pulsan: botones encima del dibujo.
  const agarres=asas.map(h=>{
   const b=document.createElement('button');b.type='button';b.className='asa';b.style.setProperty('--c',`var(--${h.tipo||'N'})`);
   b.setAttribute('aria-label',h.nombre+'. Arrástralo o usa las flechas del teclado');
   paneles[h.panel||0].append(b);
   const [X,Y,W,H]=ventana(e,h.panel||0);let tomado=false;
   const lleva=ev=>{const r=paneles[h.panel||0].querySelector('.tinta').getBoundingClientRect();explorar(ajusta(h.pon(S,X+(ev.clientX-r.left)/r.width*W,Y+(ev.clientY-r.top)/r.height*H)))};
   b.addEventListener('pointerdown',ev=>{if(ev.button)return;tomado=true;b.setPointerCapture?.(ev.pointerId);b.classList.add('tomada');lleva(ev);ev.preventDefault();b.focus({preventScroll:true})});
   b.addEventListener('pointermove',ev=>{if(tomado)lleva(ev)});
   for(const t of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(t,()=>{tomado=false;b.classList.remove('tomada')});
   b.addEventListener('keydown',ev=>{
    const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[ev.key];
    if(!d||ev.ctrlKey||ev.metaKey||ev.altKey)return;
    ev.preventDefault();ev.stopPropagation();explorar(ajusta(h.tecla(S,...d)));
   });
   return {h,b};
  });
  const puestas=(zonas?zonas(S):[]).map((z,i)=>{
   const b=document.createElement('button');b.type='button';b.className='zona'+(z.w?' recta':'');
   b.addEventListener('click',()=>{const q=zonas(S)[i];if(q.parche)explorar(q.parche,q.ms??480)});
   paneles[z.panel||0].append(b);return b;
  });
  const ajusta=p=>{const s={...p};for(const {p:q} of barras)if(q.clave in s)s[q.clave]=valorEn(q,indiceDe(q,s[q.clave]));return s};

  function pinta(listo=false){
   if(!listo){const a=e.dibuja(S);tintas.forEach((x,i)=>{x.innerHTML=a[i]});lee.innerHTML=tine(e.lee(S),signos)}
   for(const b of barras){
    const i=indiceDe(b.p,S[b.p.clave]),x=(S[b.p.clave]-b.p.min)/b.p.paso;
    if(b.visto!==x){
     b.visto=x;if(Number(b.caja.value)!==i)b.caja.value=String(i);
     b.caja.style.setProperty('--lleno',100*entre(x/b.p.cuenta)+'%');
     const t=b.p.ver(valorEn(b.p,i));b.sale.value=t;b.caja.setAttribute('aria-valuetext',t);
    }
   }
   for(const q of eligen){const i=cual(S[q.p.clave]);if(q.visto!==i){q.visto=i;q.botones.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))}}
   for(const {h,b} of agarres){
    const p=h.donde(S),[X,Y,W,H]=ventana(e,h.panel||0);b.hidden=!p;
    if(p){b.style.left=(p[0]-X)/W*100+'%';b.style.top=(p[1]-Y)/H*100+'%'}
   }
   if(zonas)zonas(S).forEach((z,i)=>{
    const b=puestas[i],[X,Y,W,H]=ventana(e,z.panel||0),t=b.style;
    t.left=(z.x-X)/W*100+'%';t.top=(z.y-Y)/H*100+'%';
    if(z.w){t.width=z.w/W*100+'%';t.height=z.h/H*100+'%'}else t.width=2*z.r/W*100+'%';
    if(b.getAttribute('aria-label')!==z.nombre)b.setAttribute('aria-label',z.nombre);
    if('puesta' in z)b.setAttribute('aria-pressed',String(Boolean(z.puesta)));
   });
  }

  // Una tarea es una lista de tramos con duración. Solo hay una a la vez.
  function late(ahora){
   cuadro=0;if(!tarea)return;
   tarea.t+=Math.min(60,ahora-(tarea.ult??ahora));tarea.ult=ahora;
   while(tarea){
    const p=tarea.lista[tarea.i],dura=typeof p.ms==='function'?p.ms():p.ms;
    // Si la velocidad cambia a medio tramo, se conserva la parte recorrida y el dibujo no brinca.
    if(p.duraba&&p.duraba!==dura)tarea.t*=dura/p.duraba;p.duraba=dura;
    if(p.aguarda&&p.aguarda())tarea.t=Math.min(tarea.t,dura-1);
    const u=dura<=0?1:entre(tarea.t/dura);
    p.paso?.(u);
    if(u<1)break;
    tarea.t-=Math.max(0,dura);tarea.i++;
    if(tarea.i>=tarea.lista.length){const f=tarea.fin;tarea=null;f?.();break}
   }
   if(tarea&&!cuadro)cuadro=requestAnimationFrame(late);
  }
  const corre=(lista,fin)=>{cancelAnimationFrame(cuadro);tarea={lista,i:0,t:0,fin};cuadro=requestAnimationFrame(late)};
  const alto=()=>{cancelAnimationFrame(cuadro);cuadro=0;tarea=null;lanza?.classList.remove('activo')};
  function hacia(fin,claves,ms){
   const de=Object.fromEntries(claves.map(q=>[q,S[q]]));
   return {ms:calma()?0:ms,paso(u){const v=suave(u);for(const q of claves)S[q]=mezclar(de[q],fin[q],v);S={...S};pinta()}};
  }
  const difieren=(fin,claves=Object.keys(fin))=>claves.filter(q=>!igual(S[q],fin[q]));

  function muestra(i){
   dicho.forEach((x,j)=>x.classList.toggle('activo',j===i+1));
   marcas.forEach((x,j)=>{x.classList.toggle('hecho',j<i);if(j!==i)x.style.setProperty('--u',0);if(j===i)x.setAttribute('aria-current','step');else x.removeAttribute('aria-current')});
   antes.setAttribute('aria-disabled',String(i<=0));despues.setAttribute('aria-disabled',String(i===n-1));
  }
  const llena=(i,u)=>marcas[i].style.setProperty('--u',u);
  function luz(estado){
   boton.classList.toggle('fin',estado==='fin');boton.classList.toggle('tocando',estado==='si');lab.classList.toggle('andando',estado==='si');
   boton.setAttribute('aria-label',estado==='si'?'Pausar la explicación':estado==='fin'?'Repetir la explicación':'Reproducir la explicación');
  }
  function entra(i,solo){
   reclama();alto();modo='guion';k=i;seguido=solo;dicha=null;lab.classList.add('en-guion');lab.classList.remove('libre');
   lee.setAttribute('aria-live','off');muestra(i);luz(solo?'si':'no');
   const b=pasos[i],falta=difieren(e.en(i,0)),li=dicho[i+1],dura=habla?1000*(li.dataset.dura||0):0,lista=[];
   // Con narración, el movimiento se estira hasta donde alcanza la frase y el paso termina cuando la voz termina.
   const voz=()=>dura/narra.paso(),ms=()=>{const m=calma()?0:b.ms/ritmo;return dura?Math.min(m*1.9,Math.max(m,voz()*.6)):m};
   const pausa=()=>dura?Math.max(0,voz()-ms())+500/ritmo:espera(li.textContent.length*42)/lectura();
   // Se habla desde el propio toque, porque los teléfonos no dejan empezar el sonido después.
   if(habla){narra.di(nombre+'-'+(i+1),li.dataset.voz);if(i<n-1)narra.prepara(nombre+'-'+(i+2))}else narra.calla();
   if(falta.length)lista.push(hacia(e.en(i,0),falta,360));
   lista.push({ms,paso(u){S={...(u<1?e.en(i,u):final(i))};pinta();llena(i,solo?u*ms()/(ms()+pausa()):u)}});
   const aguarda=()=>habla&&narra.hablando();
   if(solo)lista.push({ms:pausa,aguarda,paso:u=>llena(i,(ms()+u*pausa())/(ms()+pausa()))});
   else if(habla)lista.push({ms:300,aguarda}); // La figura sigue activa mientras se le oye, y se calla si se sale de la pantalla.
   corre(lista,()=>{llena(i,1);if(solo&&i<n-1)entra(i+1,true);else{luz(i===n-1?'fin':'no');if(activo===yo)activo=null}});
  }
  function pausa(){dicha=narra.pausa()||dicha;if(!tarea)return;tarea.quieta=true;cancelAnimationFrame(cuadro);cuadro=0;luz('no')}
  function alterna(){
   if(modo==='guion'&&tarea&&!tarea.quieta){
    if(lab.classList.contains('andando'))pausa();
    else entra(k<n-1&&!difieren(final(k)).length?k+1:k,true);
    return;
   }
   if(modo==='guion'&&tarea?.quieta){const m=dicha;reclama();dicha=null;tarea.quieta=false;tarea.ult=undefined;luz('si');if(habla)narra.sigue(m);cuadro=requestAnimationFrame(late);return}
   entra(modo==='guion'&&k<n-1?k+1:modo==='libre'&&k>0&&k<n-1?k:0,true);
  }
  // Avanzar durante un movimiento lo completa. Otra pulsación pasa al paso siguiente.
  function paso(d){
   if(modo==='libre'){entra(Math.max(k,0),false);return}
   if(d>0&&k>=0&&tarea&&difieren(final(k)).length){alto();S={...final(k)};pinta();llena(k,1);luz(k===n-1?'fin':'no');return}
   const a=k+d;if(a>=0&&a<n)entra(a,false);
  }
  function suelta(){
   reclama();narra.calla();dicha=null;
   if(modo==='libre')return;
   modo='libre';lab.classList.add('libre');lab.classList.remove('en-guion');lee.setAttribute('aria-live','polite');luz('no');
   if(k>=0)llena(k,1);
  }
  const acaba=()=>{if(activo===yo)activo=null};
  function explorar(parche,ms=0){
   suelta();clearTimeout(pendiente);pendiente=setTimeout(juzga,ms+460);
   if(!ms&&tarea?.asienta){S={...S,...parche};pinta();return}
   alto();
   if(ms&&!calma()){const f={...vista,...parche};corre([hacia(f,difieren(f),ms)],acaba);return}
   S={...S,...parche};pinta();
   const ocultas=difieren(vista).filter(q=>!(q in parche));
   if(ocultas.length){corre([hacia(vista,ocultas,420)],acaba);tarea.asienta=true}else acaba();
  }
  function juzga(){if(modo!=='libre'||reto.classList.contains('logrado')||!meta(S))return;logra();almacen.reto(nombre)}
  function logra(){reto.classList.add('logrado');reto.querySelector('.logro').hidden=false}
  function lanzar(){
   suelta();alto();
   const {clave,ms,de=0,hasta=1}=accion,resto=difieren(vista).filter(q=>q!==clave),lista=[];
   if(resto.length)lista.push(hacia(vista,resto,260));
   lista.push({ms:calma()?0:()=>ms/ritmo,paso(u){S={...S,[clave]:de+(hasta-de)*u};pinta()}});
   lanza.classList.add('activo');corre(lista,()=>{lanza.classList.remove('activo');acaba();juzga()});
  }
  function reinicia(){alto();narra.calla();dicha=null;S={...e.base};k=-1;modo='reposo';lab.classList.remove('libre','en-guion');muestra(-1);marcas.forEach(x=>x.style.setProperty('--u',0));luz('no');pinta()}
  function reclama(){if(activo&&activo!==yo)activo.pausa();alEmpezar();activo=yo}

  boton.addEventListener('click',alterna);
  antes.addEventListener('click',()=>paso(-1));despues.addEventListener('click',()=>paso(1));
  marcas.forEach((x,i)=>{
   x.addEventListener('click',()=>entra(i,false));
   x.addEventListener('keydown',ev=>{
    if(ev.ctrlKey||ev.metaKey||ev.altKey)return;
    const a={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:n-1}[ev.key];
    if(typeof a==='number'&&a>=0&&a<n){ev.preventDefault();ev.stopPropagation();entra(a,false);marcas[a].focus({preventScroll:true})}
   });
  });
  for(const b of barras){
   b.caja.addEventListener('input',()=>explorar({[b.p.clave]:valorEn(b.p,Number(b.caja.value))}));
   if(accion?.sola)b.caja.addEventListener('change',()=>{if(!calma())lanzar()});
  }
  for(const q of eligen)q.botones.forEach((b,i)=>b.addEventListener('click',()=>{
   if(accion?.sola&&!calma()){explorar({[q.p.clave]:uno(i,q.p.opciones.length)});lanzar()}
   else explorar({[q.p.clave]:uno(i,q.p.opciones.length)},620);
  }));
  lanza?.addEventListener('click',lanzar);
  const yo={el,nombre,lab,pausa,alterna,paso,reinicia,pinta,logra,estado:()=>S,explorar,repite(){if(modo==='guion'&&k>=0&&!tarea?.quieta)entra(k,seguido&&Boolean(tarea))}};
  muestra(-1);pinta(true);
  return yo;
 }

 const mira=typeof IntersectionObserver==='function'?new IntersectionObserver(es=>{
  for(const x of es)if(!visor.open&&!x.isIntersecting&&activo?.el===x.target)activo.pausa();
 }):null;
 for(const el of document.querySelectorAll('[data-lab]')){
  if(!catalogo[el.dataset.lab])continue;
  const j=jugador(el);jugadores.push(j);mira?.observe(el);
  if(almacen.retos.has(j.nombre))j.logra();
  el.querySelector('.ampliar').addEventListener('click',()=>abrir(j));
 }
 const listas=document.querySelectorAll('.ritmo');
 for(const b of listas)b.addEventListener('change',()=>{ritmo=Number(b.value);narra.ritmo(ritmo);for(const x of listas)x.value=b.value});
 const vozes=document.querySelectorAll('.voz'),muestraVoz=()=>{for(const x of vozes){x.setAttribute('aria-pressed',String(habla));x.title=habla?'Silenciar la narración':'Activar la narración'}};
 for(const b of vozes)b.addEventListener('click',()=>{habla=!habla;almacen.guardaVoz(habla);muestraVoz();if(habla)activo?.repite();else narra.calla()});
 muestraVoz();

 // El visor traslada la figura completa y la devuelve a su lugar.
 function abrir(j){
  if(visor.open)return;
  const vacio=document.createElement('div');vacio.className='vacio';vacio.style.height=j.lab.offsetHeight+'px';
  j.lab.replaceWith(vacio);hueco.replaceChildren(j.lab);
  visor.style.setProperty('--cap',getComputedStyle(j.el).getPropertyValue('--cap'));
  visor.querySelector('h2').textContent=j.el.getAttribute('aria-label');
  visor.querySelector('.visor-numero').textContent='Figura '+j.el.dataset.numero;
  abierto={j,vacio};visor.showModal();hueco.scrollTop=0;
 }
 function cerrar(){if(!abierto)return;const {j,vacio}=abierto;abierto=null;j.pausa();vacio.replaceWith(j.lab);hueco.replaceChildren()}
 visor.addEventListener('close',cerrar);
 visor.querySelector('.reinicia').addEventListener('click',()=>abierto?.j.reinicia());
 visor.addEventListener('keydown',ev=>{
  if(!abierto||ev.defaultPrevented||ev.ctrlKey||ev.metaKey||ev.altKey||ev.target.matches('input,textarea,select,a'))return;
  if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'){ev.preventDefault();abierto.j.paso(ev.key==='ArrowLeft'?-1:1)}
  if(ev.key===' '&&!ev.target.matches('button')){ev.preventDefault();abierto.j.alterna()}
 });
 const pausarTodo=()=>activo?.pausa();
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pausarTodo()});
 window.addEventListener('beforeprint',()=>{pausarTodo();if(visor.open)visor.close()});
 quietud?.addEventListener('change',pausarTodo);
 return {pausarTodo,repinta:()=>jugadores.forEach(j=>j.pinta()),jugadores};
}

return {quietud,panelInicial,montar};
})();
const m_tabla_js=(()=>{
// La tabla: dieciséis cartas, una por capítulo, como en la lotería. Cada dibujo es una función de t entre 0 y 1.
// Los dibujos, los nombres y los versos son originales del curso.
const {C,conPaleta,mat,punto,rect,linea,trazo,ovalo,corazonDe,op,fase,pulso,mezcla,romana,fuerte,sobre,tramo,veces,junta,entre,n2,punta,curva,sale}=m_dibujo_js;
const {va,vuelve,via,viaLazo,enGrados,ronda,doble,persona,esquina}=m_flechas_js;

const W=104,H=128;
const bola=(p,r=6.5,f='#1f1838')=>punto(p[0],p[1],r,f,'#fff',2);
const paso=(P,u,T='P',r=5.5)=>{if(u<=0||u>=1)return '';const [x,y]=sobre(P,u);return punto(x,y,r+3,'#fff')+punto(x,y,r,C[T])};
const F={ra:11,rb:12,g:4,cabeza:15};
const CARTAS=[
 {nombre:'El mapa',verso:'Perdió calles y banquetas, y así supo por dónde vas.',fondo:'#8fd6f7',arte(t){
  const A=[[10,28],[38,28],[62,52],[94,52]],B=[[24,112],[24,76],[62,52],[62,14]],D=[[10,98],[50,98],[82,72],[94,20]],P=[A,B,D].map(p=>p.map(q=>[q[0],q[1]]));
  const trozo=(p,c)=>linea(p,'#fff',10)+linea(p,c,6);
  const ruta={ps:[...A.slice(0,3),B[3]],l:[0,28,62,100],largo:100};
  return trozo(P[0],C.X)+trozo(P[1],C.Z)+trozo(P[2],C.S)+[[10,28],[38,28],[94,52],[24,112],[24,76],[62,14],[10,98],[50,98],[94,20]].map(q=>punto(q[0],q[1],4.6,'#fff','#1f1838',2)).join('')+punto(62,52,8,'#fff','#1f1838',2.6)+paso(ruta,t,'P',6.5)}},
 {nombre:'La familia',verso:'La mamá de tu mamá: dos flechas, y una ya está.',fondo:'#ffd84d',pose:1,arte(t){
  const a=[24,102],b=[24,44],c=[84,44];
  return va(a,b,{...F,T:'X',ra:20,rb:22})+va(b,c,{...F,T:'Y',ra:17,rb:18})+va(a,c,{...F,T:'R',ra:21,rb:21,guion:true,u:fase(t,.45,.95)})+[a,b,c].map((p,i)=>persona(p[0],p[1]+1,{e:.8,color:'#1f1838'})).join('')}},
 {nombre:'El reloj',verso:'Da la vuelta y vuelve a empezar: trece y una dan igual.',fondo:'#8be3b4',arte(t){
  const o=[52,64],k=7,g=90-360*mezcla(0,8,t)/k,m=enGrados(...o,27,g);
  return punto(...o,44,'#fff','#1f1838',4)+ronda(k,...o,34).map((p,i)=>punto(p[0],p[1],5.4,i===1?C.X:C.N)).join('')+linea([o,m],'#1f1838',5)+punto(...o,6,'#1f1838')}},
 {nombre:'La flecha',verso:'Si una llega adonde otra sale, las dos juntas hacen una.',fondo:'#ffb98a',pose:1,arte(t){
  const a=[18,96],b=[52,30],c=[86,96];
  return va(a,b,{...F,T:'X',u:fase(t,0,.35)||.001,tenue:.35})+va(b,c,{...F,T:'Y',u:fase(t,.3,.65)||.001,tenue:.35})+va(a,c,{...F,T:'R',u:fase(t,.6,1)||.001,tenue:.35})+[a,b,c].map(p=>bola(p,8)).join('')}},
 {nombre:'La escalera',verso:'Se sube y nunca se baja; quien brinca un escalón también llega.',fondo:'#c8b2ff',arte(t){
  const p=[[52,112],[24,78],[80,78],[24,44],[80,44],[52,14]],e=[[0,1],[0,2],[1,3],[2,4],[1,4],[3,5],[4,5]],q=[0,1,4,5],k=Math.min(2,Math.floor(t*3)),u=t*3-k;
  return e.map(([i,j])=>va(p[i],p[j],{...F,g:3.4,cabeza:12,T:'X',ra:9,rb:10})).join('')+p.map(x=>bola(x,7)).join('')+(t>0&&t<1?paso({ps:[p[q[k]],p[q[k+1]]],l:[0,1],largo:1},Math.max(.001,u),'P',6.5):'')}},
 {nombre:'El lazo',verso:'Sale de su casa y en su casa acaba.',fondo:'#ffb0d4',arte(t){
  const p=[52,68],k=Math.min(2,Math.floor(t*3)),L=[90,215,325],u=t*3-k;
  return L.map((g,i)=>vuelve(p,g,{r:21,R:13,g:4,cabeza:14,T:'XYH'[i]})).join('')+bola(p,10)+(t>0&&t<1?paso(viaLazo(p,L[k],{r:21,R:13}),Math.max(.001,u),'P',6):'')}},
 {nombre:'El costal',verso:'Cada quien apunta a uno, y nadie se queda sin apuntar.',fondo:'#7fe0ea',pose:1,arte(t){
  const a=[30,64,98].map(y=>[28,y]),b=[36,64,92].map(y=>[78,y]),f=[1,0,1];
  return ovalo(28,64,20,54,'#fff','#1f1838',3)+ovalo(78,64,20,48,'#fff','#1f1838',3)+a.map((p,i)=>va(p,b[f[i]],{T:'X',ra:8,rb:9,g:3.4,cabeza:12,u:fase(t,.05+i*.25,.45+i*.25)||.001,tenue:.4})).join('')+a.map(p=>bola(p,6)).join('')+b.map(p=>bola(p,6)).join('')}},
 {nombre:'El mundo',verso:'Adentro caben todos los grupos, y nadie se pierde de vista.',fondo:'#d3e56a',arte(t){
  const o=[52,64],p=ronda(5,...o,27,90-72*t);
  return punto(...o,46,'#fff','#1f1838',4)+trazo('M12 42Q52 58 92 42M12 86Q52 70 92 86',C.linea,2.5)+veces(5,i=>va(p[i],p[(i+2)%5],{T:'X',ra:9,rb:10,g:3,cabeza:10})).join('')+p.map((q,i)=>bola(q,7)).join('')}},
 {nombre:'El espejo',verso:'Fui, volví, y todo quedó como estaba.',fondo:'#ffd84d',arte(t){
  const a=[20,64],b=[84,64],F2={ra:13,rb:14,g:4,cabeza:15,c:20};
  return linea([[52,14],[52,114]],'#fff',5,'none','stroke-dasharray="9 8"')+va(a,b,{...F2,T:'X'})+va(b,a,{...F2,T:'Y'})+bola(a,10)+bola(b,10)+(t<.5?paso(via(a,b,F2),t*2,'P',6):paso(via(b,a,F2),t*2-1,'P',6))}},
 {nombre:'El faro',verso:'Todos lo miran, y cada quien de una sola manera.',fondo:'#6aa8ff',arte(t){
  const o=[52,64],g=360*t,p=ronda(7,...o,46,70);
  return op(.75,linea([o,enGrados(...o,90,g-14),enGrados(...o,90,g+14)],'none',0,'#ffe27a'))+p.map(q=>va(q,o,{T:'S',color:'#fff',ra:8,rb:17,g:3.4,cabeza:12})).join('')+p.map(q=>bola(q,6)).join('')+punto(...o,14,'#ffd21f','#1f1838',4)}},
 {nombre:'La cuadrícula',verso:'Dos sombras tiene, y con dos sombras basta.',fondo:'#ffb98a',arte(t){
  const x=i=>42+i*20,y=j=>28+j*20,A=mezcla(0,2,pulso(t,.05,.95,.4)),B=mezcla(0,2,pulso(t,.3,1.2,.4)),px=x(A),py=y(B);
  return rect(31,17,62,62,'#fff','#1f1838',3,6)+junta(3,i=>junta(3,j=>punto(x(i),y(j),3.6,C.N)))+linea([[px,py],[px,104]],C.X,3,'none','stroke-dasharray="5 5"')+linea([[px,py],[14,py]],C.Y,3,'none','stroke-dasharray="5 5"')+linea([[34,108],[90,108]],'#1f1838',3)+linea([[14,20],[14,76]],'#1f1838',3)+punto(px,108,6.5,C.X,'#fff',2)+punto(14,py,6.5,C.Y,'#fff',2)+punto(px,py,8.5,C.S,'#fff',2.4)}},
 {nombre:'La esquina',verso:'Solo pasan las parejas que se ponen de acuerdo.',fondo:'#8be3b4',arte(t){
  const a=[22,30],b=[82,30],c=[22,94],d=[82,94],u=t;
  return [[a,b,'X'],[a,c,'Y'],[b,d,'X'],[c,d,'Y']].map(([p,q,T])=>va(p,q,{...F,T,ra:13,rb:14})).join('')+esquina(33,41,{s:17,g:4,T:'N',o:1}).replaceAll(C.N,'#1f1838')+[a,b,c,d].map((p,i)=>bola(p,9,i?'#1f1838':C.S)).join('')+(u<.5?paso(via(a,b),u*2,'P')+paso(via(a,c),u*2,'P'):paso(via(b,d),u*2-1,'P')+paso(via(c,d),u*2-1,'P'))}},
 {nombre:'El puente',verso:'Cruza el dibujo completo, y no se le cae una flecha.',fondo:'#c8b2ff',pose:1,arte(t){
  const a=[[16,92],[34,34],[46,82]].map(p=>[p[0],p[1]]),k=sale(entre(t*1.25)),q=a.map(p=>[p[0]+mezcla(0,46,k),p[1]-mezcla(0,2,k)]),E=[[0,1,'X'],[1,2,'Y'],[0,2,'R']],G={ra:8,rb:9,g:3.2,cabeza:11};
  return trazo('M6 112Q52 84 98 112','#fff',7)+E.map(([i,j,T])=>va(a[i],a[j],{...G,T})).join('')+a.map(p=>bola(p,6)).join('')+op(entre(k*3),E.map(([i,j,T])=>va(q[i],q[j],{...G,T})).join('')+q.map(p=>bola(p,6,C.Z)).join(''))}},
 {nombre:'El cuadrado',verso:'Por arriba o por abajo, da lo mismo el trabajo.',fondo:'#7fe0ea',arte(t){
  const a=[20,30],b=[84,30],c=[20,94],d=[84,94],r1={ps:[a,b,d],l:[0,64,128],largo:128},r2={ps:[a,c,d],l:[0,64,128],largo:128};
  return [[a,b,'T'],[a,c,'X'],[b,d,'X'],[c,d,'T']].map(([p,q,T])=>va(p,q,{...F,T,ra:12,rb:13})).join('')+[a,b,c,d].map(p=>bola(p,8.5)).join('')+paso(r1,t,'P',6.5)+paso(r2,t,'P',6.5)}},
 {nombre:'El ojo',verso:'Dime quién te mira y te diré quién eres.',fondo:'#ffb0d4',arte(t){
  const o=[52,64],k=1-.82*pulso(t,.42,.6,.09),p=[[9,16],[52,7],[95,16],[9,112],[52,121],[95,112]];
  return p.map((q,i)=>va(q,o,{T:'X',ra:6,rb:i%3===1?23:29,g:3.4,cabeza:12})).join('')+p.map(q=>bola(q,5)).join('')+trazo(`M10 64Q52 ${n2(64-40*k)} 94 64Q52 ${n2(64+40*k)} 10 64z`,'#1f1838',4,'#fff')+op(entre(k*1.6-.5),corazonDe(52+mezcla(-7,7,pulso(t,.1,.95,.3)),50.5,33,31,{g:4.4}))}},
 {nombre:'El globo',verso:'Un punto, una línea, una superficie; y si sopla más, le sigue.',fondo:'#8fd6f7',arte(t){
  const s=4*Math.sin(t*2*Math.PI),a=[52+s*.4,100],b=[52+s,12],G={ra:8,rb:9,g:4,cabeza:14};
  return trazo(`M52 100Q${n2(46-s)} 112 54 124`,'#1f1838',2.6)+trazo(`M${a[0]} 98C${n2(a[0]-62)} 66 ${n2(b[0]-44)} 14 ${b[0]} 14C${n2(b[0]+44)} 14 ${n2(a[0]+62)} 66 ${a[0]} 98z`,'none',0,'#c9a6ff')+va(a,b,{...G,T:'X',c:34})+va(a,b,{...G,T:'Y',c:-34})+doble([36+s*.7,58],[70+s*.7,58],{T:'T',g:3.6,ancho:7})+bola(a,7)+bola(b,7)}}
];
const ANCHO=120,ALTO=172;
// La carta completa: papel, dibujo, número y nombre. Sin t, queda en su pose más clara.
const pose=i=>CARTAS[i].pose??.62;
function carta(i,t=pose(i)){
 const c=CARTAS[i];
 return conPaleta({lamina:c.fondo,papel:'#ffffff'},()=>`<rect x="1" y="1" width="118" height="170" rx="7" fill="#fff" stroke="#1f1838" stroke-width="1.6"/><rect x="8" y="8" width="104" height="128" rx="3" fill="${c.fondo}"/><svg class="arte-carta" x="8" y="8" width="104" height="128">${c.arte(t)}</svg><rect x="8" y="8" width="${i>8?27:20}" height="21" rx="3" fill="#fff"/><text class="rm" x="${i>8?21:17.5}" y="24" font-size="17" text-anchor="middle" fill="#1f1838">${i+1}</text><text class="rm" x="60" y="157" font-size="16.5" text-anchor="middle" fill="#1f1838">${c.nombre}</text>`);
}
// El frijol con el que se marca una carta terminada.
const frijol=(x,y,e=1,g=-24)=>`<g transform="translate(${x} ${y}) rotate(${g}) scale(${e})"><path d="M-23 3C-25-12-10-19 3-17C18-15 27-6 24 6C21 17 9 17 1 12C-6 8-9 15-15 13C-20 11-22 8-23 3z" fill="#5a1f2b" stroke="#fff" stroke-width="2.5"/><path d="M-12-6Q-3-12 8-10" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".55"/></g>`;
const dibujaCarta=(i,{t,clase='',oculto=true}={})=>`<svg class="carta ${clase}" viewBox="0 0 ${ANCHO} ${ALTO}"${oculto?' aria-hidden="true"':''}>${carta(i,t)}<g class="frijol">${frijol(60,78,1.35)}</g></svg>`;

// El cantor recorre la baraja, dice el nombre y el verso, y anima la carta. Se detiene con el botón o al salir de la vista.
function cantar({hechas}){
 const el=document.querySelector('.portada');if(!el)return {marca(){}};
 const cartas=[...el.querySelectorAll('[data-carta]')],dice=el.querySelector('.canto'),toca=el.querySelector('.toca');
 const quieto=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches,DURA=2600,CALMA=1500;
 let anda=false,visible=true,req=0,t=0,ult=0,i=0,mazo=[],suya=-1;
 const artes=cartas.map(a=>a.querySelector('.arte-carta'));
 const pinta=(k,u)=>{artes[k].innerHTML=conPaleta({lamina:CARTAS[k].fondo,papel:'#ffffff'},()=>CARTAS[k].arte(u))};
 const nombra=k=>{
  cartas.forEach((a,j)=>a.classList.toggle('cantada',j===k));
  dice.querySelector('strong').textContent=CARTAS[k].nombre;dice.querySelector('span').textContent=CARTAS[k].verso;
  const l=dice.querySelector('a');l.href=cartas[k].getAttribute('href');l.textContent=`${k+1}. ${cartas[k].dataset.titulo}`;
 };
 const baraja=()=>{mazo=cartas.map((_,k)=>k);let s=7;for(let k=mazo.length-1;k>0;k--){s=(s*48271)%2147483647;const j=s%(k+1);[mazo[k],mazo[j]]=[mazo[j],mazo[k]]}};
 const sigue=()=>{if(!mazo.length)baraja();const k=mazo.pop();pinta(i,pose(i));i=k;t=0;nombra(i)};
 function late(a){
  req=0;if(!anda||!visible)return;
  t+=Math.min(60,a-(ult||a));ult=a;
  pinta(i,t<DURA?t/DURA:mezcla(pose(i)===1?1:0,pose(i),entre((t-DURA)/300)));
  if(t>DURA+CALMA)sigue();
  req=requestAnimationFrame(late);
 }
 const arranca=()=>{if(anda&&visible&&!req){ult=0;req=requestAnimationFrame(late)}};
 const luz=()=>{toca.classList.toggle('tocando',anda);toca.setAttribute('aria-label',anda?'Pausar la tabla':'Que pasen las cartas')};
 toca.addEventListener('click',()=>{anda=!anda;luz();if(anda){if(t>DURA)sigue();arranca()}else{cancelAnimationFrame(req);req=0;pinta(i,pose(i))}});
 cartas.forEach((a,k)=>{const f=()=>{if(k===i&&anda)return;pinta(i,pose(i));i=k;t=0;nombra(k);if(!quieto){if(anda)arranca();else{cancelAnimationFrame(req);let u=0,v=0;const una=b=>{u+=Math.min(60,b-(v||b));v=b;if(i!==k||anda)return;pinta(k,u<DURA?u/DURA:pose(k));req=u<DURA?requestAnimationFrame(una):0};req=requestAnimationFrame(una)}}};a.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')f()});a.addEventListener('focus',f)});
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)arranca();else{cancelAnimationFrame(req);req=0}}).observe(el);
 if(!quieto){anda=true;luz();sigue();arranca()}
 return {para(){anda=false;cancelAnimationFrame(req);req=0;luz()}};
}

return {CARTAS,ANCHO,carta,frijol,dibujaCarta,cantar};
})();
const m_juega_js=(()=>{
// Juega primero: adivina un número del 1 al 30 preguntando solo quién lo divide.
// Es el capítulo 15 disfrazado: un objeto queda determinado por las flechas que le llegan.
const N=30,divide=(d,n)=>n%d===0;
const marcoJuego=i=>`<div class="juego" id="juego"><div class="numeros" role="group" aria-label="Números del 1 al 30">${Array.from({length:N},(_,k)=>`<button type="button" data-n="${k+1}">${k+1}</button>`).join('')}</div><div class="platica"><h3>Pienso en un número</h3><div class="dicho" role="status"><p>Está entre 1 y 30. Pulsa cualquier número y te digo si <strong>le manda una flecha</strong> al mío. Se la manda cuando lo divide. El 3, por ejemplo, le manda una flecha al 12, porque 12 entre 3 da 4 y no sobra nada.</p></div><p class="llegan"><b>Le llega flecha de</b> <span></span></p><p class="nollegan"><b>No le llega de</b> <span></span></p><button type="button" class="linea-boton" data-otra>${i.otra}Piensa en otro</button></div></div>`;
function jugar(){
 const el=document.getElementById('juego');if(!el)return;
 const bs=[...el.querySelectorAll('[data-n]')],dicho=el.querySelector('.dicho'),inicio=dicho.innerHTML,[si,no]=['.llegan','.nollegan'].map(q=>el.querySelector(q+' span'));
 let secreto=0,preguntas=[],antes=0,acabo=false;
 const piensa=()=>{do{secreto=2+Math.floor(Math.random()*(N-1))}while(secreto===antes);antes=secreto;preguntas=[];acabo=false;dicho.innerHTML=inicio;pinta()};
 const quedan=()=>bs.map(b=>+b.dataset.n).filter(n=>preguntas.every(d=>divide(d,n)===divide(d,secreto)));
 function pinta(){
  const q=new Set(quedan());
  for(const b of bs){const n=+b.dataset.n,p=preguntas.includes(n);b.className=(q.has(n)?'':'fuera ')+(p?(divide(n,secreto)?'llega':'nollega'):'')+(acabo&&n===secreto?' es':'');b.disabled=acabo;b.setAttribute('aria-label',`${n}${p?divide(n,secreto)?', le llega flecha':', no le llega flecha':''}${q.has(n)?'':', descartado'}`)}
  const pon=(e,v)=>{e.textContent=v.length?v.sort((a,b)=>a-b).join(', '):'nadie todavía'};
  pon(si,preguntas.filter(d=>divide(d,secreto)));pon(no,preguntas.filter(d=>!divide(d,secreto)));
 }
 function pregunta(d){
  if(acabo||preguntas.includes(d))return;
  preguntas.push(d);const q=quedan(),s=divide(d,secreto);
  if(q.length===1){
   acabo=true;pinta();
   dicho.innerHTML=`<p>${s?'Sí le llega.':'No le llega.'} Ya solo queda el <strong>${secreto}</strong>, y te tomó ${preguntas.length===1?'una pregunta':preguntas.length+' preguntas'}.</p><p>Solo te dije cómo se relaciona con los demás números, y con eso lo reconociste. Al final del curso vas a ver que siempre alcanza con <strong>las flechas</strong>. El teorema que lo explica se llama <a href="#yoneda">lema de Yoneda</a>.</p>`;
   return;
  }
  dicho.innerHTML=`<p><strong>${d} ${s?'→':'↛'} ?</strong> &nbsp;${s?`Sí. El ${d} divide a mi número.`:`No. El ${d} no lo divide.`} Quedan ${q.length} candidatos.</p>`;
  pinta();
 }
 bs.forEach(b=>b.addEventListener('click',()=>pregunta(+b.dataset.n)));
 el.querySelector('[data-otra]').addEventListener('click',piensa);
 piensa();
}

return {marcoJuego,jugar};
})();
const m_mapa_js=(()=>{
// Rutas de estudio, avance en el mapa y frijoles en la tabla.
const RUTAS=[
 {id:'todo',nombre:'De principio a fin',texto:'Todo el curso, en orden, de las relaciones de todos los días al lema de Yoneda.',paradas:null},
 {id:'corta',nombre:'Tengo una tarde',texto:'Lo indispensable: qué es una categoría, qué dice una propiedad universal y por qué importa Yoneda.',paradas:['1.1','2.1','4.1','4.2','4.3','5.2','7.3','9.1','10.1','11.1','13.1','14.1','15.1','15.5']},
 {id:'visual',nombre:'Quiero ver dibujos',texto:'Las figuras que más se mueven: cubos, relojes, caminos, una dona, piezas que se pegan y un cuerpo de nueve caras.',paradas:['1.1','2.2','2.3','2.4','3.4','6.2','6.3','8.4','11.5','12.3','14.2','16.1','16.3','16.4']},
 {id:'universales',nombre:'Propiedades universales',texto:'Del objeto terminal al límite, pasando por productos, pullbacks y pushouts.',paradas:['4.2','4.5','7.3','9.3','9.4','10.1','10.2','10.3','10.4','11.1','11.2','11.3','11.4','12.1','12.2','12.3','14.4']},
 {id:'yoneda',nombre:'Voy directo a Yoneda',texto:'El camino más corto al lema, para quien ya sabe componer funciones.',paradas:['4.2','4.3','7.3','9.1','10.4','13.1','13.3','13.4','14.1','14.2','15.1','15.2','15.3','15.4','15.5']}
];
function mapa(resuelta){
 const el=document.getElementById('mapa');if(!el)return ()=>{};
 const plano=el.querySelector('.plano'),nota=el.querySelector('.mapa-nota'),base=nota.textContent;
 const paradas=[...plano.querySelectorAll('[data-parada]')],botones=[...el.querySelectorAll('[data-ruta]')];
 for(const b of botones)b.addEventListener('click',()=>{
  const ya=b.getAttribute('aria-pressed')==='true',r=RUTAS.find(x=>x.id===b.dataset.ruta);
  botones.forEach(x=>x.setAttribute('aria-pressed',String(!ya&&x===b)));
  plano.classList.toggle('con-ruta',!ya);
  for(const p of paradas)p.classList.toggle('en-ruta',!ya&&(!r.paradas||r.paradas.includes(p.dataset.parada)));
  if(ya){nota.textContent=base;return}
  const primera=paradas.find(p=>p.classList.contains('en-ruta')&&!p.classList.contains('hecha'))||paradas.find(p=>p.classList.contains('en-ruta'));
  nota.textContent=r.texto+' ';
  const a=document.createElement('a');a.href=primera.hash;a.textContent=`Ir a ${primera.getAttribute('aria-label')}`;nota.append(a);
 });
 // Una carta lleva su frijol cuando todas sus lecciones están resueltas.
 return ()=>{
  paradas.forEach(p=>p.classList.toggle('hecha',resuelta(p.dataset.leccion)));
  const listas=new Set([...plano.querySelectorAll('.via')].filter(v=>[...v.querySelectorAll('[data-parada]')].every(p=>p.classList.contains('hecha'))).map(v=>v.dataset.capitulo));
  for(const c of document.querySelectorAll('[data-carta]')){const ya=listas.has(c.dataset.carta);c.classList.toggle('con-frijol',ya)}
  const total=document.querySelectorAll('.tabla [data-carta]').length,aviso=document.querySelector('.cuenta-frijoles');
  if(aviso)aviso.textContent=listas.size===0?'Todavía no llevas ninguno.':listas.size<total?`Llevas ${listas.size} de ${total} cartas con frijol.`:'¡Lotería! Llenaste la tabla.';
 };
}

return {RUTAS,mapa};
})();
const m_lupa_js=(()=>{
// Al señalar un signo de una fórmula con el ratón, o al tocarlo con el dedo, se lee qué clase de cosa es.
// Quien usa un lector de pantalla oye la fórmula en MathML, así que este letrero es solo para la vista.
const {nombreDe}=m_signos_js;

// El signo más chico que está debajo del puntero. En 1ₓ, la x es un objeto y el 1 es la identidad.
function signo(n){
 for(let e=n;e?.classList&&!e.matches('.katex,.lee,article,body');e=e.parentElement){const t=nombreDe(e.classList,e.textContent);if(t)return [e,t]}
 return [];
}
function lupa(){
 const caja=document.createElement('div');caja.id='lupa';caja.hidden=true;caja.setAttribute('aria-hidden','true');
 let de=null,reloj=0,dedo=false;
 const quita=()=>{clearTimeout(reloj);de=null;caja.hidden=true};
 function pon(e,t){
  // Dentro de una ventana emergente el letrero tiene que ir adentro, o quedaría detrás.
  (e.closest('dialog')||document.body).append(caja);
  caja.textContent=t;caja.style.setProperty('--c',getComputedStyle(e).color);caja.hidden=false;
  const r=e.getBoundingClientRect(),w=caja.offsetWidth,h=caja.offsetHeight,x=Math.min(innerWidth-w-8,Math.max(8,r.left+r.width/2-w/2)),y=r.top-h-9;
  caja.style.transform=`translate(${Math.round(x)}px,${Math.round(y<6?r.bottom+9:y)}px)`;
 }
 document.addEventListener('pointerover',ev=>{
  dedo=ev.pointerType!=='mouse';if(dedo)return;
  const [e,t]=signo(ev.target);if(e===de)return;
  quita();if(e){de=e;reloj=setTimeout(()=>pon(e,t),130)}
 });
 document.addEventListener('click',ev=>{
  if(!dedo)return;
  // En un botón, un enlace o una respuesta, el toque ya sirve para otra cosa.
  const [e,t]=ev.target.closest?.('a,button,label,summary')?[]:signo(ev.target);
  if(!e||e===de){quita();return}
  quita();de=e;pon(e,t);
 });
 document.addEventListener('pointerleave',quita);
 addEventListener('scroll',quita,{passive:true,capture:true});
 document.addEventListener('keydown',ev=>{if(ev.key==='Escape')quita()});
}

return {lupa};
})();
const m_curso_js=(()=>{
const {pintar}=m_dibujo_js;
const {catalogo}=m_catalogo_js;
const {montar}=m_figuras_js;
const {cantar}=m_tabla_js;
const {jugar}=m_juega_js;
const {mapa}=m_mapa_js;
const {lupa}=m_lupa_js;

const id=x=>document.getElementById(x),todos=(q,e=document)=>[...e.querySelectorAll(q)];
const CLAVE='categorias:';
const guarda=(k,v)=>{try{v===null?localStorage.removeItem(CLAVE+k):localStorage.setItem(CLAVE+k,v)}catch{}};
const lee=k=>{try{return localStorage.getItem(CLAVE+k)}catch{return null}};
const lista=k=>{try{const v=JSON.parse(lee(k));return Array.isArray(v)?v:[]}catch{return []}};

const indice=id('indice'),buscar=id('buscar'),campo=id('q'),hallazgos=id('hallazgos');
const formas=todos('form.ejercicio'),temario=todos('.temario a'),arriba=todos('.capitulos a'),metas=temario.map(a=>id(a.hash.slice(1)));
const resueltas=new Set(),retos=new Set(lista('retos'));
let marca=lee('leccion')||'',ultimo='',pedido=0;

// ---------- Avance ----------
const deLeccion=new Map();for(const f of formas){const l=f.closest('.leccion').id;deLeccion.set(l,[...(deLeccion.get(l)||[]),f.id])}
const resuelta=l=>(deLeccion.get(l)||['']).every(e=>resueltas.has(e));
let pintaMapa=null;
function avance(){
 id('cuenta').textContent=`${resueltas.size} de ${formas.length} ejercicios y ${retos.size} de ${todos('.reto').length} retos`;
 pintaMapa?.();
}
const almacen={retos,reto(n){retos.add(n);guarda('retos',JSON.stringify([...retos]));avance()},voz:lee('voz')!=='no',guardaVoz(v){guarda('voz',v?null:'no')}};
function anota(f,graba){
 resueltas.add(f.id);f.classList.add('resuelto');
 const l=f.closest('.leccion').id;if(resuelta(l))indice.querySelector(`[data-leccion="${l}"]`)?.classList.add('resuelto');
 if(graba)guarda('ejercicios',JSON.stringify([...resueltas]));
 avance();
}
function ejercicios(){
 const antes=lista('ejercicios');
 for(const f of formas){
  const dice=f.querySelector('small'),bp=f.querySelector('.pide-pista'),bs=f.querySelector('.pide-solucion'),pista=f.querySelector('.pista'),por=f.querySelector('.porque');
  const verPista=v=>{pista.hidden=!v;bp.setAttribute('aria-expanded',String(v));bp.textContent=v?'Ocultar pista':'Pista'};
  const verSol=v=>{por.hidden=!v;bs.setAttribute('aria-expanded',String(v));bs.textContent=v?'Ocultar solución':'Ver solución';if(v)verPista(false)};
  const limpia=()=>{dice.textContent='';todos('.opciones label',f).forEach(x=>x.classList.remove('bien','mal'))};
  bp.addEventListener('click',()=>{if(pista.hidden)verSol(false);verPista(pista.hidden)});
  bs.addEventListener('click',()=>verSol(por.hidden));
  f.addEventListener('change',()=>{limpia();verSol(false)});
  f.addEventListener('submit',e=>{
   e.preventDefault();limpia();
   const x=f.querySelector('input:checked');
   if(!x){dice.textContent='Elige una opción antes de comprobar.';f.querySelector('input').focus();return}
   const bien=x.value===f.dataset.respuesta;
   x.closest('label').classList.add(bien?'bien':'mal');dice.textContent=bien?'Correcto.':'Todavía no. Vuelve a intentar.';
   if(bien){anota(f,true);verSol(true)}
  });
  if(antes.includes(f.id))anota(f,false);
 }
}
// ---------- Lugar en la página ----------
function lugar(){
 pedido=0;
 const max=document.documentElement.scrollHeight-innerHeight;
 document.querySelector('.avance').style.setProperty('--v',Math.min(1,Math.max(0,scrollY/Math.max(1,max))).toFixed(4));
 const corte=Math.min(innerHeight*.3,220);let k=0;
 for(let j=1;j<metas.length;j++){if(metas[j].getBoundingClientRect().top>corte)break;k=j}
 if(max>0&&scrollY>=max-4)k=metas.length-1;
 const a=metas[k];if(ultimo===a.id)return;ultimo=a.id;
 if(a.matches('.leccion')&&marca!==ultimo){marca=ultimo;guarda('leccion',marca)}
 const cap=a.closest('.capitulo')?.id;
 for(const e of [...temario,...arriba]){
  if(e.hash.slice(1)===(e.closest('.temario')?ultimo:cap))e.setAttribute('aria-current','location');else e.removeAttribute('aria-current');
 }
}
const pide=()=>{if(!pedido)pedido=requestAnimationFrame(lugar)};
function lleva(hash=location.hash,foco=false){
 if(!hash||hash.length>90)return;
 const n=id(decodeURIComponent(hash.slice(1)));if(!n||n.closest('dialog'))return;
 for(let p=n;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;
 if(foco){const h=n.matches('section')?n.querySelector('h2,h3,h4')||n:n;h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}
 if(n.id==='inicio')scrollTo(0,0);
 else{n.scrollIntoView({block:'start',behavior:'instant'});requestAnimationFrame(()=>n.scrollIntoView({block:'start',behavior:'instant'}))}
 pide();
}
// ---------- Búsqueda ----------
let fichas=null,filtro='todo';
const llano=n=>{const c=n.cloneNode(true);todos('.katex-mathml,svg,.enlace-seccion,.laminas,.arte,.mandos,.guion,.reto,noscript,.ejercicio,.sigue,.herramientas,.citas,.verso',c).forEach(x=>x.remove());return c.textContent.replace(/\s+/g,' ').trim()};
const normal=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim();
function junta(){
 const r=[];
 for(const n of todos('.leccion,.capitulo>header,[data-lab]')){
  const lec=n.closest('.leccion'),en=lec?llano(lec.querySelector('h3')):'';
  if(n.matches('[data-lab]')){const t='Figura '+n.dataset.numero+'. '+n.getAttribute('aria-label');r.push({a:'fig-'+n.dataset.lab,t,d:en,tipo:'figuras',x:normal(t+' '+en+' '+todos('.relato li',n).map(q=>q.textContent).join(' '))});continue}
  if(n.matches('header')){const t=llano(n.querySelector('h2'));r.push({a:n.parentElement.id,t,d:'Capítulo',tipo:'lecciones',x:normal(n.textContent)});continue}
  r.push({a:n.id,t:en,d:'Lección',tipo:'lecciones',x:normal(llano(n)+' '+n.dataset.corto)});
 }
 for(const f of todos('.glosario tbody tr')){const c=[...f.cells].map(x=>x.textContent.trim()),a=f.querySelector('td a');r.push({a:a.hash.slice(1),t:`${a.textContent} (${c[0]})`,d:'Palabra',tipo:'palabras',x:normal(c.slice(0,3).join(' '))})}
 return r;
}
function halla(){
 fichas??=junta();
 const t=normal(campo.value),ps=t.split(' '),v=fichas.filter(x=>(filtro==='todo'||filtro===x.tipo)&&ps.every(p=>x.x.includes(p)));
 if(t)v.sort((a,b)=>normal(b.t).includes(t)-normal(a.t).includes(t));
 id('cuantos').textContent=v.length===1?'1 resultado':v.length+' resultados';
 const f=document.createDocumentFragment();
 for(const x of v){const a=document.createElement('a'),s=document.createElement('small'),b=document.createElement('span');a.href='#'+x.a;s.textContent=x.d;b.textContent=x.t;a.append(s,b);f.append(a)}
 if(!v.length){const p=document.createElement('p');p.textContent='Nada con esas palabras. Prueba con «producto», «pullback» o «Yoneda».';f.append(p)}
 hallazgos.replaceChildren(f);hallazgos.scrollTop=0;
}
const filtra=t=>{filtro=t;for(const b of todos('[data-filtro]'))b.setAttribute('aria-pressed',String(b.dataset.filtro===t));halla()};
function abreBuscar(){figuras.pausarTodo();if(indice.open)indice.close();if(!buscar.open)buscar.showModal();campo.focus();campo.select();filtra(filtro)}
function abreIndice(){
 figuras.pausarTodo();
 const r=id('continuar'),n=metas.find(x=>x.id===marca&&x.matches('.leccion'));r.hidden=!n;
 if(n){r.href='#'+n.id;r.textContent='Seguir en la lección '+llano(n.querySelector('h3'))}
 indice.showModal();
 const c=indice.querySelector('[aria-current]');
 if(c){const l=indice.querySelector('.temario'),a=c.getBoundingClientRect(),b=l.getBoundingClientRect();l.scrollTop+=a.top-b.top-(b.height-a.height)/2}
}
function navegacion(){
 id('menuBtn').addEventListener('click',abreIndice);document.querySelector('[data-menu]').addEventListener('click',abreIndice);
 id('buscarBtn').addEventListener('click',abreBuscar);
 for(const d of todos('dialog')){
  d.querySelector('.cierra').addEventListener('click',()=>d.close());
  d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()});
 }
 campo.addEventListener('input',halla);
 campo.addEventListener('keydown',e=>{
  if(e.isComposing)return;
  if(e.key==='Enter'){e.preventDefault();hallazgos.querySelector('a')?.click()}
  // En un campo de búsqueda, Escape solo borra lo escrito. Aquí cierra a la primera.
  if(e.key==='Escape'){e.preventDefault();buscar.close()}
  if(e.key==='ArrowDown'){e.preventDefault();hallazgos.querySelector('a')?.focus()}
 });
 hallazgos.addEventListener('keydown',e=>{
  if(e.key==='ArrowDown'){e.preventDefault();e.target.nextElementSibling?.focus()}
  if(e.key==='ArrowUp'){e.preventDefault();(e.target.previousElementSibling||campo).focus()}
 });
 for(const b of todos('[data-filtro]'))b.addEventListener('click',()=>filtra(b.dataset.filtro));
 document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.target.matches('input,textarea,[contenteditable=true]')&&!id('visor').open){e.preventDefault();abreBuscar()}});
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');
  if(!a||e.defaultPrevented||e.ctrlKey||e.shiftKey||e.metaKey||e.altKey||e.button||!id(a.hash.slice(1)))return;
  e.preventDefault();const d=a.closest('dialog');if(d)d.close();
  if(location.hash!==a.hash){try{history.pushState(null,'',a.hash)}catch{location.hash=a.hash}}
  lleva(a.hash,Boolean(d)||e.detail===0);
 });
 addEventListener('hashchange',()=>lleva());addEventListener('popstate',()=>lleva());
 addEventListener('scroll',pide,{passive:true});addEventListener('resize',pide);
 if('ResizeObserver' in window)new ResizeObserver(pide).observe(document.body);
}
// ---------- Modo noche ----------
function tema(){
 const b=id('temaBtn'),raiz=document.documentElement;
 const aplica=primera=>{
  const n=raiz.dataset.tema==='noche';pintar(n);b.setAttribute('aria-pressed',String(n));b.title=n?'Modo claro':'Modo noche';
  if(!primera||n)figuras.repinta();
 };
 b.addEventListener('click',()=>{const n=raiz.dataset.tema!=='noche';if(n)raiz.dataset.tema='noche';else delete raiz.dataset.tema;guarda('tema',n?'noche':'claro');aplica()});
 aplica(true);
 // En papel todo va en claro y con los pliegues abiertos. Al terminar, cada cosa vuelve a como estaba.
 let papel=false,pliegues=[];
 addEventListener('beforeprint',()=>{
  pliegues=todos('article details:not([open])');pliegues.forEach(d=>{d.open=true});
  if(raiz.dataset.tema==='noche'){papel=true;delete raiz.dataset.tema;aplica()}
 });
 addEventListener('afterprint',()=>{
  pliegues.forEach(d=>{d.open=false});pliegues=[];
  if(papel){papel=false;raiz.dataset.tema='noche';aplica()}
 });
}
for(const r of [...retos])if(!(r in catalogo))retos.delete(r);
jugar();
const figuras=montar(catalogo,almacen);
pintaMapa=mapa(resuelta);
cantar({});
tema();navegacion();ejercicios();avance();lupa();
const llegada=location.hash;lleva();pide();
document.fonts.ready.then(()=>{pide();if(llegada&&location.hash===llegada&&performance.getEntriesByType('navigation')[0]?.type!=='back_forward')lleva()});

return {};
})();
})();
