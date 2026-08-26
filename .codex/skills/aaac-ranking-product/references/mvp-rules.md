# AAAC Ranking — MVP e regras de negócio

## Objetivo

O produto responde rapidamente:

- quem é o melhor jogador de League of Legends da PUCRS;
- quem lidera cada lane ou curso;
- qual é o elo de um jogador;
- como está seu histórico de partidas;
- quais são os principais indicadores da comunidade.

O público inicial é formado por alunos ativos da PUCRS com e-mail institucional ativo. O vínculo de aluno não precisa ser exibido publicamente como categoria.

## Escopo do protótipo

Criar um protótipo web responsivo e navegável, com dados fictícios, cobrindo:

- Landing Page;
- Ranking Geral;
- ranking por Lane;
- ranking por Curso;
- busca de jogadores e filtros;
- Perfil de Jogador;
- histórico de partidas;
- login, cadastro, verificação de e-mail, onboarding e vínculo simulado de Riot ID;
- Meu Perfil;
- estados de loading, vazio, erro, jogador Unranked e cooldown de atualização.

Não implementar neste escopo backend real, banco real, autenticação real, confirmação real de e-mail, integração real com a Riot Games API ou lógica de produção.

## Ranking

- Servidor: BR.
- Fila considerada: exclusivamente Ranked Solo/Duo.
- Flex não influencia o ranking nesta versão.
- Jogador Unranked pode ter perfil, mas não aparece no leaderboard principal.
- Lane principal e campeão mais jogado representam a temporada atual inteira quando demonstrados no protótipo.
- Ordenação principal: elo, divisão, LP.
- Desempates: win rate e, depois, número de vitórias.
- A representação deve permitir diferenciar jogadores da mesma divisão por LP, inclusive abaixo de Master.
- Categorias disponíveis: Geral, Por Lane e Por Curso.
- Deixar espaço de navegação para Escola e Atlética sem tratá-las como funcionais no MVP.

## Dados exibidos

No ranking, pódio e cards, priorize:

1. posição;
2. nickname;
3. elo/divisão;
4. LP;
5. lane;
6. win rate;
7. vitórias e derrotas;
8. informações secundárias.

O perfil pode mostrar ícone de invocador, Riot ID, elo, posição no ranking, posição por lane, estatísticas, campeão mais jogado e histórico enxuto de partidas: vitória/derrota, campeão, lane, K/D/A, CS, duração e data relativa.

## Privacidade

Usuário não autenticado pode ver nickname, elo, LP, vitórias, derrotas, win rate, lane, ícone e posição no ranking.

Usuário autenticado também pode ver nome real, curso e Riot ID completo. Nunca exibir e-mail institucional, senha ou dados privados de autenticação de outros usuários.

No desktop, informações adicionais podem aparecer em popover ao passar o mouse sobre jogador do pódio ou leaderboard. No mobile, usar toque ou levar ao perfil; informação essencial nunca deve depender apenas de hover.

## Cadastro simulado

O fluxo deve demonstrar:

1. nome, e-mail institucional e senha;
2. verificação simulada de código de 6 dígitos;
3. nome completo e curso, sem validação automática do curso;
4. Riot ID, tag e servidor BR;
5. conta encontrada, confirmação e entrada no ranking.

Permitir apenas uma conta de League por usuário no modelo do protótipo. Se a conta estiver Unranked, mostrar o perfil normalmente e explicar que ela entrará no ranking após obter classificação em Solo/Duo.

## Atualização simulada

O perfil deve comunicar uma fonte futura na Riot API com “Atualizado há …”, estado de atualização, erro e dados salvos. O botão de atualização usa cooldown de 2 minutos no protótipo; durante o cooldown, mostrar o tempo restante.

## Dados mockados

Quando o leaderboard completo for necessário, use pelo menos 30 jogadores fictícios, com cursos, lanes, campeões e elos variados. Inclua ao menos um Challenger, dois Grandmasters, Masters, Diamonds, Emeralds, Platinums e Golds, com maior concentração entre Platinum, Emerald e Diamond.
