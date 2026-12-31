// Capítulos 11 y 12. Productos, coproductos, productos fibrados y sumas amalgamadas.
import {C,lamina,texto,fuerte,romana,mat,rect,punto,linea,trazo,op,fase,pulso,mezcla,punto2,cual,entre,barra,elige,veces,junta,n2,rotulo,cifra,juicio,uno,si,no,sobre,v,lista,camino} from '../dibujo.js';
import {va,vuelve,obj,via,bolsa,hilo,enGrados,ronda,esquina,persona,porCamino} from '../flechas.js';
import {escena} from '../guion.js';
import {bolita,reticula,pintaReticula,mcd,mcm,divisores} from './comun.js';

// ---------- 11.1 La comida corrida ----------
const AGUA=['jamaica','horchata','limón'],GUISO=['mole','rajas','tinga','nopal'],TA=['Z','N','S'],TG=['T','P','Q','S'];
const cx=i=>318+i*92,cy=j=>74+j*52;
// Una banderita marca la casilla del reto. La estrella se guarda para el lugar vacío del capítulo 15.
const bandera=(x,y,color,o=1)=>op(o,linea([[x,y+13],[x,y-12]],C.tinta,2.4)+linea([[x,y-12],[x+17,y-6],[x,y]],color,1.4,color));
export const comida=escena({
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
export const forzada=escena({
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
export const mcdmcm=escena({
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
export const juntar=escena({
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
export const espacios=escena({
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
 meta:({A,B})=>A[1]>.5&&B[1]>.5
});

// ---------- 12.1 Producto fibrado ----------
const TCO=['X','S','Q'],NCO=['azul','verde','naranja'];
const playera=(x,y,T)=>linea([[x-9,y-15],[x-24,y-7],[x-18,y+4],[x-12,y+1],[x-12,y+17],[x+12,y+17],[x+12,y+1],[x+18,y+4],[x+24,y-7],[x+9,y-15],[x,y-10]],C[T+'t'],1.8,C[T]),pantalon=(x,y,T)=>linea([[x-12,y-17],[x+12,y-17],[x+14,y+17],[x+3,y+17],[x,y-4],[x-3,y+17],[x-14,y+17]],C[T+'t'],1.8,C[T]);
export const fibrado=escena({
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
export const lente=escena({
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
export const pegar=escena({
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
 meta:({w,k,u})=>cual(w)===1&&cual(k)===2&&u>.98
});
const suaveU=u=>u<=0?0:u>=1?1:u*u*(3-2*u);
