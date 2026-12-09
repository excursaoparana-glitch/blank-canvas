# Área de viagens — Paranatur

A página pública funciona sem backend com a agenda previamente informada. Para editar e publicar conteúdo de todos os clientes em tempo real é necessário um projeto Supabase dedicado, não ligado ao Turmou.

## Configuração
1. Crie um projeto dedicado (verifique limites e custo antes).
2. Execute database/setup.sql uma única vez no SQL Editor.
3. Em Authentication > Users, crie exclusivamente a conta da Isabel e confirme seu e-mail. Desabilite cadastros públicos em Authentication > Providers/Sign In (a configuração pode variar). Não coloque a senha em código ou commit.
4. Copie o UUID da Isabel. No SQL Editor, execute: insert into public.trip_admins(user_id) values ('UUID-DA-ISABEL');
5. Configure VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY nas variáveis de ambiente da hospedagem (a chave legada VITE_SUPABASE_ANON_KEY também é aceita). Use apenas uma chave pública, nunca a chave service_role. Recompile o site.
6. Entre pelo rodapé > Área da equipe. A sessão fica somente em memória; após recarregar, será necessário entrar novamente.

## Verificação antes de publicar
- A conta da Isabel pode criar, editar e ocultar viagens, adicionar/remover fotos e moderar avaliações.
- Uma conta comum não pode executar operações administrativas; visitante só vê viagens publicadas e avaliações aprovadas.
- Clientes podem avaliar viagens encerradas. A avaliação fica pendente até aprovação. Antes de expor o formulário publicamente, teste a moderação e implemente proteção antispam/rate limit no servidor para o volume esperado.
- As imagens publicadas são públicas; não envie material privado ou fotos sem autorização. Remova a imagem do Storage se precisar revogar o acesso ao arquivo.
- Execute bun run build e bun run test (ou npm equivalents) e teste login, upload, publicação e logout em dois dispositivos.
- A marca tipográfica no cabeçalho é provisória até receber o arquivo oficial da Paranatur.
