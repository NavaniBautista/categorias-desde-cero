// Texto sencillo a HTML. Las fórmulas usan la notación del curso.
import katex from './herramientas/katex.mjs';

export const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
// Las letras de color: \X f sale azul, \Y g rosa, \R{g\circ f} morada, \T h naranja, \S k verde, \P{1_a} dorada, \Z F cian.
const macros={'\\va':'\\xrightarrow{\\;#1\\;}',...Object.fromEntries([...'xyrtpzsqn'].map(c=>['\\a'+c,`\\htmlClass{t${c.toUpperCase()}}{\\xrightarrow{\\;#1\\;}}`])),'\\solo':'\\htmlClass{tS}{\\overset{#1}{\\dashrightarrow}}','\\nat':'\\Rightarrow',
 '\\A':'\\mathcal{A}','\\B':'\\mathcal{B}','\\C':'\\mathcal{C}','\\D':'\\mathcal{D}','\\E':'\\mathcal{E}','\\G':'\\mathcal{G}','\\Pow':'\\mathcal{P}','\\I':'\\mathbb{I}','\\J':'\\mathbb{J}','\\NN':'\\mathbb{N}','\\ZZ':'\\mathbb{Z}','\\QQ':'\\mathbb{Q}','\\RR':'\\mathbb{R}',
 '\\op':'^{\\mathrm{op}}','\\ob':'\\operatorname{ob}','\\mcd':'\\operatorname{mcd}','\\mcm':'\\operatorname{mcm}','\\largo':'\\operatorname{largo}',
 '\\Set':'\\mathbf{Set}','\\Mnd':'\\mathbf{Mnd}','\\Grp':'\\mathbf{Grp}','\\Pst':'\\mathbf{Pst}','\\Top':'\\mathbf{Top}','\\Cat':'\\mathbf{Cat}','\\CAT':'\\mathbf{CAT}','\\Mat':'\\mathbf{Mat}'};
for(const T of 'XYRTSPZQN')macros['\\'+T]=`\\htmlClass{t${T}}{#1}`;
export const mates=(t,displayMode=false)=>{
 try{return katex.renderToString(t,{throwOnError:true,displayMode,macros:{...macros},trust:x=>x.command==='\\htmlClass',strict:k=>k==='htmlExtension'?'ignore':'error',output:'htmlAndMathml'})}
 catch(e){console.error('Revisa la fórmula:',t);throw e}
};
const llano=s=>esc(s).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\*([^*]+)\*/g,'<em>$1</em>')
 .replace(/\[([^\]]+)\]\((#[\w.-]+|\.\/[\w./#=-]+|https:\/\/[^)\s]+)\)/g,(_,t,u)=>`<a href="${u}"${u.startsWith('#')?'':' rel="noopener"'}>${t}</a>`)
 .replace(/\{\{(\w+)\}\}/g,(_,T)=>`<i class="muestra" style="--c:var(--${T})"></i>`);
export const fmt=s=>s.split(/(\$[^$]+\$|`[^`]+`)/g).map(p=>p[0]==='$'&&p.length>1?mates(p.slice(1,-1)):p[0]==='`'&&p.length>1?`<code>${esc(p.slice(1,-1))}</code>`:llano(p)).join('');
export const ecuacion=s=>`<div class="ecuacion"><div class="formula">${mates(s,true)}</div></div>`;

// Lectura en voz alta de fórmulas cortas.
const dice=[[/\\(?:va|solo|a[xyrtpzsqn])\{([^}]*)\}/g,' con $1 hacia '],[/\\[XYRTSPZQN](?![a-zA-Z])/g,' '],[/\\op(?![a-z])/g,' opuesta '],[/\\([ABCDEG])(?![a-zA-Z])/g,' $1 '],[/\\(Set|Mnd|Grp|Pst|Top|Cat|CAT|Mat)(?![a-zA-Z])/g,' $1 '],[/\\Pow/g,' P '],[/\\I(?![a-z])/g,' I '],[/\\NN/g,' los naturales '],[/\\ZZ/g,' los enteros '],[/\\mcd/g,' m c d '],[/\\mcm/g,' m c m '],[/1_\{?([a-zA-Z])\}?/g,' la identidad de $1 '],[/\\circ/g,' después de '],[/\\times/g,' por '],[/\\otimes/g,' tensor '],[/\\to(?![a-z])/g,' hacia '],[/\\Rightarrow|\\nat(?![a-z])/g,' hacia '],[/\\cong/g,' isomorfo a '],[/\\equiv/g,' congruente con '],[/\\pmod\{?(\w)\}?/g,' módulo $1 '],[/\\mid/g,' divide a '],[/\\le(?![a-z])/g,' menor o igual que '],[/\\ge(?![a-z])/g,' mayor o igual que '],[/\\neq/g,' distinto de '],[/\\in(?![a-z])/g,' en '],[/\\subseteq/g,' contenido en '],[/\\cap/g,' intersección '],[/\\cup/g,' unión '],[/\\sqcup/g,' unión ajena '],[/\\forall/g,' para todo '],[/\\exists!/g,' existe un único '],[/\\exists/g,' existe '],[/\\(alpha|beta|gamma|delta)/g,(_,g)=>({alpha:' alfa ',beta:' beta ',gamma:' gama ',delta:' delta '})[g]],[/\\Delta/g,' delta '],[/\\text(?:bf)?\{([^}]*)\}/g,' $1 '],[/'/g,' prima '],[/\\[a-zA-Z]+|\\[,;! ]/g,' '],[/[{}$^_&]/g,' '],[/=/g,' igual a '],[/>/g,' mayor que '],[/</g,' menor que '],[/(^|[\s(])[-−](?=[\s\d(])/g,'$1 menos ']];
export const voz=s=>s.replace(/\{\{\w+\}\}/g,'').replace(/\$([^$]+)\$/g,(_,m)=>dice.reduce((t,[a,b])=>t.replace(a,b),m)).replace(/`([^`]+)`/g,'$1').replace(/\*+/g,'').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/−(?=\d)/g,'menos ').replace(/\s+([,.;:?!)])/g,'$1').replace(/\s+/g,' ').trim();
