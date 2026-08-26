# AAAC Ranking — design system

## Direção visual

Sensação desejada: uma plataforma universitária de e-sports que poderia realmente ser usada para descobrir o melhor jogador de League da PUCRS. O visual deve combinar competição, tecnologia e universidade, com clareza suficiente para consulta rápida.

## Tokens essenciais

- Fundo principal: `#1c1c1c`.
- Primária institucional: `#640168`.
- Accent energético: `#6deee0`.
- Superfícies: variações escuras do fundo, com contraste suficiente para cards e navegação.
- Use o roxo em CTAs, seleção, gradientes e destaques.
- Use o ciano em bordas, indicadores ativos, links de ação, pequenos gradientes, estatísticas e glow sutil.
- Não use gradiente ou glow em todos os componentes; o fundo escuro deve continuar dominante.

## Tipografia e hierarquia

Use uma fonte moderna, geométrica e esportiva nos títulos e uma fonte extremamente legível para corpo, filtros e estatísticas.

Hierarquia mínima:

1. posição do ranking e títulos da tela;
2. nickname e elo;
3. LP, lane e win rate;
4. vitórias/derrotas e metadados;
5. informações acadêmicas e textos auxiliares.

Números de posição, LP e indicadores competitivos devem ser escaneáveis em poucos segundos.

## Elo

Cada elo pode ter variações discretas de borda, badge, ícone, texto ou glow inspiradas nas cores tradicionais de Iron, Bronze, Silver, Gold, Platinum, Emerald, Diamond, Master, Grandmaster e Challenger.

Não pinte o card inteiro com a cor do elo. Master, Grandmaster e Challenger podem ter impacto visual maior, mas a identidade AAAC Ranking sempre deve dominar.

## Componentes

Priorize componentes que se combinam entre telas:

- navbar responsiva;
- tabs para Geral, Lane e Curso;
- pódio Top 3;
- ranking card horizontal no desktop e compacto no mobile;
- chips de filtros;
- toolbar de busca e botão de filtros;
- bottom sheet/drawer de filtros no mobile;
- popover complementar do jogador;
- card de estatísticas;
- card de partida;
- badges de elo e estado;
- skeleton com a mesma geometria do conteúdo;
- alertas de erro, vazio e atualização.

Evite tabela tradicional como representação principal no smartphone, dashboard empresarial, sidebar administrativa, excesso de gráficos e cards gigantes para informação simples.
