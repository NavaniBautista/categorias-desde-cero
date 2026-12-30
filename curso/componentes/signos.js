// Qué clase de cosa es cada signo. De aquí salen el color de las fórmulas y lo que se lee al señalar un signo.
// En contenido/, un renglón que empieza con «$ » reparte las letras de un capítulo o de una lección:
//   $ objetos a b c | primera f | segunda g | tercera h | única k | funtores F G | transformaciones α | sin color x y
export const CLASES={
 objetos:['s-obj','un objeto'],
 primera:['s-mor','un morfismo'],segunda:['s-mor2','un morfismo'],tercera:['s-mor3','un morfismo'],
 'única':['s-una','el único morfismo que cumple lo que se pide'],
 funtores:['s-fun','un funtor'],
 transformaciones:['s-nat','una transformación natural'],segundas:['s-nat2','una transformación natural'],
 'sin color':['','']
};
const NOMBRES={...Object.fromEntries(Object.values(CLASES).filter(c=>c[0])),
 's-cat':'una categoría','s-nom':'una categoría con nombre propio','s-yon':'el funtor de Yoneda','s-est':'un lugar vacío, para cualquiera',
 's-fle':'una flecha, va de uno hacia otro','s-idn':'una identidad, no mueve nada','s-ntr':'una transformación natural entre dos funtores','s-hom':'el conjunto de los morfismos'};
const PROPIAS={Set:'los conjuntos y sus funciones',Mnd:'los monoides y sus homomorfismos',Grp:'los grupos y sus homomorfismos',Pst:'los copos y las funciones que respetan el orden',Top:'los espacios y las funciones continuas',Cat:'las categorías pequeñas y sus funtores',CAT:'todas las categorías y sus funtores',Mat:'los números naturales y las matrices'};
// Lo que se lee al señalar un signo. De las clases que lleve, manda la más precisa, que en la lista está más abajo.
export function nombreDe(clases,texto=''){
 const k=Object.keys(NOMBRES).filter(c=>clases.contains(c)).at(-1);if(!k)return '';
 const op=/op$/.test(texto);
 if(k==='s-nom')return (PROPIAS[texto.replace(/op$/,'').trim()]||NOMBRES[k])+(op?', con las flechas al revés':'');
 return k==='s-cat'&&op?'la categoría opuesta, con las flechas al revés':NOMBRES[k];
}

// «objetos a b | primera f» a {a:'s-obj', b:'s-obj', f:'s-mor'}. Las letras de antes se conservan si no se vuelven a nombrar.
export function reparto(renglon,antes={}){
 const r={...antes};
 for(const p of renglon.split('|').map(x=>x.trim()).filter(Boolean)){
  const k=Object.keys(CLASES).find(c=>p===c||p.startsWith(c+' '));if(!k)throw Error('No sé qué clase es «'+p+'»');
  for(const l of p.slice(k.length).trim().split(/\s+/).filter(Boolean))r[l]=CLASES[k][0];
 }
 return r;
}

// Pinta las letras que van en cursiva dentro de una frase: <i>g ∘ f</i>.
const GRIEGA=/[α-ω]/,LETRA=/[A-Za-zα-ωΔ]/;
export function tine(html,mapa){
 return html.replace(/<i>([^<]*)<\/i>/g,(_,t)=>'<i>'+letras(t,mapa)+'</i>');
}
function letras(t,mapa){
 let s='';const a=[...t];
 for(let i=0;i<a.length;i++){
  const c=a[i],k=a[i+1]==="'"&&mapa[c+"'"]!==undefined?c+"'":c,cl=mapa[k]??(k!==c?mapa[c]:undefined);
  // Una palabra completa no es una fórmula.
  if(LETRA.test(c)&&LETRA.test(a[i+1]||'')&&!GRIEGA.test(c)&&mapa[a[i+1]]===undefined&&cl===undefined){let w=c;while(LETRA.test(a[i+1]||''))w+=a[++i];s+=w;continue}
  if(c==='→')s+='<span class="s-fle s-mor">→</span>';
  else if(cl){let w=k;i+=k.length-1;s+=`<span class="${cl}">${w}</span>`}
  else s+=c;
 }
 return s;
}
