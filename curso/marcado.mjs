// Texto sencillo a HTML. Las fórmulas usan la notación del curso y cada signo sale con el color de lo que es.
import katex from './herramientas/katex.mjs';
import {colorea} from './colorea.mjs';

export const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const macros={'\\A':'\\mathscr{A}','\\B':'\\mathscr{B}','\\C':'\\mathscr{C}','\\D':'\\mathscr{D}','\\E':'\\mathscr{E}','\\G':'\\mathscr{G}','\\Pow':'\\mathscr{P}','\\I':'\\mathbb{I}','\\J':'\\mathbb{J}','\\NN':'\\mathbb{N}','\\ZZ':'\\mathbb{Z}','\\QQ':'\\mathbb{Q}','\\RR':'\\mathbb{R}',
 '\\ob':'\\operatorname{ob}','\\mcd':'\\operatorname{mcd}','\\mcm':'\\operatorname{mcm}','\\largo':'\\operatorname{largo}',
 '\\Set':'\\mathbf{Set}','\\Mnd':'\\mathbf{Mnd}','\\Grp':'\\mathbf{Grp}','\\Pst':'\\mathbf{Pst}','\\Top':'\\mathbf{Top}','\\Cat':'\\mathbf{Cat}','\\CAT':'\\mathbf{CAT}','\\Mat':'\\mathbf{Mat}'};
// El reparto vigente dice qué clase de cosa es cada letra. Lo cambia el generador al entrar a un capítulo o a una lección.
let vigente={};
export const usa=r=>{vigente=r},enUso=()=>vigente;
export const mates=(t,displayMode=false)=>{
 try{return katex.renderToString(colorea(t,vigente),{throwOnError:true,displayMode,macros:{...macros},trust:x=>x.command==='\\htmlClass',strict:k=>k==='htmlExtension'?'ignore':'error',output:'htmlAndMathml'})}
 catch(e){console.error('Revisa la fórmula:',t,'→',(()=>{try{return colorea(t,vigente)}catch(x){return x.message}})());throw e}
};
const llano=s=>esc(s).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\*([^*]+)\*/g,'<em>$1</em>')
 .replace(/\[([^\]]+)\]\((#[\w.-]+|\.\/[\w./#=-]+|https:\/\/[^)\s]+)\)/g,(_,t,u)=>`<a href="${u}"${u.startsWith('#')?'':' rel="noopener"'}>${t}</a>`)
 .replace(/\b\d-(?:celdas?|categorías?)/g,'<span class="junto">$&</span>')
 .replace(/\{\{(\w+)\}\}/g,(_,T)=>`<i class="muestra" style="--c:var(--${T})"></i>`);
// Las fórmulas y el código se apartan mientras se da formato al texto, para que unas negritas puedan abarcarlos.
// Una fórmula que no se puede partir se queda en el mismo renglón que el signo que la acompaña.
// A las que sí se parten se les pega el signo con U+2060, para que no empiece solo el renglón siguiente.
const parte=/=|<|>|\+|-|\\(?:to|cong|le|ge|in|neq|equiv|circ|times|otimes|colon|mid|cap|cup|sqcup|subseteq|Rightarrow|longrightarrow|mapsto|nat|solo|va)(?![a-z])/;
export const fmt=s=>{
 const v=[],hueco=s.replace(/\$[^$]+\$|`[^`]+`/g,p=>'\u0001'+(v.push(p)-1)+'\u0002');
 const pone=i=>{const p=v[i];return p[0]==='$'?mates(p.slice(1,-1)):`<code>${esc(p.slice(1,-1))}</code>`};
 return llano(hueco).replace(/([(«¿¡]?)\u0001(\d+)\u0002([.,;:?!)»]*)/g,(_,a,i,b)=>(a||b)&&(!parte.test(v[i])||/^\$(?:\\\w+|\W)\$$/.test(v[i]))?`<span class="junto">${a}${pone(i)}${b}</span>`:a+pone(i)+(b&&'\u2060')+b);
};
// Una ecuación larga se corta antes de cada signo de igual, y dos unidas por «y» se ponen una debajo de otra si no caben.
const tiras=s=>{
 if(s.length<30||/\\begin|&/.test(s))return [s];
 const v=[''];let n=0;
 for(const c of s){if('([{'.includes(c))n++;if(')]}'.includes(c))n--;if(c==='='&&!n)v.push('{}=');else v[v.length-1]+=c}
 return v;
};
export const ecuacion=s=>{
 const v=s.split(/\\qquad\\text\{y\}\\qquad/).map(x=>{const t=tiras(x);return t.length>1?`<span class="tira">${t.map(y=>mates(y,true)).join('')}</span>`:mates(x,true)});
 return `<div class="ecuacion"><div class="formula${v.length>1?' varias':''}">${v.join('<span class="y">y</span>')}</div></div>`;
};

// Lectura en voz alta de fórmulas cortas.
const dice=[[/\\(?:va|solo)\{([^}]*)\}/g,' con $1 hacia '],[/\\[XYHRTVSPZOQN](?![a-zA-Z])/g,' '],[/\\yo(?![a-z])/g,' corazón '],[/\\hueco/g,' estrella '],[/\\uno/g,' uno '],[/\\Hom(?![a-z])/g,' hom '],[/\\op(?![a-z])/g,' opuesta '],[/\\([ABCDEG])(?![a-zA-Z])/g,' $1 '],[/\\(Set|Mnd|Grp|Pst|Top|Cat|CAT|Mat)(?![a-zA-Z])/g,' $1 '],[/\\Pow/g,' P '],[/\\I(?![a-z])/g,' I '],[/\\NN/g,' los naturales '],[/\\ZZ/g,' los enteros '],[/\\mcd/g,' m c d '],[/\\mcm/g,' m c m '],[/1_\{?([a-zA-Z])\}?/g,' la identidad de $1 '],[/\\circ/g,' después de '],[/\\times/g,' por '],[/\\otimes/g,' tensor '],[/\\to(?![a-z])/g,' hacia '],[/\\Rightarrow|\\nat(?![a-z])/g,' hacia '],[/\\cong/g,' isomorfo a '],[/\\equiv/g,' congruente con '],[/\\pmod\{?(\w)\}?/g,' módulo $1 '],[/\\mid/g,' divide a '],[/\\le(?![a-z])/g,' menor o igual que '],[/\\ge(?![a-z])/g,' mayor o igual que '],[/\\neq/g,' distinto de '],[/\\in(?![a-z])/g,' en '],[/\\subseteq/g,' contenido en '],[/\\cap/g,' intersección '],[/\\cup/g,' unión '],[/\\sqcup/g,' unión ajena '],[/\\forall/g,' para todo '],[/\\exists!/g,' existe un único '],[/\\exists/g,' existe '],[/\\(alpha|beta|gamma|delta)/g,(_,g)=>({alpha:' alfa ',beta:' beta ',gamma:' gama ',delta:' delta '})[g]],[/\\Delta/g,' delta '],[/\\text(?:bf)?\{([^}]*)\}/g,' $1 '],[/'/g,' prima '],[/\\[a-zA-Z]+|\\[,;! ]/g,' '],[/[{}$^_&]/g,' '],[/=/g,' igual a '],[/>/g,' mayor que '],[/</g,' menor que '],[/(^|[\s(])[-−](?=[\s\d(])/g,'$1 menos ']];
export const voz=s=>s.replace(/\{\{\w+\}\}/g,'').replace(/\$([^$]+)\$/g,(_,m)=>dice.reduce((t,[a,b])=>t.replace(a,b),m)).replace(/`([^`]+)`/g,'$1').replace(/\*+/g,'').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/−(?=\d)/g,'menos ').replace(/\s+([,.;:?!)])/g,'$1').replace(/\s+/g,' ').trim();
