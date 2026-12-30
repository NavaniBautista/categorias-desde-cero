// Capítulo 4. La definición: datos, estructura y propiedades.
import {C,lamina,texto,fuerte,mat,rect,punto,linea,op,fase,pulso,mezcla,punto2,cual,entre,barra,elige,veces,junta,n2,rotulo,cifra,juicio,uno,si,no,ficha,sobre,v} from '../dibujo.js';
import {va,vuelve,obj,via,enGrados} from '../flechas.js';
import {escena} from '../guion.js';

// ---------- 4.1 Objetos y flechas ----------
const OB=['a','b','c','d'],LUG=[[96,110],[330,84],[384,262],[130,276]];
// [de, a, nombre, panza, ángulo si es lazo]
const FLE=[[0,1,'f',26],[0,1,'g',-6],[0,1,'h',-38],[1,2,'k',-14],[2,1,'r',-24],[2,3,'s',0],[0,3,'t',18],[3,3,'u',0,225],[2,0,'v',12]];
const entreDos=(i,j)=>FLE.filter(f=>f[0]===i&&f[1]===j);
export const datos=escena({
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
export const estructura=escena({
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
export const propiedades=escena({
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
export const detective=escena({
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
export const conmuta=escena({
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
