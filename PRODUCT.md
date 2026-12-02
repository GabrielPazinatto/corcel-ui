# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React 18+19 (`peerDependencies`: `^18.0.0 || ^19.0.0`), TypeScript, Vite library mode + `vite-plugin-dts`, CSS Modules + CSS Custom Properties (no Tailwind dependency for consumers), Storybook for documentation, published as the public npm package `corcel-ui`.

## Users

1. **CorSpell researchers and human validators** (`corcel-platform`): linguists and annotators performing semi-automatic spelling normalization on Brazilian Portuguese learner corpora (CorCel), reviewing LLM/dictionary suggestions, managing OCR uploads, assignments, and user administration.
2. **Celpe-Bras exam candidates** (`corcel-page`, product name TBD): students of Portuguese as an additional language preparing for the Celpe-Bras proficiency exam by writing essays and receiving automated LLM-based evaluation, feedback, analytics, and chatbot study support.
3. **CorCel frontend developers**: engineers consuming `corcel-ui` across both React 18 (`corcel-platform`) and React 19 (`corcel-page`) applications.

## Product Purpose

Provide a single, shared React component library (`corcel-ui`), documented in Storybook and published on npm, that unifies the UI foundation of CorSpell and the Celpe-Bras essay evaluation platform. Success means both applications share a cohesive, accessible, brand-aligned component set without duplicating `Generic/` UI code or diverging in design tokens and interaction patterns.

## Positioning

Purpose-built for the CorCel ecosystem — bridging dense linguistic corpus-annotation tooling (CorSpell) and supportive, AI-assisted language-learning workflows (Celpe-Bras preparation) under one coherent visual and technical system, with zero styling framework lock-in for consumers.

## Operating Context

- **CorSpell (`~/Desktop/Code/corcel-platform/frontend`):** React 18.3.1, Vite 6, TypeScript 5.9, `lucide-react`, `react-router-dom` 7, CSS Modules + `tokens.css`. Core workflows: essay/token normalization, candidate inspection, OCR editing, assignments, user management.
- **Celpe-Bras platform (`~/Desktop/Code/corcel-page/frontend`):** React 19.2.6, Vite 8, TypeScript 6, Redux Toolkit, `lucide-react`, `react-router-dom` 7, CSS Modules + `tokens.css`. Core workflows: dashboard, essay writing/submission, automated AI evaluation, chatbot, analytics, authentication.
- Both apps currently carry a duplicated `Generic/` directory (~22 components) and a placeholder dark/light `tokens.css`.

## Capabilities and Constraints

- **v1 scope:** Unify the existing ~22 `Generic/` primitives (`Badge`, `Banner`, `Button`, `Card`/`CardTitle`, `Checkbox`, `Dialog`/`DialogHeader`/`DialogFooter`, `DropZone`, `FilterGrid`, `FloatingPanel`, `FormField`, `GenericTable`, `Icon`, `IconButton`, `ListState`, `ListSurface`, `MenuActionItem`, `ModalScaffold`, `Notifications` (`Toast`/`Snackbar`), `ProgressInline`, `SectionHeader`, `Stack`, `TextArea`), plus extra shared primitives found in `corcel-platform` where useful (`Collapsible`, `MetricCard`, `SegmentedControl`, `StatusPill`, `VersionSwitcher`), brand elements (logo/monogram), and essential domain components for annotated text / essay evaluation.
- **Themes:** Both Light (Areia) and Dark (Azul profundo) themes required in v1.
- **Compatibility:** Must support both React 18 and React 19 consumers via `peerDependencies`; CSS exported via tokens + CSS Modules (no Tailwind requirement).
- **Language / i18n:** Components must be locale-agnostic (all visible copy passed via props or configurable defaults); Storybook documentation and examples in PT-BR, keeping in mind that Celpe-Bras students may use the platform with EN/ES support.
- **Terminology:** Always use **"texto"** (never **"redação"**) in UI copy, labels, prototypes, and Storybook documentation.
- **Distribution:** Public npm package `corcel-ui` (name verified available on npm).
- **Open decision:** Final product name for the Celpe-Bras evaluation platform (`corcel-page`) is still TBD.

## Brand Commitments

- **Identity:** CorCel — Corpus Celpe-Bras. Concept of three nested layers: **Língua** (outer), **Contexto** (middle), **Corpus** (core).
- **Reference brand manual (soft baseline, not a rigid ceiling):** `Corcel — Mini Manual de Marca.pdf` and `CorCel — Manual editável.pdf` in repo root.
  - Core palette referenced: Azul profundo (`#152C4B`), Verde-petróleo / sóbrio (`#3C7774`), Terracota (`#B85A38`), Areia / Pergaminho (`#F4F0E8`).
  - Typography referenced: `Syncopate` (logotype / short display accents) and `Nunito` (headings and body).
  - Graphic elements: 3-layer `C` monogram (preserving layer color order), woven monogram pattern on sand background, blurred/grained crescent texture (never behind long body text).
- **Binding user note:** The brand manual is an initial, minimal reference — we do not need to follow it rigidly nor expand the manual itself, and components may go beyond what is explicitly specified there.

## Evidence on Hand

- Brand manuals in repository root: `Corcel — Mini Manual de Marca.pdf`, `CorCel — Manual editável.pdf`.
- Existing consumer frontends with incumbent `Generic/` components and `tokens.css`:
  - `C:\Users\Gabriel\Desktop\Code\corcel-platform\frontend`
  - `C:\Users\Gabriel\Desktop\Code\corcel-page\frontend`
- No vector SVG logo files are committed in `corcel-ui` yet (only PDFs).

## Product Principles

1. **One foundation, two modes of work:** Serve both high-density linguistic annotation (CorSpell) and calm, encouraging student practice (Celpe-Bras) through composable primitives rather than rigid single-app templates.
2. **Low-friction adoption:** Drop cleanly into React 18 and React 19 Vite apps with zero Tailwind requirement and predictable CSS token overrides.
3. **Accessible and readable by default:** Prioritize long-form Portuguese text legibility, clear contrast in both Light and Dark themes, and keyboard/screen-reader accessibility.
4. **Locale-agnostic APIs:** Never hardcode UI strings inside library components; allow consumers to localize freely for international Celpe-Bras learners.
5. **Documented as a contract:** Every exported token and component ships with interactive Storybook stories covering states, themes, and edge cases.

## Accessibility & Inclusion

- Target standard: **WCAG AA** across both Light (Areia) and Dark (Azul profundo) themes.
- Keyboard navigation, visible focus states, and ARIA semantics required on interactive primitives (dialogs, menus, tables, form controls, notifications).
- Components must support externalized copy/labels for PT-BR, EN, and ES consumers.
