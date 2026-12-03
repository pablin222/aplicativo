export type Modalidade='Mostra Nacional'|'Mostra de Extensão';
export type Projeto={id:string;titulo:string;modalidade:Modalidade;area_tematica:string;data:string;inicio:string;fim:string;formato:string;local:string;fontes:{arquivo:string;pagina:number}[]};
export const criterios=[{nome:'Criatividade e inovação',peso:.30},{nome:'Clareza da apresentação',peso:.30},{nome:'Relevância e impacto',peso:.25},{nome:'Demonstração e resultados',peso:.15}] as const;
export const rotulos=['','Muito ruim','Ruim','Regular','Bom','Excelente'];
export function contribuicoesPonderadas(notas:readonly number[]):number[] {if(notas.length!==criterios.length||notas.some(n=>!Number.isFinite(n)||n<1||n>5))throw Error('Informe quatro notas entre 1 e 5');return notas.map((n,i)=>n*Math.round(criterios[i].peso*100)/100);}
export function calcular(notas:number[]):number {if(notas.length!==criterios.length||notas.some(n=>!Number.isInteger(n)||n<1||n>5))throw Error('Informe quatro notas inteiras entre 1 e 5');return notas.reduce((s,n,i)=>s+n*Math.round(criterios[i].peso*100),0)/100;}
export function mediaPonderadaVotos(notas:number[][]):number|null {if(!notas.length)return null;return notas.reduce((s,n)=>s+Math.round(calcular(n)*100),0)/(100*notas.length);}
export function normalizar(s:string){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();}
export function filtrar(projetos:Projeto[],f:{busca?:string;modalidade?:string;area?:string;data?:string}){return projetos.filter(p=>(!f.busca||normalizar(p.titulo).includes(normalizar(f.busca)))&&(!f.modalidade||p.modalidade===f.modalidade)&&(!f.area||p.area_tematica===f.area)&&(!f.data||p.data===f.data));}
export function validarCatalogo(p:Projeto[]){const ids=new Set(p.map(x=>x.id));return p.length===46&&ids.size===46&&p.filter(x=>/^NAC-\d{3}$/.test(x.id)).length===24&&p.filter(x=>/^EXT-\d{3}$/.test(x.id)).length===22&&p.every(x=>['id','titulo','modalidade','area_tematica','data','inicio','fim','formato','local','fontes'].every(k=>Object.hasOwn(x,k)));}
export type RankingItem={id_projeto:string;media:number;quantidade:number;medias_criterios:number[];atualizado_em:string;posicao?:number|null};
export function ordenarRanking(items:RankingItem[],minimo=5){const validos=items.filter(x=>x.quantidade>=minimo).sort((a,b)=>b.media-a.media||b.quantidade-a.quantidade||a.id_projeto.localeCompare(b.id_projeto));return [...validos.map((x,i)=>({...x,posicao:i+1})),...items.filter(x=>x.quantidade<minimo).sort((a,b)=>a.id_projeto.localeCompare(b.id_projeto)).map(x=>({...x,posicao:null}))];}

const acoesCriterios=['Explicite o diferencial da proposta e compare com soluções existentes.','Organize a apresentação em problema, objetivo, método e conclusão; use exemplos claros.','Identifique o público beneficiado e apresente evidências do impacto esperado.','Mostre resultados verificáveis, indicadores e limites do que foi demonstrado.'] as const;
export function diagnosticar(notas:readonly number[],quantidade:number){
 if(!Number.isInteger(quantidade)||quantidade<1||notas.length!==criterios.length||notas.some(n=>!Number.isFinite(n)||n<1||n>5))return null;
 const itens=criterios.map((c,i)=>({nome:c.nome,nota:notas[i],peso:c.peso,lacuna:(5-notas[i])*c.peso,acao:acoesCriterios[i]}));
 const prioridade=[...itens].sort((a,b)=>b.lacuna-a.lacuna)[0];
 const destaque=[...itens].sort((a,b)=>b.nota-a.nota)[0];
 return {itens,prioridade:prioridade.lacuna>0?prioridade:null,destaque,preliminar:quantidade<5};
}

export type ProtocoloPendente={id:string;notas:number[]};
export type ReciboVoto={id_projeto:string;nota:number;registrado_em:string;id_requisicao:string};
export function protocoloValido(v:unknown):v is ProtocoloPendente {if(!v||typeof v!=='object')return false;const p=v as ProtocoloPendente;return typeof p.id==='string'&&/^[a-zA-Z0-9-]{16,80}$/.test(p.id)&&Array.isArray(p.notas)&&p.notas.length===4&&p.notas.every(n=>Number.isInteger(n)&&n>=1&&n<=5);}
export function reciboConfere(v:unknown,idProjeto:string,p:ProtocoloPendente):v is ReciboVoto {if(!v||typeof v!=='object'||!protocoloValido(p))return false;const r=v as ReciboVoto;return r.id_projeto===idProjeto&&r.id_requisicao===p.id&&r.nota===calcular(p.notas)&&typeof r.registrado_em==='string'&&r.registrado_em.length>0;}
