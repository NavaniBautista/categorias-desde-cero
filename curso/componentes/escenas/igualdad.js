// Capítulo 3. Reglas claras: medir, cuantificar y decir que dos cosas son iguales para algo.
import {C,lamina,texto,fuerte,romana,mat,rect,punto,linea,trazo,op,fase,pulso,mezcla,punto2,cual,entre,barra,elige,veces,junta,n2,rotulo,cifra,juicio,camino,sobre,tramo} from '../dibujo.js';
import {va,vuelve,enGrados,ronda,cuadros,persona,porCamino} from '../flechas.js';
import {escena} from '../guion.js';
import {corazon,mod} from './comun.js';

// ---------- 3.1 Dos maneras de medir ----------
const A=[1,1],B=[7,4],taxi=(p,q)=>Math.abs(p[0]-q[0])+Math.abs(p[1]-q[1]),ave=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
const cuadra=(x,y)=>[44+x*42,292-y*42];
// Un camino por calles que dobla en la columna q.
const calles=(p,q,k)=>{const m=mezcla(p[0],q[0],k);return [p,[m,p[1]],[m,q[1]],q].map(v=>cuadra(...v))};
export const distancias=escena({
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
 meta:({cx,cy})=>{const D=[Math.round(cx),Math.round(cy)];return taxi(A,D)+taxi(D,B)===taxi(A,B)&&ave(A,D)+ave(D,B)-ave(A,B)>.01}
});

// ---------- 3.2 Para todo y existe ----------
const QUIEN=['Sol','Luna','Beto','Caro'],PAN=['concha','oreja','cuerno','dona'];
const M0=[1,0,1,0, 0,0,0,0, 0,1,1,0, 0,0,1,1],fila=(m,i)=>[0,1,2,3].map(j=>m[4*i+j]>.5),col=(m,j)=>[0,1,2,3].map(i=>m[4*i+j]>.5);
const frases=m=>[[0,1,2,3].every(i=>fila(m,i).some(Boolean)),[0,1,2,3].some(j=>col(m,j).every(Boolean)),[0,1,2,3].some(i=>fila(m,i).every(Boolean))];
const FRASE=['A cada quien le gusta algún pan','Hay un pan que les gusta a todos','Hay alguien a quien le gustan todos'],SIMB=['∀x\u00a0∃y\u00a0\u00a0(x→y)','∃y\u00a0∀x\u00a0\u00a0(x→y)','∃x\u00a0∀y\u00a0\u00a0(x→y)'];
export const cuantores=escena({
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
 meta:({m})=>{const F=frases(m);return F[0]&&!F[1]&&F[2]}
});

// ---------- 3.3 Relaciones de equivalencia ----------
const E0=[1,1,0,0, 0,1,0,0, 0,0,0,1, 0,0,1,0],LETRAS=['a','b','c','d'],POS=[[92,96],[92,236],[236,96],[236,236]];
const R=(r,i,j)=>r[4*i+j]>.5,todos=f=>[0,1,2,3].every(f);
export const props=r=>[todos(i=>R(r,i,i)),todos(i=>todos(j=>!R(r,i,j)||R(r,j,i))),todos(i=>todos(j=>todos(k=>!(R(r,i,j)&&R(r,j,k))||R(r,i,k))))];
const clases=r=>{const v=[];for(let i=0;i<4;i++){const k=v.findIndex(c=>R(r,c[0],i));k<0?v.push([i]):v[k].push(i)}return v};
export const equivalencia=escena({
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
 meta:({r})=>props(r).every(Boolean)&&clases(r).length===2
});

// ---------- 3.4 Enrollar la recta ----------
const CLASE=['X','P','S','T','Y','Q','H','N','V','O','M','Z'];
export const enrolla=escena({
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
