---
name: aaac-ranking-frontend
description: Use when implementing or reviewing the AAAC Ranking web app in this repository, including TanStack Start routes, React components, Tailwind styling, mock data, responsive states, and future-ready domain boundaries.
metadata:
  short-description: Frontend workflow for the AAAC Ranking app
---

# AAAC Ranking — frontend

Use esta skill para alterações no app localizado em `D:\aaac-ranking`. O repositório é um protótipo TanStack Start com React, TypeScript, TanStack Router, TanStack Query e Tailwind CSS.

## Referências

- Leia [mapa de implementação](references/implementation-map.md) antes de criar rotas, tipos, dados mockados ou fluxos principais.
- Para decisões visuais, use `aaac-ranking-design` e leia suas referências relevantes.
- Para regras de negócio e roadmap, use `aaac-ranking-product` e leia `mvp-rules.md` ou `future-roadmap.md` conforme a tarefa.

## Limites do MVP

- Implemente UX/UI navegável com dados mockados.
- Não adicione chamadas reais à Riot API, segredos, autenticação real, envio de e-mail, banco de produção ou infraestrutura externa sem pedido explícito.
- Simule login, verificação de e-mail, vínculo de Riot ID, atualização, cooldown e erros de API no cliente de forma determinística.
- Mantenha a interface preparada para substituir mocks por serviços reais sem reescrever a apresentação.

## Regras do repositório

- Preserve o padrão file-based routing do TanStack Router em `src/routes`.
- Não edite manualmente `src/routeTree.gen.ts` quando ele puder ser regenerado pelo script do projeto.
- Reutilize o alias `#/*` e as configurações existentes antes de introduzir novas convenções.
- Prefira tipos e componentes pequenos, sem colocar todo o domínio ou toda a tela em um único arquivo.
- Depois de alterações relevantes, execute `yarn lint`, `yarn check` e `yarn build`.

## Extensibilidade

Mesmo no protótipo, mantenha separados jogador, conta Riot, perfil acadêmico, dimensão do ranking, temporada, equipe e competição. Não codifique o modelo como se curso fosse a única dimensão possível: o roadmap inclui escola, atlética, equipes, campeonatos, temporadas, rankings históricos, Hall da Fama e uma futura validação alternativa de alumni.

Ao implementar uma tela, preserve as variações deslogado/autenticado, Unranked, loading, vazio, erro e cooldown que façam sentido para o fluxo.
