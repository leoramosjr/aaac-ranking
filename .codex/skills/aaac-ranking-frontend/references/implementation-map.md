# AAAC Ranking — mapa de implementação

## Base atual

- Aplicação: TanStack Start + Vite.
- UI: React 19, TypeScript e Tailwind CSS 4.
- Rotas: TanStack Router com arquivos em `src/routes`.
- Dados/fetch futuro: TanStack Query já está disponível.
- Alias de imports: `#/*` aponta para `src/*`.
- Scripts úteis: `yarn dev`, `yarn build`, `yarn lint`, `yarn check`.

## Organização sugerida

Quando o produto crescer, prefira uma separação semelhante a:

- `src/components/` para componentes visuais reutilizáveis;
- `src/features/ranking/` para pódio, leaderboard, filtros e estados;
- `src/features/player/` para perfil, estatísticas e histórico;
- `src/features/auth/` para login e onboarding simulados;
- `src/data/` para mocks e adaptadores;
- `src/domain/` para tipos e regras puras;
- `src/routes/` apenas para composição, loaders e navegação.

Não é obrigatório criar todos esses diretórios em uma única tarefa. Use a separação quando a complexidade justificar.

## Tipos de domínio recomendados

Se a tarefa exigir novos tipos, mantenha conceitos independentes:

- `PlayerProfile`: identidade pública e, quando permitido, dados autenticados;
- `RiotAccount`: Riot ID, tag, servidor e identificador futuro;
- `AcademicProfile`: curso, vínculo e futuras associações de escola/atlética;
- `RankedSnapshot`: elo, divisão, LP, win rate, vitórias, derrotas e temporada;
- `MatchSummary`: resultado, campeão, lane, K/D/A, CS, duração e data;
- `RankingDimension`: geral, lane, curso, escola, atlética ou futura dimensão equivalente;
- `Season`: temporada atual ou histórica;
- `Team` e `Competition`: extensões futuras para equipes e campeonatos;
- `HallOfFameEntry`: registro histórico/curatorial, separado do ranking ativo.

Os nomes são uma orientação de fronteiras, não uma exigência de schema completo no protótipo.

## Rotas e superfícies

O protótipo deve conseguir representar, conforme solicitado:

- landing page;
- ranking geral, por lane e por curso;
- busca/jogadores;
- perfil de jogador;
- login;
- cadastro;
- verificação de e-mail;
- vínculo de Riot ID;
- confirmação de cadastro;
- meu perfil.

Não crie rotas funcionais para escolas, atléticas, equipes, campeonatos, temporadas históricas ou Hall da Fama apenas porque estão no roadmap. Se for necessário demonstrar preparação, use dados/tipos extensíveis ou estados desabilitados claramente identificados.

## Verificação

Para mudanças de UI, confira pelo menos a leitura mobile do ranking e do perfil. Para mudanças de rotas ou tipos, rode:

```text
yarn lint
yarn check
yarn build
```

Se a geração de rotas for necessária, use o script existente do projeto em vez de editar o arquivo gerado manualmente.
