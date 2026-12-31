// Capítulos 9 y 10. Isomorfismos, monos y epis; objetos universales y dualidad.
import {C,lamina,texto,fuerte,romana,mat,rect,punto,linea,trazo,op,fase,pulso,mezcla,punto2,cual,entre,barra,elige,veces,junta,n2,rotulo,cifra,juicio,uno,si,no,sobre,v,lista} from '../dibujo.js';
import {va,vuelve,obj,via,bolsa,hilo,enGrados,ronda} from '../flechas.js';
import {escena} from '../guion.js';
import {bolita,reticula,pintaReticula,primos,divisores,factores,TPRIMO} from './comun.js';

// ---------- 9.1 Ida y vuelta ----------
const FI=[1,2,0],ABC=['a','b','c'],TF=['P','S','T'];
const YS=[116,190,264];
export const iso=escena({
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
export const isomundo=escena({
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
export const mono=escena({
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
export const epi=escena({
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
export const seccion=escena({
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
export const faro=escena({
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
export const unico=escena({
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
export const extremos=escena({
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
export const dual=escena({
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
