import {mapa,patron,relojes} from './escenas/idea.js';
import {familia,simetrias,divisoresDe,cuadrilateros} from './escenas/relaciones.js';
import {distancias,cuantores,equivalencia,enrolla} from './escenas/igualdad.js';
import {datos,estructura,propiedades,detective,conmuta} from './escenas/categoria.js';
import {disfraces,enFila,tamales,palabras,estrella,caminos} from './escenas/ordenes.js';
import {paletas,tipos,cierra,homomorfismo,monotona,continua,matrices} from './escenas/conjuntos.js';
import {iso,isomundo,mono,epi,seccion,faro,unico,extremos,dual} from './escenas/especiales.js';
import {comida,forzada,mcdmcm,juntar,espacios,fibrado,lente,pegar} from './escenas/universales.js';
import {funtor,libre,alreves,plenofiel,esqueleto,natural,prisma,intercambio,conos} from './escenas/funtores.js';
import {miradas,encaje,lema,signos,codigo,globo,cuerdas,reloj,asociaedro} from './escenas/yoneda.js';
import {recortes} from './recortes.js';
const completas={mapa,patron,relojes,familia,simetrias,divisores:divisoresDe,cuadrilateros,distancias,cuantores,equivalencia,enrolla,datos,estructura,propiedades,detective,conmuta,disfraces,fila:enFila,tamales,palabras,estrella,caminos,paletas,tipos,cierra,homomorfismo,monotona,continua,matrices,iso,isomundo,mono,epi,seccion,faro,unico,extremos,dual,comida,forzada,mcdmcm,juntar,espacios,fibrado,lente,pegar,funtor,libre,alreves,plenofiel,esqueleto,natural,prisma,intercambio,conos,miradas,encaje,lema,signos,codigo,globo,cuerdas,reloj,asociaedro};
// Cada figura se muestra sin el margen que no usa. Solo cambia la ventana: las coordenadas del dibujo son las mismas.
const recorta=(e,v)=>v?{...e,vista:v,dibuja:S=>e.dibuja(S).map(s=>s.replace(/viewBox="[^"]*"/,`viewBox="${v.join(' ')}"`))}:e;
export const catalogo=Object.fromEntries(Object.entries(completas).map(([k,e])=>[k,recorta(e,recortes[k])]));
