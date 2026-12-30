// Rutas de estudio, avance en el mapa y frijoles en la tabla.
export const RUTAS=[
 {id:'todo',nombre:'De principio a fin',texto:'Todo el curso, en orden, de las relaciones de todos los días al lema de Yoneda.',paradas:null},
 {id:'corta',nombre:'Tengo una tarde',texto:'Lo indispensable: qué es una categoría, qué dice una propiedad universal y por qué importa Yoneda.',paradas:['1.1','2.1','4.1','4.2','4.3','5.2','7.3','9.1','10.1','11.1','13.1','14.1','15.1','15.5']},
 {id:'visual',nombre:'Quiero ver dibujos',texto:'Las figuras que más se mueven: cubos, relojes, caminos, una dona, piezas que se pegan y un cuerpo de nueve caras.',paradas:['1.1','2.2','2.3','2.4','3.4','6.2','6.3','8.4','11.5','12.3','14.2','16.1','16.3','16.4']},
 {id:'universales',nombre:'Propiedades universales',texto:'Del objeto terminal al límite, pasando por productos, pullbacks y pushouts.',paradas:['4.2','4.5','7.3','9.3','9.4','10.1','10.2','10.3','10.4','11.1','11.2','11.3','11.4','12.1','12.2','12.3','14.4']},
 {id:'yoneda',nombre:'Voy directo a Yoneda',texto:'El camino más corto al lema, para quien ya sabe componer funciones.',paradas:['4.2','4.3','7.3','9.1','10.4','13.1','13.3','13.4','14.1','14.2','15.1','15.2','15.3','15.4','15.5']}
];
export function mapa(resuelta){
 const el=document.getElementById('mapa');if(!el)return ()=>{};
 const plano=el.querySelector('.plano'),nota=el.querySelector('.mapa-nota'),base=nota.textContent;
 const paradas=[...plano.querySelectorAll('[data-parada]')],botones=[...el.querySelectorAll('[data-ruta]')];
 for(const b of botones)b.addEventListener('click',()=>{
  const ya=b.getAttribute('aria-pressed')==='true',r=RUTAS.find(x=>x.id===b.dataset.ruta);
  botones.forEach(x=>x.setAttribute('aria-pressed',String(!ya&&x===b)));
  plano.classList.toggle('con-ruta',!ya);
  for(const p of paradas)p.classList.toggle('en-ruta',!ya&&(!r.paradas||r.paradas.includes(p.dataset.parada)));
  if(ya){nota.textContent=base;return}
  const primera=paradas.find(p=>p.classList.contains('en-ruta')&&!p.classList.contains('hecha'))||paradas.find(p=>p.classList.contains('en-ruta'));
  nota.textContent=r.texto+' ';
  const a=document.createElement('a');a.href=primera.hash;a.textContent=`Ir a ${primera.getAttribute('aria-label')}`;nota.append(a);
 });
 // Una carta lleva su frijol cuando todas sus lecciones están resueltas.
 return ()=>{
  paradas.forEach(p=>p.classList.toggle('hecha',resuelta(p.dataset.leccion)));
  const listas=new Set([...plano.querySelectorAll('.via')].filter(v=>[...v.querySelectorAll('[data-parada]')].every(p=>p.classList.contains('hecha'))).map(v=>v.dataset.capitulo));
  for(const c of document.querySelectorAll('[data-carta]')){const ya=listas.has(c.dataset.carta);c.classList.toggle('con-frijol',ya)}
  const total=document.querySelectorAll('.tabla [data-carta]').length,aviso=document.querySelector('.cuenta-frijoles');
  if(aviso)aviso.textContent=listas.size===0?'Todavía no llevas ninguno.':listas.size<total?`Llevas ${listas.size} de ${total} cartas con frijol.`:'¡Lotería! Llenaste la tabla.';
 };
}
