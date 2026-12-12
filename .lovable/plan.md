# Diagnóstico e plano de melhorias — Paranatour

O que já confirmei:
- Existe só uma página: catálogo, viagens e conta do cliente são blocos dentro da página inicial, não páginas separadas.
- O selo "Edit with Lovable" está **visível** no site publicado.
- O site aponta para um ícone de celular (icon-192.png) que não existe, e o favicon padrão antigo ainda está na pasta.
- Faltam endereço canônico, imagem de compartilhamento e mapa do site (sitemap).
- O README ainda diz "Blank Canvas / crie um site em branco".
- 7 arquivos SQL em database/ trazem WhatsApp e Instagram de lojas (um deles com 87 registros). São contatos comerciais públicos, mas ficam no código do projeto.
- A seção de avaliações já não mostra mais a nota 4,9 nem as 55 avaliações; só o link.

## Prioridade 1 — Segurança e privacidade (item 7)
1. Tirar os arquivos SQL com contatos (7 arquivos) do código e deixar só o necessário para instalação, sem dados. **7 mudanças**
2. Revisar regras de acesso do banco (quem lê e edita viagens, catálogo, avaliações e perfis), com uma verificação de segurança. **1 verificação + correções se aparecerem**
3. Conferir que nenhuma chave privada aparece no código. **1 verificação**
Observação: os arquivos continuam no histórico de versões do código; apagar o histórico não é algo que eu faço.

## Prioridade 2 — Selo do Lovable (item 5)
4. Ocultar o selo "Edit with Lovable" (exige plano pago). **1 ajuste, sem mexer no código**

## Prioridade 3 — SEO e metadados (item 3)
5. Endereço canônico e og:url. **1 mudança**
6. Imagem de compartilhamento 1200×630 (gerada, sem foto do Tiago). **2 mudanças**
7. Criar o mapa do site e citá-lo no robots.txt. **2 mudanças**
8. Dados estruturados de empresa local (nome, contatos, Instagram). **1 mudança**
9. Ícones do celular: criar o que falta e remover o favicon antigo. **3 mudanças**

## Prioridade 4 — Textos para lojistas (item 2)
10. Mostrar de novo a nota 4,9/5 com 55 avaliações (consulta de 09/12/2026). **1 mudança**
11. Revisar títulos e chamadas com frases mais curtas e diretas (início, catálogo, viagens, conta). **4 mudanças**
12. Revisar o FAQ: como comprar, viagens, compras à distância. **1 mudança**

## Prioridade 5 — Visual e responsividade (item 1)
13. Testar início, catálogo, viagens e conta em celular, tablet e computador, com capturas de tela. **1 rodada de testes**
14. Corrigir o que o teste mostrar (espaçamento, cortes, botão flutuante sobre conteúdo). **cerca de 4 mudanças, uma por área**
15. Opcional: transformar catálogo e viagens em páginas próprias para aparecerem no Google. **3 mudanças grandes**

## Prioridade 6 — Desempenho e acessibilidade (item 4)
16. Revisão de contraste, rótulos de botões, foco do teclado e movimento reduzido. **cerca de 3 mudanças**
17. Carregar imagens do catálogo só ao chegar nelas e reduzir o estilo embutido da página inicial. **2 mudanças**

## Prioridade 7 — Limpeza de template (item 6)
18. Reescrever o README para a Paranatour. **1 mudança**
19. Tirar comentários de template do cabeçalho do site. **1 mudança**

## Detalhes técnicos
- Página única em src/routes/index.tsx; o CSS fica embutido como string de mais ou menos 10 KB. O ponto 15 criaria src/routes/catalogo.tsx e viagens.tsx, cada uma com head() próprio.
- Canônico e og:url: https://page-seed-garden.lovable.app (trocar por paranatour.com.br quando o domínio for migrado).
- Selo: publish_settings--set_badge_visibility(true).
- SQL: manter setup.sql, review-protection.sql, catalog.sql (sem linhas de contato) e customer-profiles.sql; os dados de lojas já estão no banco.
- Nada é publicado sem seu pedido.
