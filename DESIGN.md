---
version: 0.4.0
name: Pontes-design-system
description: |
  O design system pessoal de um desenvolvedor frontend, criado para dar a todos os seus projetos (Job Application Tracker, Sistema de Finanças e os próximos) a mesma identidade: a de um produto premium, moderno e autoral. Uma grotesca geométrica precisa, uma paleta quente quase monocromática com tema claro e escuro, um único acento bronze, ícones de traço fino e interfaces calmas, densas na medida certa e rápidas.

themes: [light, dark]

colors:
  light:
    canvas: "#FFFFFF"
    surface: "#F7F7F6"
    surface-raised: "#FFFFFF"
    surface-deep: "#EDEDEB"
    text: "#0C0C0B"
    text-secondary: "#3F3E3B"
    text-mute: "#6E6D69"
    text-disabled: "#A8A7A3"
    border: "#E3E3E0"
    border-soft: "#EEEEEC"
    primary: "#0C0C0B"
    on-primary: "#FFFFFF"
    primary-hover: "#2A2926"
    primary-active: "#45443F"
    surface-press: "#E2E2DF"
    accent: "#8A6A3F"
    accent-hover: "#6B5030"
    accent-soft: "rgba(138,106,63,0.16)"
    focus-ring: "#8A6A3F"
    success: "#17714A"
    warning: "#9A5B0B"
    danger: "#C0362C"
    info: "#2A58A6"
    status-surface: "#FFFFFF"
    status-border: "#E3E3E0"
    success-tint: "#E3EEE9"
    warning-tint: "#F3EBE2"
    danger-tint: "#F7E7E6"
    info-tint: "#E5EBF4"
    violet: "#5E41D4"
    violet-tint: "#ECE8FB"
  dark:
    canvas: "#0C0C0B"
    surface: "#141412"
    surface-raised: "#1B1A17"
    surface-deep: "#23211D"
    text: "#F2F0EB"
    text-secondary: "#C9C5BC"
    text-mute: "#8F8A80"
    text-disabled: "#5A5650"
    border: "#2C2A25"
    border-soft: "#201F1B"
    primary: "#F2F0EB"
    on-primary: "#0C0C0B"
    primary-hover: "#D9D5CC"
    primary-active: "#C2BEB4"
    surface-press: "#2E2C27"
    accent: "#C9A46A"
    accent-hover: "#DDBD8A"
    accent-soft: "#2A2218"
    focus-ring: "#C9A46A"
    success: "#62B98C"
    success-soft: "#14241B"
    warning: "#D9A245"
    warning-soft: "#2A2010"
    danger: "#E5736B"
    danger-soft: "#2C1715"
    info: "#82A8DA"
    info-soft: "#141E2B"
    status-border: transparent
    success-tint: "#14241B"
    warning-tint: "#2A2010"
    danger-tint: "#2C1715"
    info-tint: "#141E2B"
    violet: "#A898F0"
    violet-tint: "#1E1830"

typography:
  fontFamilies:
    display: Geist
    ui: Geist
    mono: Geist Mono
  display:
    fontFamily: "{fontFamilies.display}"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: -0.035em
  h1:
    fontFamily: "{fontFamilies.display}"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.03em
  h2:
    fontFamily: "{fontFamilies.display}"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.025em
  h3:
    fontFamily: "{fontFamilies.ui}"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.015em
  h4:
    fontFamily: "{fontFamilies.ui}"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: -0.01em
  body-lg:
    fontFamily: "{fontFamilies.ui}"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "{fontFamilies.ui}"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.55
  body-sm:
    fontFamily: "{fontFamilies.ui}"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "{fontFamilies.ui}"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.4
  caption:
    fontFamily: "{fontFamilies.ui}"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
  overline:
    fontFamily: "{fontFamilies.mono}"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.08em
    textTransform: uppercase
  numeric-xl:
    fontFamily: "{fontFamilies.display}"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.03em
    fontFeatureSettings: "'tnum' 1"
  mono:
    fontFamily: "{fontFamilies.mono}"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5

icons:
  library: Lucide
  stroke: 1.5
  sizes: { sm: 16px, md: 20px, lg: 24px }
  color: currentColor

rounded:
  none: 0px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  full: 9999px

spacing:
  "1": 4px
  "2": 8px
  "3": 12px
  "4": 16px
  "5": 20px
  "6": 24px
  "8": 32px
  "10": 40px
  "12": 48px
  "16": 64px
  "24": 96px

elevation:
  flat: none
  raised-light: "0 1px 2px rgba(20,19,15,0.05)"
  overlay-light: "0 1px 2px rgba(20,19,15,0.06), 0 12px 32px rgba(20,19,15,0.10)"
  raised-dark: "inset 0 1px 0 rgba(255,255,255,0.03)"
  overlay-dark: "0 0 0 1px #2C2A25, 0 16px 40px rgba(0,0,0,0.5)"

motion:
  duration-fast: 160ms
  duration-base: 200ms
  duration-slow: 400ms
  easing-standard: "ease-in-out"
  easing-enter: "cubic-bezier(0.16, 1, 0.3, 1)"

components:
  button:
    sizes: { sm: 32px, md: 40px, lg: 48px }
    paddingX: { sm: 12px, md: 16px, lg: 20px }
    gap: 8px
    rounded: "{rounded.sm}"
    typography: "{typography.label}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-secondary:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.text}"
    borderColor: "{colors.border}"
  button-ghost:
    backgroundColor: transparent
    textColor: "{colors.text-secondary}"
  button-ghost-hover:
    backgroundColor: "{colors.surface-deep}"
    textColor: "{colors.text}"
  button-danger:
    backgroundColor: "{colors.danger}"
    textColor: "#FFFFFF"
  button-icon:
    size: "igual à altura do botão (quadrado)"
    rounded: "{rounded.sm}"
  input:
    height: 40px
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.text}"
    borderColor: "{colors.border}"
    rounded: "{rounded.sm}"
    paddingX: 12px
    typography: "{typography.body-sm}"
  input-focused:
    borderColor: "{colors.text-mute}"
    ring: "0 0 0 3px {colors.accent-soft}"
  input-error:
    borderColor: "{colors.danger}"
  switch:
    width: 36px
    height: 20px
    rounded: "{rounded.full}"
    onColor: "{colors.primary}"
  checkbox:
    size: 18px
    rounded: "{rounded.xs}"
  segmented-control:
    backgroundColor: "{colors.surface-deep}"
    activeBackground: "{colors.surface-raised}"
    rounded: "{rounded.sm}"
  badge:
    height: 24px
    paddingX: 8px
    rounded: "{rounded.full}"
    typography: "{typography.caption}"
  card:
    backgroundColor: "{colors.surface-raised}"
    borderColor: "{colors.border-soft}"
    rounded: "{rounded.md}"
    padding: 20px
  stat-card:
    extends: card
    valueTypography: "{typography.numeric-xl}"
  table:
    rowHeight: 52px
    headerTypography: "{typography.overline}"
    divider: "{colors.border-soft}"
  sidebar:
    width: 240px
    backgroundColor: "{colors.surface}"
    itemHeight: 36px
  modal:
    backgroundColor: "{colors.surface-raised}"
    rounded: "{rounded.lg}"
    padding: 24px
    shadow: "{elevation.overlay-*}"
  toast:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
---

## Sobre

> **Pontes** é o design system pessoal de um desenvolvedor frontend.

Ele não nasceu para uma empresa nem para um cliente. Nasceu para os **meus projetos**: um Job Application Tracker, um Sistema de Finanças e tudo o que vier depois. Cada um resolve um problema diferente, mas todos devem parecer feitos pela mesma pessoa, com o mesmo cuidado.

O que quero transmitir:
- **Premium:** acabamento de produto pago, mesmo sendo uma ferramenta pessoal. Nada de "projeto de fim de semana".
- **Moderno:** tipografia geométrica, tema escuro de verdade, movimento rápido e sutil. A linguagem das melhores ferramentas atuais.
- **Autoral:** uma identidade reconhecível. O bronze, o marfim quente e o preto quente são a assinatura, e não as cores de nenhum framework.

O nome vem de "pontes": cada projeto é uma ponte entre um problema real e uma solução bem construída.

## Princípios

1. **Silencioso.** A interface não disputa atenção com os dados. Cores neutras, uma única cor de destaque, nenhum enfeite.
2. **Preciso.** Alinhamento em grade de 4px, números tabulares, ícones com o mesmo traço. Detalhes pequenos, feitos certo.
3. **Rápido.** Transições de 160 a 200ms em ease-in-out. Nada que faça a pessoa esperar por uma animação.
4. **Meu.** Antes de copiar um padrão popular, pergunte se ele combina com o resto do sistema.

## Visão geral

O sistema adapta a disciplina de grandes marcas (paleta quase monocromática, um acento, regras rígidas) para **interfaces de aplicativo**: dashboards, tabelas, formulários, status e números.

**Características principais:**
- **Geist** em toda a interface, com **Geist Mono** para rótulos técnicos, código e alguns números. Títulos grandes com espaçamento negativo (-0.035em) para um visual compacto e moderno
- Tema escuro quente (`#0C0C0B`, superfícies amarronzadas) e tema claro limpo (branco e cinzas neutros), sem tons pastel
- Bronze como único acento: anel de foco, item ativo, destaque pontual. Fica mais claro no tema escuro (`#C9A46A`) para manter o contraste
- Cantos suaves e consistentes: 8px em botões e campos, 12px em cards, 16px em modais
- Ícones Lucide com traço de 1.5px, sempre ao lado de texto ou com rótulo acessível
- Sombra só em camadas flutuantes (menus, modais, toasts). No tema escuro a profundidade vem de superfícies mais claras e bordas

## Cores

Os nomes dos tokens são **semânticos** (o que a cor faz) e não descritivos (como ela é). Assim, `text` é escuro no tema claro e claro no tema escuro, e o código não muda.

### Distribuição 60 · 30 · 10

| Fatia | O que entra | Tokens |
|---|---|---|
| **60% Base neutra** | Fundos de página e áreas de apoio | `canvas`, `surface` |
| **30% Estrutura** | Cards, bordas, texto e ícones | `surface-raised`, `surface-deep`, `border`, `text*` |
| **10% Cor com função** | ~6% botão primário e switches, ~3% status, gráficos e categorias, ~1% bronze | `primary`, `success`/`warning`/`danger`/`info`, `process-*`, `chart-*`, `accent` |

Vale para os dois temas. Se uma tela passa de 10% de cor, algum destaque está sobrando. O bronze nunca passa de 1%.

### Neutros

| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `canvas` | `#FFFFFF` | `#0C0C0B` | Fundo da página |
| `surface` | `#F7F7F6` | `#141412` | Sidebar, áreas de apoio, fundo de tabela |
| `surface-raised` | `#FFFFFF` | `#1B1A17` | Cards, inputs, modais |
| `surface-deep` | `#EDEDEB` | `#23211D` | Hover, controles segmentados, trilhos |
| `text` | `#0C0C0B` | `#F2F0EB` | Texto principal |
| `text-secondary` | `#3F3E3B` | `#C9C5BC` | Texto de apoio |
| `text-mute` | `#6E6D69` | `#8F8A80` | Legendas, metadados, ícones inativos |
| `text-disabled` | `#A8A7A3` | `#5A5650` | Desabilitado e placeholder |
| `border` | `#E3E3E0` | `#2C2A25` | Bordas de inputs e botões secundários |
| `border-soft` | `#EEEEEC` | `#201F1B` | Divisórias de tabela e cards |

> **Tema claro: limpo, não pastel.** Branco e cinzas neutros. Toda a personalidade quente fica no tema escuro e no bronze.

### Marca

| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `primary` | `#0C0C0B` | `#F2F0EB` | Botão primário, switch ligado, toast |
| `on-primary` | `#FFFFFF` | `#0C0C0B` | Texto sobre `primary` |
| `accent` | `#8A6A3F` | `#C9A46A` | Anel de foco, item ativo na navegação, destaques pontuais |
| `accent-soft` | bronze 16% | `#2A2218` | Fundo do anel de foco, selo "Pro" |

**Regra do bronze:** no máximo uma ocorrência por área visível, fora o anel de foco. Ele nunca vira fundo de botão grande.

### Semânticas

Sempre acompanhadas de ícone e texto, nunca só pela cor.

**Selos de status** usam fundo `*-tint` da própria cor (no claro, 12% da cor sobre branco) com texto e ícone na cor do status, nos dois temas.
**Alertas** mudam por tema: no claro, fundo branco com borda `border`; no escuro, fundo `*-soft`.

| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `success` / `-soft` | `#17714A` / — | `#62B98C` / `#14241B` | Receita, aprovado, proposta |
| `warning` / `-soft` | `#9A5B0B` / — | `#D9A245` / `#2A2010` | Orçamento perto do limite, entrevista |
| `danger` / `-soft` | `#C0362C` / — | `#E5736B` / `#2C1715` | Despesa acima do limite, recusado, excluir |
| `info` / `-soft` | `#2A58A6` / — | `#82A8DA` / `#141E2B` | Aplicado, dicas |

**Dinheiro:** valores positivos usam `success` com sinal "+" e valores negativos usam `danger` com sinal "−", em listas, tabelas e gráficos (`chart-expense`). Os dois sinais ficam sempre visíveis, então a cor nunca é a única informação. Use números tabulares e alinhe os valores à direita.

## Tipografia

### Famílias
- **Geist** (títulos e interface): grotesca geométrica moderna, gratuita no Google Fonts. Pesos 400, 500 e 600.
- **Geist Mono** (rótulos técnicos, código, atalhos de teclado, valores em tabela): mesma família, então combina naturalmente.

**Decisão:** Geist é a fonte oficial (escolhida em dez/2026, depois de comparar com Manrope, Sora, Space Grotesk, Fraunces e Instrument Serif).

### Hierarquia

| Token | Tamanho | Peso | Altura de linha | Espaçamento | Uso |
|---|---|---|---|---|---|
| `display` | 56px | 600 | 1.05 | -0.035em | Landing do projeto, tela vazia de destaque |
| `h1` | 36px | 600 | 1.15 | -0.03em | Título da página |
| `h2` | 28px | 600 | 1.2 | -0.025em | Seção |
| `h3` | 20px | 600 | 1.3 | -0.015em | Título de card e de modal |
| `h4` | 16px | 600 | 1.4 | -0.01em | Subtítulo, grupo de formulário |
| `body-lg` | 17px | 400 | 1.6 | 0 | Texto introdutório |
| `body` | 15px | 400 | 1.55 | 0 | Texto padrão |
| `body-sm` | 14px | 400 | 1.5 | 0 | Tabelas, inputs, sidebar |
| `label` | 14px | 500 | 1.4 | 0 | Botões, labels de formulário |
| `caption` | 13px | 400 | 1.45 | 0 | Metadados, ajuda, selos |
| `overline` | 12px mono | 500 | 1.4 | 0.08em | Cabeçalho de tabela, rótulo de seção (caixa-alta) |
| `numeric-xl` | 32px | 600 | 1.1 | -0.03em | Valores de destaque (saldo, total) |
| `mono` | 13px mono | 400 | 1.5 | 0 | Código, IDs, atalhos |

### Princípios
- Quanto maior o texto, mais negativo o espaçamento entre letras.
- Todo número que se compara em coluna usa `font-feature-settings: "tnum"`.
- Caixa-alta só no `overline`, sempre em mono e com espaçamento aberto.
- Texto longo com no máximo ~70 caracteres por linha.

## Ícones

- **Biblioteca:** [Lucide](https://lucide.dev), gratuita (licença ISC) e com mais de 1.500 ícones no mesmo estilo.
  - Catálogo para buscar ícones: https://lucide.dev/icons
  - Pacote React: [`lucide-react`](https://www.npmjs.com/package/lucide-react), instalado com `npm i lucide-react`
  - Código-fonte: https://github.com/lucide-icons/lucide

```tsx
import { Wallet } from "lucide-react";

<Wallet size={16} strokeWidth={1.5} aria-hidden />
```
- **Traço:** 1.5px em todos os tamanhos (o padrão do Lucide é 2px, então ajuste `stroke-width`).
- **Tamanhos:** 16px (botões sm/md, tabelas, inputs), 20px (navegação, botões lg), 24px (telas vazias, destaques).
- **Cor:** `currentColor`, herdando do texto. Ícones inativos em `text-mute`.
- **Espaço até o texto:** 8px.
- **Acessibilidade:** ícone sozinho sempre com `aria-label`. Ícone decorativo ao lado de texto leva `aria-hidden="true"`.

Ícones-base dos projetos: `briefcase`, `wallet`, `layout-dashboard`, `kanban-square`, `calendar`, `send`, `mail`, `building-2`, `trending-up`, `trending-down`, `arrow-up-right`, `arrow-down-left`, `piggy-bank`, `credit-card`, `receipt`, `tag`, `filter`, `search`, `plus`, `settings`, `bell`, `check`, `x`, `more-horizontal`.

## Tema escuro

- Ativado pela preferência do sistema (`prefers-color-scheme`), com troca manual salva em `localStorage`.
- Implementação: `[data-theme="dark"]` no `<html>` sobrescreve as variáveis CSS. Os componentes usam só variáveis, nunca valores fixos.
- **Não é uma inversão automática.** Cada cor escura foi escolhida à mão: o bronze clareia, as cores semânticas ficam mais claras e menos saturadas, e as superfícies ficam mais claras à medida que "sobem" (canvas → surface → raised → deep).
- No escuro, as sombras quase não aparecem. A elevação vem de superfícies mais claras e de uma borda de 1px.

## Layout

### Espaçamento
Base de 4px. Tokens: `1` 4 · `2` 8 · `3` 12 · `4` 16 · `5` 20 · `6` 24 · `8` 32 · `10` 40 · `12` 48 · `16` 64 · `24` 96.

- Dentro de componentes: 8 a 16px.
- Entre cards: 16px (gap padrão de grid).
- Padding de página: 32px no desktop, 16px no mobile.
- Entre seções de uma página: 48px.

### Estrutura de app
- **Sidebar** de 240px à esquerda (`surface`), com logo do projeto, navegação e usuário no rodapé.
- **Cabeçalho** da página com título `h1`, descrição em `text-mute` e ações à direita.
- **Conteúdo** em grade de 12 colunas, largura máxima de 1200px.
- No mobile, a sidebar vira menu lateral e as ações principais vão para baixo.

## Elevação

| Nível | Claro | Escuro | Uso |
|---|---|---|---|
| Plano | sem sombra | sem sombra | Página, sidebar |
| Elevado | borda `border-soft` + sombra mínima | `surface-raised` + borda | Cards, inputs |
| Flutuante | sombra `overlay-light` | borda + sombra `overlay-dark` | Menus, modais, toasts, popovers |
| Vidro | `glass` | `glass` | Header, menus, modal, tooltip |

### Vidro (liquid glass)

Vidro translúcido que desfoca o que passa por trás, com brilho fino na borda de cima. Vem do portfólio do autor, mas aqui segue os tokens do tema: neutro, sem cor própria.

- **Receita:** gradiente de `glass-fill-1` para `glass-fill-2` a 135°, `backdrop-filter: blur(24px) saturate(180%)`, borda `glass-border` de 1px, reflexo interno `glass-highlight` em cima, `glass-highlight-soft` embaixo e sombra `glass-shadow`.
- **Onde usar:** só em camadas que flutuam sobre conteúdo: header (blur de 16px e fundo `surface`), menus suspensos, modal (com blur de 6px no fundo escurecido) e tooltip de gráfico.
- **Onde não usar:** cards, tabelas, formulários, toasts e qualquer área com bastante texto. Eles ficam sólidos para manter o princípio "Silencioso".
- **Precisa de fundo:** sem conteúdo atrás para desfocar, o vidro vira só um cartão pálido.
- **Acessibilidade:** sem suporte a `backdrop-filter`, ou com `prefers-reduced-transparency: reduce`, volta para `surface-raised` sólido. O texto sobre vidro usa `text` ou `text-secondary` e mantém contraste de 4.5:1 sobre o preenchimento.
- **Limite:** um menu dentro do header desfoca só o header, porque o `backdrop-filter` do pai isola o fundo.
- **Uso:** classe `.glass` no HTML, mixin `t.glass` no Sass, ou `glass` no Tailwind (`<div class="glass rounded-lg">`).

| Token | Claro | Escuro |
|---|---|---|
| `glass-fill-1` | `rgba(255,255,255,.78)` | `rgba(34,32,28,.72)` |
| `glass-fill-2` | `rgba(255,255,255,.52)` | `rgba(20,20,18,.48)` |
| `glass-border` | `rgba(12,12,11,.08)` | `rgba(242,240,235,.10)` |
| `glass-highlight` | `rgba(255,255,255,.95)` | `rgba(255,255,255,.16)` |
| `glass-blur` | `blur(24px) saturate(180%)` | igual |

## Formas

| Token | Valor | Uso |
|---|---|---|
| `xs` | 4px | Checkbox, `kbd`, tags pequenas |
| `sm` | 8px | Botões, inputs, itens de navegação |
| `md` | 12px | Cards, toasts, dropdowns |
| `lg` | 16px | Modais, painéis grandes |
| `full` | 9999px | Selos de status, switch, avatares |

## Componentes

### Botões
- **Tamanhos:** sm 32px, md 40px (padrão), lg 48px.
- **Variantes:** `primary` (uma por tela), `secondary` (borda), `ghost` (ações de baixa ênfase, barras de ferramenta) e `danger` (só para ações destrutivas, de preferência dentro de modais de confirmação).
- **Com ícone:** ícone à esquerda para ações ("+ Nova vaga"), à direita para navegação ("Ver tudo →"). Espaço de 8px.
- **Só ícone:** quadrado na altura do tamanho, com `aria-label` e tooltip.
- **Carregando:** spinner no lugar do ícone, texto mantido, largura fixa, botão desabilitado.
- **Atalho:** botões podem mostrar a tecla de atalho em `kbd` (mono, 4px de raio).

### Formulários
- **Input:** 40px, fundo `surface-raised`, borda `border`, raio 8px, label `label` acima e ajuda em `caption` abaixo.
- **Hover:** borda `text-mute` e fundo `surface`.
- **Foco:** borda `text`, fundo `surface-raised` e um anel de 3px em `accent-soft`. É a assinatura do bronze nos formulários.
- **Erro:** borda `danger` e mensagem com ícone `alert-circle`.
- **Com ícone:** ícone de 16px em `text-mute` à esquerda (busca, valor em R$, e-mail).
- **Select:** nunca use o `<select>` nativo, porque a lista que abre é desenhada pelo sistema operacional e foge do DS. Use o Select próprio: o gatilho tem o mesmo visual do input, abre um painel de menu na largura do campo (até 300px de altura, com rolagem) e marca o item escolhido com um check. Ao abrir, ganha o estado de foco (borda `text` + anel bronze) e o chevron gira 180°. Em categorias, cada opção mostra o ícone num quadrado de 24px na cor fixa da categoria (fundo de 14%).
- **Switch**, **checkbox** e **controle segmentado** (para alternar visualizações como Lista/Quadro ou Mês/Ano).

### Status
Selos arredondados (`full`), fundo `*-tint` da cor do status, texto e ícone na cor do status. Sem borda.

**Regra das etiquetas:** a **cor diz o momento** do processo e o **ícone diz a etapa**. Assim dá para bater o olho numa lista e saber o que precisa de ação, sem decorar 9 cores.

#### Job Application Tracker

| Momento | Cor | Etiqueta | Ícone (Lucide) |
|---|---|---|---|
| Aguardando: precisa de acompanhamento | `warning` | Espera | `hourglass` |
| Em processo: etapas ativas | `process-1` (azul mais leve) | Teste Cultural | `heart-handshake` |
| | `process-2` | Teste Lógico | `puzzle` |
| | `process-3` | Dinâmica | `users-round` |
| | `process-4` (azul sólido) | Entrevista | `messages-square` |
| Fora do fluxo: parado, sem ação | neutro (`surface-deep` / `text-secondary`) | Banco de talentos | `bookmark` |
| | `violet` (roxo) | Desistência | `log-out` |
| Resultado: encerrado | `success` | Aprovado | `circle-check` |
| | `danger` | Reprovado | `circle-x` |

Em filtros e menus, as etiquetas aparecem agrupadas por momento, nessa mesma ordem.

**Escala de avanço (em processo):** as quatro etapas usam o mesmo azul em intensidade crescente. Quanto mais forte, mais perto do fim está a candidatura. A Entrevista é a única etiqueta sólida (fundo azul e texto branco no claro, fundo azul-claro e texto escuro no escuro), porque é a etapa mais importante. O ícone continua identificando cada etapa, e a cor nunca é o único sinal. Contraste do texto entre 6:1 e 8:1 nos dois temas.

| Token | Claro (fundo / texto) | Escuro (fundo / texto) |
|---|---|---|
| `process-1` | `#EDF1F8` / `#2A58A6` | `#141E2B` / `#82A8DA` |
| `process-2` | `#DCE5F4` / `#244C91` | `#1B2A42` / `#9DBDE8` |
| `process-3` | `#C5D4EE` / `#1C3C74` | `#243A5C` / `#BCD3F2` |
| `process-4` | `#2A58A6` / `#FFFFFF` | `#82A8DA` / `#0C0C0B` |

**Exceção: Desistência em roxo** (`violet` `#5E41D4` claro / `#A898F0` escuro, fundo `violet-tint`). A decisão partiu do candidato, e não da empresa, então ela ganha uma cor própria para não se confundir com Banco de talentos. Contraste: 5,5:1 no claro e 6,9:1 no escuro. O `violet` é exclusivo dessa etiqueta e não deve ser usado em outros lugares.

#### Finanças

| Projeto | Status | Cor | Ícone |
|---|---|---|---|
| Finanças | Pago | success | `check` |
| Finanças | Pendente | warning | `clock` |
| Finanças | Atrasado | danger | `alert-circle` |

### Dados
- **Stat card:** rótulo em `caption` `text-mute` com ícone, valor em `numeric-xl`, variação abaixo com seta e texto ("+12,4% vs. mês passado"). A variação usa a cor semântica no ícone e o texto fica em `text-secondary`.
- **Tabela:** cabeçalho em `overline`, linhas de 52px, divisória `border-soft`, hover em `surface`. Valores numéricos alinhados à direita com `tnum`.
- **Gráficos:** ver a seção [Gráficos](#gráficos).

### Navegação
- **Sidebar:** itens de 36px com ícone de 16px. Item ativo com fundo `surface-raised`, texto `text` e uma barra de 2px em `accent` à esquerda.
- **Busca global:** input com ícone e atalho `⌘K` à direita.
- **Header do app:** acompanha o tema, com fundo `surface` (`#F7F7F6` no claro e `#141412` no escuro) a 94% e desfoque, para se destacar levemente do `canvas`. Fica fixo no topo, com 64px de altura e borda inferior `border-soft`.
- **Footer:** fundo `surface` nos dois temas, borda superior `border-soft` e padding vertical de 48px, combinando com o header.
- **Seletor de idioma:** no header, à esquerda do botão de tema. É um botão ghost `sm` com o ícone `globe`, o código do idioma atual em Geist Mono (`PT` / `EN`) e um chevron. Abre um menu alinhado à direita com o rótulo "Idioma" e dois itens `menuitemradio`. Cada item mostra o nome do idioma escrito nele mesmo ("Português (Brasil)", "English (US)"), que nunca é traduzido, a tag `PT-BR` / `EN-US` em mono e o check no idioma ativo. A troca é imediata, sem recarregar a página.

### Abas
- Linha inferior de 1px `border-soft`. Aba de 40px, `label`, ícone de 16px opcional e contador em mono.
- Ativa: texto `text` e um sublinhado de 2px em `text` que cresce do centro (`duration-base`). O contador ativo inverte para `primary`.
- Use abas para dividir **a mesma lista por estado** (Todas, Aplicadas, Entrevistas). Para trocar a **forma de ver** (Lista, Quadro), use o controle segmentado.
- Teclado: setas esquerda e direita trocam de aba (`role="tablist"`, `aria-selected`).

### Menu suspenso
- Painel `surface-raised`, borda `border-soft`, raio 12px, sombra `overlay`, padding de 4px, largura mínima de 220px. Entra com fade, 4px de subida e scale 0.98.
- Item de 34px, raio 8px, ícone de 16px e atalho em `kbd` à direita. Hover e foco em `surface-deep`.
- Variantes: **ações** (`menuitem`), **filtro múltiplo** (`menuitemcheckbox`, com check à direita e contador no gatilho) e **seleção única** (`menuitemradio`, usado como select).
- **Botão de filtro com seleção ativa** (`btn-filter.is-filtered`): o botão sai do estado neutro e mostra que tem filtro aplicado.
  - fundo `surface-deep`, borda `text` (1px) e texto `text`;
  - o ícone `filter` fica **preenchido** (`fill: currentColor`) em vez de só contorno;
  - contador à direita em pílula `primary` / `on-primary` (Geist Mono 11px);
  - sem seleção: botão `secondary` normal, sem contador;
  - o menu termina com "Limpar filtro", desabilitado quando não há seleção;
  - `aria-label` descreve o estado: "Status, 3 filtros ativos".
- Item destrutivo em `danger`, com hover `danger-tint`, sempre por último e depois de um separador.
- Teclado: seta para baixo abre, setas navegam, Esc fecha e devolve o foco ao gatilho.

### Seletor de período
- Gatilho: botão `secondary` com ícone `calendar`, período em `tnum` ("01 dez — 31 dez 2026") e chevron.
- Painel: atalhos à esquerda (Hoje, Últimos 7 dias, Últimos 30 dias, Este mês, Mês passado, Este ano) e calendário à direita, com dias de 36px.
- Dias: hoje marcado com um ponto em `accent`. Início e fim em `primary`, intervalo em `surface-deep` e dias de outro mês em `text-disabled`.
- Rodapé com o resumo ("01 dez — 31 dez · 31 dias") e os botões Cancelar e Aplicar. Nada muda até clicar em Aplicar.
- No mobile, os atalhos somem e fica só o calendário.

### Estado vazio
- **Completo** (primeira vez): ícone de 24px num quadrado de 56px (`surface`, borda, raio 12px) com um ponto em `accent`, título `h3`, texto `text-mute` de até 38 caracteres por linha, ação `primary` + ação `ghost`.
- **Compacto** (busca ou filtro sem resultado): quadrado de 44px sem o ponto, título `h4` e um botão `secondary` sm ("Limpar filtros").
- O texto sempre diz **o que vai aparecer aqui** e **como fazer aparecer**.

### Feedback
- **Toast:** fundo `primary`, texto `on-primary`, raio 12px, ícone de status à esquerda, no canto inferior direito, some depois de 4s.
  - **Ação do toast** ("Desfazer"): botão de verdade, com texto em peso 600 na cor cheia, ícone `undo-2` e uma linha de 1px separando da mensagem. No hover, fundo de 12% da cor do texto. **Nunca em vermelho:** desfazer é recuperação, não ação destrutiva.
- **Alerta inline:** ícone de 20px centralizado na vertical em relação ao bloco de texto (título + descrição); ícone e título na cor do status, texto em `text-secondary`, raio 8px. No claro: fundo branco com borda. No escuro: fundo `*-soft`.
- **Modal:** `surface-raised`, raio 16px, padding 24px, fundo escurecido atrás, entra com fade e 8px de subida em 200ms.

## Estados de interação

**Regra geral:** três degraus na mesma direção.
- **Hover:** o fundo sobe um degrau na escala de superfícies (`canvas` → `surface` → `surface-deep`) ou o texto passa de `text-secondary`/`text-mute` para `text`. Nunca aparece cor nova no hover.
- **Pressionado:** vai **um degrau além do hover**, com cor própria, e encolhe para `scale(0.98)`.
- **Foco pelo teclado:** sempre o anel bronze (`outline: 2px solid accent; outline-offset: 2px`).

Todas as transições de estado levam `duration-fast` (160ms) com **`ease-in-out`**. Com "reduzir movimento" ativo no sistema, só os deslocamentos (subir 2px, encolher) são desligados. As trocas de cor continuam.

| Componente | Hover | Foco (Tab) | Pressionado / ativo | Desabilitado |
|---|---|---|---|---|
| Botão primário | fundo `primary-hover` | anel bronze | fundo `primary-active` + `scale(0.98)` | fundo `surface-deep`, texto `text-disabled` |
| Botão secundário | fundo `surface` | anel bronze | fundo `surface-deep` + `scale(0.98)` | idem |
| Botão ghost / ícone | fundo `surface-deep`, texto `text` | anel bronze | fundo `surface-press` + `scale(0.98)` | idem |
| Botão perigo | `brightness(1.08)` | anel bronze | `brightness(1.16)` + `scale(0.98)` | idem |
| Campo de texto / select | borda `text-mute` + fundo `surface` | borda `text` + fundo `surface-raised` + anel 3px `accent-soft` | — | fundo `surface`, borda `border-soft`, texto `text-disabled` |
| Campo com erro | borda continua `danger` | borda `danger` + anel `danger-soft` | — | — |
| Checkbox | fundo e borda `primary`, **sem o check** (marcado: `primary-hover`) | anel bronze | marcado: fundo `primary` + check | opacidade 45% |
| Controle segmentado | opção inativa: texto `text` + fundo de 50% de `surface-raised` | anel bronze | ativa: `surface-raised` + borda `border-soft` | — |
| Item de menu | fundo `surface-deep`, texto `text` | igual ao hover (navegação por setas) | — | texto `text-disabled`, sem clique |
| Item da sidebar | fundo `surface-deep`, texto `text` | anel bronze | ativo: `surface-raised` + barra de 2px `accent` | — |
| Aba | texto `text` | anel bronze | ativa: texto `text` + sublinhado de 2px | — |
| Linha de tabela | fundo `surface` | — | — | — |
| Card clicável | fundo `surface` + borda `border` + sobe 2px | anel bronze | — | — |
| Link | sublinhado de `border` para `currentColor` | anel bronze | — | texto `text-disabled`, sem sublinhado |
| Switch | borda do trilho `text-mute` | anel bronze no trilho | ligado: trilho `primary` | opacidade 45% |
| Ação do toast | fundo de 12% de `currentColor` | anel bronze | fundo de 18% | — |
| Item destrutivo de menu | fundo `danger-tint`, texto `danger` | idem | — | — |

Na página de demonstração, a seção "Estados de interação" é dividida em grupos que abrem e fecham (Botões, Formulário, Navegação, Conteúdo) e mostra cada estado lado a lado (as classes `.is-hover`, `.is-focus` e `.is-active` existem só para essa vitrine).

## Movimento

| Token | Valor | Uso |
|---|---|---|
| `duration-fast` | 160ms | Hover, foco, pressionado, switch |
| `duration-base` | 200ms | Modais, menus, toasts |
| `duration-slow` | 400ms | Entrada de seções, troca de tema |
| `easing-standard` | `ease-in-out` | Hover, foco e cliques |
| `easing-enter` | `cubic-bezier(0.16, 1, 0.3, 1)` | Entradas |

Respeitar `prefers-reduced-motion`.

## Faça e não faça

> Na página de demonstração, cada regra aparece como um **par visual** (exemplo certo × exemplo errado, com uma faixa verde ou vermelha e o motivo): hierarquia de botões, status, valores de dinheiro, uso do bronze, ícones e contraste.

### Faça
- Use só tokens semânticos (`text`, `surface`) no código. Nunca hex direto nos componentes.
- Teste toda tela nos dois temas.
- Um botão `primary` por área de ação.
- Ícone + texto em todo status.
- Números tabulares em tudo que se compara.

### Não faça
- Não use `#000`.
- Não use bronze como fundo grande nem em botões.
- Não use verde × vermelho num gráfico sem legenda, ordem fixa e rótulos: a cor sozinha não separa as séries para daltônicos.
- Não misture bibliotecas de ícones nem espessuras de traço.
- Não use sombras em cards no tema escuro.
- Não crie animações acima de 400ms em interações.

## Responsividade

Desenhe primeiro para o desktop, onde os apps são mais usados, e garanta que tudo funcione no celular. **O conteúdo nunca some, só muda de forma.**

### Breakpoints

| Nome | Largura | Colunas | Margem lateral | Entre seções | `h1` | `display` |
|---|---|---|---|---|---|---|
| mobile | até 767px | 4 | 16px | 32px | 28px | 40px |
| tablet | 768–1023px | 8 | 24px | 40px | 32px | 48px |
| desktop | 1024–1439px | 12 | 32px | 48px | 36px | 56px |
| wide | 1440px+ | 12 | conteúdo fixo em 1200px | 48px | 36px | 56px |

- **Tailwind:** `md:` (768), `lg:` (1024) e `xl:` (1440). Os breakpoints padrão foram substituídos em `tailwind.css`.
- **Sass:** `@include t.below(mobile)` e `t.below(tablet)` (desktop-first), ou `@include t.above(tablet)`, `t.above(desktop)` e `t.above(wide)` (mobile-first).

### Estrutura

| Elemento | Desktop | Tablet | Celular |
|---|---|---|---|
| Sidebar | 240px, ícone + texto | trilho de 64px, só ícones (tooltip no hover) | barra inferior com 5 itens; ação principal no centro |
| Header | 64px | 64px | 56px; busca vira ícone que abre em tela cheia |
| Cabeçalho da página | ações à direita do título | idem | ações abaixo do título; primário com largura total |
| Stat cards | 4 colunas | 2 colunas | 1 coluna |
| Duas colunas (1.5fr + 1fr) | lado a lado | empilham | empilham |

### Componentes

| Componente | Celular |
|---|---|
| Tabela | vira lista de cards (empresa + etiqueta em cima, cargo e data embaixo). Nunca rolagem horizontal com dados |
| Menu suspenso | painel que sobe de baixo (bottom sheet), itens de 44px |
| Seletor de período | bottom sheet só com o calendário; os atalhos viram chips acima |
| Modal | largura total com 16px de margem; ações empilhadas, primária em cima |
| Abas | rolam na horizontal, sem barra visível |
| Gráficos | mantêm a proporção; rótulos do eixo reduzidos (ex.: só meses pares) |
| Toast | largura total, embaixo, acima da barra inferior |

### Toque
Alvos de no mínimo **44×44px** no celular. Botões `md` passam de 40px para 44px, e os campos de 40px para 44px. O espaço entre alvos é de pelo menos 8px.

## Gráficos

### Paleta categórica
Ordem fixa: a série 1 é sempre a cor 1. Nunca reciclar cores. Mais de 6 séries viram "Outros". Validada para daltonismo (protanopia e deuteranopia) nos dois temas.

| Slot | Nome | Claro | Escuro |
|---|---|---|---|
| `chart-1` | Azul | `#2F6FD0` | `#4A8CEB` |
| `chart-2` | Laranja | `#DF6F2E` | `#E2702E` |
| `chart-3` | Água | `#0FA58A` | `#13AD8F` |
| `chart-4` | Amarelo | `#D99A0B` | `#C68A08` |
| `chart-5` | Rosa | `#DE77A3` | `#E2669A` |
| `chart-6` | Violeta | `#6A4CE2` | `#9887EF` |
| `chart-grid` | Grade | `#EEEEEC` | `#26241F` |
| `chart-axis` | Eixo | `#D4D4D0` | `#3A3832` |

> No tema claro, amarelo e rosa ficam abaixo de 3:1 contra o fundo. Ao usá-los, mostre o valor escrito direto no gráfico ou ofereça uma tabela.

### Cores de finanças

| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `chart-income` | `#17714A` | `#4CA67A` | Receitas (mesmo sentido de `success`: dinheiro entrando) |
| `chart-expense` | `#C0362C` | `#E85A50` | Despesas, em vermelho (decisão do autor) |
| `chart-other` | `#A8A7A3` | `#5A5650` | Agrupamento "Outros" |

**Verde × vermelho e daltonismo:** o par passou na validação, mas no limite (ΔE 6,7 no claro e 6,5 no escuro, na faixa de 6 a 8). Nessa faixa a cor **não pode ser o único sinal**. Todo gráfico com receitas e despesas precisa ter:
- legenda visível;
- ordem fixa: receita sempre à esquerda (ou em cima) e despesa sempre à direita (ou embaixo);
- rótulo de valor direto em pelo menos um grupo e tooltip com o nome da série;
- 6px de espaço entre as barras do mesmo grupo.

Não use tons de vermelho mais vivos (como `#D9453B`): eles reprovam na validação, porque daltônicos não conseguem separá-los do verde. O verde do escuro é mais fechado que o `success` (`#62B98C`) para caber na faixa de luminosidade das barras.

### Categorias
Cada categoria tem **uma cor fixa** da paleta, a mesma em todo o app (gráficos, ícones de transação, filtros) e que acompanha a categoria, não a posição no ranking:

| Categoria | Token | Ícone |
|---|---|---|
| Receita / Salário | `chart-income` | `briefcase` |
| Moradia | `chart-1` | `home` |
| Alimentação | `chart-2` | `shopping-cart` |
| Saúde | `chart-3` | `heart-pulse` |
| Lazer | `chart-4` | `music` / `party-popper` |
| Educação | `chart-5` | `graduation-cap` |
| Transporte | `chart-6` | `car` |
| Demais (Assinaturas...) | `chart-other` | conforme o item |

Categorias sem cor própria ficam em `chart-other`. Uma sozinha mantém o nome; duas ou mais viram "Outros", sempre por último, com as categorias incluídas listadas no tooltip.

**Ícone de transação:** quadrado de 32px com raio 8px, fundo de 14% da cor da categoria (`color-mix(in srgb, var(--c) 14%, transparent)`) e ícone de 16px na cor cheia. Ao lado, o nome da categoria sempre aparece escrito.

Fora dos gráficos de finanças, as cores de status (`success`, `danger`...) **nunca** são cores de série. Elas aparecem nos gráficos só como selo ("+42% no ano"), sempre com ícone.

### Regras de desenho
- **Escolha pelo objetivo:** evolução no tempo → linha; comparar meses → barras agrupadas; ranking de categorias → barras horizontais ordenadas; um único número → stat card, sem gráfico.
- **Linha:** 2px, cantos arredondados, área com gradiente de 16% → 0% da cor da série.
- **Barras:** largura máxima de 20px, 4px de raio só na ponta (a base fica reta no eixo), 6px de espaço entre barras do mesmo grupo.
- **Grade e eixos:** linhas de 1px em `chart-grid`, eixo em `chart-axis`, rótulos em Geist Mono 11px `text-mute`, valores abreviados ("15k").
- **Rótulos diretos** só no último ponto ou nos destaques. Nunca um número em cada barra. Ficam 10px acima da barra e, em barras agrupadas, alinhados para fora (o da esquerda termina na borda direita da sua barra e o da direita começa na borda esquerda da sua) para não invadir a barra vizinha.
- **Legenda** sempre que houver 2 ou mais séries.
- **Hover sempre:** linha com cursor vertical, ponto e tooltip; barras com a faixa do grupo destacada e tooltip. O tooltip usa `surface-raised`, raio 8px, sombra `overlay` e valores em `tnum`.
- **Acessibilidade:** `role="img"` + `aria-label` descrevendo o gráfico, e uma opção "Ver como tabela".
- **Um eixo só.** Nunca dois eixos Y no mesmo gráfico.

## Implementação (React + TypeScript)

Arquivos em `tokens/`:

| Arquivo | Para quê |
|---|---|
| `tokens.css` | Fonte única da verdade: variáveis CSS dos dois temas. Importe uma vez no app. |
| `_tokens.scss` | Atalhos Sass (`t.$surface`, `t.space(4)`), mapa de tipografia e mixins (`type`, `focus-ring`, `input-focus`, `dark`, `below`, `tnum`) para `.module.scss`. |
| `tailwind.css` | Tema do Tailwind v4 (`@theme inline`), com a paleta padrão desligada. Classes: `bg-surface-raised`, `text-mute`, `border-soft`, `text-h1`, `bg-success-tint`, `fill-chart-1`, `overline`... |

```css
/* app/globals.css */
@import "tailwindcss";
@import "../styles/tokens.css";
@import "../styles/tailwind.css";
```

```scss
// Card.module.scss
@use "@/styles/tokens" as t;
.card {
  background: t.$surface-raised;
  border: 1px solid t.$border-soft;
  border-radius: t.$r-md;
  padding: t.space(5);
  h3 { @include t.type(h3); }
}
```

Tema: `<html data-theme="dark">`. Salve a escolha em `localStorage` e aplique antes do primeiro paint (script inline no `<head>`) para a tela não piscar.

### Idiomas (pt-BR / en-US)

Não use a tradução automática do navegador. Ela traduz nomes próprios, quebra números e não sabe que "R$ 1.290,00" vira "R$1,290.00". Use uma página só com arquivos de mensagens por idioma:

- **Idioma inicial:** a escolha salva (`localStorage`), depois o idioma do navegador, depois `pt-BR`.
- **Ao trocar:** atualize `<html lang>` e o `<title>`. Datas, meses e dinheiro seguem o idioma: `05 dez` vira `Dec 05`, `−3,2%` vira `−3.2%`, e os dias da semana do calendário mudam de `D S T Q Q S S` para `S M T W T F S`.
- **Nunca traduza:** nomes de idioma no seletor, nomes próprios (empresas, Geist, Lucide) e nomes de tokens.
- **No HTML de demonstração:** `i18n/en.js` é o dicionário (o texto em português é a chave). `i18n/i18n.js` traduz textos e os atributos `aria-label`, `placeholder` e `title`. Um `MutationObserver` traduz também o que o JS cria depois (gráficos, tooltips, toasts). Para ignorar um trecho, marque com `data-no-i18n`.
- **No React:** use `react-i18next` (ou `next-intl` no Next.js) com `messages/pt-BR.json` e `messages/en-US.json`. Formate números e datas com `Intl.NumberFormat` e `Intl.DateTimeFormat` no locale ativo, nunca com regex.

```tsx
const { t, i18n } = useTranslation();
const money = new Intl.NumberFormat(i18n.language, { style: "currency", currency: "BRL" });
<span>{t("dashboard.balance")}: {money.format(18420.5)}</span>
```

## Pendências

- **Logo:** monograma "P" provisório. A marca definitiva será criada pelo autor.
- **Componentes:** paginação, skeleton, tooltip simples, drawer lateral.
- **Pacote React:** transformar os componentes aprovados em componentes React + TypeScript.
