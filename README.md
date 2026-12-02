# corcel-ui

Biblioteca de componentes React e design system (**Trama CorCel**) compartilhada entre o **CorSpell** (`corcel-platform`) e a **Plataforma de Avaliação de Textos Celpe-Bras** (`corcel-page`).

## Instalação

```bash
npm install corcel-ui lucide-react
```

Compatível com **React 18** e **React 19** (`peerDependencies`), sem dependência de Tailwind CSS nos projetos consumidores.

## Uso

Importe os estilos uma vez na raiz da aplicação:

```tsx
import "corcel-ui/styles.css";
import { Button, SystemLayout, ReadingSurface, TextToken } from "corcel-ui";
```

Para alternar o tema entre **Claro (Areia)** e **Escuro (Azul profundo)**, defina `data-theme="light"` ou `data-theme="dark"` no elemento `<html>` (as classes `.light` e `.dark` em `:root` também são suportadas).

## Desenvolvimento local

```bash
npm install
npm run storybook       # Abre o Storybook em http://localhost:6006
npm run type-check      # Verifica tipos TypeScript
npm run build           # Gera dist/ (ESM, CJS, .d.ts, corcel-ui.css, tokens.css)
npm run build:storybook # Gera build estático do Storybook em storybook-static/
```

## Publicação no npm

```bash
npm login
npm publish --access public
```
