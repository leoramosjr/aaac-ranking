# TODO — armazenamento do JWT no cliente

## Estado atual

O token JWT retornado por `POST /api/auth/login` é guardado em
`localStorage` no browser (`src/core/api/client.ts`, chave
`aaac-ranking-token`) e enviado em cada chamada autenticada como header
`Authorization: Bearer <token>`.

Essa é a opção mais simples de integração, mas tem uma fraqueza conhecida:
qualquer XSS na aplicação consegue ler `localStorage` e roubar o token.

## Alternativa mais segura (não implementada)

Como o frontend é TanStack Start (tem um servidor próprio, não é só SPA
estática), o caminho mais seguro é fazer o **servidor do TanStack Start
proxiar as chamadas autenticadas para o backend** e guardar o JWT em um
cookie `httpOnly` (inacessível a JavaScript no browser). O fluxo seria:

1. `POST /api/auth/login` continua batendo direto no backend a partir de uma
   server function;
2. a server function, ao receber o token, grava um cookie `httpOnly` +
   `Secure` + `SameSite=Lax` na resposta, em vez de devolver o token para o
   cliente;
3. toda chamada autenticada subsequente passa por uma server function/rota
   proxy do próprio TanStack Start, que lê o cookie no servidor e anexa o
   header `Authorization` antes de repassar ao backend;
4. o cliente (browser) nunca vê o valor do token.

## Por que não foi feito agora

Decisão consciente ao integrar o frontend com o backend real: priorizar
destravar o fluxo ponta a ponta (login, vínculo de conta Riot, ranking,
perfil) com a abordagem mais simples primeiro. O proxy via cookie
`httpOnly` é mais trabalho (rotas de servidor adicionais para cada endpoint
autenticado, ou um proxy genérico) e não bloqueia o uso do produto.

## Outras limitações relacionadas

- O token expira em 60 minutos (`JWT_EXPIRATION_MINUTES` no backend) e não
  existe endpoint de refresh — ao expirar, o usuário precisa logar de novo.
  Isso vale tanto para a estratégia atual quanto para a do cookie
  `httpOnly`.
- Enquanto o token estiver em `localStorage`, ele sobrevive a fechar a aba/
  navegador (sessão "lembrada"); um cookie de sessão teria o mesmo
  comportamento se não for marcado como cookie de sessão.

## Quando revisitar

Antes de expor o produto publicamente (fora de ambiente de desenvolvimento/
demonstração controlada), migrar para o proxy com cookie `httpOnly`.
