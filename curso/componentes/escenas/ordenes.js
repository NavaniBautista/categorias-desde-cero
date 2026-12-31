// Capítulos 5 y 6. Órdenes, monoides, grupos y caminos.
import {C,lamina,texto,fuerte,romana,mat,rect,punto,linea,trazo,op,fase,pulso,mezcla,punto2,cual,entre,barra,elige,veces,junta,n2,rotulo,cifra,juicio,uno,si,no,sobre,v,anchoMat,suave,lista,tono,medido} from '../dibujo.js';
import {va,vuelve,obj,via,enGrados,ronda,porCamino,cuadros,dosTonos} from '../flechas.js';
import {escena} from '../guion.js';
import {mcd,mod,reticula,pintaReticula,bolita} from './comun.js';

// ---------- 5.1 Categorías disfrazadas ----------
const CASO=[['Simetrías del triángulo',['un objeto, el triángulo','seis, una por movimiento','no hacer nada','un movimiento y luego otro'],'Hay un solo objeto'],['Una relación de equivalencia',['cinco puntos','trece, x → y si x ~ y','x ~ x, por ser reflexiva','por ser transitiva'],'Toda flecha tiene regreso'],['Divisores de 6',['1, 2, 3 y 6','nueve, a → b si a divide a b','n divide a n','de a | b y b | c sale a | c'],'A lo más una flecha']];
const FILAS=['Objetos','Flechas','Identidades','Compuestas'];
export const disfraces=escena({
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
export const enFila=escena({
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
export const tamales=escena({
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
export const palabras=escena({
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
export const estrella=escena({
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
export const caminos=escena({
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
