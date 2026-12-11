<img src="assets/logo.svg" width="96" alt="Logo do Breu: cabeça de pantera com olhos teal">

# Breu

**Do breu, só o essencial aparece**

![Pantera negra de olhos teal, mascote do Breu](assets/pantera-escura.webp)

O Breu é o meu design system, feito do zero para os meus projetos. Peso nos títulos, números alinhados, botões em pílula e um teal sobre o near-black `#0C0C0B`. Tema claro e escuro.

> **Situação (v0.2):** tokens e página de demonstração em HTML e CSS. Ainda não há pacote React, Storybook nem publicação em npm. O parcial Sass e o tema do Tailwind ainda não foram compilados num app real.

## Ver a página

Clone o repositório e abra o `index.html` no navegador. Não há instalação nem build.

```bash
git clone https://github.com/Pontessxx/design-system-pontes.git
```

É preciso internet: a fonte vem do Google Fonts e os ícones, do unpkg.

A página é em inglês e mostra cores, tipografia, escala, ícones, componentes, estados, seleção, gráficos, navegação, um exemplo de tela, responsividade e tokens. O tema segue o do sistema e pode ser trocado no topo.

## Usar os tokens

Copie a pasta `tokens/` para o projeto. As fontes [Archivo](https://fonts.google.com/specimen/Archivo) (com o eixo de largura) e [Geist Mono](https://fonts.google.com/specimen/Geist+Mono), para código, precisam ser carregadas pelo app:

```html
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..800&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400..700&display=swap" rel="stylesheet">
```

O tema vem do atributo no `<html>`. Sem atributo, é o claro.

```html
<html data-theme="dark">
```

### CSS

```css
@import "./tokens/tokens.css";

.card {
  padding: var(--space-lg);
  background: var(--color-bg-raised);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  color: var(--color-text);
}
```

### Sass

O `tokens.css` entra uma vez no app. O parcial traz os atalhos:

```scss
@use "path/to/tokens/tokens" as breu;

.card {
  padding: breu.space(lg);
  border-radius: breu.radius(md);

  @include breu.above(md) {
    padding: breu.space(xl);
  }
}

.card__title {
  @include breu.type(h3);
}
```

### Tailwind CSS v4

No CSS de entrada do app, nesta ordem:

```css
@import "tailwindcss";
@import "./tokens/tokens.css";
@import "./tokens/tailwind.css";
```

As classes seguem o nome do token: `--color-accent` vira `text-accent`, `--color-bg-hover` vira `bg-bg-hover`, `--radius-md` vira `rounded-md`.

## Regras principais

- Componentes usam só tokens semânticos (`--color-*`), nunca `--palette-*` ou hex.
- Escala única `sm · md · lg · xl`, em base 4. Controles de 24, 32, 40 e 48px; no celular, os três primeiros sobem para 44px.
- Classes simples em BEM (`bloco__elemento--variação`), sem CSS Modules.
- O teal marca ação e estado ativo. Cores de feedback indicam resultado, sempre com texto ou ícone.
- Ícones [Lucide](https://lucide.dev), traço de 2px, mínimo de 16px.

Tudo isso está detalhado no [DESIGN.md](DESIGN.md), que separa o que está decidido do que ainda é provisório.

## Estrutura

```
├── DESIGN.md            decisões e regras
├── index.html           página de demonstração
├── tokens/
│   ├── tokens.css       fonte da verdade (claro e escuro)
│   ├── _tokens.scss     atalhos e mixins Sass
│   └── tailwind.css     tema do Tailwind v4
└── assets/              imagens do mascote
```

## Próximos passos

- Componentes em React + TypeScript
- Storybook, distribuição e versionamento
- Testar Sass e Tailwind num app real

---

by Pontes
