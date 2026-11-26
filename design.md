# Parkway Design System — design.md

> **For AI agents building UI for any Parkway Projects product.** Read this before writing UI code.
> Everything here is taken from this repository (the Parkway Design System Hub). If something you
> need is not in this file, it does not exist yet. Don't invent it. Check **§8 Gaps and questions**,
> then ask a human.
>
> Source of truth order: **Figma → this repo's snippets (`src/snippets/`) → this file.**
> When this file and a snippet disagree, the snippet wins. Please report the mismatch.

---

## 1. Overview

### What this system is

One design system shared by three products, each with its own brand layer:

| Product | Status | Notes |
|---|---|---|
| **Parkway** (website + Parkway Wallet app) | Live | The core system. Tokens prefixed `--pk-*` / `PkColors`. |
| **ReadyCash** | Live | Reuses Parkway's palette under `--rc-*` / `RcColors`, adds three accent palettes and its own Button, Input and Toast specs. |
| **Swwwipe** | Coming soon | No tokens or components yet. Do not build Swwwipe UI from this file. |

Every component ships as reference code for **React** (function components), **Vue 3** (`<script setup>`)
and **Flutter**. There are no published packages yet. The snippets in `src/snippets/` *are* the
reference implementations.

Figma sources:
- Parkway website, foundations and buttons: `Parkway-Website-and-Rails` (file `awFCtNVY5J46nHLu73MdLH`). Colors 87:32, Type desktop 88:140, Type mobile 530:6673, Spacing 95:75, Buttons 95:97, Logo 86:4.
- Parkway Wallet components: `ParkwayWallet` (file `S0VLTiTi39BsU5sYq0FUyq`).
- ReadyCash: Buttons 350:702, Inputs 350:9154, Extended palettes 350:2249.

### Design principles

These are stated in the project's Usage guidelines and design spec:

1. **Tokens, never raw values.** Every colour and space comes from a token (`--pk-*` / `PkColors`).
2. **Neutral surfaces, one restrained accent.** The interface is monochrome (Rich Grey and white). Atomic Tangerine is the single accent for primary actions, selection and focus.
3. **Flat by default.** Surfaces don't float. Shadows are only for things that sit above the page: menus, popovers, modals.
4. **8-point rhythm.** All spacing is a multiple of 8, or of 4 for fine adjustments. No off-grid values like 5, 13 or 18.
5. **One primary action per view.** Everything else is secondary or tertiary.
6. **Light and dark from the same tokens.** Build against semantic tokens and dark mode comes free.
7. **Short, plain, sentence-case copy.** Lead with the outcome and use the active voice.
8. **Accessible by default.** Visible labels, visible focus, 44 px touch targets, and never colour alone.

---

## 2. Tokens

The canonical export is `src/snippets/tokens.js` (`cssTokens`, `flutterTokens`, `tailwindTokens`).
Light values sit on `:root`. Dark values sit on `:root[data-theme="dark"]`. **Only the semantic
layer and the two messaging colours flip**; the brand palette never changes between modes.

### 2.1 Colour: brand palette

Use these through the semantic tokens in 2.2 where one exists. Reach for a raw palette step only when
a component spec names it (e.g. "Tangerine-04 disabled fill").

**Primary: Atomic Tangerine**

| CSS | Dart | Hex | Role in this system |
|---|---|---|---|
| `--pk-tangerine-01` | `PkColors.tangerine01` | `#F9956B` | **The accent, for large fills only.** Primary button, toggle "on" track, checked checkbox, Marquee, date-picker Choose. **Never for text or thin lines on light surfaces** (2.2:1); use `--pk-accent-text` / `--pk-accent-line`. |
| `--pk-tangerine-02` | `PkColors.tangerine02` | `#FAAA89` | Tint 1 (ReadyCash toggle "on" track). |
| `--pk-tangerine-03` | `PkColors.tangerine03` | `#FBBFA6` | Primary button **hover**. |
| `--pk-tangerine-04` | `PkColors.tangerine04` | `#FDD5C4` | **Disabled** accent (button, toggle, link, date-picker CTA). |
| `--pk-tangerine-05` | `PkColors.tangerine05` | `#FEEAE1` | Soft selection fill (date-picker selected day). |
| `--pk-tangerine-06` | `PkColors.tangerine06` | `#C77756` | Shade 1 (no current component use). |
| `--pk-tangerine-07` | `PkColors.tangerine07` | `#955940` | **The brown.** Tangerine text (`--pk-accent-text`, 5.5:1) and thin tangerine indicators (`--pk-accent-line`) on light surfaces. |
| `--pk-tangerine-08` | `PkColors.tangerine08` | `#643C2B` | Tangerine text **hover** (`--pk-accent-text-hover`). |
| `--pk-tangerine-09` | `PkColors.tangerine09` | `#321E15` | Tangerine text **pressed** (`--pk-accent-text-pressed`). |

**Secondary: Rich Grey and white**

| CSS | Dart | Hex | Role |
|---|---|---|---|
| `--pk-grey-01` | `PkColors.grey01` | `#121212` | Primary text; text on tangerine buttons; button focus outline. |
| `--pk-grey-02` | `PkColors.grey02` | `#999999` | Tint (not for text on white: 2.8:1). |
| `--pk-grey-03` | `PkColors.grey03` | `#C6C6C6` | Out-of-range calendar dates; unselected radio ring. |
| `--pk-grey-04` | `PkColors.grey04` | `#DDDDDD` | Borders; toggle "off" track; Alternative button hover. |
| `--pk-grey-05` | `PkColors.grey05` | `#EFEFEF` | Alternative button fill. |
| `--pk-grey-06` | `PkColors.grey06` | `#FBFBFB` | Disabled fills (field, Alternative button, checkbox). |
| `--pk-grey-07` | `PkColors.grey07` | `#BBBBBB` | **Disabled text**; disabled radio ring. |
| `--pk-grey-08` | `PkColors.grey08` | `#868686` | Field icons (non-text, 3.6:1). |
| `--pk-grey-09` | `PkColors.grey09` | `#444444` | Field labels. |
| `--pk-grey-10` | `PkColors.grey10` | `#1F1F1F` | Shade. |
| `--pk-grey-11` | `PkColors.grey11` | `#171616` | Toast background. |
| `--pk-grey-12` | `PkColors.grey12` | `#000000` | Black. |
| `--pk-grey-13` | `PkColors.grey13` | `#6B6B6B` | **Secondary text** (helper text, placeholders, weekday letters), 5.3:1 on white. |
| `--pk-white-01` | `PkColors.white01` | `#FFFFFF` | White surfaces; text on the dark toast. |

**Alternative: Buff** `--pk-buff-01` … `--pk-buff-09` / `PkColors.buff01` … `buff09`:
`#F2DC8E` `#F5E3A5` `#F7EABB` `#FAF1D2` `#FCF8E8` `#C2B072` `#918455` `#615839` `#302C1C`.
Its only documented component use is the **Pending** badge (`buff-04` background, `buff-08` text).

**Messaging**: exactly one red and one green. Both pass WCAG AA (4.5:1) as text on white and on
their own tints, and both flip in dark mode.

| CSS | Dart (light / dark) | Light | Dark | Use |
|---|---|---|---|---|
| `--pk-success` | `PkSurfaceLight.success` / `PkSurfaceDark.success` | `#1A7431` | `#6BBF74` | Success text, icons and badges; toast success icon. |
| `--pk-error` | `PkSurfaceLight.error` / `PkSurfaceDark.error` | `#CC0000` | `#FF6166` | Error borders, messages and icons; failed badge; toast warning icon. |

`PkColors.success` / `PkColors.error` hold the light values. Don't introduce any other red or green.

### 2.2 Colour: semantic tokens (use these first)

| CSS | Light | Dark | Use for |
|---|---|---|---|
| `--pk-surface` | `var(--pk-white-01)` | `#161616` | Page and card surfaces, dropdown menus. |
| `--pk-field-bg` | `var(--pk-white-01)` | `transparent` | Input backgrounds. |
| `--pk-field-bg-disabled` | `var(--pk-grey-06)` | `transparent` | Disabled input backgrounds. |
| `--pk-border` | `var(--pk-grey-04)` | `#3A3A38` | Field borders, dividers, PIN boxes. |
| `--pk-label` | `var(--pk-grey-09)` | `#F2F2F0` | Field labels; secondary links like "Forgot Passcode?". |
| `--pk-text` | `var(--pk-grey-01)` | `#F2F2F0` | Body and input text. |
| `--pk-text-muted` | `var(--pk-grey-13)` | `#999999` | Helper text, secondary labels, carets. |
| `--pk-placeholder` | `var(--pk-grey-13)` | `#999999` | Placeholder text only. |
| `--pk-track-off` | `var(--pk-grey-04)` | `#3A3A38` | Toggle "off" track. |
| `--pk-knob` | `var(--pk-white-01)` | `#FFFFFF` | Toggle knob. |
| `--pk-toast-bg` | `var(--pk-grey-11)` | `#0E0E0E` | Toast background. |
| `--pk-focus-ring` | `rgba(249,149,107,.20)` | `rgba(249,149,107,.28)` | 3 px focus ring around focused fields. |
| `--pk-accent-text` | `var(--pk-tangerine-07)` | `var(--pk-tangerine-01)` | **Any tangerine-coloured text**: links, selected dates, active filter labels, selected dropdown option. |
| `--pk-accent-text-hover` | `var(--pk-tangerine-08)` | `var(--pk-tangerine-03)` | Hovered tangerine text (link hover). |
| `--pk-accent-text-pressed` | `var(--pk-tangerine-09)` | `var(--pk-tangerine-04)` | Pressed tangerine text (link pressed). |
| `--pk-accent-line` | `var(--pk-tangerine-07)` | `var(--pk-tangerine-01)` | **Thin tangerine indicators**: focus borders, selected outlines (amount pill, filters, tabs pill, PIN box), radio ring and dot, carets, passcode dots, Face ID icon, menu check. |

**Status badge pairs** (background / foreground):

| Status | Light | Dark |
|---|---|---|
| success | `--pk-badge-success-bg` `#E7F7EA` / `--pk-badge-success-fg` `var(--pk-success)` | `#16331C` / `var(--pk-success)` |
| failed | `--pk-badge-failed-bg` `#FDECEC` / `--pk-badge-failed-fg` `var(--pk-error)` | `#3A1D1E` / `var(--pk-error)` |
| pending | `--pk-badge-pending-bg` `var(--pk-buff-04)` / `--pk-badge-pending-fg` `var(--pk-buff-08)` | `#2A2414` / `#D8B86A` |
| alternate | `--pk-badge-alt-bg` `var(--pk-grey-05)` / `--pk-badge-alt-fg` `var(--pk-grey-09)` | `#262626` / `#A5A5A0` |

**Wallet component surfaces:**

| CSS | Light | Dark | Use |
|---|---|---|---|
| `--pk-key-bg` | `#F0F0F0` | `#242424` | Keypad keys. |
| `--pk-pill-bg` | `#F4F4F4` | `#242424` | Amount pill, unselected. |
| `--pk-pill-selected-bg` | `rgba(249,149,107,.10)` | `rgba(249,149,107,.16)` | Amount pill, selected. |
| `--pk-feedback-error-bg` / `-fg` | `rgba(255,0,0,.10)` / `var(--pk-error)` | `rgba(255,97,102,.14)` / `var(--pk-error)` | Input feedback, error. |
| `--pk-feedback-success-bg` / `-fg` | `#DCF5E3` / `var(--pk-success)` | `#16331C` / `var(--pk-success)` | Input feedback, success. |
| `--pk-calendar-weekday` | `var(--pk-text-muted)` | `var(--pk-text-muted)` | Date-picker weekday headers. |
| `--pk-calendar-muted` | `var(--pk-grey-03)` | `#555552` | Out-of-range dates. |
| `--pk-calendar-selected-bg` | `var(--pk-tangerine-05)` | `rgba(249,149,107,.18)` | Selected day and month, AM/PM. |
| `--pk-filter-type-bg` / `-text` | `#F0F0F0` / `var(--pk-grey-01)` | `#242424` / `var(--pk-white-01)` | Transaction Type filter, inactive. |
| `--pk-filter-stat-bg` / `-text` | `var(--pk-grey-06)` / `var(--pk-grey-09)` | `var(--pk-grey-10)` / `var(--pk-white-01)` | Transaction Status filter, inactive. |
| `--pk-tabs-toggle-bg` | `#F9F9F9` | `#242424` | Tabs Toggle container. |
| `--pk-tabs-toggle-pill-bg` / `-pill-border` | `var(--pk-white-01)` / `var(--pk-accent-line)` | `#242424` / `var(--pk-tangerine-01)` | Tabs Toggle active pill. |
| `--pk-tabs-toggle-text` | `var(--pk-grey-12)` | `var(--pk-white-01)` | Tabs Toggle labels. |

**Flutter:** semantic tokens live on `PkSurfaceLight` and `PkSurfaceDark` (`field`, `border`, `label`,
`text`, `textMuted`, `placeholder`, `trackOff`, `toast`, `surface`, `success`, `error`, `accentText`,
`accentTextHover`, `accentTextPressed`, `accentLine`, `badge*Bg/Fg`, `filterType*`, `filterStat*`, `tabsToggle*`,
`keyBg`, `pill`, `pillSelected`, `feedbackErrorBg/Fg`, `feedbackSuccessBg/Fg`, `calendarWeekday`,
`calendarMuted`, `calendarSelected`).
Pick the class from the theme brightness:
`final dark = Theme.of(context).brightness == Brightness.dark;`

#### ReadyCash colour

- The same Parkway palette, re-prefixed: `--rc-tangerine-*`, `--rc-grey-*`, `--rc-white-*`, `--rc-buff-*`, `--rc-success`, `--rc-error` / `RcColors`.
- **ReadyCash's primary accent is Atomic Tangerine**, the same as Parkway.
- Three secondary accent palettes, steps 0–100 in tens: `--rc-accent-magenta-*`, `--rc-accent-green-*`, `--rc-accent-orange-*`. These are accents, not the brand primary.
- Messaging matches Parkway: `--rc-error` `#CC0000`, `--rc-success` `#1A7431`.
- ReadyCash inputs use their own colours, defined in `src/readycash-tokens.js` (`RC_INPUT`): border default `#9ea2b3`, focused `#3e414c`, error `#CC0000`, success `#1A7431`; filled backgrounds `#f6f7f9` (default), `#f5f8ff` (focused); text `#141519`; placeholder `#838799`; help text `#6b6f80`.
- **ReadyCash is light-mode only.** It has no dark-mode tokens and doesn't need them.

### 2.3 Typography

**Families**
- **PP Right Gothic Wide, Medium (500)**: display headings H1–H4. A licensed font, bundled in this repo under `public/fonts/Right Gothic Wide/`. Production apps must bundle it themselves. CSS uses `font-stretch: expanded`.
- **Manrope**: H5, H6, all paragraph styles, and all component UI text. Weights in use: 400, 500, 600, 700.
- **ReadyCash uses the same two families.** Its buttons and inputs are Manrope; Noto Sans is no longer used.
- Do not substitute other fonts for either family.

**Ramp** (size px / line-height / letter-spacing):

| Style | Family · weight | Desktop | Mobile | CSS class | Flutter `TextTheme` (mobile ramp) |
|---|---|---|---|---|---|
| H1 | Right Gothic 500 | 65 / 130% | 38 / 130% | `.pk-h1` | `displayLarge` |
| H2 | Right Gothic 500 | 50 / 130% | 28 / 130% | `.pk-h2` | `displayMedium` |
| H3 | Right Gothic 500 | 37 / 125% | 24 / 120% | `.pk-h3` | `displaySmall` |
| H4 | Right Gothic 500 | 23 / 152% | 18 / 152% | `.pk-h4` | `headlineMedium` |
| H5 | Manrope 700 | 18 / 120% / −0.5 px | 14 / 120% / −0.5 px | `.pk-h5` | `titleMedium` |
| H6 | Manrope 600, UPPERCASE | 14 / 120% / +3 px | 12 / 120% / +3 px | `.pk-h6` | `labelLarge` |
| P21 | Manrope 400 or 500 | 21 / 160% | 18 / 160% | `.pk-p21` | `bodyLarge` |
| P18 | Manrope 400 or 500 | 18 / 180% | 16 / 180% | `.pk-p18` | `bodyMedium` |
| P16 | Manrope 400 or 500 | 16 / 180% | 14 / 180% | `.pk-p16` | `bodySmall` |
| P14 | Manrope 400 or 500 | 14 / 180% | 12 / 180% | `.pk-p14` | `labelSmall` |
| P12 | Manrope 400 or 500 | 12 / 180% | 12 / 180% | `.pk-p12` | `pkP12` constant |

Add `.pk-med` for the Medium (500) paragraph weight. The mobile ramp applies under `@media (max-width: 640px)`. **12 px is the floor on mobile**: P14 and P12 are both 12 px there.

**Recurring component text styles** (from component specs, not the ramp):
- Button labels: Manrope 600, 14 px.
- Field labels: Manrope 500, 12 px / 1.415. Input text: Manrope 400, 12 px / 1.415. Helper and error text: Manrope 400, 12 px.
- Badges: Manrope 600, 11 px. Amount pills and feedback messages: Manrope 600, 12 px / 1.415.
- Keypad digits: Manrope 700, 20 px.

### 2.4 Spacing

8 px base unit.

| CSS | Dart | Value |
|---|---|---|
| `--pk-space-1` | `PkSpacing.s1` | 8 px |
| `--pk-space-2` | `PkSpacing.s2` | 16 px |
| `--pk-space-3` | `PkSpacing.s3` | 24 px |
| `--pk-space-4` | `PkSpacing.s4` | 32 px |
| `--pk-space-5` | `PkSpacing.s5` | 40 px |
| `--pk-space-6` | `PkSpacing.s6` | 48 px |
| `--pk-space-7` | `PkSpacing.s7` | 56 px |
| `--pk-space-8` | `PkSpacing.s8` | 64 px |

**Grid:**
- 8-point (`--pk-grid-8: 8px`, `PkGrid.base8`) is the layout default.
- 4-point (`--pk-grid-4: 4px`, `PkGrid.base4`) is for fine adjustments only: icon-to-label gaps, dense controls, optical nudges. Valid 4-pt steps: 4, 8, 12, 16, 20, 24, 32, 40.

ReadyCash uses the same values as `--rc-space-1…8` / `RcSpacing`, and `--rc-grid-4` / `--rc-grid-8`.

### 2.5 Radius

| CSS | Dart | Value | Where |
|---|---|---|---|
| `--pk-radius-xs` | `PkRadius.xs` | 4 px | Text Input, Dropdown trigger |
| `--pk-radius-sm` | `PkRadius.sm` | 6 px | Checkbox, dropdown menu options |
| `--pk-radius-md` | `PkRadius.md` | 8 px | Button (mobile platform), PIN boxes, transaction filters, dropdown menu, date-picker Choose button and time selects |
| `--pk-radius-lg` | `PkRadius.lg` | 10 px | Toast, Amount Pill, Input Feedback Message |
| `--pk-radius-pill` | `PkRadius.pill` | 999 px | Button (desktop), Badge, Toggle, keypad keys, Tabs Toggle, date-picker month cells |

The only off-scale radius is the Toggle knob on the mobile platform (5 px). ReadyCash Buttons use
4 px (rectangular) or a pill (rounded); ReadyCash inputs use 4 px.

### 2.6 Shadows

| CSS | Dart | Value |
|---|---|---|
| `--pk-shadow-md` | `PkShadows.md` | `0 4px 6px -1px rgba(18,18,18,.08), 0 2px 4px -2px rgba(18,18,18,.08)` |
| `--pk-shadow-lg` | `PkShadows.lg` | `0 10px 15px -3px rgba(18,18,18,.08), 0 4px 6px -4px rgba(18,18,18,.08)` |
| `--pk-shadow-xl` | `PkShadows.xl` | `0 20px 25px -5px rgba(18,18,18,.10), 0 8px 10px -6px rgba(18,18,18,.10)` |

**Only for lifted surfaces: modals, popovers, menus.** Page chrome, cards and controls stay flat.
ReadyCash has the same scale as `--rc-shadow-md/lg/xl` / `RcShadows`. The ReadyCash toggle knob
and ReadyCash toasts carry their own soft shadows as part of their specs.

### 2.7 Motion

| CSS | Dart | Value | Use |
|---|---|---|---|
| `--pk-duration-fast` | `PkMotion.fast` | 150 ms | Colour, border and background changes (buttons, fields, filters, pills). |
| `--pk-duration-base` | `PkMotion.base` | 200 ms | Transforms (caret rotation, toggle knob, the sliding tabs pill). |
| `--pk-ease` | `PkMotion.curve` | `ease` | All component transitions. |

- `linear infinite` for the Marquee (default cycle 40 s).
- Respect `prefers-reduced-motion: reduce`: drop transitions and pause the Marquee.

### 2.8 Breakpoints

**There is one breakpoint: `max-width: 640px`**, which switches to the mobile type ramp. Buttons and
Toggles don't use breakpoints; they take an explicit `platform: "desktop" | "mobile"` prop that
changes their radius.

---

## 3. Components

Conventions for every component:
- Each one ships in React, Vue 3 and Flutter, styled only with tokens.
- Each one supports light and dark mode through the semantic tokens.
- Assets referenced by Wallet components live in `public/assets/wallet/` (backspace, face-id, dot-filled, dot-empty, pill-check, x-circle, check-circle, caret-right).

### Parkway

#### Button: `PkButton`
- **Variants:** `primary` (Tangerine-01 fill, Grey-01 text) and `alternative` (Grey-05 fill, Grey-01 text).
- **Sizes:** all 54 px tall, Manrope 600 14 px. Fixed widths: `small` 98 px (short labels like "Sign in"), `icon` 200 px (label plus trailing arrow icon), `medium` 275 px (default), `large` 325 px, `xlarge` 100% of its container.
- **Platform:** `desktop` uses the 27 px pill radius; `mobile` uses an 8 px radius.
- **States:** default, hover (Tangerine-03 / Grey-04), disabled (Tangerine-04 / Grey-06 fill with Grey-07 text, non-interactive). Focus: 2 px Grey-01 outline, offset 2 px.
- **Use** for the commit action. One Primary per view, paired with Alternative for supporting actions. Use `xlarge` full-width in mobile checkout-style flows. Labels are 1–3 words in sentence case.
- **Don't** invent a third radius, recolour states by hand, or signal disabled by colour alone.

#### Link button: `PkLink`
- Manrope 600 14 px in `--pk-accent-text`, no underline. Optional 14 px icon on the left, or on the right with `iconRight`.
- **States:** default (`--pk-accent-text`); hover (`--pk-accent-text-hover`, underlined); pressed (`--pk-accent-text-pressed`, underlined); disabled (Tangerine-04, exempt from contrast rules).
- **Use** for inline, low-emphasis actions and navigation ("View details", "Resend code").
- **Don't** use it for the primary commit action, stack several where one button is clearer, or drop the hover underline.

#### Text Input: `PkTextInput`
- Matches Figma node 31764:10117: 45 px tall, `--pk-radius-xs` (4 px), 16 px horizontal padding, `--pk-border`. Text is Manrope 400 12 px; the label above is Manrope 500 12 px in `--pk-label`.
- **Options:** `leadingIcon` (a decorative glyph on the left, e.g. ₦ for amounts), `helper` text, `error` text.
- **States:** default; focus (`--pk-accent-line` border plus a 3 px `--pk-focus-ring`); error (`--pk-error` border and message, sets `aria-invalid`); disabled (`--pk-field-bg-disabled`).
- **Use** for free-text entry. Always pair it with a visible label, and show the expected format in the placeholder.
- **Don't** use the placeholder as the label, add a caret to fake a select (use Dropdown), disable a field without saying why, or validate on every keystroke (wait for blur or submit).

#### Dropdown: `PkDropdown`
- Built on the Text Input field styles (same height, 4 px radius, 12 px text, border and focus ring) with a caret on the right. Opens a listbox panel 240 px max height with an 8 px radius; the selected option is SemiBold in `--pk-accent-text` with a check. The default data is the 36 Nigerian states plus FCT.
- **States:** default, error, disabled.
- **Keyboard:** the WAI-ARIA select-only combobox pattern. Arrows, Home and End move; typing letters jumps ahead; Enter or Space picks; Escape closes.
- **Use** for more than 5 fixed choices, sorted alphabetically unless there's a clearer order.
- **Don't** use it for 2–3 options (use Radio or Tabs Toggle) or for free text (use Text Input).

#### Input Feedback Message: `PkInputFeedback`
- The tinted message that sits 10 px under a field. **Only the message is the component.**
- 8 px padding, 10 px radius, full width of the field, 18 px icon plus Manrope 600 12 px text.
- **Variants:** `error` (red tint, X icon, `role="alert"`) and `success` (green tint, check icon, `role="status"`).
- **Use** after a value is checked. Say what happened in plain words ("No invoice was found"), and link it to the field with `aria-describedby`.
- **Don't** show it before the user finishes, stack several under one field, or use it for page-level alerts (use Toast).

#### Keypad: `PkKeypad`
- 68 px round keys (`--pk-key-bg`, Manrope 700 20 px) in a 3 × 4 grid with 32 px gaps. A backspace key sits bottom-right. Accepts taps and keyboard digits.
- **Variants:**
  - `pin`: 4 bordered boxes, 44 px each with an 8 px radius. The active box has an `--pk-accent-line` border. Used to confirm transactions.
  - `passcode`: 6 dots and a Face ID key bottom-left, both in `--pk-accent-line` (the Figma SVGs rendered as masks), plus a "Forgot Passcode?" link. Used to unlock the app.
- **Use:** mask digits, and submit automatically on the last digit.
- **Don't** shuffle key positions, open the system keyboard on top of it, or remove "Forgot Passcode?".

#### Amount Pill: `PkAmountPills` / `PkAmountPill`
- 45 px tall, 10 px radius, Manrope 600 12 px, laid out in a 3-column grid with 12 px gaps. Amounts are formatted `₦20,000`.
- **States:** default (`--pk-pill-bg`); selected (`--pk-pill-selected-bg`, 2 px `--pk-accent-line` border, corner check badge in Tangerine-01). Single-select with radio-group semantics; arrow keys move the selection.
- **Use** for 3–6 preset quick-pick amounts, low to high, paired with an amount field that the pill fills in.
- **Don't** allow multiple selections or make pills the only way to enter an amount.

#### Toast Message: `PkToast`
- Dark toast: `--pk-toast-bg`, white Manrope 500 14 px text, 20 px padding, 10 px radius, 24 px round icon.
- **Variants:** `success` (green icon, `role="status"`, auto-dismiss) and `warning` (red icon, `role="alert"`, stays until acknowledged).
- **Use** for transient, system-level feedback in one line that leads with the outcome.
- **Don't** stack toasts, put a required action inside one, or use one for field-level validation.

#### Badge: `PkBadge`
- 22 px tall, 11 px radius, 10 px horizontal padding, Manrope 600 11 px.
- **Statuses:** `success`, `failed`, `pending`, `alternate` (the colour pairs are in §2.2).
- **Use** one-word labels ("Successful", "Failed", "Pending", "Not linked"), placed next to the item they describe. The label carries the meaning; the colour reinforces it.
- **Don't** make a badge interactive, invent colours for new statuses (map them to the four that exist), or put more than one badge on an item.

#### Toggle: `PkToggle`
- 40 × 20 px track with a 16 px white knob. Off uses the `--pk-track-off` track; on uses Tangerine-01; disabled uses Tangerine-04.
- **Platform:** `desktop` is a pill; `mobile` uses an 8 px radius and a 5 px-radius knob.
- **Use** for an instant on/off setting that applies immediately, with a label saying what it controls.
- **Don't** use it where a save or submit step is needed (use Checkbox), for more than two states, or with track colour as the only signal.

#### Checkbox: `PkCheckbox`
- 20 px box with a 6 px radius. **States:** unchecked (Grey-04 hairline on white), checked (Tangerine-01 fill with a white check), indeterminate (Tangerine-01 with a dash), disabled (Grey-06).
- **Use** for opt-in and multi-select that is saved with a form. Make the label part of the hit target, and use indeterminate for a parent of many.
- **Don't** use a single checkbox for a setting (use Toggle) or nest more than one level.

#### Radio: `PkRadio` / `PkRadioGroup`
- 20 × 20 px, built on a native `<input type="radio">`. **States:** unselected (Grey-03 ring), selected (`--pk-accent-line` ring and dot), disabled unselected or selected (Grey-07 ring).
- **Use** inside a `radiogroup` with a visible legend. Pre-select the most likely option.
- **Don't** use it for binary on/off (use Toggle), disable every option, or exceed about 5 options (use Dropdown).

#### Tabs Toggle: `PkTabsToggle`
- A two-option pill switch. The container has a 40 px radius and 4 px padding; the active pill is 160 × 40 px with a 20 px radius and slides between options.
- **Use** for binary switching at the top of a payment form, with labels of 1–2 words.
- **Don't** add a third option, or place it in a modal without checking it fits the width.

#### Transaction filters: `PkTransactionType`, `PkTransactionStatus` (`PkFilterGroup`)
- Two filter rows for the transaction-history screen. Buttons are 38 px tall with an 8 px radius, Manrope 600 12 px. Active: `--pk-accent-line` border with `--pk-accent-text` label. Inactive: `--pk-filter-*` tokens. The row label uses `--pk-label`.
- **Type** row (fluid, equal widths): Transfer / Receive / Stamp Duty. **Status** row (fixed 101 px): Successful / Pending / Failed.
- **Use** both rows together, and persist the active filters in the URL.
- **Don't** change the labels (they map to backend filter values) or mix fluid and fixed buttons in one row.

#### Date Picker: `PkDatePicker`
- An iOS-style month grid, 324 px wide, ending in a full-width **Choose** button (Tangerine-01 fill, **Grey-01 text**, 8 px radius, Manrope 600 14 px).
- Header: month and year in Inter 600 14.7 px; tapping it opens a month grid. Prev/next carets and the Select Time caret use `--pk-accent-line`.
- Days: SF Pro Display 17.3 px. Today is `--pk-accent-text`. Selected has a 38 px `--pk-calendar-selected-bg` circle with `--pk-accent-text` Medium 20.7 px text. Out-of-range days use `--pk-calendar-muted` and stay keyboard-reachable through `aria-disabled`.
- **Variants:** date only, or `withTime`, which adds a "Select Time" row with hour (1–12), minute (00–59) and AM/PM. `minDate` and `maxDate` bound the range.
- **Use** in a bottom sheet on mobile, with Choose closing it. Set `minDate` for future-only flows, and only use `withTime` when the time matters.
- **Don't** hide out-of-range dates, or use it for birthdays far in the past.

#### Marquee: `PkMarquee`
- A full-width Tangerine-01 ticker, 40 px tall, Manrope 500 16 px Grey-01 text, with a star between items. It scrolls continuously and pauses on hover and focus.
- **Use** with short, one-line messages, at most 5–6 items, on Tangerine-01 only.
- **Don't** put links or buttons inside it, or rely on it for critical information.

#### Icons
- UI icons come from **Phosphor**: `@phosphor-icons/react`, `@phosphor-icons/vue`, `phosphor_flutter`. Pick one weight per screen (regular, bold, fill or duotone) and stay with it.
- The **custom transaction-category icons** are Parkway's own. Copy the raw SVG from the Icons page; there is no package. They render in `currentColor`. Set: Bill Payment, Wallet to Invoice, Wallet to Purchase, Wallet to Bank, Stamp Duty, Internal Wallet Transfer, Reversal, Bank to Wallet, Base Wallet to Wallet.

#### Logo
- Parkway wordmark and symbol in light and dark versions (`public/logos/`). Use the light logo on light backgrounds and the dark one on dark. Use SVG in production. Keep clear space around it, and never recolour or stretch it. Use the symbol alone for app icons, avatars and tight spaces.

### ReadyCash

#### Button: `RcButton`
- **Variants:** `primary` (tangerine, Grey-01 text) and `secondary` (grey). Manrope 500 16 px.
- **Sizes:** all 56 px tall. Widths: `small` 168 px, `medium` 187 px, `large` 195 px, `xlarge` 100% of its container.
- **Shape:** rectangular with a 4 px radius (default), or `rounded` with a 28 px pill radius.
- States match the Parkway Button.
- **Don't** mix rectangular and rounded buttons on the same surface.

#### Text Input: `RcInput`
- **Themes:** `outline` (transparent) and `filled` (grey). **States:** default, focused, error, success, disabled. Error and success also recolour the label.
- 4 px radius, 16 / 12 px padding, Manrope 16 px. Labels are weight 600. Help and error text are 12 / 16 px. Supports `mandatory`.
- **Use** Filled on white or light surfaces, and Outline on tinted or card surfaces. Show errors after blur.
- **Don't** mix themes in one form, show Success before the value is actually validated, or hide help text on focus.

#### Dropdown: `RcDropdown`
- Same themes as the Text Input, with states default, open, error, success and disabled.
- **Use** it for more than 5 fixed choices, always with a visible label, and match the theme to the rest of the form.
- **Don't** use it for 2–3 options (use radio buttons), mix Outline and Filled in one form, or show Success before the selection is validated.

#### PIN Input: `RcPinInput` (6 or 4 digits)
- One box per digit (`digits={6}` or `{4}`); outline style only. **States:** empty, partial, filled, error, success, disabled.
- **Use:** 4 digits for transaction authorisation and 6 for sign-in. Auto-advance focus, mask each digit immediately, and show one error message below the row.
- **Don't** allow non-numeric input, reveal digits when the field is focused again, or mix 4- and 6-digit PINs in one flow.

#### Contact Input: `RcContactInput`
- A country-code prefix (flag and dial code) plus a phone field, sharing one border. Defaults to NG (+234).
- **Use:** strip the dial code before storing, and format with spaces as the user types (803 456 7890).
- **Don't** allow letters, or mix themes in one form.

#### Search Bar: `RcSearchInput`
- Filled theme only. A leading magnifying glass, a clear (×) button once the field has text, and an optional suggestions panel. **States:** default, focused, typing, filled.
- **Use:** search on keystroke (debounced), and limit suggestions to 5–7.
- **Don't** add a visible label, or show suggestions before 2 characters are typed.

#### Date Picker: `RcDatePicker`
- A month grid on a white card. Today has a soft tangerine tint; the selected day has a solid tangerine fill; weekend column headers use the accent colour. Close and Select buttons.
- **Use** in a bottom sheet or modal attached to an input. Pre-fill today, and require Select to confirm.
- **Don't** allow past dates for future-only flows, or let Close discard a date that was already confirmed.

#### Toggle: `RcToggle`
- A 52 × 31 px pill with a 27 px white knob and a subtle shadow. The "on" track is Tangerine-02 (`#FAAA89`); the disabled track is Tangerine-04 (`#FDD5C4`). Usage rules match the Parkway Toggle.

#### Toast: `RcToast` / `RcToasts`
- Light toasts on a warm white card with a soft shadow. **Variants:** `success` (green check), `error` (red X), `warning` (red X and red text, for high-severity errors like lockouts).
- **Use:** auto-dismiss Success after 3–5 s. Error and Warning stay until dismissed. Queue toasts and show one at a time.
- **Don't** put actions inside a toast, or use one for field validation.

---

## 4. Do's and don'ts

**Do**
- Use theme tokens only (`var(--pk-*)`, `PkColors.*`, `PkSurfaceLight/Dark.*`, `PkSpacing.*`).
- Prefer the semantic token (`--pk-text`, `--pk-border`, `--pk-surface`) over a palette step whenever one fits.
- Use Tangerine-01 for the one primary action per view, for selection, and for focus. Keep everything else neutral.
- Put Grey-01 text on Tangerine-01 fills (8.5:1), never white (2.2:1).
- Use `--pk-accent-text` for any tangerine-coloured text and `--pk-accent-line` for thin tangerine lines and small icons. Keep `--pk-tangerine-01` for large fills.
- Use `--pk-text-muted` (Grey-13) for secondary text, never Grey-02 or Grey-08.
- Use the radius, motion and shadow tokens (`--pk-radius-*`, `--pk-duration-*`, `--pk-shadow-*`).
- Space on the 8-point scale; use 4-point only for fine adjustments.
- Use the exact component sizes in §3 (54 px buttons, 45 px fields, 20 px checkbox and radio, 68 px keys).
- Use the PP Right Gothic Wide + Manrope ramp, and map headings to H1–H6 by meaning, not looks.
- Check every screen in light **and** dark before shipping.
- Write labels in sentence case ("Get a demo"), lead with the outcome, and use numerals for amounts.
- Use Phosphor for UI icons, in one weight per screen.

**Don't**
- Don't use raw hex, `rgb()`, Tailwind palette classes (`bg-blue-500`, `text-gray-700`), Material default colours, or any colour not listed in §2.
- Don't add spacing values off the 4/8 grid (5, 10, 13, 18…).
- Don't invent new radii, shadows, font sizes or font families.
- Don't add new reds or greens. Status colour is only `--pk-error` and `--pk-success`.
- Don't use shadows on cards, buttons, inputs or page sections. Shadows are for floating overlays only.
- Don't put two Primary buttons in one view.
- Don't hardcode a surface or text colour to fix one mode. Fix the token instead.
- Don't recolour component states by hand. The tokens already encode hover, disabled and selected.
- Don't use a placeholder as a label.
- Don't mix Parkway (`--pk-*`) and ReadyCash (`--rc-*`) tokens or components in one product.

---

## 5. Avoiding generic AI design

These are banned by name. If your output contains any of them, it is wrong for this system.

1. **Purple-to-blue (or any multi-colour) gradients.** There are no gradients anywhere in this system. Surfaces are flat neutrals; the only accent is Atomic Tangerine.
2. **Emoji as icons.** Use Phosphor icons or the custom transaction-category SVGs, never emoji or Unicode symbols standing in for icons.
3. **The generic landing page: hero, three feature cards, CTA.** Don't default to it. Layouts come from Parkway's real screens (§7).
4. **Excessive shadows.** No drop shadows on cards, buttons, inputs or sections. Only `--pk-shadow-md/lg/xl`, and only on menus, popovers and modals.
5. **Excessive rounding.** No blanket `rounded-2xl` / 16–24 px radii on everything. Use each component's exact radius from §2.5.
6. **Filler marketing copy.** No "Unlock the power of…", "Seamless", "Revolutionize", "Elevate your experience", "cutting-edge", "game-changing", or lorem ipsum. Write concrete, sentence-case, outcome-first copy.
7. **Default framework styling left in place:** Tailwind's default palette, Material blue, Bootstrap buttons, system-blue links. Links here are Tangerine-01, and buttons are `PkButton`.
8. **Glassmorphism, blur backdrops, neon glows, and decorative blobs or orbs.** None exist in this system.
9. **Random accent colours.** Don't introduce teal, indigo, violet or similar "to add interest". Status colours are only the success, error and pending pairs in §2.2.
10. **Inter or system fonts for headings.** Display type is PP Right Gothic Wide; UI text is Manrope. (The Date Picker's Inter and SF Pro are a documented exception inside that one component.)
11. **Centred everything, oversized hero type on every page, and gratuitous animation.** Motion is limited to the 150 / 200 ms state transitions in §2.7.

---

## 6. Accessibility standards

These are drawn from the project's Usage guidelines and component implementations:

- **Labels:** every control has a visible label or an `aria-label`. Never use placeholder text as the label.
- **Focus:** keep a visible focus indicator, and never remove an outline without replacing it.
  - Buttons: 2 px Grey-01 outline, offset 2 px.
  - Fields: `--pk-accent-line` border plus a 3 px `--pk-focus-ring`.
- **Touch targets:** at least 44 × 44 px on mobile, even when the visual is smaller (e.g. the 20 px checkbox).
- **Not colour alone:** pair every state with text, an icon or a shape (the underline on link hover, the check in a checkbox, the message under an error field).
- **Errors:** set `aria-invalid` on the field, link the message with `aria-describedby`, and announce it (`role="alert"` for errors, `role="status"` for success).
- **Keyboard:** everything works without a mouse.
  - Radio groups and Amount Pills use arrow keys with a single tab stop.
  - Dropdown follows the WAI-ARIA select-only combobox pattern.
  - Date Picker uses arrow keys with a roving focus.
  - Keypad accepts the digit keys and Backspace.
- **Native semantics first:** Radio is built on `<input type="radio">`, and buttons are `<button type="button">`.
- **Live regions:** PIN and passcode progress is announced ("2 of 4 digits entered"). Toasts use `role="status"` or `role="alert"`.
- **Motion:** respect `prefers-reduced-motion`, and pause the Marquee on hover and focus.
- **Masking:** never reveal PIN or passcode digits.
- **Contrast: WCAG AA.** Text needs 4.5:1 (3:1 for large text, 24 px regular or 18.66 px bold). Icons, borders and other non-text indicators need 3:1. Disabled controls are exempt. In practice:
  - Text on Tangerine-01 is Grey-01, never white.
  - Tangerine text is `--pk-accent-text`.
  - Errors and success use `--pk-error` / `--pk-success`, which pass on white and on their tints.
  - Thin indicators (borders, rings, carets, small icons) use `--pk-accent-line`, the same brown as accent text.
  - Secondary text uses `--pk-text-muted` / `--pk-placeholder` (Grey-13, 5.3:1).
  - **Known exception:** large Tangerine-01 fills (toggle "on" track, checked checkbox, the amount-pill corner badge) are 2.2:1 against white. Each has a second cue (knob position, tick, the brown border), so state never depends on that colour alone.

---

## 7. Layout patterns

> **Placeholder.** To be filled in from Parkway's real screens.

---

## 8. Gaps and questions

Open items only. Don't resolve these by guessing; ask a human.

**How the hub uses tokens (resolved, for context).** The exported file (`src/snippets/tokens.js`) is
the single source of truth. The hub injects it at startup (`src/exportTokens.js`), so every live
preview renders with the exact `--pk-*` values developers copy. The hub's own interface uses a
separate `--hub-*` namespace (`src/styles.css`), so the two can't collide. If you see `--hub-*` in
this repo, it is hub UI and never part of the design system.

**Needs Figma updates (code changed ahead of Figma)**
1. **Messaging colours.** Code uses error `#CC0000` and success `#1A7431` for AA contrast. The Figma Colors node 87:32 still shows `#FF0000` / `#36CC4F`, and the Wallet feedback frames use `#FC5555` / `#379557`.
2. **New palette step.** `grey-13` `#6B6B6B` was added for secondary text (helper text, placeholders, weekday letters). It isn't in Figma yet.
3. **Brown for tangerine text and thin indicators.** Links, selected dates, active filter labels, focus borders, selected outlines, radio, carets, passcode dots and the Face ID icon now use Tangerine-07. Figma shows Tangerine-01. The date-picker Choose button now has Grey-01 text instead of white.
4. **Text Input / Dropdown focus border** is now Tangerine-07 (was Tangerine-01). The Tabs Toggle active pill border is now Tangerine-07 (was Tangerine-04).
5. **Pending badge text** moved from Buff-07 to Buff-08.
6. **Mobile P12** is now defined as 12 px (the mobile floor). Figma's mobile ramp (530:6673) has no P12.

**Needs design work**
7. **The Parkway Dropdown has no Figma frame of its own;** it's derived from the Text Input node (31764:10117).
8. **The Date Picker time selector** (hour / minute / AM-PM) was improvised. The Figma frame only shows a "Select Time" row.
9. **Dark-mode values for the Wallet components** (Keypad, Amount Pill, Input Feedback, Date Picker) were chosen in code; Figma shows light mode only.
10. **Two date pickers.** Parkway's is iOS-style with Choose; ReadyCash's is a card with Close and Select and accent-coloured weekend headers. Is that divergence intended?
11. **Off-system fonts in the Date Picker.** It uses Inter and SF Pro Display at off-ramp sizes (14.7, 11.24, 17.29, 20.75 px) because the Figma frame is iOS-native.
12. **Amount-pill corner badge** is still Tangerine-01 (a filled Figma graphic with a white tick). Recolour it in Figma if it should match the brown border.
13. **Swwwipe** has no tokens or components yet.
14. **Layout patterns** (§7) are not documented yet.

**Smaller items**
15. **ReadyCash accent tint names.** `accent-magenta-0` (`#F5F8FF`) and `accent-green-0` (`#F8F5FF`) are near-white blue and lavender tints that don't match their palette names.
16. **ReadyCash code isn't tokenised.** ReadyCash pages and snippets still use raw hex (e.g. the `RC_INPUT` greys), and the input colours aren't in the exported ReadyCash token file.
17. **Unused palette steps.** Tangerine-06, Grey-10, Grey-12 and Buff-01–03, -05, -06 and -09 have no component use. They're kept for palette completeness.
