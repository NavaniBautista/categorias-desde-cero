// Juega primero: adivina un número del 1 al 30 preguntando solo quién lo divide.
// Es el capítulo 15 disfrazado: un objeto queda determinado por las flechas que le llegan.
const N=30,divide=(d,n)=>n%d===0;
export const marcoJuego=i=>`<div class="juego" id="juego"><div class="numeros" role="group" aria-label="Números del 1 al 30">${Array.from({length:N},(_,k)=>`<button type="button" data-n="${k+1}">${k+1}</button>`).join('')}</div><div class="platica"><h3>Pienso en un número</h3><div class="dicho" role="status"><p>Está entre 1 y 30. Pulsa cualquier número y te digo si <strong>le manda una flecha</strong> al mío. Se la manda cuando lo divide. El 3, por ejemplo, le manda una flecha al 12, porque 12 entre 3 da 4 y no sobra nada.</p></div><p class="llegan"><b>Le llega flecha de</b> <span></span></p><p class="nollegan"><b>No le llega de</b> <span></span></p><button type="button" class="linea-boton" data-otra>${i.otra}Piensa en otro</button></div></div>`;
export function jugar(){
 const el=document.getElementById('juego');if(!el)return;
 const bs=[...el.querySelectorAll('[data-n]')],dicho=el.querySelector('.dicho'),inicio=dicho.innerHTML,[si,no]=['.llegan','.nollegan'].map(q=>el.querySelector(q+' span'));
 let secreto=0,preguntas=[],antes=0,acabo=false;
 const piensa=()=>{do{secreto=2+Math.floor(Math.random()*(N-1))}while(secreto===antes);antes=secreto;preguntas=[];acabo=false;dicho.innerHTML=inicio;pinta()};
 const quedan=()=>bs.map(b=>+b.dataset.n).filter(n=>preguntas.every(d=>divide(d,n)===divide(d,secreto)));
 function pinta(){
  const q=new Set(quedan());
  for(const b of bs){const n=+b.dataset.n,p=preguntas.includes(n);b.className=(q.has(n)?'':'fuera ')+(p?(divide(n,secreto)?'llega':'nollega'):'')+(acabo&&n===secreto?' es':'');b.disabled=acabo;b.setAttribute('aria-label',`${n}${p?divide(n,secreto)?', le llega flecha':', no le llega flecha':''}${q.has(n)?'':', descartado'}`)}
  const pon=(e,v)=>{e.textContent=v.length?v.sort((a,b)=>a-b).join(', '):'nadie todavía'};
  pon(si,preguntas.filter(d=>divide(d,secreto)));pon(no,preguntas.filter(d=>!divide(d,secreto)));
 }
 function pregunta(d){
  if(acabo||preguntas.includes(d))return;
  preguntas.push(d);const q=quedan(),s=divide(d,secreto);
  if(q.length===1){
   acabo=true;pinta();
   dicho.innerHTML=`<p>${s?'Sí le llega.':'No le llega.'} Ya solo queda el <strong>${secreto}</strong>, y te tomó ${preguntas.length===1?'una pregunta':preguntas.length+' preguntas'}.</p><p>Solo te dije cómo se relaciona con los demás números, y con eso lo reconociste. Al final del curso vas a ver que siempre alcanza con <strong>las flechas</strong>. El teorema que lo explica se llama <a href="#yoneda">lema de Yoneda</a>.</p>`;
   return;
  }
  dicho.innerHTML=`<p><strong>${d} ${s?'→':'↛'} ?</strong> &nbsp;${s?`Sí. El ${d} divide a mi número.`:`No. El ${d} no lo divide.`} Quedan ${q.length} candidatos.</p>`;
  pinta();
 }
 bs.forEach(b=>b.addEventListener('click',()=>pregunta(+b.dataset.n)));
 el.querySelector('[data-otra]').addEventListener('click',piensa);
 piensa();
}
