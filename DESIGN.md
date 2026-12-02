# Design System — CorCel UI (Trama CorCel)

<!-- impeccable:design-schema 1 -->

## Visual World

**Trama CorCel** translates CorCel's three nested layers (**Língua**, **Contexto**, **Corpus**) into a cohesive, accessible React component library built for two operational products: **CorSpell** (high-speed corpus spelling normalization) and the **Celpe-Bras AI Text Evaluation Platform**.

## Token Source

- Tokens: [src/styles/tokens.css](src/styles/tokens.css)
- Base browser surfaces: [src/styles/base.css](src/styles/base.css)

## Color System

| Role | Light (Areia) | Dark (Azul profundo) | Usage |
| --- | --- | --- | --- |
| Ground (`--cui-bg-canvas`) | `#F4F0E8` | `#0E1D33` | Application canvas |
| Surface (`--cui-bg-surface`) | `#FAF8F4` | `#152C4B` | Cards, panels, reading surface, topbar |
| Subtle (`--cui-bg-subtle`) | `#EFEAE0` | `#1C375C` | Controls, table headers, secondary badges |
| Primary Ink (`--cui-text-primary`) | `#152C4B` | `#F4F0E8` | Headings, body text |
| Muted Ink (`--cui-text-muted`) | `#52657C` | `#9EB2C9` | Metadata, hints, captions |
| Navigation Rail (`--cui-rail-bg`) | `#152C4B` | `#0B1729` | Committed Azul profundo sidebar |
| Contexto (`--cui-accent-secondary`) | `#3C7774` | `#62ABA7` | Resolved tokens, secondary actions, context metadata |
| Corpus (`--cui-accent-highlight`) | `#B85A38` | `#E07D58` | Pending tokens, focus ring, primary CTA highlights |

## Typography

- **Display (`--cui-font-display`):** `Syncopate` — reserved strictly for the wordmark (`corcel` / `corspell`) and sidebar section micro-labels.
- **UI & Reading (`--cui-font-sans`):** `Nunito` — headings (`800`), controls (`700`), and long-form text reading (`18px`, `line-height: 2`, max measure `72ch`).
- **Data & Shortcuts (`--cui-font-mono`):** `JetBrains Mono` with `font-variant-numeric: tabular-nums` — metrics, confidence scores, word/token counts, badges, and `<Kbd>` shortcuts.

## Signature & Surface Rules

- **Signature (`LayerBar`):** Three-segment proportional bar (Língua `#152C4B` → Contexto `#3C7774` → Corpus `#B85A38`), reserved for `SectionHeader` and primary containers (`Card layerAccent`, `ReadingSurface`).
- **Elevation:** Single strategy — crisp `1px` borders on resting cards/surfaces; soft offset shadows (`--cui-shadow-popover`, `--cui-shadow-dialog`) exclusively on floating overlays (`TokenActionPopover`, `Dialog`). Never combine a one-sided bar on rounded boxes.
- **Accessibility:** WCAG AA contrast in both Light and Dark themes, visible `--cui-focus-ring`, `prefers-reduced-motion` honored, and non-color cues (underlines, badges, shortcuts) on annotated tokens.

## Component Inventory (v0.1.0)

- **Brand:** `CorcelLogo`, `LayerBar`
- **Shell & Layout:** `SystemLayout` (collapsible Azul profundo sidebar with sections + `IconButton` rail toggle + `TopBar` + optional footer), `AuthLayout`, `Drawer`, `Container`, `Grid`, `GridItem`, `SplitPane`, `Divider`, `Stack`, `Card`, `CardTitle`, `SectionHeader`, `MetricCard`, `FilterGrid`
- **Actions & Indicators:** `Button`, `IconButton`, `ThemeToggle` (`useTheme`), `SegmentedControl`, `Tabs`, `Breadcrumb`, `Tooltip`, `DropdownMenu`, `Badge`, `StatusPill`, `Kbd`, `ShortcutBar`, `Banner`, `ProgressInline`, `Toast`, `ToastContainer`, `Snackbar`, `ListState`, `Spinner`, `Skeleton`
- **Forms & Data:** `FormField`, `TextArea`, `Checkbox`, `DropZone`, `Select`, `Combobox`, `Collapsible`, `MenuActionItem`, `Dialog`, `GenericTable`
- **Annotated Text & Productivity:** `ReadingSurface`, `TextToken`, `TokenActionPopover`
