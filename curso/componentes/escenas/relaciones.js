// Capítulo 2. Relaciones dibujadas como flechas.
import {C,lamina,texto,fuerte,mat,rect,punto,linea,op,fase,pulso,mezcla,punto2,cual,entre,barra,elige,veces,junta,n2,rotulo,uno,anchoMat} from '../dibujo.js';
import {va,vuelve,persona,enGrados,porCamino} from '../flechas.js';
import {escena} from '../guion.js';
import {reticula,pintaReticula,factores,primos,divisores,TPRIMO} from './comun.js';

// ---------- 2.1 Una familia ----------
const GENTE={sol:[400,318],luna:[200,318],ines:[200,196],raul:[400,196],clara:[72,196],rosa:[528,196],elena:[134,72],tomas:[266,72],carmen:[334,72],pablo:[466,72]};
// Cada pareja con sus hijas e hijos.
const CASAS=[['elena','tomas',['clara','ines']],['carmen','pablo',['raul','rosa']],['ines','raul',['luna','sol']]];
const NOMBRE={sol:'Sol',luna:'Luna',ines:'Inés',raul:'Raúl',clara:'Clara',rosa:'Rosa',elena:'Elena',tomas:'Tomás',carmen:'Carmen',pablo:'Pablo'};
const PASO={mama:{sol:'ines',luna:'ines',ines:'elena',raul:'carmen',clara:'elena',rosa:'carmen'},papa:{sol:'raul',luna:'raul',ines:'tomas',raul:'pablo',clara:'tomas',rosa:'pablo'},hermana:{sol:'luna',luna:'sol',ines:'clara',raul:'rosa',clara:'ines'}};
const REL=['mama','papa','hermana'],DICE=['mamá','papá','hermana'];
const JUNTAS=[['abuela materna','abuelo materno','tía materna'],['abuela paterna','abuelo paterno','tía paterna'],['mamá','papá','ella misma']];
const flex=(a,b)=>{const [x,y]=GENTE[a],[X,Y]=GENTE[b];return Math.abs(y-Y)<5?(X>x?26:26):0};
export const familia=escena({
 tam:[600,370],
 controles:[elige('f','Primero',DICE,'X'),elige('g','Después',DICE,'Y')],
 inicio:{f:[1,0,0],g:[1,0,0],t:0},libre:{t:3},
 pasos:[{ms:1300,a:{t:1}},{ms:1300,a:{t:2}},{ms:1500,a:{t:3}},{ms:2600,a:{f:[0,0,1],t:u=>u<.12?3:3*(u-.12)/.88},ventana:{f:[0,.12]}},{ms:2600,a:{g:[0,0,1],t:u=>u<.12?3:3*(u-.12)/.88},ventana:{g:[0,.12]}}],
 dibuja({f,g,t}){
  let c='';const F={ra:27,rb:29};
  c+=CASAS.map(([a,b,hijos])=>{const [x,y]=GENTE[a],X=GENTE[b][0],m=(x+X)/2,q=y+63,hs=hijos.map(h=>GENTE[h]);
   return linea([[x+24,y],[X-24,y]],C.linea,2)+linea([[m,y],[m,q]],C.linea,2)+linea([[hs[0][0],hs[0][1]-29],[hs[0][0],q],[hs[1][0],q],[hs[1][0],hs[1][1]-29]],C.linea,2)}).join('');
  const on={};let arriba='',curvas='';
  f.forEach((w,i)=>{if(w<.01)return;const m=PASO[REL[i]].sol;on[m]=Math.max(on[m]||0,w*fase(t,.8,1));
   const sube=k=>GENTE[k][1]<GENTE.sol[1]-5;
   arriba+=va(GENTE.sol,GENTE[m],{...F,rb:sube(m)?47:29,T:'X',g:4,c:flex('sol',m),u:entre(t),o:w,n:`{${DICE[i]}}`,t:19,sep:i===0?30:15,lado:i===1?-1:i===0?1:-1});
   g.forEach((v,j)=>{const q=w*v;if(q<.01)return;const z=PASO[REL[j]][m];on[z]=Math.max(on[z]||0,q*fase(t,1.8,2));
    arriba+=va(GENTE[m],GENTE[z],{...F,rb:GENTE[z][1]<GENTE[m][1]-5?47:29,T:'Y',g:4,c:flex(m,z),u:entre(t-1),o:q,n:`{${DICE[j]}}`,t:19,sep:j===2?15:26,lado:1});
    curvas+=z==='sol'?vuelve(GENTE.sol,-8,{r:26,R:28,T:'I',g:4,u:entre(t-2),o:q}):va(GENTE.sol,GENTE[z],{ra:30,rb:GENTE[z][1]<200?54:32,T:'XY',g:4,c:z==='ines'||z==='raul'?-34:GENTE[z][0]>400?-26:(z==='clara'?-20:-14),guion:true,u:entre(t-2),o:q});
   })});
  const quien=Object.keys(GENTE).map(k=>{const [x,y]=GENTE[k],o=on[k]||0;return (o>.01?op(o*.9,punto(x,y-2,26,C.Ps)):'')+persona(x,y-2,{e:.92,color:k==='sol'||o>.5?C.tinta:C.suave})+rotulo(x,y+34,NOMBRE[k],C.tinta,15)}).join('');
  return [lamina('',c+curvas+quien+arriba,{w:600,h:370,desc:'Un árbol familiar con Sol, su hermana, sus papás, sus tías y sus abuelos'})];
 },
 lee({f,g}){const i=cual(f),j=cual(g),m=PASO[REL[i]].sol,z=PASO[REL[j]][m];return `La ${DICE[i]==='papá'?'flecha':'flecha'} <b>${DICE[j]} ∘ ${DICE[i]}</b> lleva de Sol a ${NOMBRE[z]}: ${DICE[j]==='papá'?'el':'la'} ${DICE[j]} ${DICE[i]==='papá'?'del papá':'de la '+DICE[i]}. ${i===2&&j===2?'Regresa a la propia Sol.':i===2?`Es la misma flecha que ${DICE[j]}, porque son hermanas.`:`En una palabra, su ${JUNTAS[i][j]}.`}`},
 meta:({f,g})=>cual(f)<2&&cual(g)===2
});

// ---------- 2.2 Simetrías de un triángulo ----------
const SIM=['nada','giro','giro doble','volteo vertical','volteo derecho','volteo izquierdo'];
// Cada simetría como permutación de los lugares 0 (arriba), 1 (derecha), 2 (izquierda): perm[i] es adónde va lo que estaba en i.
const PERM=[[0,1,2],[1,2,0],[2,0,1],[0,2,1],[2,1,0],[1,0,2]];
const comp=(g,f)=>f.map(i=>g[i]),cualPerm=p=>PERM.findIndex(q=>q.every((x,i)=>x===p[i]));
const EJE=[0,0,0,90,-30,210];
// Matriz de la simetría k avanzada una fracción u.
function matriz(k,u){
 if(k<3){const a=-120*k*u*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return [c,s,-s,c]}
 const a=EJE[k]*Math.PI/180,q=1-2*u,c=Math.cos(a),s=Math.sin(a);return [c*c+q*s*s,(1-q)*c*s,(1-q)*c*s,s*s+q*c*c];
}
const COL=['T','Q','S'];
function triangulo(x,y,r,donde,k=0,u=0,o=1,T='R'){
 // donde[i]: qué vértice está en el lugar i antes de aplicar k.
 const m=matriz(k,u),P=i=>{const g=(90-120*i)*Math.PI/180,a=Math.cos(g),b=Math.sin(g);return [x+r*(m[0]*a+m[1]*b),y-r*(m[2]*a+m[3]*b)]},ps=[0,1,2].map(P);
 return op(o,linea(ps,C.tinta,2.6,C.niebla)+(k>2&&u>0?op(fase(u,0,.15),linea([enGrados(x,y,r*1.42,EJE[k]),enGrados(x,y,-r*.8,EJE[k])],C[T+'t'],2,'none','stroke-dasharray="6 6"')):k&&u>0?porCamino(veces(25,i=>enGrados(x,y,20,90-120*k*i/24)),{T,g:2.6,u:fase(u,0,.9),cabeza:9.5}):'')+ps.map((p,i)=>punto(p[0],p[1],15,C[COL[donde[i]]],C.lamina,2.5)+fuerte(p[0],p[1]+5.5,String(donde[i]+1),C.sobre,16)).join(''));
}
const tras=(donde,k)=>{const v=[];donde.forEach((d,i)=>{v[PERM[k][i]]=d});return v};
export const simetrias=escena({
 tam:[640,320],
 controles:[elige('f','Primero f',SIM,'X'),elige('g','Después g',SIM,'Y')],
 inicio:{f:uno(1,6),g:uno(3,6),t:0},libre:{t:3},ajuste:{f:uno(1,6),g:uno(3,6),t:3},
 accion:{nombre:'Mover otra vez',clave:'t',de:0,hasta:3,ms:4200,sola:true},
 pasos:[{ms:1600,a:{t:1}},{ms:1600,a:{t:2}},{ms:1800,a:{t:3}},{ms:4200,a:{f:()=>uno(3,6),g:()=>uno(1,6),t:u=>3*u}},{ms:4200,a:{f:()=>uno(3,6),g:()=>uno(4,6),t:u=>3*u}}],
 dibuja({f,g,t}){
  const i=cual(f),j=cual(g),X=[104,320,536],y=136,r=62,uno_=[0,1,2],dos=tras(uno_,i),tres=tras(dos,j),k=cualPerm(comp(PERM[j],PERM[i]));
  const u1=fase(t,.12,.92),u2=fase(t,1.12,1.92),u3=fase(t,2.1,2.9),fl={ra:76,rb:78,g:3.6,t:23,sep:18};
  let c=triangulo(X[0],y,r,uno_,k,t>2&&t<3?u3:0)
   +va([X[0],y+20],[X[1],y+20],{...fl,T:'X',n:'f',u:u1})+triangulo(X[1],y,r,uno_,i,u1,.25+.75*fase(t,0,.2),'X')+op(u1,fuerte(X[1],y+82,SIM[i],C.Xt,16))
   +va([X[1],y+20],[X[2],y+20],{...fl,T:'Y',n:'g',u:u2})+triangulo(X[2],y,r,dos,j,u2,fase(t,1,1.2),'Y')+op(u2,fuerte(X[2],y+82,SIM[j],C.Yt,16));
  c+=va([X[0],y+40],[X[2],y+40],{T:'XY',n:'[Y:g]∘[X:f]',c:-62,ra:66,rb:88,g:3.6,t:23,u:u3,lado:-1,sep:18})+op(u3,fuerte(X[1]+58,y+131,'= '+SIM[k],C.Rt,18,'start'));
  return [lamina('',c,{w:640,h:320,desc:'Un triángulo con las esquinas numeradas se mueve dos veces'})];
 },
 lee({f,g}){const i=cual(f),j=cual(g),k=cualPerm(comp(PERM[j],PERM[i])),r=cualPerm(comp(PERM[i],PERM[j]));return `${SIM[i][0].toUpperCase()+SIM[i].slice(1)} y luego ${SIM[j]} es lo mismo que <b>${SIM[k]}</b>. ${k===r?'En el otro orden sale igual.':`En el otro orden sale ${SIM[r]}.`}`},
 meta:({f,g})=>{const i=cual(f),j=cual(g);return i>2&&j>2&&i!==j&&cualPerm(comp(PERM[j],PERM[i]))<3}
});

// ---------- 2.3 Divisores ----------
const forma=n=>{const e=primos(n).map(x=>x[1]).sort((a,b)=>b-a);return e.length===1?(e[0]===1?'un solo escalón':`una torre de ${e[0]+1} pisos`):e.length===2?(e[0]===1?'un cuadrado':`una cuadrícula de ${e[0]+1} por ${e[1]+1}`):e[0]===1?'un cubo':`una caja de ${e.map(x=>x+1).join(' por ')}`};
const cubo=n=>{const p=primos(n);return p.length===3&&p.every(x=>x[1]===1)};
export const divisoresDe=escena({
 tam:[560,360],
 controles:[barra('n','Número',2,72,1,'N')],
 inicio:{n:12,t:0,k:0},libre:{t:1,k:0},ajuste:{n:12,t:1,k:0},
 pasos:[{ms:2200,a:{t:1}},{ms:1300,a:{k:1}},{ms:2200,a:{n:()=>8,k:()=>0,t:u=>u}},{ms:2600,a:{n:()=>30,t:u=>u}},{ms:2800,a:{n:()=>60,t:u=>u}}],
 dibuja({n,t,k}){
  n=Math.round(n);const R=reticula(n,[150,56,260,250],{lmax:100}),chico=R.nodos.length>9,r=chico?15.5:18;
  const a=R.nodos[0].p,z=R.nodos.at(-1).p;
  let c=pintaReticula(R,{t,r,g:chico?2.2:2.8,tam:chico?15.5:18});
  c+=va(a,z,{T:'XY',guion:true,c:n===12?-86:-40,ra:r+5,rb:r+6,u:k,g:3});
  c+=op(fase(t,.6,1),R.primos.map(([p],i)=>{const y=88+i*30;return linea([[34,y],[62,y]],C[TPRIMO(p)],4)+texto(72,y+5.5,'por '+p,C[TPRIMO(p)+'t'],17,'start','font-weight="600"')}).join(''));
  return [lamina('',texto(24,40,`Divisores de ${n}`,C.tinta,19,'start','font-weight="650"')+c,{w:560,h:360,desc:'Los divisores de '+n+' unidos por flechas'})];
 },
 lee({n}){n=Math.round(n);const d=divisores(n).length;return `${n}${primos(n).length===1&&primos(n)[0][1]===1?' es primo':' = '+factores(n)}. Tiene ${d} divisores y el dibujo es <b>${forma(n)}</b>.`},
 meta:({n})=>{n=Math.round(n);return n!==30&&cubo(n)}
});

// ---------- 2.4 Cuadriláteros ----------
const TIPO=['cuadrado','rectángulo','rombo','paralelogramo','cuadrilátero'],LUG=[[440,300],[362,216],[518,216],[440,132],[440,48]],FL=[[0,1],[0,2],[1,3],[2,3],[3,4]];
const tipoDe=({al,p,k})=>k<.999?4:al>89.9?(p<1.001?0:1):p<1.001?2:3;
const TAMBIEN=[[0,1,2,3,4],[1,3,4],[2,3,4],[3,4],[4]];
export const cuadrilateros=escena({
 tam:[610,340],
 controles:[barra('al','Ángulo',60,90,5,'P',v=>cifraG(v)),barra('p','Largo entre ancho',1,1.8,.1,'P'),barra('k','Lado de arriba',.5,1,.1,'P',v=>Math.round(v*100)+' %')],
 inicio:{al:70,p:1.5,k:.7},ajuste:{al:70,p:1.5,k:.7},
 pasos:[{ms:900,a:{k:.7}},{ms:1500,a:{k:1}},{ms:1500,a:{al:90}},{ms:1700,a:{al:65,p:1}},{ms:1600,a:{al:90}}],
 dibuja(S){
  const {al,p,k}=S,tipo=tipoDe(S),w=116*p,h=116,a=al*Math.PI/180,ps=[[0,0],[w,0],[w-(1-k)*w*.35+Math.cos(a)*h,-Math.sin(a)*h*(1-(1-k)*.62)],[Math.cos(a)*h+(1-k)*w*.65,-Math.sin(a)*h]],cx=ps.reduce((s,q)=>s+q[0],0)/4,cy=ps.reduce((s,q)=>s+q[1],0)/4,P=ps.map(q=>[150+q[0]-cx,176+q[1]-cy]);
  const es=new Set(TAMBIEN[tipo]);
  let c=linea(P,C.P,4,C.Ps);
  // Señales de lo que comparte la figura: lados paralelos, iguales y ángulos rectos.
  const medio=(i,j)=>punto2(P[i],P[j],.5),dirs=(i,j)=>{const d=[P[j][0]-P[i][0],P[j][1]-P[i][1]],L=Math.hypot(...d);return [d[0]/L,d[1]/L]};
  const raya=(i,j,n)=>{const m=medio(i,j),d=dirs(i,j);return veces(n,q=>{const s=(q-(n-1)/2)*6,x=m[0]+d[0]*s,y=m[1]+d[1]*s;return linea([[x-d[1]*8,y+d[0]*8],[x+d[1]*8,y-d[0]*8]],C.grafito,2.6)}).join('')};
  if(tipo===0||tipo===2)c+=raya(0,1,1)+raya(1,2,1)+raya(2,3,1)+raya(3,0,1);else if(k>.999)c+=raya(0,1,2)+raya(2,3,2)+raya(1,2,1)+raya(3,0,1);
  if(tipo<2)c+=P.map((q,i)=>{const u=dirs(i,(i+1)%4),v=dirs(i,(i+3)%4),s=15;return linea([[q[0]+u[0]*s,q[1]+u[1]*s],[q[0]+(u[0]+v[0])*s,q[1]+(u[1]+v[1])*s],[q[0]+v[0]*s,q[1]+v[1]*s]],C.grafito,2.4)}).join('');
  c+=fuerte(150,306,TIPO[tipo],C.Pt,20);
  c+=FL.map(([i,j])=>{const on=es.has(i)&&es.has(j);return va(LUG[i],LUG[j],{T:on?'X':'N',g:on?3.6:2.2,ra:24,rb:24,o:on?1:.5})}).join('');
  c+=TIPO.map((n,i)=>{const on=es.has(i),q=i===tipo,w=n.length*8.6+22;return rect(LUG[i][0]-w/2,LUG[i][1]-16,w,32,q?C.Ps:on?C.Xs:C.caja,q?C.P:on?C.X:C.linea,q?2.6:1.6,16)+texto(LUG[i][0],LUG[i][1]+5.5,n,q?C.Pt:on?C.Xt:C.suave,16,'middle',on?'font-weight="620"':'')}).join('');
  return [lamina('',c,{w:610,h:340,desc:'Un cuadrilátero que cambia de forma y el diagrama de sus tipos'})];
 },
 lee(S){const t=tipoDe(S);return `Es un <b>${TIPO[t]}</b>${TAMBIEN[t].length>1?`, y siguiendo flechas también es ${TAMBIEN[t].slice(1).map(i=>TIPO[i]).join(', ').replace(/, ([^,]*)$/,' y $1')}`:'. No tiene lados paralelos por parejas, así que de ahí no sale ninguna flecha'}.`},
 meta:S=>tipoDe(S)===0
});
const cifraG=v=>Math.round(v)+'°';
