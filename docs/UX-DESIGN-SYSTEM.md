# Spanish Seekho — UX-1 Visual Design System

**Status:** Semantic tokens and shared keyboard-focus treatment added; broader component migration pending  
**Date:** 30 November 2026  
**Design direction:** Modern + Friendly  
**Scope:** Shared visual foundations for homepage, level indexes, lessons, practice, Word Explorer and Spain Life  
**Source basis:** `styles.css`, `a1/course.css`, `tools/word-explorer.css`, representative page families and the approved UX plan

> This document separates observed current styles from proposed design-system rules. It is a specification checkpoint, not a claim that the design has been implemented or visually tested.

## 1. Existing visual foundation — confirmed

### 1.1 Current palette

The shared stylesheet currently defines six root variables:

| Token | Current value | Observed use |
|---|---|---|
| Ink | `#202b27` | Primary text |
| Muted | `#68736c` | Secondary text |
| Cream | `#f8f6f0` | Main page background |
| Green | `#176b50` | Primary brand/action color |
| Lime | `#d8e9a9` | Accent/highlight |
| Orange | `#ed895d` | Decorative accent |
| Line | `#e8e5dc` | Borders/dividers |

There are additional hard-coded colors across shared/course/tool styles, including pale green surfaces, darker green, ochre and status colors. These should be consolidated into semantic tokens only after a component-by-component mapping; do not blindly replace every hex value.

### 1.2 Typography

- Shared CSS declares `DM Sans` as the body font.
- Headings and Spanish display text use `Playfair Display` or Georgia fallbacks.
- The inspected shared stylesheet does not load either named web font through `@import` or `@font-face`.
- Several course/tool styles repeat font declarations independently.

**Finding:** The intended font pairing is clear in source, but actual rendered font availability is unverified. Avoid depending on remote font delivery for the offline experience. First check whether local assets exist and confirm font licensing before bundling anything. Until then, define resilient system fallbacks.

### 1.3 Layout and responsive rules

- Main homepage content uses max-width containers around 1,000–1,250px.
- Course and lesson wrappers use a 920px maximum width.
- Shared homepage and course styles primarily switch at 760px; Word Explorer adds a 600px breakpoint.
- Homepage cards, course cards, lesson panels and tool panels use separate but related border/radius/padding values.
- A1 course CSS defines shared lesson/card patterns but includes page-family-specific rules.

**Finding:** A coherent visual direction already exists, but spacing, radii, shadows, type sizes and breakpoints are not yet governed by one documented scale.

### 1.4 Interaction patterns

Observed patterns include:
- Green filled primary buttons.
- White bordered language controls.
- Pale-green quiz and speech controls.
- White cards with thin borders.
- Progress tracks with green fill.
- A fixed five-item mobile navigation.
- A mix of hover transitions and browser-default focus behavior.

**Finding:** Focus, disabled, selected, success, error and loading states are not yet specified consistently across all component families.

## 2. Contrast spot-check — source-color calculation

Contrast ratios below were calculated from the current hex values using the WCAG relative-luminance formula. They are color-pair spot checks, not a full accessibility audit.

| Foreground / background | Ratio | Initial assessment |
|---|---:|---|
| Ink `#202b27` / Cream `#f8f6f0` | 13.53:1 | Passes AA text contrast |
| Green `#176b50` / White `#ffffff` | 6.45:1 | Passes AA text contrast |
| Muted `#68736c` / Cream `#f8f6f0` | 4.56:1 | Passes AA for normal text, narrowly |
| Orange `#ed895d` / Cream `#f8f6f0` | 2.33:1 | Not suitable for normal text or essential icons |
| Grey-green `#879187` / White `#ffffff` | 3.27:1 | Not suitable for normal-size text |

**Design rule:** Orange remains decorative or large-text-only unless darkened and rechecked. Low-contrast grey-green should not carry essential labels or instructions. Recheck every final foreground/background pairing after tokens are implemented, including hover, disabled and selected states.

## 3. Proposed semantic token system

The first implementation should preserve the recognizable cream/green identity while replacing scattered values with named tokens. The values below are proposals based on the current palette, not final approved code values.

### 3.1 Color roles

| Proposed token | Initial value | Intended role |
|---|---|---|
| `--color-text-primary` | `#202b27` | Body/headline text |
| `--color-text-secondary` | `#68736c` | Supporting copy; verify on each surface |
| `--color-page` | `#f8f6f0` | Main background |
| `--color-surface` | `#ffffff` | Cards, panels, inputs |
| `--color-brand` | `#176b50` | Primary actions, links, progress |
| `--color-brand-soft` | `#eef3e7` | Selected/soft brand surfaces |
| `--color-accent` | `#d8e9a9` | Decorative highlight |
| `--color-accent-warm` | `#ed895d` | Decorative accent only until contrast-adjusted |
| `--color-border` | `#e8e5dc` | Borders and dividers |
| `--color-success` | To be selected and checked | Positive feedback |
| `--color-warning` | To be selected and checked | Caution feedback |
| `--color-danger` | To be selected and checked | Errors/destructive states |
| `--color-focus` | Brand-derived, contrast-checked | Visible keyboard focus |

Avoid using color alone to communicate lesson completion, availability or quiz correctness; pair color with text/icon/state semantics.

### 3.2 Spacing scale

Use a consistent 4px base rhythm:

| Token | Proposed size |
|---|---:|
| `--space-1` | 4px |
| `--space-2` | 8px |
| `--space-3` | 12px |
| `--space-4` | 16px |
| `--space-5` | 20px |
| `--space-6` | 24px |
| `--space-8` | 32px |
| `--space-10` | 40px |
| `--space-12` | 48px |
| `--space-16` | 64px |

### 3.3 Radius, elevation and content width

- Radius: 8px (small controls), 12px (cards), 16px (large panels), 24px (hero/art surfaces), pill only for compact chips.
- Elevation: default cards should rely on border/surface separation; reserve subtle shadows for floating or interactive elements.
- Content widths: retain the existing 920px lesson/course and 1,050px homepage content limits until responsive evidence supports a change.
- Avoid decorative gradients or shadows that reduce text clarity or create excessive visual noise.

### 3.4 Typography scale

Use named semantic styles rather than page-specific arbitrary sizes:

| Role | Proposed responsive range |
|---|---|
| Display | 40–64px |
| Page title | 34–48px |
| Section title | 26–34px |
| Card title | 16–20px |
| Body | 15–17px |
| Supporting | 13–14px |
| Metadata | 11–12px (never essential instructions) |

Use a readable sans-serif stack for interface/body copy and a restrained serif accent for selected Spanish examples and editorial headings. Verify actual font availability; do not let a missing font cause layout overflow or inaccessible fallback sizing.

## 4. Component contracts

### Buttons
- Primary: solid brand green, white label, one clear verb/action.
- Secondary: white or soft surface with visible border and dark text.
- Tertiary/text: low visual weight but still visibly interactive.
- Minimum preferred touch target: 44×44 CSS px; if visual button is smaller, expand its interactive hit area.
- Define hover, active, disabled and focus-visible states. Never remove the browser focus indicator without replacing it.

### Cards
- Use one base surface, border, radius and padding contract.
- Distinguish course pathway cards, lesson rows and learning-content panels through layout/content, not unrelated visual styling.
- Interactive cards need hover/focus states and an accessible link target; do not make nested controls ambiguous.

### Progress
- Always identify what is being counted (core lessons vs closing modules).
- Show text values alongside bars.
- Do not imply that progress is synced across devices; current storage is local.
- Avoid displaying percentages until the denominator and storage schema are reconciled.

### Lesson sections
- Consistent eyebrow/section label, title, content spacing and examples.
- Listening controls should have clear accessible labels and adequate hit areas.
- Quiz selected/correct/incorrect states must use text feedback as well as color.
- Next-step navigation should distinguish next core lesson from a closing activity.

### Navigation
- One shared header contract with consistent logo, language control and destinations.
- Mobile navigation must preserve current level/context and show an accessible current-page state.
- Safe-area spacing, keyboard overlap and active route need runtime verification before release.

### Inputs and language controls
- Persistent visible labels; placeholders are not labels.
- Clear focus and error states.
- Urdu RTL must be tested with mixed Spanish and Roman Urdu content; use direction at the appropriate text container rather than forcing the entire document direction where mixed content would break.

## 5. Implementation sequence

1. Map every current color/font/spacing/radius/shadow to semantic roles.
2. Add documented CSS custom properties without changing page appearance.
3. Migrate shared header, button, card, progress and focus states in a small source batch.
4. Migrate course/lesson/tool styles only after confirming no page-specific behavior is lost.
5. Verify contrast pairs, CSS parsing, responsive breakpoints and reduced-motion behavior.
6. Capture before/after screenshots at mobile and desktop widths when browser execution is available.
7. Commit and deploy only after source and available runtime checks pass.

## 6. Preservation and blocked changes

- No lesson URLs, content IDs, quiz thresholds or progress keys may change in a visual-only batch.
- Do not add remote dependencies or tracking.
- Do not introduce a font download until its source, license, size and offline behavior are confirmed.
- Do not redesign the homepage/dashboard or mobile route structure in this UX-1 foundation batch; those belong to UX-2 and depend on Phase 6 mapping/progress findings.
- Do not claim WCAG conformance from the spot-check table. A complete component and page audit remains required.

## 7. Current batch status

- [x] Existing shared/course/tool style sources inspected.
- [x] Current palette and typography declarations inventoried.
- [x] Initial contrast spot-check calculated.
- [x] Semantic token proposal documented.
- [x] Semantic color, spacing, radius and font tokens added to shared CSS without changing existing visual declarations.
- [x] Shared `:focus-visible` outline added for links, buttons, inputs, selects, textareas and tabindex controls.
- [x] Source integrity checks passed (balanced braces, closed strings, all referenced CSS variables defined, legacy variables retained).
- [x] First shared-component token migration completed for selected homepage buttons/cards, course progress/cards/lesson navigation and Word Explorer panels/actions; existing dimensions and state-specific styles retained.
- [ ] Remaining component styles migrated to semantic tokens; additional component families remain.
- [x] Focus treatment source check passed; keyboard/browser behavior still unverified.
- [x] Source rules added for button hover and disabled cursors, 44px answer controls, quiz selected/correct/wrong-disabled states, and Word Explorer action hover states.
- [ ] Full component state migration tested in a rendered browser (hover/active/disabled and visual behavior remain unverified).
- [ ] Mobile/desktop screenshots captured.
- [ ] Runtime/accessibility checks completed.
- [ ] Deployment and live verification completed.

**Next safe action:** Audit and migrate shared secondary/tertiary controls and lesson navigation states. Browser screenshots and runtime checks remain required before any visual redesign is declared verified.
