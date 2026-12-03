import {describe,it,expect} from 'vitest';
import {calcular,ordenarRanking,normalizar,criterios,contribuicoesPonderadas,mediaPonderadaVotos,diagnosticar} from './domain';
describe('domínio',()=>{
it('calcula a média ponderada',()=>expect(calcular([5,4,3,2])).toBe(3.75));
it('pesos totalizam 100% e limites são respeitados',()=>{expect(criterios.reduce((s,c)=>s+Math.round(c.peso*100),0)).toBe(100);expect(calcular([1,1,1,1])).toBe(1);expect(calcular([5,5,5,5])).toBe(5);});
it('cada critério contribui proporcionalmente',()=>{expect(contribuicoesPonderadas([5,4,3,2])).toEqual([1.5,1.2,.75,.3]);expect(calcular([5,1,1,1])).toBe(2.2);expect(calcular([1,5,1,1])).toBe(2.2);expect(calcular([1,1,5,1])).toBe(2);expect(calcular([1,1,1,5])).toBe(1.6);});
it('média de votos não arredonda antes da classificação',()=>{expect(mediaPonderadaVotos([])).toBeNull();expect(mediaPonderadaVotos([[1,1,1,1],[1,1,1,2]])).toBe(1.075);});
it('rejeita notas fora de 1 a 5',()=>expect(()=>calcular([0,5,5,5])).toThrow());
it('normaliza acentos',()=>expect(normalizar('Extensão')).toBe('extensao'));
it('ranking requer amostra mínima',()=>{const r=ordenarRanking([{id_projeto:'NAC-001',media:5,quantidade:2,medias_criterios:[],atualizado_em:''}],5);expect(r[0].posicao).toBeNull();});
});
describe('diagnóstico de pesquisa',()=>{
 it('prioriza o maior potencial ponderado de melhoria',()=>{const d=diagnosticar([3,5,5,2],5)!;expect(d.prioridade?.nome).toBe('Criatividade e inovação');expect(d.preliminar).toBe(false);});
 it('não inventa resultados e sinaliza amostra pequena',()=>{expect(diagnosticar([],0)).toBeNull();expect(diagnosticar([4,4,4,4],1)?.preliminar).toBe(true);expect(diagnosticar([5,5,5,5],5)?.prioridade).toBeNull();});
});
