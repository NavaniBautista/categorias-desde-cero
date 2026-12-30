// Capítulo 1. Quitar detalles, ver patrones y cambiar de mundo.
import {C,lamina,texto,fuerte,romana,mat,rect,punto,linea,trazo,op,fase,pulso,mezcla,punto2,cual,entre,barra,elige,camino,valor,veces,junta,si,no,ficha,sobre,n2,rotulo} from '../dibujo.js';
import {enGrados,cuadros,va,porCamino} from '../flechas.js';
import {escena} from '../guion.js';
import {mod} from './comun.js';

// ---------- 1.1 Un mapa que olvida ----------
const EST={A1:[[58,240],[60,176]],A2:[[120,206],[124,176]],T1:[[198,196],[190,176]],A3:[[262,146],[270,176]],T2:[[338,158],[350,176]],A4:[[420,192],[425,176]],A5:[[500,134],[500,176]],
 B1:[[150,66],[190,66]],B2:[[214,116],[190,120]],B3:[[172,262],[190,236]],T3:[[320,286],[350,286]],B5:[[482,268],[500,286]],C1:[[374,62],[350,66]],C2:[[318,106],[350,120]],C3:[[396,226],[350,232]]};
const LINEAS=[['X',['A1','A2','T1','A3','T2','A4','A5']],['Z',['B1','B2','T1','B3','T3','B5']],['S',['C1','C2','T2','C3','T3']]];
const RUTA=['A1','A2','T1','B3','T3','B5'],METROS=[650,820,700,1500,1600],FIJAS=new Set(['A1','A5','B1','B5','C1','T1','T2','T3']);
const PREG=['¿Cuántos metros son?','¿Cuántas estaciones faltan?','¿Dónde transbordo?'],HACEN=[2,1,0],RESP=['5 270 metros','5 estaciones','una vez, donde se cruzan la azul y la roja'];
const NIVEL=['Transbordos','Estaciones','Distancias','Fotografía'],SOBRA=['','las estaciones de paso','las distancias','las calles y los parques'];
export const mapa=escena({
 tam:[560,340],
 controles:[elige('q','Pregunta',PREG,'P'),barra('d','Detalle',0,3,1,'X',v=>NIVEL[Math.round(v)])],
 inicio:{d:3,q:[0,1,0],fin:0},libre:{fin:0},ajuste:{d:3,q:[0,1,0],fin:0},
 pasos:[{ms:900,a:{d:3}},{ms:1700,a:{d:2,q:[1,0,0]}},{ms:1900,a:{d:1,q:[0,1,0]}},{ms:1700,a:{d:0,q:[0,0,1]}},{ms:1500,a:{fin:1}}],
 dibuja({d,q,fin}){
  const s=fase(d,2,3),g=1-fase(d,1,2),paso=fase(d,0,1),dist=fase(d,1.4,2),P=k=>punto2(EST[k][0],EST[k][1],g);
  let c=op(s,rect(20,40,520,282,C.niebla,'none',0,12)
   +junta(9,i=>{const a=[24+i*62,42],b=[4+i*70,320],x=entre(b[0],24,536);return linea([a,punto2(a,b,b[0]===a[0]?1:(x-a[0])/(b[0]-a[0]))],C.caja,7)})+junta(6,i=>linea([[22,66+i*50],[538,52+i*50]],C.caja,7))
   +trazo('M352 206q52-26 92 6t34 62q-44 26-92 2t-34-70z','none',0,C.Ss)+trazo('M44 92q34-34 76-14t22 62q-30 30-72 12t-26-60z','none',0,C.Xs)
   +texto(424,250,'parque',C.St,14,'middle',`stroke="${C.Ss}" stroke-width="4" paint-order="stroke"`)+texto(92,118,'lago',C.Xt,14,'middle',`stroke="${C.Xs}" stroke-width="4" paint-order="stroke"`));
  const traza=ks=>camino(ks.map(P),10+14*g);
  // La ruta de la casa a la escuela
  c+=op(1-fin*.8,linea(traza(RUTA).ps,C.P,17,'none','opacity=".5"')+LINEAS.map(([T,ks])=>linea(traza(ks).ps,C.lamina,10)+linea(traza(ks).ps,C[T],6)).join(''));
  const vistas=new Set(),queda=new Set(['A1','T1','T3','B5']);
  for(const [T,ks] of LINEAS)for(const k of ks){if(vistas.has(k))continue;vistas.add(k);const [x,y]=P(k),t=k[0]==='T',o=(FIJAS.has(k)?1:paso)*(queda.has(k)?1:1-fin*.85);c+=op(o,punto(x,y,t?10:6.5,C.caja,t?C.tinta:C[T],t?3:2.6))}
  c+=op(dist,METROS.map((m,i)=>{const a=P(RUTA[i]),b=P(RUTA[i+1]),x=(a[0]+b[0])/2,y=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),l=i===2||i===1?1:-1;return rotulo(x+dy/L*(i===2?32:i===1?8:24)*l,y-dx/L*(i===1?20:22)*l+5,m+' m',C.Pt,15)}).join(''));
  const A=P('A1'),B=P('B5');
  c+=rotulo(A[0],A[1]+28,'casa',C.tinta,16)+rotulo(B[0]+2,B[1]+(g>.5?30:29),'escuela',C.tinta,16);
  c+=op(fin,['A1','T1','T3','B5'].map((k,i,v)=>i?porCamino(traza([[v[i-1]],[k]].flat()).ps.length?recortado(P(v[i-1]),P(k)):[],{T:'X',g:4}):'').join(''));
  return [lamina('',c,{desc:'Plano del metro con tres líneas y una ruta de la casa a la escuela'})];
 },
 lee({q,d}){const k=cual(q),n=Math.round(d),m=HACEN[k];return n<m?`Con este mapa <b>ya no se puede</b> contestar. Le falta ${['las estaciones de paso','las distancias'][m-1]}.`:n===m?`<b>Justo lo necesario.</b> La respuesta es ${RESP[k]}.`:`Se puede contestar: ${RESP[k]}. Pero todavía sobran ${veces(n-m,i=>SOBRA[n-i]).join(' y ')}.`},
 meta:({q,d})=>Math.round(d)===HACEN[cual(q)]
});
const recortado=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=16/L;return [punto2(a,b,u),punto2(a,b,1-u)]};

// ---------- 1.2 El mismo patrón ----------
const TC=['N','X','S','P'];
// Un cuadrado o un rectángulo con una esquina marcada, ya movido.
function pieza(x,y,tipo,k,l=26){
 const w=tipo?l*1.15:l,h=tipo?l*.72:l,[sx,sy,g]=tipo?[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0]][k]:[1,1,90*k];
 return `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${g}) scale(${sx} ${sy})">${rect(-w/2,-h/2,w,h,C.caja,C.tinta,1.8,3)}${trazo(`M${-w/2} ${-h/2}h${l*.5}l${-l*.5} ${l*.42}z`,'none',0,C.T)}</g>`;
}
// Con qué número se llama cada movimiento, según el nombre que reciba el primero.
const NOMBRA=[[0,1,2,3],[0,2,1,3],[0,3,2,1]];
const op4=(tipo,a,b)=>tipo?a^b:(a+b)%4;
export const patron=escena({
 tam:[620,330],
 controles:[elige('b','Compara el reloj con',['giros de un cuadrado','volteos de un rectángulo'],'T'),elige('m','Al primer movimiento llámalo',['1','2','3'],'X')],
 inicio:{t:0,u:0,b:[1,0],m:[1,0,0],ver:0,ojo:0,ojo2:0},libre:{t:1,u:1,ver:1,ojo:0,ojo2:0},cartel:2,
 pasos:[{ms:2600,a:{t:1,ojo:1},ventana:{t:[0,.78],ojo:[.8,1]}},{ms:2600,a:{u:1,ojo:0,ojo2:1},ventana:{ojo:[0,.12],u:[0,.78],ojo2:[.8,1]}},{ms:1500,a:{ver:1,ojo2:0},ventana:{ojo2:[0,.3]}},{ms:1500,a:{m:[0,1,0]}},{ms:1700,a:{b:[0,1],m:[1,0,0]}}],
 dibuja({t,u,b,m,ver,ojo,ojo2}){
  const l=46,x0=64,y0=84,x1=372,tipo=cual(b),N=NOMBRA[cual(m)],quien=N.map((_,k)=>N.indexOf(k));
  let c=fuerte(x0+2*l,40,'Horas en un reloj de 4',C.tinta,17)+fuerte(x1+2*l,40,tipo?'Volteos de un rectángulo':'Giros de un cuadrado',C.tinta,17);
  c+=junta(4,k=>romana(x0+k*l+l/2,y0-10,String(k),C.tinta,19)+romana(x0-16,y0+k*l+l/2+6,String(k),C.tinta,19)+pieza(x1+k*l+l/2,y0-17,tipo,quien[k])+pieza(x1-23,y0+k*l+l/2,tipo,quien[k]));
  let mal=0;const cel=(X,f,T,marca)=>cuadros(X,y0,l,4,4,(i,j)=>{const o=fase(T,(i*4+j)/20,(i*4+j)/20+.2);return {o,...f(i,j,marca)}},{t:20,r:7});
  c+=cel(x0,(i,j)=>{const v=(i+j)%4;return {T:TC[v],n:String(v)}},t);
  c+=cel(x1,(i,j)=>{const v=N[op4(tipo,quien[i],quien[j])];return {T:TC[v]}},u);
  c+=op(u,junta(4,i=>junta(4,j=>pieza(x1+j*l+l/2,y0+i*l+l/2,tipo,op4(tipo,quien[i],quien[j]),21))));
  for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(N[op4(tipo,quien[i],quien[j])]!==(i+j)%4){mal++;c+=op(ver*u,rect(x1+j*l+1,y0+i*l+1,l-2,l-2,'none',C.Q,3.4,8))}
  c+=op(ver,mal?no(292,y0+2*l,17)+texto(292,y0+2*l+44,mal+' casillas',C.Qt,15)+texto(292,y0+2*l+62,'distintas',C.Qt,15):si(292,y0+2*l,17)+texto(292,y0+2*l+44,'iguales',C.St,15));
  c+=op(1-ver,romana(292,y0+2*l+9,'?',C.suave,30))+texto(x0+2*l,y0+4*l+30,'renglón más columna',C.grafito,15)+texto(x1+2*l,y0+4*l+30,'primero la columna, luego el renglón',C.grafito,15);
  // La casilla de la que habla el paso, con su renglón y su columna.
  const mira=(X,i,j,o)=>op(o,rect(X-2,y0+i*l-2,(j+1)*l+4,l+4,'none',C.tinta,2.2,9)+rect(X+j*l-2,y0-2,l+4,(i+1)*l+4,'none',C.tinta,2.2,9)+rect(X+j*l+1,y0+i*l+1,l-2,l-2,'none',C.tinta,4,8));
  c+=mira(x0,2,3,ojo)+mira(x1,2,1,ojo2);
  return [lamina('',c,{w:620,h:330,desc:'Dos tablas de cuatro por cuatro coloreadas según el resultado'})];
 },
 lee({b,m}){const k=cual(m)+1;return cual(b)?`Por más nombres que pruebes, estas tablas no coinciden. En el rectángulo, repetir un movimiento <b>siempre lo cancela</b>, y en el reloj 1 + 1 no es 0.`:k===2?`Si el giro de 90° se llama <b>2</b>, entonces 2 + 2 debería ser media vuelta, que ahora se llama 1. Pero en el reloj 2 + 2 = 0.`:`Si el giro de 90° se llama <b>${k}</b>, las dos tablas son la misma con otros nombres.`},
 meta:({b,m})=>cual(b)===0&&cual(m)===2
});

// ---------- 1.3 Sumas en otros relojes ----------
const RELOJES=[[0,'números de siempre'],[12,'reloj de 12'],[7,'días de la semana'],[2,'pares e impares'],[1,'el mundo cero']];
export const relojes=escena({
 tam:[600,340],
 controles:[barra('n','Horas del reloj',1,12,1,'N'),barra('a','Empieza en',0,12,1,'N'),barra('b','Avanza',0,12,1,'X')],
 inicio:{n:12,a:9,b:5,t:0},libre:{t:1},ajuste:{n:12,a:9,b:5,t:1},
 pasos:[{ms:2200,a:{t:1}},{ms:2600,a:{n:()=>7,a:()=>5,b:()=>9,t:u=>u}},{ms:2000,a:{n:()=>2,a:()=>1,b:()=>1,t:u=>u}},{ms:1800,a:{n:()=>1,a:()=>1,b:()=>1,t:u=>u}}],
 dibuja({n,a,b,t}){
  n=Math.max(1,Math.round(n));const A=Math.round(a),B=Math.round(b),o=[180,176],r=118,ang=k=>90-360*k/n,k0=mod(A,n),fin=mod(A+B,n);
  let c=punto(...o,r+24,C.caja,C.linea,2);
  // La espiral de la suma: cada vuelta completa se acerca un poco al centro.
  const total=B*t,ps=veces(Math.max(2,Math.ceil(total*Math.max(4,40/n))+1),i=>{const q=i/Math.max(1,Math.ceil(total*Math.max(4,40/n))),h=total*q;return enGrados(...o,r-30-13*h/n,ang(A+h))});
  if(total>.02)c+=porCamino(ps,{T:'X',g:4.6});
  c+=junta(n,k=>{const p=enGrados(...o,r,ang(k)),es=k===fin&&t>.98,sal=k===k0;return punto(...p,n>9?16:19,es?C.Ss:sal?C.Ns:C.niebla,es?C.S:sal?C.N:C.linea,es||sal?3:1.6)+mat(p[0],p[1]+6.5,String(k),{t:19,color:es?C.St:C.tinta})});
  c+=linea([o,enGrados(...o,48,ang(A+total))],C.tinta,5)+punto(...o,7,C.tinta);
  const s=A+B,x=352;
  c+=mat(x,66,`${A}+[X:${B}]=`,{t:33,ancla:'start'})+op(fase(t,.9,1),mat(x+[...`${A}+${B}=`].length*18.5+8,66,`[S:${fin}]`,{t:33,ancla:'start'}));
  c+=texto(x,104,'La misma cuenta en otros mundos',C.grafito,15,'start');
  c+=RELOJES.map(([m,nombre],i)=>{const y=136+i*36,yo=m===n,v=m?mod(s,m):s;return rect(x-10,y-22,232,31,yo?C.Ss:'none',yo?C.S:'none',1.6,8)+texto(x,y,nombre,yo?C.St:C.grafito,16,'start',yo?'font-weight="650"':'')+op(yo?fase(t,.9,1):1,fuerte(x+210,y,String(v),yo?C.St:C.tinta,18,'end'))}).join('');
  return [lamina('',c,{w:600,h:340,desc:'Un reloj de '+n+' horas y una suma que da vueltas'})];
 },
 lee({n,a,b}){n=Math.round(n);const s=a+b,v=mod(s,n),q=Math.floor(s/n);return `${a} + ${b} son ${s} pasos desde el cero. ${n===1?'Con una sola hora todo cae en el mismo lugar.':q===0?`No alcanza a dar la vuelta, así que queda en <b>${v}</b>.`:`${q===1?'Es una vuelta':'Son '+q+' vueltas'} al reloj de ${n} y sobran <b>${v}</b>.`}`},
 meta:({n,a,b})=>a===8&&b===8&&mod(16,Math.round(n))===1
});
