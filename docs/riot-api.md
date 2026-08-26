# Integração com League of Legends

Este documento registra o contrato da integração do AAAC Ranking com a Riot
Games API e separa o que já é alimentado pela Riot do que ainda pertence ao
protótipo.

## Escopo atual

O perfil é consultado pela rota:

```text
/profile/{gameName}/{tagLine}
```

Para a conta demonstrativa, por exemplo:

```text
/profile/Yahkiin/BR1
```

O navegador não acessa a Riot diretamente. A tela usa TanStack Query para
chamar a Server Function `lookupRiotAccount`; essa função executa as chamadas
à Riot no servidor e retorna apenas o modelo necessário para a interface.

## Fluxo oficial de consulta

O Riot ID é a combinação de `gameName` e `tagLine`. O fluxo implementado segue
a recomendação atual da Riot de usar Riot ID para localizar a conta e PUUID ou
summoner ID nos endpoints seguintes:

1. `Account-V1` — `GET`
   `https://americas.api.riotgames.com/riot/account/v1/accounts/by-riot-id/{gameName}/{tagLine}`
   para obter o PUUID.
2. `Summoner-V4` — `GET`
   `https://br1.api.riotgames.com/lol/summoner/v4/summoners/by-puuid/{puuid}`
   para obter nível e ícone de perfil. O PUUID continua sendo o identificador
   de ligação entre as consultas.
3. `League-V4` — `GET`
   `https://br1.api.riotgames.com/lol/league/v4/entries/by-puuid/{puuid}`
   para obter as filas ranqueadas. O PUUID retornado na primeira etapa é
   reutilizado diretamente, pois a resposta atual de Summoner-V4 pode não
   fornecer `summoner.id`.
4. `Match-V5` — `GET`
   `https://americas.api.riotgames.com/lol/match/v5/matches/by-puuid/{puuid}/ids?start={start}&count=100&queue=420`
   para obter páginas de partidas de Ranked Solo/Duo. O código avança o `start`
   até a última página, consulta os detalhes de todos os IDs, filtra o
   participante pelo PUUID e calcula os agregados. A posição registrada usa
   primeiro `teamPosition` e, quando necessário, `individualPosition`.
5. O código seleciona apenas `queueType === "RANKED_SOLO_5x5"`, que representa
   Ranked Solo/Duo. Outras filas não são usadas para o card principal do
   perfil.

Os hosts são intencionais: `americas` é o routing regional para Account-V1 e
`br1` é o routing de plataforma da conta brasileira. Não usar `na1`, `euw1` ou
um host regional para endpoints que exigem plataforma.

## Autenticação e segurança

A chave deve existir somente no ambiente do servidor:

```env
RIOT_API_KEY=coloque-a-chave-no-ambiente-local-ou-do-servidor
```

Regras obrigatórias:

- nunca usar `VITE_RIOT_API_KEY`;
- nunca colocar a chave em código, commit, log, resposta HTTP ou bundle do
  navegador;
- manter `.env.local` fora do versionamento;
- usar HTTPS fora do desenvolvimento local;
- usar uma chave por produto e revogar qualquer chave que tenha sido exposta.

A requisição server-side envia a chave no header `X-Riot-Token`. O fato de uma
resposta `401` ou `403` ocorrer não significa que a chave não foi enviada: a
Riot pode ter rejeitado a credencial, ou ela pode estar ausente, expirada,
bloqueada ou sem permissão para aquele caminho.

Chaves de desenvolvimento desativam após 24 horas. Elas servem para protótipo
e desenvolvimento, não para publicação aberta. Para um produto público, é
necessário registrar o produto e solicitar uma chave adequada no Developer
Portal.

## Códigos de resposta tratados

O servidor decide pelo status HTTP, sem depender do corpo de erro, pois a Riot
não garante um formato estável para respostas que não sejam `200`.

| Status                 | Tratamento no AAAC Ranking                                               |
| ---------------------- | ------------------------------------------------------------------------ |
| `200`                  | Normaliza e retorna os dados do perfil.                                  |
| `401`                  | Retorna `invalid_key`; verificar se `RIOT_API_KEY` existe e está válida. |
| `403`                  | Retorna `invalid_key`; verificar credencial, caminho e permissões.       |
| `404`                  | Retorna `not_found`; Riot ID ou recurso não encontrado.                  |
| `429`                  | Retorna `rate_limited` e preserva `Retry-After` quando fornecido.        |
| `5xx` ou falha de rede | Retorna `unavailable` sem expor detalhes internos.                       |

O TanStack Query está configurado com `retry: false` para evitar repetir
automaticamente consultas que podem falhar por credencial, Riot ID inválido ou
limite de requisições. A atualização manual usa `staleTime` de dois minutos.
O botão não dispara uma nova consulta dentro dessa janela, evitando duplicar as
dezenas de chamadas do histórico. Em `429`, a interface utiliza o
`Retry-After` retornado pela Riot; quando ele não existe, aplica dois minutos
como fallback local e mantém o último perfil válido na tela.

## Dados reais e dados demonstrativos

Já vêm da Riot:

- Riot ID retornado pela Account-V1;
- nível e `profileIconId` do Summoner-V4;
- tier, divisão, LP, vitórias e derrotas de Ranked Solo/Duo;
- win rate calculada a partir de vitórias e derrotas da fila;
- campeão mais jogado em todas as partidas de Ranked Solo/Duo disponíveis para
  o PUUID, calculado pelo Match-V5.
- lane registrada em cada partida e lane principal calculada no histórico
  completo do PUUID, também pelo Match-V5.

Ainda são demonstrativos ou dependem de dados internos do produto:

- nome civil e curso, salvo na sessão local da demonstração;
- posição no ranking global da atlética;
- posição no ranking por rota/lane.

As posições do Match-V5 são normalizadas para `TOP`, `JUNGLE`, `MID`, `ADC` e
`SUPPORT`: `MIDDLE` vira `MID`, `BOTTOM` vira `ADC` e `UTILITY` vira
`SUPPORT`. Valores `INVALID`, `NONE`, vazios ou desconhecidos ficam como
`A definir`. A lane principal conta todas as partidas disponíveis, ignora as
partidas sem posição e, em caso de empate, escolhe a posição encontrada mais
recentemente.

O card de campeão considera todas as partidas de Ranked Solo/Duo que o Match-V5
retornar para o PUUID, não apenas uma janela fixa. O percentual só é exibido
quando os detalhes de todo o conjunto são carregados, evitando um valor parcial
caso uma requisição falhe. A Riot API pode limitar o volume de chamadas; para
contas com histórico muito grande, são necessários cache, persistência no
backend e uma chave com limites adequados.

O bloco `Recent matches` exibe as cinco partidas mais recentes dessa mesma
amostra. São mostrados resultado, campeão, duração, CS, K/D/A e tempo relativo
da partida. Se a consulta real não estiver configurada, apenas a conta mock usa
os três registros demonstrativos locais.

## Próxima etapa da integração

Para persistir os dados e permitir consultas completas sem refazer todo o
histórico a cada carregamento, continuar usando `Match-V5`:

1. buscar IDs de partidas por PUUID;
2. buscar os detalhes de cada partida pelo ID;
3. filtrar o participante pelo PUUID da conta;
4. persistir partidas recentes e agregados no backend, com cache e atualização
   controlada;
5. ampliar a janela de consulta quando houver necessidade de um histórico maior.

O ranking interno da atlética deve ser calculado pelo próprio banco de dados a
partir das regras do produto. Ele não deve ser confundido com MMR/ELO: a Riot
proíbe criar alternativas aos sistemas oficiais de habilidade.

Para validar posse da conta no cadastro, a sessão local atual é apenas uma
demonstração. O caminho de produção é Riot Sign On (RSO/OAuth), disponível para
desenvolvedores com chave de produção aprovada.

## Checklist de manutenção

- [x] Riot ID na URL e validação server-side.
- [x] Account-V1, Summoner-V4 e League-V4 com routing correto para BR e PUUID.
- [x] `X-Riot-Token` enviado somente no servidor.
- [x] `401`, `403`, `404`, `429` e falhas `5xx` tratados sem expor a chave.
- [x] `Retry-After` respeitado em respostas `429`.
- [x] Fallback demonstrativo limitado à conta mock quando não há chave.
- [x] Aviso legal da Riot Games visível no rodapé global do produto.
- [x] Conectar Match-V5 com paginação para o campeão mais jogado em todo o
      histórico disponível de Solo/Duo.
- [x] Conectar Match-V5 para exibir as cinco partidas recentes de Solo/Duo.
- [x] Normalizar a lane registrada por partida e calcular a lane principal no
      histórico disponível de Solo/Duo.
- [ ] Persistir Match-V5 para partidas recentes e contagem histórica por campeão.
- [ ] Persistir ranking da atlética e calcular posições global/lane.
- [ ] Substituir sessão local por autenticação/RSO em produção.

## Referências oficiais

- [Documentação de League of Legends da Riot](https://developer.riotgames.com/docs/lol)
- [Developer Portal: chaves, códigos de resposta e rate limits](https://developer.riotgames.com/docs/portal)
- [Referência dos endpoints da Riot API](https://developer.riotgames.com/apis)
