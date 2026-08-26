# AAAC Ranking — roadmap futuro

Estas funcionalidades foram mencionadas como evoluções do produto. Elas devem orientar a arquitetura visual e os tipos de dados, mas não devem ser ativadas no MVP sem solicitação explícita.

## Validação e participação

### Alumni

A regra do MVP aceita somente e-mail institucional ativo. Como a conta institucional de diplomados pode deixar de existir após o período de retenção da universidade, preparar uma futura alternativa de validação para alumni antigos, sem enfraquecer a verificação dos alunos ativos.

### Tipos de vínculo

O modelo pode futuramente distinguir aluno, alumni, professor e funcionário. A categoria não precisa aparecer no ranking principal e não deve ser usada para inventar regras de classificação agora.

## Novas dimensões de ranking

Preparar a navegação, filtros e modelo para:

- ranking por escola;
- ranking por atlética;
- ranking entre atléticas;
- ranking por outras comunidades universitárias.

Essas dimensões devem ser extensões do mesmo conceito de leaderboard, não cópias isoladas de telas.

## Competição e comunidade

Planejar, sem implementar no MVP:

- equipes e seus jogadores;
- campeonatos;
- confrontos ou eventos competitivos;
- histórico de temporadas;
- rankings de temporadas anteriores;
- Hall da Fama.

Ao criar componentes atuais, evite nomes e estruturas que impeçam agrupamento por equipe, temporada ou competição no futuro.

## Diretrizes de extensibilidade

- Separe jogador, conta Riot, vínculo acadêmico, dimensão de ranking, temporada e competição como conceitos distintos.
- Não grave curso, escola, atlética ou equipe como texto obrigatório dentro de uma única estrutura de ranking se a tarefa tocar no modelo de dados.
- Trate a temporada atual como um contexto selecionável no futuro, mesmo que o MVP mostre somente a temporada vigente.
- Preserve a distinção entre ranking individual, ranking de equipe e classificação de campeonato.
- Mantenha o Hall da Fama como uma camada histórica/curatorial, não como mais um filtro do leaderboard atual.

## Ordem sugerida de evolução

1. validação alternativa de alumni e tipos de vínculo;
2. escolas e atléticas;
3. temporadas e histórico;
4. equipes;
5. campeonatos;
6. Hall da Fama.

Essa ordem é uma recomendação de produto, não uma autorização para implementar as fases futuras junto com o MVP.
