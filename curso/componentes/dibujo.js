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
export const C={...dia};
export const pintar=oscuro=>Object.assign(C,oscuro?noche:dia);
// Dibuja con otra paleta y la devuelve. Las cartas de la tabla siempre van impresas sobre papel claro.
export function conPaleta(cambios,f){const antes={...C};Object.assign(C,dia,cambios);try{return f()}finally{Object.assign(C,antes)}}
export const TIPOS=['X','Y','H','R','I','S','P','Q','Z','M','O','T','V','N'];
// Un color a medio camino entre otros dos. Las hojas de estilo mezclan los suyos cuando el dibujo no se vuelve a pintar.
export const tono=(a,b,t)=>a[0]!=='#'||b[0]!=='#'?(t<.5?a:b):'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');

// ---------- Números y tiempo ----------
export const n2=x=>Math.round(x*100)/100;
export const entre=(x,a=0,b=1)=>x<a?a:x>b?b:x;
export const mezcla=(a,b,t)=>a+(b-a)*t;
export const punto2=(p,q,t)=>[mezcla(p[0],q[0],t),mezcla(p[1],q[1],t)];
export const suave=t=>t<=0?0:t>=1?1:t<.5?4*t*t*t:1-((2-2*t)**3)/2;
export const sale=t=>t<=0?0:t>=1?1:1-(1-t)**3;
export const fase=(t,a,b)=>suave((t-a)/(b-a));
// Un pulso: sube al llegar a a, se queda y baja al llegar a b.
export const pulso=(t,a,b,k=.22)=>Math.min(fase(t,a,a+k),1-fase(t,b-k,b));
export const cifra=(v,n=2)=>{const r=Math.round(v*10**n)/10**n;return String(Object.is(r,-0)?0:r).replace('-','−')};
export const veces=(n,f)=>Array.from({length:n},(_,i)=>f(i));
export const junta=(n,f)=>veces(n,f).join('');
export const uno=(k,n)=>veces(n,i=>i===k?1:0);
export const cual=w=>w.reduce((k,x,i)=>x>w[k]?i:k,0);
export const xml=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
// Letras matemáticas dentro de los textos que se leen junto a la figura.
export const v=s=>CAL[s]||PIZ[s]||SIG[s]?rotula(s):`<i>${rotula(s)}</i>`;
// El mismo letrero sin adornos, para lectores de pantalla.
export const llana=s=>String(s).replace(/<[^>]+>/g,'').replace(/[𝒜ℬ𝒞𝒟ℰ𝒫𝒢𝕀𝕁ℕℤℝℚ]/gu,c=>CAL[c]||PIZ[c]).replaceAll('♡','corazón').replaceAll('★','estrella');
// Las letras de categoría, el corazón y la estrella escritos en un nombre o en una frase, con su tipo de letra y su color.
export const rotula=s=>String(s).replace(/[𝒜ℬ𝒞𝒟ℰ𝒫𝒢𝕀𝕁ℕℤℝℚ♡★]/gu,c=>`<i class="${CAL[c]?(c==='𝒫'?'cal s-fun':'cal s-cat'):PIZ[c]?('𝕀𝕁'.includes(c)?'piz s-cat':'piz'):SIG[c]}">${CAL[c]||PIZ[c]||c}</i>`);
export const lista=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+(/^i|^hi/i.test(a.at(-1))?' e ':' y ')+a.at(-1);

// ---------- Texto ----------
// La letra chica crece en pantallas angostas: --l y --m valen 1, y en el teléfono un poco más.
const talla=t=>t<18?`style="font-size:calc(${n2(t)}px*var(--${t<=15?'l':'m'},1))"`:`font-size="${n2(t)}"`;
export const texto=(x,y,s,color=C.tinta,t=16,ancla='middle',extra='')=>`<text x="${n2(x)}" y="${n2(y)}" fill="${color}" text-anchor="${ancla}" ${talla(t)}${extra?' '+extra:''}>${xml(s)}</text>`;
export const fuerte=(x,y,s,color=C.tinta,t=16,ancla='middle',extra='')=>texto(x,y,s,color,t,ancla,'font-weight="650"'+(extra?' '+extra:''));
// Encima de una línea: con borde del color del papel.
export const rotulo=(x,y,s,color=C.tinta,t=15,ancla='middle')=>texto(x,y,s,color,t,ancla,`font-weight="600" stroke="${C.lamina}" stroke-width="5" stroke-linejoin="round" paint-order="stroke"`);
export const romana=(x,y,s,color=C.tinta,t=20,ancla='middle',extra='')=>`<text class="rm" x="${n2(x)}" y="${n2(y)}" fill="${color}" text-anchor="${ancla}" ${talla(t)}${extra?' '+extra:''}>${xml(s)}</text>`;
export const codigo=(x,y,s,color=C.tinta,t=15,ancla='middle',extra='')=>`<text class="mt" xml:space="preserve" x="${n2(x)}" y="${n2(y)}" fill="${color}" text-anchor="${ancla}" ${talla(t)}${extra?' '+extra:''}>${xml(s)}</text>`;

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
export function mat(x,y,s,{color=C.tinta,t=22,ancla='middle',halo=false,extra=''}={}){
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
export const anchoMat=(s,t=22)=>tramos(s).reduce((w,p)=>w+[...p.t].reduce((q,c)=>q+(p.cl==='mc'?ANCHO[c]+VUELO[c]:p.cl==='me'?.76:p.cl==='my'?.92:/[ilj.,()'′:|!]/.test(c)?.32:/[mwMW]/.test(c)?.85:/[A-Z−+=→×∘]/.test(c)?.7:/\s/.test(c)?.25:.53),0)*(p.niv?.7:1),0)*t;

// ---------- Formas ----------
export const rect=(x,y,w,h,f=C.papel,s='none',g=1,r=0,extra='')=>w<=0||h<=0?'':`<rect x="${n2(x)}" y="${n2(y)}" width="${n2(w)}" height="${n2(h)}" rx="${n2(r)}" fill="${f}" stroke="${s}" stroke-width="${g}"${extra?' '+extra:''}/>`;
export const punto=(x,y,r=5,f=C.tinta,s='none',g=1.5,extra='')=>r<=0?'':`<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="${f}" stroke="${s}" stroke-width="${n2(g)}"${extra?' '+extra:''}/>`;
export const ovalo=(x,y,a,b,f=C.papel,s='none',g=1.5,extra='')=>a<=0||b<=0?'':`<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${n2(a)}" ry="${n2(b)}" fill="${f}" stroke="${s}" stroke-width="${g}"${extra?' '+extra:''}/>`;
export const trazo=(d,s=C.tinta,g=1.6,f='none',extra='')=>`<path d="${d}" stroke="${s}" stroke-width="${n2(g)}" stroke-linejoin="round" stroke-linecap="round" fill="${f}"${extra?' '+extra:''}/>`;
export const linea=(ps,s=C.tinta,g=1.6,f='none',extra='')=>ps.length<2?'':trazo('M'+ps.map(p=>n2(p[0])+' '+n2(p[1])).join('L')+(f==='none'?'':'Z'),s,g,f,extra);
export const op=(o,b)=>o<=.004||!b?'':o>=.996?b:`<g opacity="${n2(o)}">${b}</g>`;
export const mover=(x,y,b,e=1,g=0)=>`<g transform="translate(${n2(x)} ${n2(y)})${e===1?'':` scale(${Math.round(e*1000)/1000})`}${g?` rotate(${n2(g)})`:''}">${b}</g>`;
export const crece=(x,y,b,e)=>e===1?b:`<g transform="translate(${n2(x)} ${n2(y)}) scale(${Math.round(e*1000)/1000}) translate(${n2(-x)} ${n2(-y)})">${b}</g>`;

// La estrella del lugar vacío y el corazón de Yoneda, con la misma forma que en las fórmulas. El corazón está vacío de día y lleno de noche.
export const estrella=(x,y,r=12,{o=1,hueca=false,g}={})=>op(o,linea(Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.43:r;return [x+q*Math.cos(a),y+q*Math.sin(a)]}),hueca?C.P:C.orilla,g??(hueca?1.4:r*.13),hueca?C.lamina:C.estrella,hueca?'stroke-dasharray="2.5 3"':''));
export function corazonDe(x,y,w,h,{color=C.Z,g=4,lleno=C.Zs}={}){
 const p=(a,b)=>n2(x+(a-460)/816*w)+' '+n2(y+(728-b)/800*h);
 return trazo(`M${p(460,-72)}C${p(330,62)} ${p(52,214)} ${p(52,486)}C${p(52,640)} ${p(152,728)} ${p(266,728)}C${p(356,728)} ${p(430,670)} ${p(460,578)}C${p(490,670)} ${p(564,728)} ${p(654,728)}C${p(768,728)} ${p(868,640)} ${p(868,486)}C${p(868,214)} ${p(590,62)} ${p(460,-72)}z`,color,g,C.papel==='#ffffff'?C.caja:lleno);
}

// ---------- Caminos medidos ----------
export function medido(ps){
 const l=[0];for(let i=1;i<ps.length;i++)l[i]=l[i-1]+Math.hypot(ps[i][0]-ps[i-1][0],ps[i][1]-ps[i-1][1]);
 return {ps,l,largo:l.at(-1)||1e-6};
}
const memo=new Map();
const guarda=(k,f)=>{let v=memo.get(k);if(v)return v;v=f();if(memo.size>1200)memo.clear();memo.set(k,v);return v};
// Quebrada con esquinas redondas.
export const camino=(ps,r=14)=>guarda('q'+r+'|'+ps.join(';'),()=>{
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
export const curva=(a,b,c=0,ra=0,rb=0)=>guarda('c'+[a,b,c,ra,rb].join('|'),()=>{
 const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,q=[(a[0]+b[0])/2+dy/L*2*c,(a[1]+b[1])/2-dx/L*2*c],n=c?40:2;
 return medido(recorta(veces(n+1,i=>{const t=i/n,s=1-t;return [s*s*a[0]+2*s*t*q[0]+t*t*b[0],s*s*a[1]+2*s*t*q[1]+t*t*b[1]]}),a,b,ra,rb));
});
// Un lazo que sale de p en la dirección ang (grados, el cero a la derecha) y regresa.
export const lazoDe=(p,ang,r=24,R=19)=>guarda('l'+[p,ang,r,R].join('|'),()=>{
 const A=ang*Math.PI/180,o=[p[0]+(R+r*.62)*Math.cos(A),p[1]-(R+r*.62)*Math.sin(A)];
 return medido(recorta(veces(49,i=>{const t=A+Math.PI-(i/48)*2*Math.PI;return [o[0]+r*Math.cos(t),o[1]-r*Math.sin(t)]}).filter((q,i)=>i===0||i===48||Math.hypot(q[0]-p[0],q[1]-p[1])>=R*.2),p,p,R,R));
});
export function sobre(c,u){
 const g=entre(u)*c.largo;let i=1;while(i<c.ps.length-1&&c.l[i]<g)i++;
 const d=c.l[i]-c.l[i-1],t=d?(g-c.l[i-1])/d:0,a=c.ps[i-1],b=c.ps[i];
 return [mezcla(a[0],b[0],t),mezcla(a[1],b[1],t),Math.atan2(b[1]-a[1],b[0]-a[0])];
}
export function tramo(c,u,v){
 if(v<=u)return [];
 const a=u*c.largo,b=v*c.largo,p=sobre(c,u),q=sobre(c,v);
 return [[p[0],p[1]],...c.ps.filter((_,i)=>c.l[i]>a&&c.l[i]<b),[q[0],q[1]]];
}
// Punta de flecha con la forma de TikZ (Stealth).
export function punta(x,y,a,color,k=12){
 const p=(d,h)=>[x+d*Math.cos(a)-h*Math.sin(a),y+d*Math.sin(a)+h*Math.cos(a)];
 return linea([[x,y],p(-k,k*.42),p(-k*.7,0),p(-k,-k*.42)],color,.6,color);
}

// ---------- Fichas: valores que viajan ----------
export const ancho=(s,t)=>[...String(s)].reduce((w,c)=>w+(/[ilj.,()'′:|!]/.test(c)?.3:/[mwMW]/.test(c)?.86:/[A-ZÑ−+=$→]/.test(c)?.68:.56),0)*t;
const clara=T=>T==='P'?'#1f1838':C.sobre;
export function ficha(x,y,s,T,{t=16,e=1,sombra=true}={}){
 const w=Math.max(t*1.75,ancho(s,t)+t*1.05),h=t*1.7;
 return mover(x,y,(sombra?rect(-w/2-t*.42,-h/2-t*.42,w+t*.84,h+t*.84,C[T],'none',0,h/2+t*.42,'opacity=".18"'):'')+rect(-w/2,-h/2,w,h,C[T],C.lamina,2,h/2)+fuerte(0,t*.35,s,clara(T),t),e);
}
// Etiqueta quieta.
export function valor(x,y,s,T,{t=15,o=1}={}){
 const w=ancho(s,t)+t*.95,h=t*1.55;
 return op(o,rect(x-w/2,y-h/2,w,h,C[T+'s'],C[T],1.3,h/2)+fuerte(x,y+t*.35,s,C[T+'t'],t));
}
export const marco=(x,y,w,h,{o=1,color=C.suave,r=12,g=1.7}={})=>op(o,rect(x,y,w,h,'none',color,g,r,'stroke-dasharray="6 5"'));

// ---------- Señales ----------
export const si=(x,y,r=12,o=1)=>op(o,punto(x,y,r,C.S,C.lamina,2)+trazo(`M${n2(x-r*.44)} ${n2(y+r*.02)}l${n2(r*.33)} ${n2(r*.36)} ${n2(r*.56)} ${n2(-r*.7)}`,C.sobre,r*.21));
export const no=(x,y,r=12,o=1)=>op(o,punto(x,y,r,C.Q,C.lamina,2)+trazo(`M${n2(x-r*.36)} ${n2(y-r*.36)}l${n2(r*.72)} ${n2(r*.72)}m0 ${n2(-r*.72)}l${n2(-r*.72)} ${n2(r*.72)}`,C.sobre,r*.21));
// Una propiedad que se cumple o no. ok va de 0 a 1.
export const juicio=(x,y,ok,s,{t=16,r=10}={})=>si(x,y,r,ok)+no(x,y,r,1-ok)+texto(x+r+8,y+t*.35,s,ok>.5?C.tinta:C.grafito,t,'start',ok>.5?'font-weight="600"':'');
export const llave=(x,X,y,h=7,color=C.suave)=>trazo(`M${n2(x)} ${n2(y)}v${h}H${n2((x+X)/2)}v${h}v${-h}H${n2(X)}v${-h}`,color,1.5);

// ---------- Láminas ----------
export const lamina=(titulo,cuerpo,{pie='',w=560,h=340,desc=''}={})=>`<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${xml(titulo+(desc?'. '+desc:pie?'. '+pie:''))}" viewBox="0 0 ${w} ${h}">${titulo?fuerte(w/2,24,titulo,C.tinta,18):''}${cuerpo}${pie?texto(w/2,h-10,pie,C.grafito,16):''}</svg>`;
export function ejes({x0=0,x1=1,y0=0,y1=1,xs=[],ys=[],m=[56,48,470,280],nx='',ny='',fx=cifra,fy=cifra,rejilla=true}={}){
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
export const barra=(clave,nombre,min,max,paso,tipo='N',ver=v=>cifra(v))=>({clase:'barra',clave,nombre,min,max,paso,tipo,ver,cuenta:Math.round((max-min)/paso)});
export const elige=(clave,nombre,opciones,tipo='N')=>({clase:'elige',clave,nombre,opciones,tipo});
export const valorEn=(p,i)=>Math.round((p.min+i*p.paso)*1e9)/1e9;
export const indiceDe=(p,v)=>entre(Math.round((v-p.min)/p.paso),0,p.cuenta);
