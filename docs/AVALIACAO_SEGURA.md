# Ativação das avaliações por código (2.3)

A demonstração local não é uma votação protegida. A nova aba usa o Apps Script e não mistura seus votos com dados locais. Para ativar:

1. Em uma planilha privada vinculada ao Apps Script, atualize Code.gs com o arquivo backend/Code.gs. Preserve as abas e os registros existentes. Confira os cabeçalhos e execute configurarAbas_ apenas se necessário. Não reimporte o catálogo sem revisar dados existentes.
2. Confira os 46 projetos e a configuração de início/fim. Deixe votacao_aberta=false durante os testes.
3. Execute emitirCodigoNoEditor_ no editor vinculado (ou gere códigos pelo administrador); entregue um código por participante por canal privado. Não publique códigos. Só o hash é persistido.
4. Atualize a implantação existente do Web App com uma nova versão. A URL deve coincidir com VITE_APPS_SCRIPT_URL do frontend (ou a URL padrão já configurada). Verifique action=status: securityVersion=3. Não torne a planilha pública.
5. Abra a votação apenas com autorização do responsável. Teste um voto válido, repetição do mesmo protocolo, novo protocolo para o mesmo código/projeto (recusado), notas fora de 1–5, código inválido, votação fechada e duas requisições simultâneas. Confira o ranking e o recibo.

Controles: código aleatório individual, hash SHA-256, validação no servidor, bloqueio concorrente, recusa de votos duplicados, protocolo idempotente e limites de tentativas em cache. O limite global é uma proteção básica e pode sofrer abuso; CacheService não é um limitador persistente garantido. Códigos compartilhados e múltiplos códigos emitidos à mesma pessoa ainda exigem controle da organização. Não há rastreamento de IP nem promessa de antifraude absoluto. Não expor a planilha ou funções administrativas. A versão pública só pode ser considerada validada após teste ponta a ponta.
