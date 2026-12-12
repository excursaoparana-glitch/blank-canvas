# Restaurar a nota do Google

## O que será feito
Voltar a mostrar, na seção de avaliações da página inicial, a nota **4,9/5** com **55 avaliações no Google**, deixando claro que é a consulta de 09/12/2026 e não um valor ao vivo. O botão "Ver avaliações no Google" continua levando ao mesmo link.

**1 mudança**, só no texto dessa seção. Sem nomes ou depoimentos inventados.

## O que não será feito agora
- Os arquivos do banco não serão removidos e o banco não será alterado.
- Nenhuma outra mudança no código ou no site, e nada será publicado.

## Detalhes técnicos
- Arquivo: src/routes/index.tsx, bloco `#avaliacoes` (`.pt-review-card`): incluir a nota, a contagem e a data da consulta acima do botão.
- Conferir depois com o resultado da compilação e uma captura de tela da seção.
