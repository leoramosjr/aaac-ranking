---
name: aaac-ranking-product
description: Use when planning or implementing product behavior, domain rules, information architecture, scope, privacy, or roadmap for the AAAC Ranking university League of Legends platform; do not use for unrelated generic product work.
metadata:
  short-description: Product rules and roadmap for AAAC Ranking
---

# AAAC Ranking — produto

Use this skill as the product source of truth for the AAAC Ranking, um leaderboard universitário de League of Legends da PUCRS desenvolvido pelo Diretório de E-sports da AAAC Raposas.

## Referências

- Leia [MVP e regras de negócio](references/mvp-rules.md) para decisões que já fazem parte do protótipo.
- Leia [roadmap futuro](references/future-roadmap.md) quando a tarefa tocar em funcionalidades posteriores ao MVP ou em decisões de extensibilidade.

## Regras de decisão

- Separe sempre o que é MVP/protótipo do que é roadmap. Funcionalidade futura pode ter ponto de extensão visual ou de dados, mas não deve aparecer como funcional no MVP sem pedido explícito.
- Preserve as decisões já fechadas: alunos ativos da PUCRS, servidor BR, Ranked Solo/Duo, jogadores Unranked fora do leaderboard, ordenação por elo/divisão/LP e desempates definidos na referência.
- O MVP é exclusivamente UX/UI e prototipação navegável. Use dados mockados; não crie backend real, autenticação real, e-mail real, banco de produção ou integração real com a Riot API sem uma solicitação específica.
- Respeite a separação entre dados públicos e autenticados. Nome real, curso e Riot ID completo são dados autenticados; não exponha e-mail institucional de terceiros.
- O nome “AAAC Ranking” é provisório. Não apresente o produto como oficial da Riot Games ou como uma plataforma oficial da PUCRS.
- Ao alterar uma regra ou escopo, sinalize a decisão conflitante em vez de inventar uma nova regra silenciosamente.

## Ao trabalhar em uma solicitação

1. Classifique a solicitação como MVP, preparação para o futuro ou funcionalidade futura.
2. Consulte a referência correspondente antes de alterar fluxos, dados, ranking ou privacidade.
3. Mantenha a experiência centrada em descobrir rapidamente quem está no topo, por que está nessa posição e como explorar outros jogadores.
4. Cubra estados de loading, vazio, erro, cooldown e usuário autenticado quando a tela afetada precisar deles.
5. Para dados mockados, mantenha variedade suficiente para demonstrar filtros e ranking realista, com pelo menos 30 jogadores quando a tarefa envolver o leaderboard completo.
