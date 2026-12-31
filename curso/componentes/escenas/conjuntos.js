// Capítulos 7 y 8. Funciones, y mundos hechos de conjuntos con estructura.
import {C,lamina,texto,fuerte,romana,mat,rect,punto,linea,trazo,ovalo,op,fase,pulso,mezcla,punto2,cual,entre,barra,elige,veces,junta,n2,rotulo,cifra,juicio,uno,si,no,sobre,v,ejes,lista} from '../dibujo.js';
import {va,obj,via,bolsa,elem,hilo,cuadros,persona} from '../flechas.js';
import {escena} from '../guion.js';
import {bolita} from './comun.js';

// ---------- 7.1 Qué es una función ----------
const NINOS=['Sol','Luna','Beto','Caro'],SABOR=['mango','limón','fresa'],TS=['P','S','Z'];
const F0=[1,0,0, 0,0,0, 1,1,0, 0,0,1],elec=(m,i)=>[0,1,2].filter(j=>m[3*i+j]>.5);
const paleta=(x,y,T,o=1)=>op(o,rect(x-3.5,y+13,7,20,C.Ps,C.Pt,1.4,3)+rect(x-13,y-24,26,40,C[T],C[T+'t'],1.8,12)+linea([[x-5,y-14],[x-5,y+6]],C.sobre,2.6,'none','opacity=".6"'));
export const paletas=escena({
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
 meta:({m})=>{const cu=[0,1,2,3].map(i=>elec(m,i));return cu.every(q=>q.length===1)&&!cu.some(q=>q[0]===2)&&new Set(cu.map(q=>q[0])).size===2}
});

// ---------- 7.2 Inyectiva, suprayectiva, biyectiva ----------
const OPC=['1','2','3','4'];
export const tipos=escena({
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
 meta:({n,a,b,c})=>{const N=Math.round(n),I=[a,b,c].map(w=>Math.min(cual(w),N-1)),g=veces(N,j=>I.filter(q=>q===j).length);return g.every(Boolean)&&!g.every(q=>q<2)}
});

// ---------- 7.3 La función que cierra el triángulo ----------
const FF=[0,0,1,3],HH=[[0,0,1,0],[0,1,1,0]],CC=['sol','luna'];
export const cierra=escena({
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
export const homomorfismo=escena({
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
export const monotona=escena({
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
 meta:({a,b,c})=>{const I=[a,b,c].map(cual);return I[0]<=I[2]&&I[1]<=I[2]&&new Set(I).size===3}
});

// ---------- 8.3 Continuidad ----------
const fc=(x,s)=>x<.5?.12+.5*x:.12+.5*x+s;
export const continua=escena({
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
 meta:({s,c,r})=>{const lo=c-r,hi=c+r;return s>.001&&.37+s>lo+1e-9&&.37+s<hi-1e-9&&!(.37>lo+1e-9&&.37<hi-1e-9)}
});

// ---------- 8.4 Matrices como redes de caminos ----------
const redes=S=>{const p=Math.round(S.p),q=Math.round(S.q);return [[[1,p],[2,1],[0,1]],[[1,q,1],[0,1,2]]]};
export const matrices=escena({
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
