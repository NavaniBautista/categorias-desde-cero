// Pone a cada signo de una fórmula el color de lo que es, a partir del reparto de letras de la lección.
// Lee el LaTeX, reconoce cada letra con sus índices y la envuelve en \htmlClass{s-…}{…}. Lo demás queda igual.

// Órdenes con un argumento. Las primeras son del curso y obligan a todo lo de adentro a llevar un color, aunque el reparto
// diga otra cosa: \N{a} deja la a en tinta. Las otras se copian sin mirar adentro.
const FUERZA={'\\X':'s-mor','\\Y':'s-mor2','\\H':'s-mor3','\\S':'s-una','\\Z':'s-fun','\\T':'s-nat','\\V':'s-nat2','\\O':'s-obj','\\Q':'s-falla','\\N':'s-nada'};
const COPIA=new Set(['\\text','\\textbf','\\mathrm','\\mathbb','\\mathscr','\\operatorname','\\pmod']);
const CATEGORIA=new Set(['\\A','\\B','\\C','\\D','\\E','\\G','\\I','\\J']);
const NOMBRE=new Set(['\\Set','\\Mnd','\\Grp','\\Pst','\\Top','\\Cat','\\CAT','\\Mat','\\mathbf']);
// Las flechas de una declaración son azules. Las que dicen «entonces» no llevan color, y \nat es una transformación.
const FLECHA=new Set(['\\to','\\longrightarrow']);
const PAREJA=new Set(['\\bigl','\\bigr','\\Bigl','\\Bigr','\\left','\\right']);
const GRIEGA={'\\alpha':'α','\\beta':'β','\\gamma':'γ','\\delta':'δ','\\varphi':'φ','\\Delta':'Δ'};
const clase=(c,s)=>c?`\\htmlClass{${c}}{${s}}`:s;

const parte=t=>t.match(/\\[a-zA-Z]+|\\[^a-zA-Z]|[^\\]/g)||[];
export function colorea(tex,mapa){
 const a=parte(tex);let i=0,manda=false;
 const falla=x=>{throw Error('No entiendo la fórmula '+tex+': '+x)};
 // Copia un grupo {…} tal cual, con sus llaves.
 const crudo=()=>{while(a[i]===' ')i++;if(a[i]!=='{')return `{${a[i++]}}`;let n=0,s='';do{if(a[i]===undefined)falla('falta }');if(a[i]==='{')n++;if(a[i]==='}')n--;s+=a[i++]}while(n);return s};
 const grupo=()=>{while(a[i]===' ')i++;if(a[i]==='{'){i++;const s=lista('}');if(a[i]!=='}')falla('falta }');i++;return s}return pieza()};
 // Los índices de una letra: primas, subíndice y exponente.
 function indices(){
  let s='',hay=true;
  while(hay){
   if(a[i]==="'"){s+=a[i++]}
   else if(a[i]==='_'||a[i]==='^'){const x=a[i++];s+=`${x}{${grupo()}}`}
   else if(a[i]==='\\op'){i++;s+='^{\\mathrm{op}}'}
   else hay=false;
  }
  return s;
 }
 const primas=()=>{let k=i;while(a[k]==="'")k++;return "'".repeat(k-i)};
 function pieza(){
  const c=a[i++];
  if(c===undefined)falla('se acabó');
  if(c==='{'){i--;return `{${grupo()}}`+indices()}
  if(FUERZA[c]){const antes=manda;manda=true;const s=grupo();manda=antes;return clase(FUERZA[c],s)+indices()}
  if(c==='\\R'||c==='\\P'){const s=grupo();return s+indices()} // la compuesta y la identidad se pintan solas
  if(c==='\\uno')return clase('s-mor s-idn','1')+indices();
  if(c==='\\yo')return clase('s-yon','\\heartsuit')+indices();
  if(c==='\\hueco')return clase('s-est','\\bigstar')+indices();
  if(c==='\\ob')return c+(a[i]===' '?a[i++]:'');
  if(c==='\\Hom')return clase('s-hom','\\operatorname{Hom}')+indices();
  if(CATEGORIA.has(c))return clase('s-cat',c+indices());
  if(c==='\\Pow')return clase('s-fun',c)+indices();
  if(NOMBRE.has(c)){const s=c==='\\mathbf'?c+crudo():c;return clase('s-nom',s+indices())}
  if(COPIA.has(c))return c+crudo()+indices();
  if(FLECHA.has(c))return clase('s-mor s-fle',c);
  if(c==='\\nat')return clase('s-nat s-ntr','\\Rightarrow');
  if(c==='\\solo')return clase('s-una',`\\overset{${grupo()}}{\\dashrightarrow}`);
  if(c==='\\xrightarrow'||c==='\\xleftarrow'){const s=grupo(),k=/\\htmlClass\{(s-[a-z0-9]+)/.exec(s)?.[1]||'s-mor';return clase(k+' s-fle',`${c}{${s}}`)}
  if(c==='\\va'){const s=grupo(),k=/\\htmlClass\{(s-[a-z0-9]+)/.exec(s)?.[1]||'s-mor';return clase(k+' s-fle',`\\xrightarrow{\\;${s}\\;}`)}
  if(PAREJA.has(c))return c+a[i++];
  if(c==='1'&&a[i]==='_'){ // la identidad de algo. La de una categoría es un funtor
   const de=i,s=indices();return clase(/^_\{\\htmlClass\{s-(cat|nom)\}/.test(s)?'s-fun s-idn':'s-mor s-idn','1'+s)
  }
  const letra=GRIEGA[c]||c;
  if(GRIEGA[c]||/^[A-Za-z]$/.test(c)){
   const p=primas(),k=manda?'':mapa[letra+p]??mapa[letra]??(c==='\\Delta'?'s-fun':'');
   // Tras una orden, una letra necesita un espacio para no pegarse a ella.
   return clase(k,c+(GRIEGA[c]&&/^[A-Za-z]/.test(a[i]||'')?' ':'')+indices());
  }
  if(c[0]==='\\'&&/[a-zA-Z]$/.test(c)){const s=indices();return c+(s||/^[^A-Za-z]/.test(a[i]||' ')?'':' ')+s}
  return c+indices();
 }
 function lista(fin){let s='';while(i<a.length&&a[i]!==fin)s+=a[i]===' '?(i++,' '):pieza();return s}
 return lista();
}

// Lo mismo para los letreros de un diagrama, que se escriben sin LaTeX: «g∘f» queda «[Y:g]∘[X:f]».
export const PAPEL={'s-obj':'O','s-mor':'X','s-mor2':'Y','s-mor3':'H','s-una':'S','s-fun':'Z','s-nat':'T','s-nat2':'V'};
export function tineLetrero(s,mapa){
 const a=[...s];let i=0;
 const lee=fin=>{
  let t='';
  while(i<a.length&&a[i]!==fin){
   const c=a[i];
   if(c==='['&&a[i+2]===':'){while(a[i]!==']')t+=a[i++];t+=a[i++];continue}
   if(c==='{'&&!/[_^]$/.test(t)){while(a[i]!=='}')t+=a[i++];t+=a[i++];continue}
   if(c==='{'){i++;const g=lee('}');i++;t+=`{${g}}`;continue}
   if(c==='1'&&a[i+1]==='_'){i++;t+=/[𝒜-𝒵ℬℰ]/u.test(a[i+1]||'')?'[Z:1]':'[X:1]';continue}
   const p=a[i+1]==="'"?c+"'":c,k=PAPEL[mapa[p]??mapa[c]];
   if(k&&/[A-Za-zα-ωΔ]/.test(c)){t+=`[${k}:${p}]`;i+=p.length;continue}
   t+=c;i++;
  }
  return t;
 };
 return lee();
}
// De qué color va una flecha según su letrero. En «g∘f» empieza con el de f y termina con el de g; en «Ff» manda la f.
export function papelDe(s,mapa){
 const t=[...tineLetrero(s,mapa).matchAll(/\[(\w):([^\]]+)\]/g)].map(m=>[m[1],m[2]]).filter(([k])=>k!=='O');
 if(/^1_/.test(s))return 'I';
 const f=t.filter(([k])=>k!=='Z');if(!t.length)return 'X';if(!f.length)return 'Z';
 if(!s.includes('∘'))return f.at(-1)[0]==='O'?'X':f[0][0];
 return f.length>1&&'XYH'.includes(f[0][0])?f.at(-1)[0]+f[0][0]:f[0][0];
}
