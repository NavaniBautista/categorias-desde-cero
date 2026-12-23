// La tabla: dieciséis cartas, una por capítulo, como en la lotería. Cada dibujo es una función de t entre 0 y 1.
// Los dibujos, los nombres y los versos son originales del curso.
import {C,conPaleta,mat,punto,rect,linea,trazo,ovalo,op,fase,pulso,mezcla,romana,fuerte,sobre,tramo,veces,junta,entre,n2,punta,curva,sale} from './dibujo.js';
import {va,vuelve,via,viaLazo,enGrados,ronda,doble,persona,esquina} from './flechas.js';

const W=104,H=128;
const bola=(p,r=6.5,f='#1f1838')=>punto(p[0],p[1],r,f,'#fff',2);
const paso=(P,u,T='P',r=5.5)=>{if(u<=0||u>=1)return '';const [x,y]=sobre(P,u);return punto(x,y,r+3,'#fff')+punto(x,y,r,C[T])};
const F={ra:11,rb:12,g:4,cabeza:15};
export const CARTAS=[
 {nombre:'El mapa',verso:'Perdió calles y banquetas, y así supo por dónde vas.',fondo:'#8fd6f7',arte(t){
  const A=[[10,28],[38,28],[62,52],[94,52]],B=[[24,112],[24,76],[62,52],[62,14]],D=[[10,98],[50,98],[82,72],[94,20]],P=[A,B,D].map(p=>p.map(q=>[q[0],q[1]]));
  const trozo=(p,c)=>linea(p,'#fff',10)+linea(p,c,6);
  const ruta={ps:[...A.slice(0,3),B[3]],l:[0,28,62,100],largo:100};
  return trozo(P[0],C.X)+trozo(P[1],C.Y)+trozo(P[2],C.S)+[[10,28],[38,28],[94,52],[24,112],[24,76],[62,14],[10,98],[50,98],[94,20]].map(q=>punto(q[0],q[1],4.6,'#fff','#1f1838',2)).join('')+punto(62,52,8,'#fff','#1f1838',2.6)+paso(ruta,t,'P',6.5)}},
 {nombre:'La familia',verso:'La mamá de tu mamá: dos flechas, y una ya está.',fondo:'#ffd84d',pose:1,arte(t){
  const a=[24,102],b=[24,44],c=[84,44];
  return va(a,b,{...F,T:'X',ra:20,rb:22})+va(b,c,{...F,T:'Y',ra:17,rb:18})+va(a,c,{...F,T:'R',ra:21,rb:21,guion:true,u:fase(t,.45,.95)})+[a,b,c].map((p,i)=>persona(p[0],p[1]+1,{e:.8,color:['#1f1838','#7a2ff2','#b8005f'][i]})).join('')}},
 {nombre:'El reloj',verso:'Da la vuelta y vuelve a empezar: trece y una dan igual.',fondo:'#8be3b4',arte(t){
  const o=[52,64],k=7,g=90-360*mezcla(0,8,t)/k,m=enGrados(...o,27,g);
  return punto(...o,44,'#fff','#1f1838',4)+ronda(k,...o,34).map((p,i)=>punto(p[0],p[1],5.4,i===1?C.Y:C.N)).join('')+linea([o,m],'#1f1838',5)+punto(...o,6,'#1f1838')}},
 {nombre:'La flecha',verso:'Si una llega adonde otra sale, las dos juntas hacen una.',fondo:'#ffb98a',pose:1,arte(t){
  const a=[18,96],b=[52,30],c=[86,96];
  return va(a,b,{...F,T:'X',u:fase(t,0,.35)||.001,tenue:.35})+va(b,c,{...F,T:'Y',u:fase(t,.3,.65)||.001,tenue:.35})+va(a,c,{...F,T:'R',u:fase(t,.6,1)||.001,tenue:.35})+[a,b,c].map(p=>bola(p,8)).join('')}},
 {nombre:'La escalera',verso:'Se sube y nunca se baja; quien brinca un escalón también llega.',fondo:'#c8b2ff',arte(t){
  const p=[[52,112],[24,78],[80,78],[24,44],[80,44],[52,14]],e=[[0,1],[0,2],[1,3],[2,4],[1,4],[3,5],[4,5]],q=[0,1,4,5],k=Math.min(2,Math.floor(t*3)),u=t*3-k;
  return e.map(([i,j])=>va(p[i],p[j],{...F,g:3.4,cabeza:12,T:'S',ra:9,rb:10})).join('')+p.map(x=>bola(x,7)).join('')+(t>0&&t<1?paso({ps:[p[q[k]],p[q[k+1]]],l:[0,1],largo:1},Math.max(.001,u),'P',6.5):'')}},
 {nombre:'El lazo',verso:'Sale de su casa y en su casa acaba.',fondo:'#ffb0d4',arte(t){
  const p=[52,68],k=Math.min(2,Math.floor(t*3)),L=[90,215,325],u=t*3-k;
  return L.map((g,i)=>vuelve(p,g,{r:21,R:13,g:4,cabeza:14,T:'XYR'[i]})).join('')+bola(p,10)+(t>0&&t<1?paso(viaLazo(p,L[k],{r:21,R:13}),Math.max(.001,u),'P',6):'')}},
 {nombre:'El costal',verso:'Cada quien apunta a uno, y nadie se queda sin apuntar.',fondo:'#7fe0ea',pose:1,arte(t){
  const a=[30,64,98].map(y=>[28,y]),b=[36,64,92].map(y=>[78,y]),f=[1,0,1];
  return ovalo(28,64,20,54,'#fff','#1f1838',3)+ovalo(78,64,20,48,'#fff','#1f1838',3)+a.map((p,i)=>va(p,b[f[i]],{T:'X',ra:8,rb:9,g:3.4,cabeza:12,u:fase(t,.05+i*.25,.45+i*.25)||.001,tenue:.4})).join('')+a.map(p=>bola(p,6,C.X)).join('')+b.map(p=>bola(p,6,C.Y)).join('')}},
 {nombre:'El mundo',verso:'Adentro caben todos los grupos, y nadie se pierde de vista.',fondo:'#d3e56a',arte(t){
  const o=[52,64],p=ronda(5,...o,27,90-72*t);
  return punto(...o,46,'#fff','#1f1838',4)+trazo('M12 42Q52 58 92 42M12 86Q52 70 92 86',C.linea,2.5)+veces(5,i=>va(p[i],p[(i+2)%5],{T:'Z',ra:9,rb:10,g:3,cabeza:10})).join('')+p.map((q,i)=>bola(q,7,[C.X,C.Y,C.S,C.T,C.R][i])).join('')}},
 {nombre:'El espejo',verso:'Fui, volví, y todo quedó como estaba.',fondo:'#ffd84d',arte(t){
  const a=[20,64],b=[84,64],F2={ra:13,rb:14,g:4,cabeza:15,c:20};
  return linea([[52,14],[52,114]],'#fff',5,'none','stroke-dasharray="9 8"')+va(a,b,{...F2,T:'X'})+va(b,a,{...F2,T:'Y'})+bola(a,10)+bola(b,10)+(t<.5?paso(via(a,b,F2),t*2,'P',6):paso(via(b,a,F2),t*2-1,'P',6))}},
 {nombre:'El faro',verso:'Todos lo miran, y cada quien de una sola manera.',fondo:'#6aa8ff',arte(t){
  const o=[52,64],g=360*t,p=ronda(7,...o,46,70);
  return op(.75,linea([o,enGrados(...o,90,g-14),enGrados(...o,90,g+14)],'none',0,'#ffe27a'))+p.map(q=>va(q,o,{T:'S',color:'#fff',ra:8,rb:17,g:3.4,cabeza:12})).join('')+p.map(q=>bola(q,6)).join('')+punto(...o,14,'#ffd21f','#1f1838',4)}},
 {nombre:'La cuadrícula',verso:'Dos sombras tiene, y con dos sombras basta.',fondo:'#ffb98a',arte(t){
  const x=i=>42+i*20,y=j=>28+j*20,A=mezcla(0,2,pulso(t,.05,.95,.4)),B=mezcla(0,2,pulso(t,.3,1.2,.4)),px=x(A),py=y(B);
  return rect(31,17,62,62,'#fff','#1f1838',3,6)+junta(3,i=>junta(3,j=>punto(x(i),y(j),3.6,C.N)))+linea([[px,py],[px,104]],C.X,3,'none','stroke-dasharray="5 5"')+linea([[px,py],[14,py]],C.Y,3,'none','stroke-dasharray="5 5"')+linea([[34,108],[90,108]],'#1f1838',3)+linea([[14,20],[14,76]],'#1f1838',3)+punto(px,108,6.5,C.X,'#fff',2)+punto(14,py,6.5,C.Y,'#fff',2)+punto(px,py,8.5,C.S,'#fff',2.4)}},
 {nombre:'La esquina',verso:'Solo pasan las parejas que se ponen de acuerdo.',fondo:'#8be3b4',arte(t){
  const a=[22,30],b=[82,30],c=[22,94],d=[82,94],u=t;
  return [[a,b,'X'],[a,c,'Y'],[b,d,'T'],[c,d,'T']].map(([p,q,T])=>va(p,q,{...F,T,ra:13,rb:14})).join('')+esquina(33,41,{s:17,g:4,T:'N',o:1}).replaceAll(C.N,'#1f1838')+[a,b,c,d].map((p,i)=>bola(p,9,i?'#1f1838':C.S)).join('')+(u<.5?paso(via(a,b),u*2,'P')+paso(via(a,c),u*2,'P'):paso(via(b,d),u*2-1,'P')+paso(via(c,d),u*2-1,'P'))}},
 {nombre:'El puente',verso:'Cruza el dibujo completo, y no se le cae una flecha.',fondo:'#c8b2ff',pose:1,arte(t){
  const a=[[16,92],[34,34],[46,82]].map(p=>[p[0],p[1]]),k=sale(entre(t*1.25)),q=a.map(p=>[p[0]+mezcla(0,46,k),p[1]-mezcla(0,2,k)]),E=[[0,1,'X'],[1,2,'Y'],[0,2,'R']],G={ra:8,rb:9,g:3.2,cabeza:11};
  return trazo('M6 112Q52 84 98 112','#fff',7)+E.map(([i,j,T])=>va(a[i],a[j],{...G,T})).join('')+a.map(p=>bola(p,6)).join('')+op(entre(k*3),E.map(([i,j,T])=>va(q[i],q[j],{...G,T})).join('')+q.map(p=>bola(p,6,C.Z)).join(''))}},
 {nombre:'El cuadrado',verso:'Por arriba o por abajo, da lo mismo el trabajo.',fondo:'#7fe0ea',arte(t){
  const a=[20,30],b=[84,30],c=[20,94],d=[84,94],r1={ps:[a,b,d],l:[0,64,128],largo:128},r2={ps:[a,c,d],l:[0,64,128],largo:128};
  return [[a,b,'X'],[a,c,'T'],[b,d,'T'],[c,d,'X']].map(([p,q,T])=>va(p,q,{...F,T,ra:12,rb:13})).join('')+[a,b,c,d].map(p=>bola(p,8.5)).join('')+paso(r1,t,'Y',6.5)+paso(r2,t,'S',6.5)}},
 {nombre:'El ojo',verso:'Dime quién te mira y te diré quién eres.',fondo:'#ffb0d4',arte(t){
  const o=[52,64],k=1-.82*pulso(t,.42,.6,.09),p=[[9,16],[52,7],[95,16],[9,112],[52,121],[95,112]];
  return p.map((q,i)=>va(q,o,{T:'R',ra:6,rb:i%3===1?23:29,g:3.4,cabeza:12})).join('')+p.map(q=>bola(q,5)).join('')+trazo(`M10 64Q52 ${n2(64-40*k)} 94 64Q52 ${n2(64+40*k)} 10 64z`,'#1f1838',4,'#fff')+op(entre(k*1.6-.5),punto(52+mezcla(-7,7,pulso(t,.1,.95,.3)),64,14,C.R)+punto(52+mezcla(-7,7,pulso(t,.1,.95,.3)),64,6.5,'#1f1838'))}},
 {nombre:'El globo',verso:'Un punto, una línea, una superficie; y si sopla más, le sigue.',fondo:'#8fd6f7',arte(t){
  const s=4*Math.sin(t*2*Math.PI),a=[52+s*.4,100],b=[52+s,12],G={ra:8,rb:9,g:4,cabeza:14};
  return trazo(`M52 100Q${n2(46-s)} 112 54 124`,'#1f1838',2.6)+trazo(`M${a[0]} 98C${n2(a[0]-62)} 66 ${n2(b[0]-44)} 14 ${b[0]} 14C${n2(b[0]+44)} 14 ${n2(a[0]+62)} 66 ${a[0]} 98z`,'none',0,'#ff8fc6')+va(a,b,{...G,T:'X',c:34})+va(a,b,{...G,T:'Y',c:-34})+doble([36+s*.7,58],[70+s*.7,58],{T:'T',g:3.6,ancho:7})+bola(a,7)+bola(b,7)}}
];
export const ANCHO=120,ALTO=172;
// La carta completa: papel, dibujo, número y nombre. Sin t, queda en su pose más clara.
const pose=i=>CARTAS[i].pose??.62;
export function carta(i,t=pose(i)){
 const c=CARTAS[i];
 return conPaleta({lamina:c.fondo,papel:'#ffffff'},()=>`<rect x="1" y="1" width="118" height="170" rx="7" fill="#fff" stroke="#1f1838" stroke-width="1.6"/><rect x="8" y="8" width="104" height="128" rx="3" fill="${c.fondo}"/><svg class="arte-carta" x="8" y="8" width="104" height="128">${c.arte(t)}</svg><rect x="8" y="8" width="${i>8?27:20}" height="21" rx="3" fill="#fff"/><text class="rm" x="${i>8?21:17.5}" y="24" font-size="17" text-anchor="middle" fill="#1f1838">${i+1}</text><text class="rm" x="60" y="157" font-size="16.5" text-anchor="middle" fill="#1f1838">${c.nombre}</text>`);
}
// El frijol con el que se marca una carta terminada.
export const frijol=(x,y,e=1,g=-24)=>`<g transform="translate(${x} ${y}) rotate(${g}) scale(${e})"><path d="M-23 3C-25-12-10-19 3-17C18-15 27-6 24 6C21 17 9 17 1 12C-6 8-9 15-15 13C-20 11-22 8-23 3z" fill="#5a1f2b" stroke="#fff" stroke-width="2.5"/><path d="M-12-6Q-3-12 8-10" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".55"/></g>`;
export const dibujaCarta=(i,{t,clase='',oculto=true}={})=>`<svg class="carta ${clase}" viewBox="0 0 ${ANCHO} ${ALTO}"${oculto?' aria-hidden="true"':''}>${carta(i,t)}<g class="frijol">${frijol(60,78,1.35)}</g></svg>`;

// El cantor recorre la baraja, dice el nombre y el verso, y anima la carta. Se detiene con el botón o al salir de la vista.
export function cantar({hechas}){
 const el=document.querySelector('.portada');if(!el)return {marca(){}};
 const cartas=[...el.querySelectorAll('[data-carta]')],dice=el.querySelector('.canto'),toca=el.querySelector('.toca');
 const quieto=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches,DURA=2600,CALMA=1500;
 let anda=false,visible=true,req=0,t=0,ult=0,i=0,mazo=[],suya=-1;
 const artes=cartas.map(a=>a.querySelector('.arte-carta'));
 const pinta=(k,u)=>{artes[k].innerHTML=conPaleta({lamina:CARTAS[k].fondo,papel:'#ffffff'},()=>CARTAS[k].arte(u))};
 const nombra=k=>{
  cartas.forEach((a,j)=>a.classList.toggle('cantada',j===k));
  dice.querySelector('strong').textContent=CARTAS[k].nombre;dice.querySelector('span').textContent=CARTAS[k].verso;
  const l=dice.querySelector('a');l.href=cartas[k].getAttribute('href');l.textContent=`${k+1}. ${cartas[k].dataset.titulo}`;
 };
 const baraja=()=>{mazo=cartas.map((_,k)=>k);let s=7;for(let k=mazo.length-1;k>0;k--){s=(s*48271)%2147483647;const j=s%(k+1);[mazo[k],mazo[j]]=[mazo[j],mazo[k]]}};
 const sigue=()=>{if(!mazo.length)baraja();const k=mazo.pop();pinta(i,pose(i));i=k;t=0;nombra(i)};
 function late(a){
  req=0;if(!anda||!visible)return;
  t+=Math.min(60,a-(ult||a));ult=a;
  pinta(i,t<DURA?t/DURA:mezcla(pose(i)===1?1:0,pose(i),entre((t-DURA)/300)));
  if(t>DURA+CALMA)sigue();
  req=requestAnimationFrame(late);
 }
 const arranca=()=>{if(anda&&visible&&!req){ult=0;req=requestAnimationFrame(late)}};
 const luz=()=>{toca.classList.toggle('tocando',anda);toca.setAttribute('aria-label',anda?'Pausar la tabla':'Que pasen las cartas')};
 toca.addEventListener('click',()=>{anda=!anda;luz();if(anda){if(t>DURA)sigue();arranca()}else{cancelAnimationFrame(req);req=0;pinta(i,pose(i))}});
 cartas.forEach((a,k)=>{const f=()=>{if(k===i&&anda)return;pinta(i,pose(i));i=k;t=0;nombra(k);if(!quieto){if(anda)arranca();else{cancelAnimationFrame(req);let u=0,v=0;const una=b=>{u+=Math.min(60,b-(v||b));v=b;if(i!==k||anda)return;pinta(k,u<DURA?u/DURA:pose(k));req=u<DURA?requestAnimationFrame(una):0};req=requestAnimationFrame(una)}}};a.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')f()});a.addEventListener('focus',f)});
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)arranca();else{cancelAnimationFrame(req);req=0}}).observe(el);
 if(!quieto){anda=true;luz();sigue();arranca()}
 return {para(){anda=false;cancelAnimationFrame(req);req=0;luz()}};
}
