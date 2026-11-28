# AGENTS.md — AAAC Ranking (front end)

Orientações para agentes de código e pessoas que trabalham neste repositório.

## Branch principal

**Por enquanto, `integracao` é a branch principal, no lugar da `main`.**

- Crie as branches de trabalho a partir de `integracao`.
- Abra os PRs com destino a `integracao`.
- Não faça merge nem push na `main` sem pedido explícito.

Remova esta seção quando a `main` voltar a ser a principal.

## Projeto

TanStack Start, React, TypeScript, Tailwind e TanStack Query. Consome a API do
backend `PUCRS` (repositório separado).

- `src/core`: cliente da API (`src/core/api/`), utilitários e integrações;
- `src/modules/<domínio>`: páginas, componentes, hooks e tipos de cada domínio;
- `src/shared`: componentes e serviços usados por mais de um módulo;
- `src/routes`: apenas definição de rotas.

`src/routeTree.gen.ts` é gerado. Não edite à mão.

## Comandos

```bash
yarn install
yarn dev            # http://localhost:3000
yarn tsc --noEmit
yarn lint
yarn build
```

O `build` não acusa erros de tipo: rode também o `tsc`.

O lockfile é o `yarn.lock`. Não adicione `package-lock.json`.

## Escopo das alterações

- Altere apenas o que faz parte da feature ou correção em andamento.
- Não refatore, renomeie, reformate nem "melhore" código fora desse escopo.
- Não rode formatação no projeto inteiro; formate só os arquivos que você mudou.
- **Problema encontrado fora do escopo:** não corrija. Deixe um comentário no
  ponto do código (`// TODO(UL-n): descrição do problema`), avise quem pediu a
  tarefa e indique a abertura de um card paralelo para resolver depois.
- **Mudança fora do escopo indispensável para a feature:** faça o mínimo,
  comente no código o motivo, informe na descrição do PR e indique um card
  paralelo se ficar algo pendente.
- Se o número do card ainda não existir, escreva `TODO(card pendente)`.

## Desenvolvimento

- Siga o padrão dos arquivos vizinhos: nomes, estrutura e estilo (Prettier sem
  ponto e vírgula e com aspas simples).
- Toda chamada à API passa por `src/core/api/`, com os tipos conferidos contra os
  DTOs do backend.
- Trate os estados de carregamento, erro e vazio como estados diferentes.
- Não adicione dependências sem combinar antes.
- Textos de interface em português.

## Guard rails

- Nunca commite segredos, `.env` ou arquivos específicos da sua máquina.
- A chave da Riot existe só no backend. Não chame a Riot API pelo front (o Data
  Dragon, usado para imagens e nomes, é permitido).
- Variáveis `VITE_*` ficam visíveis no navegador: não coloque segredos nelas.
- Não reintroduza dados mockados em telas já ligadas ao backend.
- Commit e push só quando pedido. Não use `push --force` nem reescreva histórico
  sem pedido explícito.
- Não apague arquivos ou branches fora do escopo.
- Antes de entregar, informe o que foi validado e o que não foi.

## Cards

As tarefas ficam no board "AAAC Ranking" no Trello, com títulos `UL-n · ...` e
tamanho máximo M. Cite o número do card na mensagem do commit.

As instruções em `.codex/skills/` são da fase de protótipo com mocks; onde
divergirem deste arquivo, vale este.
