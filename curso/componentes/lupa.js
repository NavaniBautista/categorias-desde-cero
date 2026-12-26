// Al señalar un signo de una fórmula con el ratón, o al tocarlo con el dedo, se lee qué clase de cosa es.
// Quien usa un lector de pantalla oye la fórmula en MathML, así que este letrero es solo para la vista.
import {nombreDe} from './signos.js';

// El signo más chico que está debajo del puntero. En 1ₓ, la x es un objeto y el 1 es la identidad.
function signo(n){
 for(let e=n;e?.classList&&!e.matches('.katex,.lee,article,body');e=e.parentElement){const t=nombreDe(e.classList,e.textContent);if(t)return [e,t]}
 return [];
}
export function lupa(){
 const caja=document.createElement('div');caja.id='lupa';caja.hidden=true;caja.setAttribute('aria-hidden','true');
 let de=null,reloj=0,dedo=false;
 const quita=()=>{clearTimeout(reloj);de=null;caja.hidden=true};
 function pon(e,t){
  // Dentro de una ventana emergente el letrero tiene que ir adentro, o quedaría detrás.
  (e.closest('dialog')||document.body).append(caja);
  caja.textContent=t;caja.style.setProperty('--c',getComputedStyle(e).color);caja.hidden=false;
  const r=e.getBoundingClientRect(),w=caja.offsetWidth,h=caja.offsetHeight,x=Math.min(innerWidth-w-8,Math.max(8,r.left+r.width/2-w/2)),y=r.top-h-9;
  caja.style.transform=`translate(${Math.round(x)}px,${Math.round(y<6?r.bottom+9:y)}px)`;
 }
 document.addEventListener('pointerover',ev=>{
  dedo=ev.pointerType!=='mouse';if(dedo)return;
  const [e,t]=signo(ev.target);if(e===de)return;
  quita();if(e){de=e;reloj=setTimeout(()=>pon(e,t),130)}
 });
 document.addEventListener('click',ev=>{
  if(!dedo)return;
  // En un botón, un enlace o una respuesta, el toque ya sirve para otra cosa.
  const [e,t]=ev.target.closest?.('a,button,label,summary')?[]:signo(ev.target);
  if(!e||e===de){quita();return}
  quita();de=e;pon(e,t);
 });
 document.addEventListener('pointerleave',quita);
 addEventListener('scroll',quita,{passive:true,capture:true});
 document.addEventListener('keydown',ev=>{if(ev.key==='Escape')quita()});
}
