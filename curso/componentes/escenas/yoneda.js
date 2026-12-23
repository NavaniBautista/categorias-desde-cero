// Capítulos 15 y 16. Yoneda y las dimensiones que siguen.
import {C,lamina,texto,fuerte,romana,mat,rect,punto,linea,trazo,op,fase,pulso,mezcla,punto2,cual,entre,barra,elige,veces,junta,n2,rotulo,cifra,juicio,uno,si,no,sobre,v,lista,suave,camino,tramo} from '../dibujo.js';
import {va,vuelve,obj,via,doble,enGrados,ronda} from '../flechas.js';
import {escena} from '../guion.js';
import {bolita,divisores,mcd} from './comun.js';

// ---------- 15.1 Lo que se ve desde cada objeto ----------
const OY=['a','b','c','d'],PY=[[60,232],[164,96],[284,232],[388,96]];
// 𝒞(fila, columna), con los nombres de todas las flechas.
const HOM=[[['1'],['f'],['gf','hf'],['kgf','khf']],[[],['1'],['g','h'],['kg','kh']],[[],[],['1'],['k']],[[],[],[],['1']]];
export const miradas=escena({
 tam:[660,350],
 controles:[elige('x','Mirar desde',OY,'R')],
 inicio:{x:uno(1,4),t:0,s:0},libre:{t:1,s:1},ajuste:{x:uno(1,4),t:1,s:1},
 pasos:[{ms:1600,a:{t:1}},{ms:1500,a:{s:1}},{ms:1600,a:{x:uno(2,4)}},{ms:1600,a:{x:uno(3,4)}}],
 dibuja({x,t,s}){
  const X=cual(x),Q={ra:22,rb:23,t:23,g:3.2},on=(i,j)=>s>.5&&j<=X;
  let c=va(PY[0],PY[1],{...Q,T:on(0,1)?'R':'N',n:'f',u:fase(t,0,.4)})+va(PY[1],PY[2],{...Q,T:on(1,2)?'R':'N',n:'g',c:17,u:fase(t,.2,.6)})+va(PY[1],PY[2],{...Q,T:on(1,2)?'R':'N',n:'h',c:-17,lado:-1,u:fase(t,.3,.7)})+va(PY[2],PY[3],{...Q,T:on(2,3)?'R':'N',n:'k',u:fase(t,.6,1)});
  // El ojo que mira.
  const [ex,ey]=x.reduce((q,w,i)=>[q[0]+w*PY[i][0],q[1]+w*PY[i][1]],[0,0]);
  c+=op(s,trazo(`M${n2(ex-34)} ${n2(ey)}Q${n2(ex)} ${n2(ey-46)} ${n2(ex+34)} ${n2(ey)}Q${n2(ex)} ${n2(ey+46)} ${n2(ex-34)} ${n2(ey)}z`,C.R,3,C.Rs));
  c+=PY.map((p,i)=>obj(p,OY[i],{r:18,t:25,T:s>.5&&i===X?'R':''})).join('');
  c+=op(s,OY.map((n,i)=>{const y=70+i*62,l=HOM[i][X],w=76;return rect(446,y-24,200,50,l.length?C.Rs:C.niebla,'none',0,10)+mat(460,y+8,`𝒞(${n}, [R:${OY[X]}])`,{t:21,ancla:'start'})+(l.length?l.map((q,k)=>mat(l.length===1?592:568+k*46,y+8,q==='1'?`[P:1]_${n}`:`[R:${q}]`,{t:20})).join(''):texto(592,y+6,'nada',C.suave,15))}).join('')+mat(224,322,`H_${OY[X]} = 𝒞({_}, [R:${OY[X]}])`,{t:25}));
  return [lamina('',c,{w:660,h:350,desc:'Cuatro objetos y las flechas que llegan a '+OY[X]})];
 },
 lee({x}){const X=cual(x),n=HOM.map(r=>r[X].length);return `El perfil de ${v(OY[X])} es <b>${n.join(', ')}</b>. ${['Solo lo mira él mismo.','Le llega una flecha de fuera, además de su identidad.','A cada camino se le agrega una letra más. Los de '+v('a')+' pasan por '+v('b')+'.','Todos lo miran, y se ve lo mismo que desde '+v('c')+', con '+v('k')+' al final.'][X]}`},
 meta:({x})=>HOM.map(r=>r[cual(x)].length).join()==='2,2,1,0'
});

// ---------- 15.2 El encaje ----------
export const encaje=escena({
 tam:[660,340],
 controles:[barra('x','x',1,30,1,'X'),barra('y','y',1,30,1,'Y')],
 inicio:{x:4,y:12,t:0,s:0},libre:{t:1,s:1},ajuste:{x:4,y:12,t:1,s:1},
 pasos:[{ms:1500,a:{t:1}},{ms:1600,a:{s:1}},{ms:2000,a:{x:()=>8,t:u=>u,s:u=>u}},{ms:2000,a:{x:()=>9,y:()=>10,t:u=>u,s:u=>u}}],
 dibuja({x,y,t,s}){
  const X=Math.round(x),Y=Math.round(y),A=divisores(X),B=divisores(Y),com=A.filter(d=>Y%d===0),sa=A.filter(d=>Y%d),sb=B.filter(d=>X%d),adentro=!sa.length,afuera=!sb.length,T=2*Math.PI;
  const llena=(l,cx,cy,rx,ry)=>l.map((d,i)=>{const n=l.length,k=n===1?0:Math.sqrt((i+.5)/n),a=i*2.399963;return [d,n<=3?[cx+(n===1?0:(i-(n-1)/2)*Math.min(39,rx*1.2)),cy]:[cx+rx*k*Math.cos(a),cy+ry*k*Math.sin(a)]]});
  let c='',pts=[];
  if(adentro&&afuera){c=punto(230,176,112,C.Rs,C.R,3);pts=llena(com,230,176,72,72)}
  else if(adentro){c=op(s,`<ellipse cx="236" cy="180" rx="196" ry="126" fill="${C.Ys}" stroke="${C.Y}" stroke-width="3"/>`)+op(t,`<ellipse cx="156" cy="190" rx="92" ry="80" fill="${C.Xs}" stroke="${C.X}" stroke-width="3"/>`);pts=[...llena(com,156,206,56,40),...llena(sb,336,180,64,70)]}
  else if(afuera){c=op(t,`<ellipse cx="236" cy="180" rx="196" ry="126" fill="${C.Xs}" stroke="${C.X}" stroke-width="3"/>`)+op(s,`<ellipse cx="316" cy="190" rx="92" ry="80" fill="${C.Ys}" stroke="${C.Y}" stroke-width="3"/>`);pts=[...llena(com,316,206,56,40),...llena(sa,136,180,64,70)]}
  else{c=op(t,`<ellipse cx="166" cy="180" rx="130" ry="112" fill="${C.Xs}" stroke="${C.X}" stroke-width="3" fill-opacity=".85"/>`)+op(s,`<ellipse cx="306" cy="180" rx="130" ry="112" fill="${C.Ys}" stroke="${C.Y}" stroke-width="3" fill-opacity=".7"/>`);pts=[...llena(com,236,180,30,62),...llena(sa,104,180,46,66),...llena(sb,368,180,46,66)]}
  c+=pts.map(([d,p])=>{const a=X%d===0,b=Y%d===0;return bolita(p,String(d),{T:a&&b?'R':a?'X':'Y',r:16.5,t:17,o:a?t:s})}).join('');
  const lx=adentro&&!afuera?[156,146]:[70,66],ly=afuera&&!adentro?[316,146]:[402,66];
  c+=op(t,mat(...lx,`H_{${X}}`,{t:26,color:C.Xt}))+op(s,mat(...ly,`H_{${Y}}`,{t:26,color:C.Yt}));
  const p=[492,150],q=[610,150],hay=Y%X===0,reg=X%Y===0;
  c+=op(s,rect(450,84,198,128,C.niebla,'none',0,16)+obj(p,String(X),{T:'X',r:21,t:22})+obj(q,String(Y),{T:'Y',r:21,t:22})+(X===Y?'':hay?va(p,q,{T:'S',ra:26,rb:27,g:4.4}):reg?va(q,p,{T:'S',ra:26,rb:27,g:4.4}):no(551,150,13))+texto(549,244,X===Y?'el mismo número':hay?`${X} divide a ${Y}`:reg?`${Y} divide a ${X}`:'no se comparan',hay||reg?C.St:C.grafito,17,'middle','font-weight="650"')+texto(549,270,X===Y?'el mismo conjunto':hay||reg?'una burbuja cabe en la otra':'las burbujas se cruzan',C.grafito,15));
  return [lamina('',c,{w:660,h:340,desc:`Los divisores de ${X} y los de ${Y} como dos burbujas`})];
 },
 lee({x,y}){const X=Math.round(x),Y=Math.round(y),D=mcd(X,Y);return X===Y?'Si las dos burbujas son iguales, <b>el número es el mismo</b>, porque el más grande de cada burbuja es el propio número.':Y%X===0?`Todo lo que divide a ${X} divide también a ${Y}. La flecha ${X} → ${Y} se convirtió en <b>una contención</b>.`:X%Y===0?`Todo lo que divide a ${Y} divide también a ${X}. La flecha va de ${Y} a ${X}.`:`Comparten los divisores de ${D}, que es su producto en esta categoría.`},
 meta:({x,y})=>{const X=Math.round(x),Y=Math.round(y);return X>10&&Y>10&&mcd(X,Y)===1}
});

// ---------- 15.3 El lema, con gráficas ----------
const GV=[[400,90],[560,90],[400,250],[560,250]],GN=['p','q','r','s'],GE=[['m',0,1,0],['n',0,2,16],['o',0,2,-16],['i',2,3,0],['j',3,1,0],['l',3,3,0,320]];
export const lema=escena({
 tam:[660,350],
 controles:[elige('w','Mirar con',['una flecha','un punto'],'R'),elige('e','La flecha va a',GE.map(q=>q[0]),'T'),elige('p','El punto va a',GN,'P')],
 inicio:{w:[1,0],e:uno(3,6),p:uno(0,4),g:0,t:0,s:0},libre:{g:1,t:1,s:1},ajuste:{w:[1,0],e:uno(3,6),p:uno(0,4),g:1,t:1,s:1},
 pasos:[{ms:1700,a:{g:1}},{ms:1700,a:{t:1}},{ms:1600,a:{s:1}},{ms:1900,a:{e:uno(1,6)}},{ms:1900,a:{w:[0,1],p:uno(3,4)}}],
 dibuja({w,e,p,g,t,s}){
  const fl=cual(w)===0,E=cual(e),V=cual(p),[n,a,b,cv,ang]=GE[E],Q={ra:19,rb:20,t:23,g:3},A=[78,126],B=[78,246];
  let c=rect(22,52,118,256,C.Rs,'none',0,22)+rect(330,38,310,282,C.Zs,'none',0,24)+mat(612,70,'F',{t:30,color:C.Zt});
  if(fl){
   const mid=ang!==undefined?enGrados(...GV[a],50,ang):punto2(GV[a],GV[b],.5);
   c+=va(A,B,{T:'R',ra:16,rb:17,g:5,n:'1_E',t:24,lado:-1})+punto(...A,9,C.tinta)+punto(...B,9,C.tinta);
   c+=op(t,va([98,186],[mid[0]-12+(cv>0?14:cv<0?-14:0),mid[1]],{T:'T',ra:4,rb:8,g:2.6,guion:true,c:a===b?-70:20,u:t}));
   c+=op(s,va(A,GV[a],{T:'P',ra:13,rb:21,g:2.4,guion:true,c:a===3?-30:26,u:s})+va(B,GV[b],{T:'P',ra:13,rb:21,g:2.4,guion:true,c:b===1?-46:-34,u:s}));
  }else{
   c+=punto(78,186,11,C.R)+mat(78,226,'1_V',{t:24,color:C.Rt})+va([78,186],GV[V],{T:'P',ra:16,rb:21,g:3,guion:true,c:[26,64,-26,-64][V]});
  }
  c+=GE.map(([z,i,j,q,an],k)=>{const on=fl&&k===E&&t>.5;return op(fase(g,k/9,k/9+.4),an!==undefined?vuelve(GV[i],an,{T:on?'T':'N',r:20,R:18,g:on?5:3,n:z,t:23}):va(GV[i],GV[j],{...Q,T:on?'T':'N',g:on?5:3,c:q,n:z,lado:q<0?-1:1}))}).join('');
  c+=GV.map((q,i)=>{const on=s>.5&&(fl?i===a||i===b:i===V);return bolita(q,GN[i],{r:16,t:21,T:on?'P':'',brillo:on?.5:0,o:fase(g,i/8,i/8+.3)})}).join('');
  c+=mat(81,336,fl?'H_E':'H_V',{t:25,color:C.Rt})+op(t,mat(235,336,fl?`[R:1]_E ↦ [T:${n}]`:`[R:1]_V ↦ [P:${GN[V]}]`,{t:23}));
  return [lamina('',c,{w:660,h:350,desc:'Una gráfica con cuatro puntos y seis flechas, y una flecha suelta que se manda a ella'})];
 },
 lee({w,e,p}){const fl=cual(w)===0,[n,a,b]=GE[cual(e)];return fl?`Al decidir que <b>1</b><sub>E</sub> va a ${v(n)}, los extremos ya no se escogen: van a ${v(GN[a])} y a ${v(GN[b])}. <b>Hay 6 maneras, una por cada flecha de la gráfica.</b>`:`Con un punto no hay nada más que decidir. <b>Hay 4 maneras, una por cada punto de la gráfica.</b>`},
 meta:({w,e})=>cual(w)===0&&GE[cual(e)][1]===GE[cual(e)][2]
});

// ---------- 15.4 El código de barras ----------
export const codigo=escena({
 tam:[660,330],
 controles:[barra('x','x',1,30,1,'X'),barra('y','y',1,30,1,'Y')],
 inicio:{x:12,y:15,t:0,s:0,m:0},libre:{t:1,s:1,m:1},ajuste:{x:12,y:15,t:1,s:1,m:1},
 pasos:[{ms:1800,a:{t:1}},{ms:1800,a:{s:1}},{ms:1400,a:{m:1}},{ms:1700,a:{y:12}}],
 dibuja({x,y,t,s,m}){
  const X=Math.round(x),Y=Math.round(y),l=18.6,x0=78,px=d=>x0+(d-1)*l;
  const fila=(n,y0,T,u)=>rect(x0-7,y0-4,30*l+12,78,C.caja,C[T],2.4,8)+veces(30,i=>{const d=i+1,on=n%d===0,o=fase(u,i/40,i/40+.2);return op(o,rect(px(d),y0,on?9:2.4,70,on?C[T]:C.linea,'none',0,1.5))}).join('')+mat(42,y0+47,`H_{${n}}`,{t:27,color:C[T+'t']});
  let c=fila(X,52,'X',t)+op(s,fila(Y,190,'Y',s));
  let dif=0;c+=veces(30,i=>{const d=i+1,a=X%d===0,b=Y%d===0;if(a===b)return op(m*(a?1:0),linea([[px(d)+4.5,130],[px(d)+4.5,184]],C.S,3));dif++;return op(m,linea([[px(d)+4.5,136],[px(d)+4.5,178]],C.Q,2.4,'none','stroke-dasharray="4 5"'))}).join('');
  c+=veces(30,i=>i%5===4||i===0?texto(px(i+1)+4.5,284,String(i+1),C.grafito,14):'').join('');
  c+=op(m,texto(330,314,dif?`${dif===1?'una diferencia':dif+' diferencias'}, así que no son el mismo`:'el mismo código, el mismo número',dif?C.Qt:C.St,17,'middle','font-weight="650"'));
  return [lamina('',c,{w:660,h:330,desc:`Los divisores de ${X} y de ${Y} como códigos de barras`})];
 },
 lee({x,y}){const X=Math.round(x),Y=Math.round(y),a=divisores(X).length,b=divisores(Y).length;return X===Y?'Los dos códigos coinciden barra por barra. <b>Y eso solo pasa cuando los números son iguales.</b>':a===b?`Los dos tienen ${a} barras gruesas, pero en lugares distintos. <b>Contar flechas no basta. Hay que saber de quién vienen.</b>`:`${X} tiene ${a} barras gruesas y ${Y} tiene ${b}. Cada diferencia es un número que divide a uno y al otro no.`},
 meta:({x,y})=>{const X=Math.round(x),Y=Math.round(y);return X!==Y&&divisores(X).length===divisores(Y).length&&X>5&&Y>5}
});

// ---------- 16.1 Subir de dimensión ----------
const DIMS=[['0-celdas','1-celdas','2-celdas','3-celdas'],['puntos','caminos','deformaciones','deformaciones de deformaciones'],['categorías','funtores','transformaciones','no hay más']];
export const globo=escena({
 tam:[660,350],
 controles:[barra('n','Dimensión',0,3,1,'R'),elige('w','Ejemplo',['en general','un espacio','Cat'],'Z')],
 inicio:{n:0,w:uno(0,3)},ajuste:{n:2,w:uno(0,3)},
 pasos:[{ms:900,a:{n:0}},{ms:1600,a:{n:1}},{ms:1600,a:{n:2}},{ms:1700,a:{n:3}},{ms:1500,a:{n:2,w:uno(2,3)}}],
 dibuja({n,w}){
  const A=[60,176],B=[390,176],u1=entre(n),u2=entre(n-1),u3=entre(n-2),W=cual(w),H=88;
  let c=op(u2,trazo(`M${A[0]} 176Q225 ${176-2*H} ${B[0]} 176Q225 ${176+2*H} ${A[0]} 176z`,'none',0,C.Ts));
  c+=va(A,B,{T:'X',ra:22,rb:23,g:4.4,c:H*mezcla(.0,1,Math.max(u2,.0)),u:u1,n:u1>.5?'f':'',t:26})+op(u2,va(A,B,{T:'Y',ra:22,rb:23,g:4.4,c:-H,n:'g',t:26,lado:-1}));
  const dx=u3*58;
  c+=op(u2,doble([225-dx,132],[225-dx,220],{T:'T',n:'α',g:3.4,ancho:8,t:26,lado:u3>.3?-1:-1,sep:18}))+op(u3,doble([225+dx,132],[225+dx,220],{T:'T',n:'β',g:3.4,ancho:8,t:26,lado:1,sep:18}));
  c+=op(u3,[-5,0,5].map(q=>linea([[196,176+q],[246,176+q]],C.R,2.8)).join('')+linea([[240,164],[255,176],[240,188]],C.R,2.8)+mat(224,158,'Γ',{t:23,color:C.Rt}));
  c+=obj(A,'a',{r:18,t:25})+obj(B,'b',{r:18,t:25});
  const x=430,T=['N','X','T','R'],k=Math.round(n);
  c+=veces(4,i=>{const y=62+i*66,on=i<=k,hoy=i===k;return op(on?1:.35,rect(x,y-26,218,54,hoy?C[T[i]+'s']:C.niebla,hoy?C[T[i]]:'none',2.2,12)+romana(x+22,y+8,String(i),C[T[i]+'t'],23)+texto(x+44,y-2,DIMS[0][i],W?C.grafito:C[T[i]+'t'],W?14:16.5,'start',W?'':'font-weight="650"')+(W?texto(x+44,y+17,DIMS[W][i],C[T[i]+'t'],i===3&&W===1?12.5:16,'start','font-weight="650"'):texto(x+44,y+17,['objetos','flechas','flechas entre flechas','y así sucesivamente'][i],C.grafito,14,'start')))}).join('');
  return [lamina('',c,{w:660,h:350,desc:'Un punto, una línea, una superficie y un volumen'})];
 },
 lee({n,w}){const k=Math.round(n),W=cual(w);return [`${W===2?'En <strong>Cat</strong>, cada punto es una categoría completa.':'Una 0-celda es un punto. Todavía no hay hacia dónde ir.'}`,`Una 1-celda va de una 0-celda a otra.${W===2?' En <strong>Cat</strong> es un <b>funtor</b>.':W===1?' En un espacio es un camino.':''}`,`Una 2-celda va de una 1-celda a otra con los mismos extremos.${W===2?' En <strong>Cat</strong> es una <b>transformación natural</b>.':W===1?' En un espacio es la película de un camino que se deforma en otro.':''}`,W===2?'<strong>Cat</strong> llega hasta la dimensión 2. Más arriba ya no hay nada nuevo.':W===1?'En un espacio siempre se puede seguir. Las deformaciones también se deforman.':'Una 3-celda va de una 2-celda a otra. Nada obliga a detenerse.'][k]},
 meta:({n,w})=>cual(w)===1&&Math.round(n)===3
});

// ---------- 16.2 Cuerdas y cajas ----------
export const cuerdas=escena({
 tam:[640,370],
 controles:[barra('p','Altura de la caja f',0,1,.05,'X',q=>Math.round(q*100)+' %'),barra('q','Altura de la caja g',0,1,.05,'Y',q=>Math.round(q*100)+' %')],
 inicio:{p:.5,q:.5,t:0,s:0},libre:{t:1,s:1},ajuste:{p:.2,q:.8,t:1,s:1},
 pasos:[{ms:1500,a:{t:1}},{ms:1500,a:{s:1}},{ms:1700,a:{p:.15,q:.85}},{ms:2400,a:{p:.85,q:.15}}],
 dibuja({p,q,t,s}){
  const x1=150,x2=290,y0=48,y1=312,yf=mezcla(96,264,p),yg=mezcla(96,264,q);
  const hebra=(x,y,Ta,Tb,na,nb,o)=>op(o,linea([[x,y0],[x,y-26]],C[Ta],6)+linea([[x,y+26],[x,y1]],C[Tb],6)+mat(x,y0-12,na,{t:24,color:C[Ta+'t']})+mat(x,y1+28,nb,{t:24,color:C[Tb+'t']}));
  let c=hebra(x1,yf,'P','X','a','b',t)+hebra(x2,yg,'S','Y','c','d',s);
  const caja=(x,y,n,T,o)=>op(o,rect(x-36,y-26,72,52,C[T+'s'],C[T],3,10)+mat(x,y+9,n,{t:28,color:C[T+'t']}));
  c+=caja(x1,yf,'f','X',t)+caja(x2,yg,'g','Y',s)+op(s,mat(220,y0-12,'⊗',{t:22,color:C.suave})+mat(220,y1+28,'⊗',{t:22,color:C.suave}));
  c+=linea([[52,y0+6],[52,y1-6]],C.suave,2)+linea([[46,y1-16],[52,y1-4],[58,y1-16]],C.suave,2)+`<text transform="translate(36 180) rotate(-90)" text-anchor="middle" font-size="15" fill="${C.grafito}">el tiempo baja</text>`;
  const d=q-p,X=486,orden=d>.12?0:d<-.12?1:2;
  c+=op(s,rect(X-110,96,248,60,orden===0?C.Rs:C.niebla,'none',0,13)+mat(X+14,134,'(1⊗[Y:g]) ∘ ([X:f]⊗1)',{t:23,color:orden===0?C.Rt:C.grafito})+rect(X-110,176,248,60,orden===2?C.Rs:C.niebla,'none',0,13)+mat(X+14,214,'[X:f] ⊗ [Y:g]',{t:23,color:orden===2?C.Rt:C.grafito})+rect(X-110,256,248,60,orden===1?C.Rs:C.niebla,'none',0,13)+mat(X+14,294,'([X:f]⊗1) ∘ (1⊗[Y:g])',{t:23,color:orden===1?C.Rt:C.grafito})+mat(X+14,172,'=',{t:20,color:C.St})+mat(X+14,252,'=',{t:20,color:C.St}));
  return [lamina('',c,{w:640,h:370,desc:'Dos cuerdas verticales, cada una con una caja que sube y baja'})];
 },
 lee({p,q}){const d=q-p;return `${d>.12?`Primero actúa ${v('f')} y después ${v('g')}.`:d<-.12?`Primero actúa ${v('g')} y después ${v('f')}.`:'Las dos actúan al mismo tiempo.'} Como están en cuerdas distintas, <b>da lo mismo</b>.`},
 meta:({p,q})=>q-p<-.12
});

// ---------- 16.3 El reloj de Eckmann y Hilton ----------
export const reloj=escena({
 tam:[640,350],
 controles:[barra('g','Girar',0,360,5,'R',q=>Math.round(q)+'°')],
 inicio:{g:0},ajuste:{g:0},
 pasos:[{ms:900,a:{g:0}},{ms:1600,a:{g:90}},{ms:1600,a:{g:180}},{ms:1600,a:{g:270}},{ms:1600,a:{g:360}}],
 dibuja({g}){
  const o=[200,176],R=66,a=(90-g)*Math.PI/180,A=[o[0]+R*Math.cos(a),o[1]-R*Math.sin(a)],B=[o[0]-R*Math.cos(a),o[1]+R*Math.sin(a)];
  let c=rect(o[0]-136,o[1]-136,272,272,C.niebla,C.linea,2,18)+punto(...o,R,'none',C.linea,2.4,'stroke-dasharray="5 7"');
  // Las identidades llenan los huecos.
  c+=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([x,y])=>mat(o[0]+x*112,o[1]+y*108+7,'1',{t:21,color:C.linea})).join('');
  c+=[[A,'α','X'],[B,'β','Y']].map(([p,n,T])=>rect(p[0]-44,p[1]-44,88,88,C[T+'s'],C[T],3.4,14)+mat(p[0],p[1]+11,n,{t:36,color:C[T+'t']})).join('');
  const HO=[[0,'β ∘ α','α arriba de β'],[90,'α ∗ β','β a la izquierda de α'],[180,'α ∘ β','β arriba de α'],[270,'β ∗ α','α a la izquierda de β']],k=((Math.round(g/90)%4)+4)%4,cerca=Math.abs(g-Math.round(g/90)*90)<8;
  const P=ronda(4,490,164,96);
  c+=punto(490,164,96,'none',C.linea,2)+HO.map(([z,f],i)=>{const on=i===k&&cerca,p=P[i];return rect(p[0]-46,p[1]-23,92,46,on?C.Rs:C.caja,on?C.R:C.suave,on?3:1.6,12)+mat(p[0],p[1]+8,f,{t:23,color:on?C.Rt:C.grafito})}).join('')+linea([[490,164],enGrados(490,164,58,90-g)],C.tinta,4.6)+punto(490,164,6,C.tinta);
  c+=texto(490,326,cerca?HO[k][2]:'en el camino',cerca?C.Rt:C.suave,16.5,'middle','font-weight="600"');
  return [lamina('',c,{w:640,h:350,desc:'Dos celdas que giran una alrededor de la otra'})];
 },
 lee({g}){const k=((Math.round(g/90)%4)+4)%4,c=Math.abs(g-Math.round(g/90)*90)<8;return !c?'Mientras gira, lo que rodea a las dos celdas son identidades, así que nada cambia.':g>355?'Una vuelta completa. Todo regresó a su lugar, pero el viaje de ida y el de vuelta fueron por lados distintos.':[`${v('α')} está arriba. Es la composición vertical ${v('β ∘ α')}.`,`Quedaron una junto a la otra. Es la composición horizontal ${v('α ∗ β')}. <b>Las dos composiciones coinciden.</b>`,`Ahora ${v('β')} está arriba. Es ${v('α ∘ β')}, y para llegar aquí nada se rompió. <b>El orden dejó de importar.</b>`,`Otra vez lado a lado, con los lugares cambiados. Es ${v('β ∗ α')}.`][k]},
 meta:({g})=>Math.abs(g-180)<3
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
export const asociaedro=escena({
 tam:[660,370],
 controles:[elige('n','Letras',['cuatro','cinco'],'N'),elige('w','Camino',['corto','largo'],'R'),barra('g','Girar',0,360,5,'Z',q=>Math.round(q)+'°')],
 inicio:{n:[1,0],w:[1,0],g:20,t:0,s:0,u:0},libre:{t:1,s:1,u:1},ajuste:{n:[0,1],w:[1,0],g:35,t:1,s:1,u:1},
 accion:{nombre:'Recorrer el camino',clave:'u',de:0,hasta:1,ms:2600},
 pasos:[{ms:1600,a:{t:1}},{ms:1600,a:{s:1}},{ms:2200,a:{u:1}},{ms:2800,a:{w:()=>[0,1],u:u=>u}},{ms:5200,a:{n:()=>[0,1],g:u=>20+200*u}}],
 dibuja({n,w,g,t,s,u}){
  let c='';const largo=cual(w)===1;
  if(cual(n)===0){
   const E=[[0,1],[1,2],[2,3],[0,4],[4,3]],cor=[3,4],lar=[0,1,2],R=largo?lar:cor;
   c+=E.map(([a,b],i)=>va(PO[a],PO[b],{T:R.includes(i)&&u>0?'R':'N',ra:rec(a,b),rb:rec(b,a)+2,g:3.4,u:s||0,n:'α',t:22,lado:i<3?1:-1,tenue:0})).join('');
   c+=PO.map((p,i)=>op(fase(t,i/8,i/8+.4),rect(p[0]-52,p[1]-20,104,40,i===0?C.Xs:i===3?C.Ys:C.caja,i===0?C.X:i===3?C.Y:C.suave,i===0||i===3?3:1.6,20)+mat(p[0],p[1]+7,PENT[i],{t:21,color:i===0?C.Xt:i===3?C.Yt:C.tinta}))).join('');
   if(u>0){const ps=(largo?[0,1,2,3]:[0,4,3]).map(i=>PO[i]),k=Math.min(ps.length-2,Math.floor(u*(ps.length-1))),f=u*(ps.length-1)-k,q=punto2(ps[k],ps[k+1],f);c+=u<1?punto(q[0],q[1],10,C.P,C.lamina,3):''}
   const x=446;
   c+=op(s,fuerte(x,120,'De una punta a la otra',C.tinta,17,'start')+rect(x-10,140,212,46,!largo?C.Rs:C.niebla,'none',0,11)+texto(x+2,169,'camino corto, 2 pasos',!largo?C.Rt:C.grafito,16,'start','font-weight="620"')+rect(x-10,196,212,46,largo?C.Rs:C.niebla,'none',0,11)+texto(x+2,225,'camino largo, 3 pasos',largo?C.Rt:C.grafito,16,'start','font-weight="620"')+texto(x-6,276,'Coherencia: dan lo mismo.',C.St,16,'start','font-weight="650"'));
  }else{
   const a=g*Math.PI/180,ti=.5,o=[232,186],e=47,Q=V3.map(([x,y,z])=>{const X=x*Math.cos(a)-y*Math.sin(a),Y=x*Math.sin(a)+y*Math.cos(a);return [o[0]+e*X,o[1]-e*(z*Math.cos(ti)-Y*Math.sin(ti)),z*Math.sin(ti)+Y*Math.cos(ti)]});
   const pro=f=>f.v.reduce((z,i)=>z+Q[i][2],0)/f.v.length,TF=['X','Y','T','P','R','S'];let ip=0;
   const cs=CARAS.map(f=>({...f,T:f.v.length===4?'S':['X','Y','R','P','T','Z'][ip++%6],z:pro(f)})).sort((p,q)=>q.z-p.z);
   c+=cs.map(f=>linea(f.v.map(i=>Q[i]),C[f.T],2.6,C[f.T+'s'],`fill-opacity="${f.z>0?.35:.86}"`)).join('');
   const fr=Q.reduce((k,q,i)=>q[2]<Q[k][2]?i:k,0);
   c+=Q.map((q,i)=>q[2]<.4?punto(q[0],q[1],i===fr?10:5.5,i===fr?C.P:C.tinta,C.lamina,2):'').join('');
   const x=446;
   c+=fuerte(x,104,'Cinco letras',C.tinta,18,'start')+['14 maneras de agrupar','21 pasos entre ellas','9 caras en total'].map((z,i)=>texto(x,136+i*28,z,C.grafito,16.5,'start')).join('')+rect(x-10,222,214,42,C.Ts,'none',0,11)+texto(x+2,248,'6 pentágonos',C.Tt,16.5,'start','font-weight="650"')+rect(x-10,272,214,42,C.Ss,'none',0,11)+texto(x+2,298,'3 cuadrados',C.St,16.5,'start','font-weight="650"')+mat(232,356,ARB[fr].s,{t:23,color:C.Pt});
  }
  return [lamina('',c,{w:660,h:370,desc:cual(n)?'Un poliedro con seis pentágonos y tres cuadrados':'Un pentágono con las cinco maneras de poner paréntesis a cuatro letras'})];
 },
 lee({n,w}){return cual(n)?'Cada pentágono es el de cuatro letras visto en otro lugar. Cada cuadrado dice que dos cambios que no se estorban se pueden hacer en cualquier orden. <b>Con esas dos clases de cara queda cerrado.</b>':cual(w)?'Por el camino largo se mueve un par de paréntesis a la vez, en tres pasos.':'Por el camino corto bastan dos pasos. <b>El pentágono dice que llegar por un lado o por el otro es la misma flecha.</b>'},
 meta:({n,w})=>cual(n)===0&&cual(w)===1
});
