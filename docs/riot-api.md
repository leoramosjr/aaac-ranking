# Integração com League of Legends

A partir da integração com o backend `PUCRS` (AAAC Ranking API), este
frontend **não chama mais a Riot Games API diretamente**. Toda consulta a
dados de conta, elo, partidas e estatísticas passa pelo backend, que já
mantém sua própria integração com a Riot API (Account-V1, Summoner-V4,
League-V4, Match-V5), com cache/persistência em banco e uma
`RIOT_API_KEY` que existe somente no ambiente do backend.

Consulte a documentação da integração real em
[`../../PUCRS/docs/guidelines/`](../../PUCRS/docs/guidelines/) (etapas
04–16), em especial:

- `05-riot-account.md` — vínculo/desvínculo de conta Riot;
- `14-manual-sync.md` — sincronização manual sob demanda;
- `12-player-profile.md` / `13-match-history.md` — perfil público e
  histórico de partidas.

Este frontend consome esses dados via `src/core/api/` (client tipado) e os
hooks em `src/modules/*/hooks/`, nunca via chamada direta a
`*.api.riotgames.com`. Não reintroduza uma `RIOT_API_KEY` neste
repositório — se for necessário buscar mais dados da Riot, isso deve ser
implementado no backend.
