// Capítulos 15 y 16. Yoneda y las dimensiones que siguen.
import {C,lamina,texto,fuerte,romana,mat,rect,punto,linea,trazo,op,fase,pulso,mezcla,punto2,cual,entre,barra,elige,veces,junta,n2,rotulo,cifra,juicio,uno,si,no,sobre,v,lista,suave,camino,tramo,estrella,corazonDe} from '../dibujo.js';
import {va,vuelve,obj,via,doble,enGrados,ronda} from '../flechas.js';
import {escena} from '../guion.js';
import {bolita,divisores,mcd} from './comun.js';

// La estrella pasa por una lista de lugares y descansa un poco en cada uno.
const paseo=(ps,e)=>{const i=Math.min(ps.length-2,Math.floor(e));return punto2(ps[i],ps[i+1],fase(e-i,.35,1))};

// ---------- 15.1 Lo que se ve desde cada objeto ----------
const OY=['a','b','c','d'],PY=[[60,232],[164,96],[284,232],[388,96]],SITIO=[266,314];
// 𝒞(fila, columna), con los nombres de todas las flechas. El tono de cada letra es el de su flecha.
const HOM=[[['1'],['f'],['gf','hf'],['kgf','khf']],[[],['1'],['g','h'],['kg','kh']],[[],[],['1'],['k']],[[],[],[],['1']]];
const TONO={f:'X',g:'Y',h:'H',k:'X'},nombra=q=>[...q].map(l=>`[${TONO[l]}:${l}]`).join('');
export const miradas=escena({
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
export const encaje=escena({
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
export const lema=escena({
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
export const signos=escena({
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
export const codigo=escena({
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
export const globo=escena({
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
export const cuerdas=escena({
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
export const reloj=escena({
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
export const asociaedro=escena({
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
