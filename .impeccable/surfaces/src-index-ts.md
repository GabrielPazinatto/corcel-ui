---
version: 1
slug: "src-index-ts"
primary_target: "src/index.ts"
related_targets: []
---

# Surface Brief: corcel-ui Component Library & Storybook

- **Scope:** Core design tokens, brand assets, `SystemLayout`, shared UI primitives, annotated text productivity primitives, and Storybook documentation for `corcel-ui`.
- **Visitor mode:** Operate (and Read for Storybook docs).
- **Audience & job:** CorSpell validators performing high-speed spelling normalization, Celpe-Bras candidates writing/evaluating texts with AI, and CorCel frontend engineers consuming `corcel-ui` in React 18 and React 19 apps.
- **Constraints:** Light (Areia `#F4F0E8`) and Dark (Azul profundo `#0E1D33`/`#152C4B`) themes, WCAG AA, locale-agnostic APIs (copy via props), always use "texto" (never "redação"), CSS Modules + CSS Custom Properties with zero Tailwind dependency.

## Direction contract

- **THESIS:** Trama CorCel translates CorCel's three nested layers (Língua, Contexto, Corpus) into tactile layered surfaces over warm Areia and deep Azul profundo, refusing generic slate/indigo SaaS defaults while keeping working screens unmistakably operational.
- **OWN-WORLD:** Ground `#F4F0E8` (Dark `#0E1D33`), elevated surfaces `#FAF8F4` (Dark `#152C4B`), controls `#EFEAE0` (Dark `#1D385C`), ink `#152C4B` (Dark `#F4F0E8`), Verde-petróleo `#3C7774` (`#62ABA7` dark) for context/validation, Terracota `#B85A38` (`#E07D58` dark) strictly for active focus, pending tokens, and primary calls; `Nunito` for UI and long-form reading, `Syncopate` for brand/micro-headers, `JetBrains Mono` with tabular numerals for metrics, scores, and keyboard shortcuts; signature 3-layer rule (`LayerBar`) marking active containers and section headers.
- **STORY:** Engineers adopt cohesive React 18+19 primitives via Storybook; CorSpell validators normalize texts at keyboard speed using inline `TokenActionPopover` and collapsible `SystemLayout`; Celpe-Bras students navigate study modules and submit texts calmly.
- **FIRST VIEWPORT:** Collapsible Azul profundo sidebar with named sections and `IconButton` rail toggle, clean contextual `TopBar` with theme toggle and actions, and primary work surface (`ReadingSurface` with inline `TokenActionPopover` + `ShortcutBar` for CorSpell; `HubCard` grid + metrics for Celpe-Bras) framed by the 3-layer signature bar.
- **FORM:** Trama CorCel (grounded candidate 4), raised by exposure-record tonal discipline & non-color state cues, saville zero-duplicate labeling, doujin table density, and boarding-pass tabular figures + persistent change highlights. seed:521635b27f99fe44.
- **FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
