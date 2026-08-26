---
name: aaac-ranking-design
description: Use when creating or revising AAAC Ranking screens, components, visual language, responsive behavior, interactions, or UX states for the PUCRS esports leaderboard.
metadata:
  short-description: Visual system and UX for AAAC Ranking
---

# AAAC Ranking — design e UX

Use esta skill para qualquer trabalho visual do AAAC Ranking. O ranking é o produto principal; landing page, perfil e onboarding devem reforçar essa descoberta competitiva sem virar um dashboard corporativo ou uma cópia do cliente de League of Legends.

## Referências

- Leia [design system](references/design-system.md) para tokens, superfícies, tipografia, ranks e componentes.
- Leia [telas e interações](references/screens-and-interactions.md) para fluxos, responsividade, popovers e estados.
- Consulte [MVP e regras de negócio](../aaac-ranking-product/references/mvp-rules.md) antes de alterar conteúdo, privacidade ou comportamento do ranking.
- Consulte [roadmap futuro](../aaac-ranking-product/references/future-roadmap.md) quando uma mudança precisar preparar escolas, atléticas, equipes, campeonatos, temporadas ou Hall da Fama.

## Princípios obrigatórios

- Mobile-first, com cards compactos e leitura confortável com uma mão.
- Visual exclusivamente dark, moderno, premium e competitivo.
- Fundo predominante `#1c1c1c`, roxo institucional `#640168` e accent neon/ciano `#6deee0`.
- Use glow, gradientes e microinterações com moderação; a interface não deve parecer cyberpunk exagerada, excessivamente translúcida ou saturada.
- Dê prioridade visual a posição, nickname, elo, LP, lane e win rate.
- O Top 3 precisa parecer uma conquista; não use um pódio infantil nem três caixas genéricas.
- Informações essenciais não podem depender de hover. No desktop, popovers são complementares; no mobile, use toque ou navegação para perfil.
- Toda tela relevante deve ter estados de loading, vazio, erro e, quando aplicável, autenticação, Unranked e cooldown.
- Quando uma feature futura aparecer, apresente-a como extensão planejada ou ponto de extensão, não como funcionalidade disponível no MVP.

## Processo de trabalho

1. Identifique se a alteração é uma tela, componente, fluxo ou estado.
2. Preserve os tokens e a hierarquia já definidos.
3. Valide desktop e mobile, incluindo toque em vez de apenas hover.
4. Verifique privacidade em estados deslogado e autenticado.
5. Verifique que a composição continua preparada para dimensões futuras de ranking sem introduzir navegação fictícia.
