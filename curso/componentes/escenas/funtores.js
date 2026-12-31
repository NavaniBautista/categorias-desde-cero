// Capítulos 13 y 14. Funtores y transformaciones naturales.
import {C,lamina,texto,fuerte,romana,mat,rect,punto,linea,trazo,op,fase,pulso,mezcla,punto2,cual,entre,barra,elige,veces,junta,n2,rotulo,cifra,juicio,uno,si,no,sobre,v,lista,suave,curva,tramo} from '../dibujo.js';
import {va,vuelve,obj,via,bolsa,hilo,doble,enGrados} from '../flechas.js';
import {escena} from '../guion.js';
import {bolita,reticula,pintaReticula,mcd,divisores} from './comun.js';

// ---------- 13.1 Un funtor ----------
const PD=[[372,262],[496,204],[576,92],[392,100],[606,268]],AD=[[0,1],[1,2],[0,3],[3,2],[1,4]],NUM5=['1','2','3','4','5'];
const llegaD=(a,b)=>a===b||AD.some(([p,q])=>p===a&&llegaD(q,b));
const PCX=[[66,250],[132,120],[198,250]];
export const funtor=escena({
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
export const libre=escena({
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
export const alreves=escena({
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
export const plenofiel=escena({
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
export const esqueleto=escena({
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
export const natural=escena({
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
export const prisma=escena({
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
export const intercambio=escena({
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
export const conos=escena({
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
