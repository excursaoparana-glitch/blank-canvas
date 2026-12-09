# Área de viagens — Paranatur

A página pública funciona sem backend com a agenda previamente informada. Para editar e publicar conteúdo de todos os clientes em tempo real é necessário um projeto Supabase dedicado, não ligado ao Turmou.

## Configuração
1. Crie um projeto dedicado (verifique limites e custo antes).
2. Execute database/setup.sql uma única vez no SQL Editor.
3. Em Authentication > Users, crie exclusivamente a conta da Isabel e confirme seu e-mail. Ative cadastro de clientes por e-mail com confirmação obrigatória. As permissões administrativas são independentes do cadastro e dependem exclusivamente do UUID autorizado em trip_admins. Não coloque a senha em código ou commit.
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

## Catálogo e contas de clientes (09/12/2026)
- O banco do projeto Lovable já contém as tabelas de catálogo e os registros iniciais; não execute novamente o setup.sql em um banco já provisionado. Para uma nova instalação, execute setup.sql, review-protection.sql, catalog.sql e catalog-enrichment.sql nesta ordem.
- Configure o URL público do projeto Supabase e a chave **publishable/anon** em VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY. Não use service_role nem secret key na aplicação cliente. A ativação do banco sozinha não confirma essa configuração.
- No provedor de autenticação, habilite e-mail/senha e confirmação de e-mail. Configure Site URL como https://paranatour.com.br após a migração, e as URLs de redirecionamento exatas https://paranatour.com.br/?conta=confirmar e https://paranatour.com.br/?conta=recuperar; para testar antes da migração, autorize também os mesmos caminhos da origem de prévia. A interface implementa callback por fragmento (fluxo implícito) e remove o token do URL. Não compartilhe credenciais pelo chat.
- Configure o envio de e-mails do provedor (e SMTP adequado para uso público, se exigido pelo plano) e teste recebimento, confirmação, recuperação, nova senha e logout com uma conta de teste autorizada. Nenhum e-mail real foi enviado nos testes simulados.
- Cadastre Isabel na autenticação e autorize somente seu UUID em trip_admins. Um cliente comum não pode criar/editar registros administrativos. Não inclua o e-mail ou senha de Isabel no código.
- Os favoritos e o histórico de marcas ficam no dispositivo; não são sincronizados entre contas. A sessão de cliente permanece somente em memória e deve ser recriada ao recarregar a página.
- Na aba Catálogo do painel, a equipe pode criar/editar/ocultar shoppings e marcas e publicar até 12 imagens de cada vez. Publique apenas fotos autorizadas. O bucket de galerias é público; remover um registro sem remover seu arquivo não revoga o URL do arquivo. O botão de remoção tenta as duas operações.
- A lista inicial é uma amostra de unidades comerciais (uma marca pode ter várias unidades). Dados de contato precisam de manutenção e aprovação pela equipe. As fontes de consulta estão documentadas em docs/catalog-sources.md, não no site público. Não foram copiadas fotografias de terceiros.
- Antes de publicar: confirmar contatos e parcerias, inserir a logomarca e registros reais, validar login e envio de e-mails reais, fazer teste em dois dispositivos, validar QR Code após migração do domínio e rever limites de hospedagem, armazenamento, SMTP e proteção antiabuso.
