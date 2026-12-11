# Breu — design system by Pontes (v0.2)

Design system pessoal, do zero, para todos os projetos do autor. Vive só em código.

Legenda: **[Decidido]** confirmado pelo autor. **[Provisório]** está no código para poder ser visto, mas falta confirmar. **[Pendente]** ainda não definido.

## 1. Intenção

- **[Decidido]** Nome: **Breu**, o preto absoluto, em referência ao near-black `#0C0C0B`. Assinatura: by Pontes.
- **[Decidido]** Transmitir profissionalismo, modernidade e ar premium. Não pode parecer velho.
- **[Decidido]** Referências de sensação: Nike (peso, tamanho, pílula) e XP Investimentos (moderno, elite). Sem fontes, logos ou marcas deles.
- **[Decidido]** A mesma ousadia em páginas de marca e em apps densos.

**Seria falha:** visual esportivo ou "street"; sombras pesadas, gradientes, bordas grossas ou decoração gratuita; componentes presos a um domínio (esses ficam em cada projeto).

## 2. Arquivos

| Arquivo | Para quê |
|---|---|
| `tokens/tokens.css` | Fonte da verdade: primitivos e semânticos, claro e escuro |
| `tokens/_tokens.scss` | Atalhos e mixins Sass |
| `tokens/tailwind.css` | Tema do Tailwind v4 |
| `index.html` | Página de teste dos tokens e componentes |

- **[Decidido]** React + TypeScript, com SCSS ou Tailwind conforme o projeto.
- **[Decidido]** Classes simples em BEM (`bloco__elemento--variação`), sem CSS Modules.
- **[Decidido]** Tokens sem prefixo de marca, nomeados por categoria: `--categoria-papel-variação` (`--color-bg-hover`, `--space-md`).
- **[Decidido]** Duas camadas: primitivos `--palette-*` (só valores) e semânticos `--color-*` (o que componentes usam).
- **[Decidido]** Pacote neste mesmo repositório (React, TypeScript, SCSS, Vite e Storybook), a ser montado pelo autor.
- **[Decidido]** Instalação pelo GitHub, com versões marcadas por tags. npm só se um dia precisar.

## 3. Cor

- **[Decidido]** Near-black `#0C0C0B`: fundo do escuro e cor de ação no claro.
- **[Decidido]** Teal `#006D77`: acento.
- **[Decidido]** Cinzas neutros puros, sem temperatura.
- **[Decidido]** `primary` é near-black no claro e branco no escuro. O teal é só acento (link, foco, selecionado, hover).
- **[Decidido]** No escuro, o acento é `#4FB8C2` (8,36:1 sobre o fundo; o `#006D77` daria só 3,22:1).
- **[Decidido]** Componentes usam só tokens semânticos, nunca primitivos ou hex.

| Grupo | Tokens | Para quê |
|---|---|---|
| Fundos | `bg`, `bg-subtle`, `bg-raised`, `bg-hover`, `bg-press` | Onde o conteúdo se apoia; hover e pressionado sobem um degrau cada |
| Texto | `text`, `text-secondary`, `text-muted`, `text-disabled` | Hierarquia de leitura |
| Bordas | `border`, `border-control` | A comum só separa; a de campo precisa de 3:1 |
| Ação principal | `primary`, `primary-hover`, `primary-press`, `on-primary` | Botão mais importante da tela |
| Acento | `accent`, `accent-hover`, `accent-subtle`, `on-accent` | Link, foco, item ativo, seleção |
| Feedback | `success`, `warning`, `danger`, `info` e os `-subtle` | Resultado de uma ação, sempre com texto ou ícone |
| Gráficos | `chart-1` a `chart-6`, `chart-income`, `chart-expense` | Séries de dados, em ordem fixa |

Todos levam o prefixo `--color-`. Os valores de cada tema estão em `tokens/tokens.css` e na seção Cores do `index.html`.

**[Decidido]** Distribuição 60 · 30 · 10 como orientação, não regra rígida: base neutra, estrutura e cor com função.

Contraste conferido por cálculo (fórmula do WCAG) nos dois temas: textos, acento, feedback sobre o próprio fundo claro ficam em 4,5:1 ou mais; a borda dos campos, em 3:1 ou mais.

## 4. Forma

- **[Decidido]** Botões e etiquetas em pílula.
- **[Decidido]** Cards e campos com canto de 4px.
- **[Decidido]** O mesmo canto de 4px em tabelas, menus, modais e toasts.
- **[Decidido]** Linhas de 1px no lugar de sombras. Menus e modais se separam por borda e fundo escurecido.

## 5. Tipografia

- **[Decidido]** Archivo (Google Fonts) em largura 118%, em toda a interface.
- Algarismos tabulares: conferido, os dez dígitos têm a mesma largura. Use em tudo que se compara.
- **[Decidido]** Pesos 400, 600 e 800. Títulos pesados com letras justas; rótulos pequenos em caixa alta e espaçados.
- **[Decidido]** Geist Mono para código, nomes de token e rótulos técnicos.

**[Decidido]** Escala (`--font-size-xs` a `--font-size-4xl`), fluida nos títulos. Os 10px são só para rótulo curto em caixa alta, nunca para frase:

| Estilo | Tamanho | Peso |
|---|---|---|
| `display` | 40 a 72px | 800 |
| `h1` | 32 a 44px | 800 |
| `h2` | 24 a 28px | 800 |
| `h3` | 18px | 800 |
| `body-lg` | 16px | 400 |
| `body` | 14px | 400 |
| `body-sm` | 12px | 400 |
| `label` | 10px, caixa alta, espaçamento 0.16em | 600 |

A Archivo larga ocupa mais espaço. Em valores grandes dentro de cards, impeça a quebra de linha e deixe o tamanho acompanhar o card (veja `.card__value` em `index.html`).

## 6. Escala sm · md · lg · xl

**[Decidido]** Densidade compacta. Alturas e espaços em base 4, texto só em tamanhos pares e altura de linha em múltiplos de 4. O `md` tem 32px; o `sm`, 24px (mínimo de alvo da WCAG 2.2 AA). No celular, `sm`, `md` e `lg` sobem para 44px.

Um vocabulário só para CSS, Sass, Tailwind e props do React. Só existem os degraus da escala, e mudar um token muda todos os componentes.

| Token | sm | md | lg | xl |
|---|---|---|---|---|
| `--control-*` (altura) | 24 | 32 | 40 | 48 |
| `--icon-*` | 16 | 20 | 24 | 40 |
| `--space-*` | 12 | 16 | 24 | 28 |
| `--font-size-*` | 12 | 14 | 16 | 18 |
| `--breakpoint-*` | 640 | 768 | 1024 | 1440 |

**[Decidido]** Os valores. No Tailwind, o espaçamento usa a escala numérica (`p-4` = `--space-md`).

## Espaçamento, layout e movimento

- **[Decidido]** Base de 4px: `2xs` 4, `xs` 8, `sm` 12, `md` 16, `lg` 24, `xl` 28, `2xl` 40, `3xl` 56, `4xl` 80, `5xl` 112.
- **[Decidido]** Conteúdo até 1080px em páginas; apps com tabelas grandes usam a largura toda. Breakpoints `sm` 640, `md` 768, `lg` 1024 e `xl` 1440px, sempre mobile-first. Alvos de toque de no mínimo 44px.
- **Troca de tema:** a página inteira muda junta, num esmaecimento de 320ms (View Transitions), com as transições dos componentes desligadas durante a troca. Sem isso cada elemento anima no próprio tempo.
- **[Decidido]** Movimento de 200, 320 e 560ms com `cubic-bezier(0.2, 0, 0, 1)`. Com "reduzir movimento", saem os deslocamentos e ficam as trocas de cor.

## 7. Estados e acessibilidade

- **[Decidido]** Hover no teal: o botão primário preenche de teal e o secundário ganha borda e texto teal. Os demais elementos mudam o fundo um degrau. Pressionado vai um degrau além e encolhe para 0.98.
- **[Decidido]** Foco por teclado sempre visível, no acento.
- **[Decidido]** Contraste mínimo AA, com uma exceção aceita pelo autor: o trilho do switch desligado, em cinza claro (1,54:1 no claro e 1,80:1 no escuro; o recomendado para controles é 3:1). Por isso o switch sempre leva um rótulo ao lado.

## 8. Componentes

**[Decidido]** Em React, entram por etapas: primeiro botão, campo, etiqueta e tabela; o resto conforme a necessidade. Demonstrados em `index.html`, ainda em HTML e CSS: botões, formulários (campo, select, switch, checkbox, controle segmentado), etiquetas, alertas, toast, stat cards, tabela, abas, menus, seletor de período, estados vazios, modal e gráficos. A seção Estados mostra hover, foco, pressionado e desabilitado lado a lado.

## Navegação

**[Decidido]** Os mesmos destinos, na mesma ordem, em qualquer largura. Item ativo em teal.

| Largura | Forma |
|---|---|
| base e sm | Barra inferior com até 5 itens, ação principal no centro |
| md | Trilho de 64px só com ícones e tooltip |
| lg e xl | Sidebar de 240px ou header horizontal |

Trilha de navegação para hierarquia e paginação para listas longas.

## Ícones

**[Decidido]** Lucide, traço de 2px, mínimo de 16px (abaixo disso borra em telas comuns), cor herdada do texto, 8px até o rótulo. Ícone sozinho leva `aria-label`. No React: `lucide-react`.

## Gráficos

**[Decidido]** Seis cores em ordem fixa, validadas para daltonismo na versão anterior (os valores não mudaram). Receitas em verde e despesas em vermelho, sempre com legenda, ordem fixa e rótulo. Um eixo só.

## 9. Idioma

- **[Decidido]** A página de demonstração é em inglês. A documentação, em português.
- **[Decidido]** Os textos internos dos componentes React vêm em inglês e o app pode trocar todos.
- **[Decidido]** Tom de voz: frases curtas e diretas, título sem ponto final, botão com verbo (`Save job`, não `OK`) e erro dizendo como resolver.

## Mascote

**[Decidido]** A pantera negra, com os olhos em teal. No topo da página ela fica atrás do nome: "Do breu, só o essencial aparece". No tema escuro, a pantera negra (`assets/pantera-escura.webp`); no claro, a branca (`assets/pantera-clara.webp`).

## Logo

**[Decidido]** Cabeça de pantera de frente, geométrica, com as manchas e os olhos em teal. Cabeça na cor do texto (preta no claro, branca no escuro).

| Arquivo | Quando usar |
|---|---|
| `assets/logo.svg` | A partir de 64px: capa, README, materiais |
| `assets/logo-small.svg` | Abaixo disso: topo e favicon (sem as manchas, que viram borrão) |

## 10. Pendências

- Montar o pacote React e o Storybook (a cargo do autor).
- Compilar e testar o Sass e o Tailwind num app real.
