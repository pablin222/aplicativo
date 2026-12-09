# Configuração para a equipe

## Estado atual
A interface React e os 46 títulos estão na branch de desenvolvimento. Os metadados de área, local e horários precisam ser importados do catálogo original antes da homologação. O voto não é enviado pela interface de catálogo: o botão de avaliação somente será exibido quando a URL oficial do Apps Script for configurada.

## Execução local
1. Instale Node.js 22.
2. Execute `npm install`.
3. Execute `npm run dev`.
4. Execute `npm run catalog:check`, `npm run typecheck`, `npm test` e `npm run build`.

## Integração Google
- Criar uma planilha Google Sheets privada da organização.
- Criar projeto Apps Script vinculado à planilha.
- Revisar backend, gerar códigos individuais com segurança e testar regras de votos em ambiente de teste.
- Configurar `VITE_APPS_SCRIPT_URL` com a URL validada do aplicativo Web de votação.
- Não armazenar códigos individuais ou credenciais no GitHub.

## Publicação
Não publicar antes de validar integração, permissões e QA. GitHub Pages deve ser ativado somente após aprovação expressa do responsável.


## Universo AI contextualizado

A branch `feat/universo-ai-site-context` adiciona ao assistente o catálogo de 46 projetos e consulta os rankings das duas modalidades no endpoint público somente de leitura do Apps Script. A IA deve usar os dados recebidos e nunca inventar médias, votos ou posições.

### Publicação do Worker
1. Revise e publique `backend/universo-ai-worker.mjs` no Worker `universo-ai` do Cloudflare.
2. Mantenha a binding Workers AI (`AI`) configurada com o modelo definido no arquivo.
3. Confirme que o endpoint GET do Worker retorna `siteContext: true` e `liveRanking: true`.
4. Teste perguntas sobre critérios, busca de projeto e ranking das duas modalidades.
5. O Worker não registra votos nem altera dados da planilha. O deploy do GitHub Pages não publica automaticamente o Worker.
