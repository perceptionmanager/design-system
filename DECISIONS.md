# Decision log

## 2026-12-15: Figma library synced to v0.19.0
New section "Native inputs (date, time, file, range)" on the Components page, no new variables: **Date field** and **Time field** (the Text field's control with the picker icon at 70%), **File field** (the "Choose file" button: tint, strong border, semibold), and **Range** (6px track, accent fill to the value, 20px thumb). The pickers, file dialog and keyboard behavior are the browser's own and exist only in code. A check of the whole library found every component documented, no fallback fonts and no unresolved colors.

## 2026-12-15: v0.19.0 closes the USWDS gap analysis
- **Native inputs are styled, not replaced.** Date, time, file and range keep the browser's controls (picker, keyboard, screen-reader support, mobile pickers); the system styles what CSS can reach and sets `color-scheme` on fields so the browser draws the rest in the page's theme. Custom date pickers and sliders are a large, ongoing accessibility cost for little gain here.
- **Button group, Breadcrumb and Side navigation are "build when needed".** No product uses one; each is small to add when a real page asks for it.
- **Clean-ups done in the products:** the Meal prototype's alerts are `.pm-alert--warning`; Job Finder's token dialog uses the Panel modal's actions row (buttons right-aligned, full width on phones, as in the other dialogs); the evals admin tables are `.pm-table` (cells top-aligned for long text); the evals help popovers were already the system's contextual help.

## 2026-12-15: Figma library synced to v0.18.0
New section "Tabs, Summary, Validation, Empty state, Prose & Charts" on the Components page. No new variables (v0.18 added no tokens).
- **Tabs / List** (instances of Pill (interactive), one Selected, hairline under) and a Tabs example with a panel.
- **Summary box** (Layout: Two columns, One column).
- **Empty state** (Style: Boxed, Inline; Show action).
- **Validation / Rule** (State: Failing, Passing, Checklist unmet, Checklist met; Rule, Detail, Show detail) with "failing only" and "checklist" examples.
- **Prose / Example**: reading copy with headings, a link, a plain list, strong text and a quote.
- **Chart / Swatch** (Series 1, Series 2, Reference, Good, Watch, Bad, Off), **Chart / Legend item** (swatch swap + label), **Chart / Bar row** (Series 1, Series 2, Group), **Chart / Tooltip**, and an example card.
- **Not in Figma:** tab keyboard and hash behavior, bar growth, tooltip placement, and the color-blind-safe and forced-colors patterns (Figma shows plain colors); descriptions say where.

## 2026-12-14: v0.18.0 components from the USWDS gap analysis
Tabs, Summary box, Validation, Empty state, Prose and chart parts, each taken from the product that already had one.
- **Tabs look like the catalog's pills, not folder tabs** (GOV.UK's look), so they match the filter pills elsewhere. The behavior follows the ARIA tabs pattern with automatic activation, plus URL hashes so a tab can be linked.
- **Validation lists failing rules by default**, as the Meal prototype does: passing rules drop out, so the list is short and every item is something to fix. The checklist variant is there for cases where seeing what's already right helps. Neither is a live region, to avoid talking over typing.
- **Chart parts are the pieces two or more charts share** (legend, swatches, status fills, bar list, tooltip). Whole chart types used by one product stay local until a second product needs them. The status fills keep `!important` so they win over a mark's own series color wherever it's set.
- **Prose leaves classed lists alone**, so custom lists inside reading copy (numbered steps, link lists) keep their own layout.
- **In-page navigation glide owns the scroll while it runs:** it switches the page's CSS smooth scrolling off for its duration (and restores it after, or when the reader takes over with the wheel, touch or keys), because two smoothing mechanisms on the same scroll fight and release the underline lock early.
- **Empty-state and prose headings use the type scale's line height** instead of the browser's default, a 2px difference in the UX Briefing.

## 2026-12-14: Figma library synced to v0.17.0
New section "Search, Pagination, Step indicator, Count & Drawer" on the Components page. No new variables (v0.17 added no tokens).
- **Character count** (State: Default, Near limit, Full, Error): the ring is two arcs (track in border/subtle, fill in the text color); neutral, coral (text/accent) in the last 10%, field error color past a soft limit. **Field foot** (Show help, Show count): help left, count right; examples show a count alone and a count beside help text.
- **Search field** (State: Empty, Filled, Focus), built from the Text field's control with the magnifier and the 44px clear button.
- **Step indicator / Item** (State: Upcoming, Current, Done, Disabled; Number, Name, Sub, Show sub) and desktop and phone examples.
- **Pagination** (Width: Desktop, Phone) from Tertiary Button instances; on phones the labels shorten and lose side padding.
- **Drawer** (Width: Default 640, Wide 768; Title, Lede, Show lede) with the Modal close button, Elevation/3 and an example open over a scrim.
- **Not in Figma:** the slide-in, the row opening as the count appears, focus handling and the clear button's behavior are code-only; descriptions say where.

## 2026-12-14: v0.17.0 components from the USWDS gap analysis
Search, Pagination, Step indicator, Character count and Drawer, each taken from the product that already had one where possible.
- **Drawer** is Job Finder's activity log panel, moved without change; the log inside it stays local (only Job Finder has one).
- **Pagination** is the portfolio's previous and next bar, so case studies and Lab pages look the same. Numbered pages are left out: no product pages through results.
- **Character count shows near the limit by default**, so short entries look as before and the count appears only when it helps. It is announced after a pause, not on every key, to avoid a screen reader talking over typing. Pages that set text from script (a clear button, voice input) send `pm:count` instead of a fake `input` event, which products use for their own logic (the portfolio's Ask logs whether a question was typed or picked).
- **The search field reserves space for its clear button only while the button shows**, so a placeholder can use the whole empty field.

## 2026-12-14: Figma library synced to v0.16.0
- **Variables (293):** the 12 `table/*` component tokens, aliased to the same semantic and spacing variables as `tokens/components.tokens.json` (16px between columns, 20px at the border, 12px rows, 8px compact rows).
- **Table:** built from parts, as a table is in code: Header cell (Sort: not sortable, unsorted, ascending, descending × Align: left, right) and Cell (Type: text, number, code, title and sub × State: default, hover, sorted, muted), plus three example tables made of their instances (default with caption, compact and sortable, stacked for phones). First and last columns take `table/edge-padding-x`.
- **Accordion** (State × Style: bordered, flush), a group example, and **Show more** (built like the Ghost button, chevron instead of the arrow) on the Components page; **In-page navigation** (In flow, Stuck) and its Link (Default, Hover, Current) on the Page shell page.
- **Not in Figma:** the sliding underline, sticking, sideways scrolling and the scroll region are code-only behavior; descriptions say where shell.js adds them.

## 2026-12-14: v0.16.0 components from the USWDS gap analysis
Alex compared the system with USWDS (47 components) and chose to build every component that isn't covered except the U.S.-government-only ones; native date, time, file and range inputs are styled rather than rebuilt as widgets. Each batch ships with its product swaps. v0.16.0: Table, In-page navigation, Accordion and Show more.
- **Table** is based on Job Finder's (the most complete: sorting, sticky headers, phone stacking) and keeps its class names, so Job Finder only adds modifiers. Density and column spacing are component tokens that a product can tune per table (the catalog uses 8px columns). Cells sit at the top by default, for rows that wrap.
- **The Meal prototype's meal table stays local:** it is an editing grid (a select, a list, actions and an approval checkbox in each row, with a panel under each), not a data table.
- **In-page navigation** keeps the portfolio's look and behavior exactly (screenshots identical before and after); the portfolio keeps only what is its own: where the bar goes and the case study name in its previous/next bar.
- **Scroll regions:** a table that scrolls sideways must be reachable by keyboard, so `shell.js` adds `tabindex="0"` and a name only while it overflows, instead of asking every product to.

## 2026-12-14: Figma library synced to v0.15.1
Reason: the library stopped at about v0.10, so it had no chart colors, display options, switch, contextual help or filter group.
- **Variables (281, up from 255):** 15 primitives (`neutral.300/350/750`, `coral.600/800`, `cyan.500/700/900`, `blue.300/400/700/800`, `vermillion.500/600`, `yellow.300`), 9 chart colors (`color/chart/*`, Dark and Light) and `filter/label-gap`, `filter/option-gap`. Existing values were checked against `dist/tokens.resolved.json`: no drift.
- **Color modes:** Dark contrast, Light contrast, Dark charts and Light charts, each its theme plus the overrides in the matching `tokens/*.tokens.json` mode file. Figma modes don't combine, so contrast and charts together (both options on) can't be shown on one frame.
- **New components:** Switch (Checked × State), Filter group, Help button and Help card, Display options toggle (Default, Active, Open), Display option, Display options panel, Phone menu settings (Expanded No/Yes), Icon/accessibility.
- **Updated:** the Full and Compact headers have the Display options toggle before the theme switch; the Phone header keeps only the menu button; the Mobile menu ends with Phone menu settings. Descriptions note the menu dialog behaviour, keyboard zoom in the image modal and the footer logo flip (code-only motion).

## 2026-12-14: Filter group spacing
A caps label sat 4px above the portfolio's filter pills and read as cramped (Alex's review). The space between a filter label and its pills is now a component token, `filter.label-gap` = `space.6` (24px), in a new `.pm-filter` component, so every product that labels a pill group gets the same gap.

## 2026-12-14: Keyboard fixes from the design system accessibility audit
The audit (WCAG 2.2 AA, all Storybook stories plus the shell on perceptionmanager.com) found two keyboard problems, both in `shell.js`:
1. **Phone menu:** Tab moved focus behind the open full-screen menu, where it could not be seen. The menu now behaves as a modal dialog (focus in, Tab kept inside, page `inert`). Chosen over a Tab trap alone because `inert` also keeps screen readers out of the hidden page.
2. **Image zoom:** a zoomed picture could only be moved by mouse. Its scroll area is now focusable while zoomed, so the browser's own arrow-key scrolling moves it; no custom key handling was added.
Behaviour only: the default look is unchanged (screenshots compared before and after).

## 2026-10-07: Foundations approved
Based on the audit in `docs/audit/` (5,936 declarations from perceptionmanager.com).

1. **Rounding:** values exactly between two steps round up (spacing 14→16, 18→20; type 13→14, 15→16). Airy is intended.
2. **Hero heading:** one size for every inner page, `typography.display-md` (60px desktop / 36px mobile). Home uses `display-lg` (76 / 42px).
3. **Check icons:** solid coral (`color.accent.primary`) everywhere. The gradient is reserved for primary buttons.
4. **Tertiary text:** `#7A8290` → `#8B93A1` (`color.neutral.500`). Meets WCAG AA on page, raised and card surfaces. `npm run validate` enforces this.
5. **Minimum text size:** 12px (`typography.caption`).
6. **Theme:** dark only. Light mode is deferred for a later discussion. The semantic tier is built so it can be added as a second mode without component changes.

Also adopted as proposed: 4px spacing scale, 6 radii, 10 type roles that scale between 375px and 1280px viewports, the `--pm-` namespace, `@layer tokens`, DTCG 2025.10 as the source format, and reduced-motion support.

## 2026-10-07: Component tokens corrected to match source CSS
Found while building the Figma library: four component tokens in the approved proposal didn't match the portfolio CSS. The code wins.
- `step.num-size`: space.10 (40px) → **space.12 (48px)**, matching `.step-num` (48px).
- `card.padding`: space.8 (32px) → **space.6 (24px)**, matching `.card` (24px).
- `tag.bg`: surface.tint (white 3%) → **surface.tint-strong (white 6%)**, matching `.cs-tag`.
- `tag.text`: text.secondary → **text.tertiary**, matching `.cs-tag` (`--ink-faint`).

## 2026-11-13: One hero spacing for every product
Reason: the space between the header and the hero was set in three places (the portfolio's top-level pages, `.pm-hero` in the Lab tools, and each case study), so it drifted, and it was too large on phones.
- `layout.hero-top`: 84px on a laptop (the portfolio's existing value), 40px on a phone (chosen 2026-11-13), fluid in between like the other layout tokens. In Figma it is a Responsive variable.
- `.pm-hero` and the portfolio's top-level pages (Home, Case Studies, Lab, About, 404) use it, measured to the first line of the hero.
- Case studies are left as they are: their hero starts under the Previous/Next bar, not under the header, so the same 84px would push them down by about 30px on a laptop.

## 2026-11-13: Figma library synced to v0.6.0
Reason: the library had none of v0.6.0's tokens or components.
- **Variables (254, up from 218):** `color/neutral/550` and `color/border/control`, the success tint, `font/family/mono` (IBM Plex Mono stands in for the code's system monospace stack), and the `field/*`, `control/*`, `meter/*` and `spinner/*` component variables, each with its CSS name as code syntax.
- **Text style:** `Label/field` (14px semibold), the form field label.
- **New pages:** Forms (text field and dropdown with Default, Hover, Focus, Invalid and Disabled; text area Plain and Code; checkbox and radio), Feedback (status badge, status line, alert, spinner, meter) and Modal (image modal, panel modal, close button). The interactive pill (Default, Hover, Focus, Selected, Disabled) is on Pill & Tag.
- **Links to code:** every component links to its Storybook story. Code Connect needs a Figma Organization or Enterprise plan, which this library isn't on, so the Storybook link stands in for it.
- **Not in Figma:** the focus ring's 2px offset (the field ring sits on the edge, as in code), motion, and the light-theme ink mix on badges and alert titles; the component descriptions say so. Effect styles keep their dark values; each description now lists the light value.

## 2026-11-13: Status text on a tint, light theme
Reason: an accessibility scan of the new badges and alerts found the light theme's success, warning, high and medium colors at 4.0–4.4:1 on their own tints, under AA. The Kiro UX Auditor's severity badges have the same problem in production today.
- Text on a status tint (badges, alert titles) is mixed 78% status color, 22% text color in the light theme only. The hue is kept; every tone now passes 4.5:1 on page, raised and card. The dark theme is unchanged; it already passed.
- Done in the component, not by darkening the status tokens, because the full-strength status colors still pass on plain surfaces and are used there (status line, inline alert rule).

## 2026-11-13: Tokens for forms, feedback and loading (v0.6.0 foundations)
Reason: v0.6.0 adds form fields, alerts, status badges, a meter and a loading indicator. Their tokens are settled first so no component is restyled later. Inventory: `docs/inventory-v0.6.md`.
- **Control border:** new primitive `color.neutral.550` (#727a89) and semantic `color.border.control`. The fields in the products use `border.subtle` or `border.strong` as their edge, which is 1.3–2.2:1, under the 3:1 WCAG 1.4.11 asks of a control's boundary. The new border is 3.6:1 or more on every surface in both themes, from one value.
- **Fields:** `field.*` tokens. One height (the 44px target) and one radius (md) for every field; the Role Analyzer's 40px, radius-sm inputs move up to match the buttons. Multiline fields that take code use the sunken fill and `font.family.mono`.
- **Checkbox and radio:** `control.*`. The checked fill is `text.accent-secondary` rather than `accent.secondary`, because the bright cyan is 1.4:1 on light surfaces; the deep cyan is not.
- **Success tint:** `color.status.success-subtle` and `-border`, so a success alert matches error and warning.
- **Meter and spinner:** `meter.*` and `spinner.*`, from the Role Analyzer's score bar and spinner.
- **New gates:** `npm run validate` now checks control edges, the checked state, and field text on field fills, in both themes.

## 2026-11-12: Figma library synced to v0.5.0
Reason: the library had no page shell and still drew pills and tags as see-through, so it no longer matched the code or Storybook.
- **Opaque pills and tags:** `tag/bg` now aliases `color/surface/page`, and the Pill fill is bound to `color/surface/page` at full opacity, matching `components.css` and the portfolio home page.
- **New Page shell page:** Site header (Type=Full for the portfolio, Compact for the Lab tools, Phone), Mobile menu, Site footer, Theme toggle (Dark/Light), Menu button, Header CTA (Label, Show label and an icon swap for LinkedIn or mail) and Nav link (Default/Hover/Current). All are bound to variables; the Phone variant and the Mobile menu are set to the Responsive collection's Mobile mode.
- **Assets:** the sun, moon, mail and LinkedIn icons, the five footer logos, and the NN/g badge are components on the same page.
- **Not in Figma:** the motion (title and figure pop-in, drifting glows, glow-tinted numbers, the sliding nav underline) and the backdrop. Component descriptions say where shell.js adds each.

## 2026-10-18: Figma library synced to v0.4.0
Reason: the library still described v0.1 (dark only, Fraunces display font), so designers would have seen values the code no longer uses.
- **Light mode:** the Color collection has a second mode, Light, with all 43 semantic roles aliased to primitives exactly as `tokens/light.tokens.json` does. Foundations shows both modes.
- **Display font:** the `font/family/display` variable and the five Display and Heading text styles now use IBM Plex Serif instead of Fraunces (changed in v0.3.0).
- **New variables:** 28 primitives (the light-theme neutrals, 700-weight accents and ink and tinted alpha values) and `color/text/accent-secondary`. 218 variables in total, up from 189.
- **Not in Figma:** shadows and glows are effect styles, which Figma cannot switch by mode, so they keep the dark values. Components were not rebuilt; they bind to the variables, so they follow the mode set on a frame.

## 2026-10-07: Figma library v0.1
File: https://www.figma.com/design/OjKldfSUdETPYRFhlJ2PkU
- 160 variables in 5 collections: Primitives (hidden from pickers), Color (Dark), Dimension, Responsive (Desktop/Mobile), Component. Every variable's WEB code syntax is its `var(--pm-*)` name.
- Not represented as variables (no Figma type): easing curves, the gradient (a paint style instead), shadows (effect styles instead), and the typography composites (text styles instead).
- 12 text styles: the 10 roles plus `Label/button` and `Label/tag`. The two extra styles combine existing tokens only (no new values), for the button and tag components.
- Components: Button (Primary/Ghost/Tertiary × Default/Hover/Focus), Pill, Tag, Card, Stat, Step, Check item.
- Known Figma limits: the focus ring has no 2px offset (Figma strokes can't offset), and hover lift / press scale are code-only motion.

## 2026-10-07: Tertiary button padding
Changed in Figma by Alex: the Tertiary button looked wrong with the portfolio's 8px/2px padding. Tertiary now uses **8px on all sides**.
- New tokens: `button.tertiary-padding-y` and `button.tertiary-padding-x`, both `{space.2}`, mirrored as Figma variables bound to the Tertiary variants.
- The Tertiary button is 36px tall. That passes WCAG 2.2 SC 2.5.8 (24px minimum) but is below the system's 44px comfortable target, which is acceptable for low-emphasis inline navigation.
- The portfolio picks this up when it migrates to the tokens; today's `.btn-tertiary { padding: 8px 2px }` gets replaced.

## 2026-10-07: Buttons are one height regardless of border
In Figma the Ghost button was 54px and the others 52px: its 1px border counted toward its size. The live site has the same 2px mismatch (`.btn-ghost` adds `border: 1px` and `.btn` has none).
- **Figma:** borders on every Button variant are now excluded from layout, so Primary and Ghost are both 52px. Tertiary is 36px.
- **Code (applies when the shared button CSS is written):** a border must not change a button's size. Give every button `border: 1px solid transparent` and subtract 1px from its padding, or draw the Ghost outline with `box-shadow: inset 0 0 0 1px var(--pm-button-ghost-border)`. Either way, Primary and Ghost render at the same height. If you use the transparent border, also set `background-origin: border-box` **after** any `background` shorthand. Otherwise the gradient repeats into the 1px border and shows the wrong color on the edges (seen on the Kiro UX Auditor, fixed 2026-10-07).

## 2026-10-07: Status and severity colors
Needed by the Kiro UX Auditor (audit severity) and useful for any product that shows errors or warnings. Coral is the brand accent, so it is not used for severity.
- New primitives: `rose.400` #FB7185, `orange.400` #FB923C, `amber.300` #FCD34D, plus 12% and 35% alpha versions of each.
- New semantic roles under `color.status`: `critical`, `high`, `medium`, `low`, `error` (same hue as critical) and `warning` (same hue as medium). Each has `-subtle` (badge background) and `-border` variants.
- All pass WCAG AA on every surface, and on their own 12% tint over a card (lowest: critical 4.83:1). `npm run validate` now checks them.
- Severity is never shown by color alone: badges always carry the text label (SC 1.4.1).

## 2026-10-14: Storybook for documentation and component states
Added Storybook (HTML + Vite) with Foundations stories for colors and typography. Live at https://storybook.perceptionmanager.com.
- **Why now:** the tokens are validated and stable, and v0.2.0 will add shared components that need a place to show every state (default, hover, focus, disabled, error). Documenting tokens first gave the setup something real to render.
- **Cost:** Storybook is a devDependency only. `npm run build` and `dist/` remain zero-dependency. A `package-lock.json` is now committed because Vercel installs from it.
- **Scripts:** `storybook` and `build-storybook` run `npm run build` first, so the docs always render the current tokens.
- **Accessibility:** the a11y addon (axe) is on. It checks rendered stories; the validator still owns token contrast.
- **Deployment:** Vercel builds with `npm run build-storybook` and publishes `storybook-static`. The dashboard overrides did not apply to the first builds, so the settings are in `vercel.json`, which also keeps the original `/dist/` CORS and cache headers.
- **Left out:** Vitest, Chromatic and Playwright were added by the installer and removed. Visual regression can come back when components exist.
- **Scope:** this is my own design system across my own products. It is not evidence of organizational adoption.
## 2026-10-15: Shared component CSS (v0.2.0, draft)
Source is `components/components.css`; `npm run build` copies it to `dist/components.css`. Classes are namespaced `.pm-*` so they can sit beside the portfolio's `.btn`, `.card` and so on while it migrates.
- Covers button (primary, ghost, tertiary), card, pill, tag, stat, step and check item. Header and footer are left out: they are page structure, and the Figma library has no component for them yet.
- Uses semantic and component tokens only. A border never changes a button's height: Primary and Ghost render at 52px, Tertiary at 36px (no border, 8px padding).
- `[data-state="hover|focus"]` mirrors the pseudo-classes so Storybook can show every state; products never need it.
- Storybook has one story per component with default, hover, focus and disabled where they apply.

## 2026-10-15: Governance: contribution path, versioning and deprecation (draft)
Added `CONTRIBUTING.md` and `CHANGELOG.md`. The system serves four products, so a change needs a documented path rather than memory.
- Changes go through a branch and a pull request; `npm run check` is the gate, and CI runs it.
- A new component must meet a written checklist (tokens only, every state in Storybook, touch target, contrast, focus, mobile behavior, reduced motion).
- Releases are tags and products pin them. Pre-1.0, minor versions may be breaking, and each one is marked in the changelog.
- Anything removed is deprecated for at least one minor release first.
- The changelog marks component CSS as unreleased until its responsive rules exist (see the migration work).

## 2026-10-18: Check icon stays 24px; selected pill uses color only
- **Check icon:** the `check` size token stays at 24px. Portfolio checks are 28px on desktop today, so the migration makes them 4px smaller. This is an intended change, not a regression.
- **Selected pill:** no check mark. The selected state is exposed through `aria-pressed` / `aria-selected`, and the color change is covered by the contrast gate.

## 2026-10-18: Card gets a gradient accent variant
The portfolio migration found a custom card (patient-portal scenarios) with a 3px brand-gradient bar on top, which the solid 2px accent bars could not cover.
- **Variant:** `pm-card--accent-gradient` draws the bar as a background layer inside the border, so it never changes the card's size.
- **Why 3px, not 2px:** it matches the existing portfolio card, so the migration changes nothing visually. Whether all accent bars should share one thickness is open.

## 2026-10-18: Display font is IBM Plex Serif (was Fraunces)
Decided by Alex while previewing a light theme for the portfolio. The warm serif and sans pairing read as a generic, generated look, in both themes.
- `font.family.display`: Fraunces, Iowan Old Style, Georgia, serif → **IBM Plex Serif, Georgia, serif**. Body text stays IBM Plex Sans, so the system now uses one type family.
- Every heading, stat value and step number changes face. Products need the font loaded: IBM Plex Serif 400, 500 and 600 (and 400 italic if used).
- Figma text styles still use Fraunces and need the same change.
- The chromatic red and cyan text fringe on page titles was removed from the portfolio at the same time. It was page markup, not part of the system, so nothing changes in the tokens for it.

## 2026-10-18: Light theme
Alex asked for a dark and light switch on the portfolio. This reverses the 2026-10-07 "dark only" decision (item 6) now that a second mode is needed; the semantic tier was built for it.
- **Mechanism:** `<html data-theme="light">` overrides semantic tokens. Dark remains the default and the only mode if the attribute is absent, so products that do not opt in see no change. The system does not read `prefers-color-scheme`; each product decides (the portfolio will follow the visitor's setting and remember their choice).
- **Palette:** cool blue-gray surfaces (`#f1f4f9` page, white cards), not a warm cream. A warm cream with serif type and a terracotta accent reads as generic generated design. Text keeps the cool ink from the dark theme.
- **Accents:** the vivid coral and cyan stay as fills, lines and the gradient. Coral text uses `color.text.accent`, which is `coral.700` (`#c43a1c`) in light. Complementing the whole palette (rotating every hue 180 degrees) was tried and rejected: the complement of the dark coral is a light teal with 2.55:1 contrast, and it dropped the signature coral.
- **Contrast:** `npm run validate` now checks every text role, the focus ring and `on-accent` against the three surfaces in both themes. It caught `orange.700` at 4.45:1 on the light page, so it was darkened to `#ad4d08` (4.96:1).
- **Shadows:** black shadows become low-opacity ink shadows; the coral glow under the primary button is a darker coral at 45 to 55% alpha.
- **Not in the tokens:** the portfolio's decorative backdrop (blobs, engraved lines, grain) is site-specific and handled in the portfolio.
- **Figma:** the library needs a "Color (Light)" mode to match. Not done yet.


## 2026-10-18: Disabled controls are inert
A disabled button or interactive pill takes no pointer events. Reason: hover rules for the primary and ghost buttons had equal specificity to the disabled rule and came later, so a disabled button still showed hover styling, which reads as clickable. Keyboard focus is unchanged for `aria-disabled` buttons, which stay focusable.

## 2026-11-12: Page shell joins the system (v0.5.0)
Reason: the header, mobile menu, footer and backdrop were copied from the portfolio into each Lab tool, and every portfolio change left the tools behind (they still had Fraunces, no theme switch and no nav).
- **Scope:** skip link, site header (name, NN/g credential, nav, theme switch, menu button, reading-progress bar), mobile menu, footer and backdrop now ship as `dist/shell.css` and `dist/shell.js`. Markup lives in `docs/shell.md`, not in a template engine, so static pages and the Next.js app can share it.
- **Backdrop values stay raw:** the blur radii, opacities, sizes and noise images were tuned by eye on the portfolio. They are carried over unchanged instead of becoming one-off component tokens that nothing else would use. This is the one exception to "tokens only" in `components/`.
- **Current page:** products set `aria-current="page"` in the markup. The shell does not guess it from the URL, because the Lab tools live on other domains and always mark Lab.
- **Logos:** tool and brand logos (Figma, Claude, GitHub, Vercel, human) are a separate sprite, `dist/logos.svg`, not icons, per CONTRIBUTING.
- **Reduced motion:** the aura spin and noise flicker now stop too (the portfolio kept them running).

## 2026-11-12: Pills and tags are opaque
Reason: pills and tags sit over the backdrop glows, and their see-through tints let the glow show through, so the same pill looked different depending on where the glow drifted. The portfolio had already overridden both to the page color (as its homepage suggestion chips are); the system now does the same, so every product gets it.
- `pm-pill` background: `color.surface.tint` → `color.surface.page`.
- `tag.bg`: `color.surface.tint-strong` → `color.surface.page` (supersedes the 2026-10-07 correction).
- Selected interactive pill: the secondary accent's tint mixed onto the page color (`color-mix(in srgb, accent.secondary 12%, surface.page)`), the same look as before but opaque.

## 2026-11-16: Still backdrop, dotted lines (v0.7.0)
Alex: "I don't think dynamic drawing makes sense anymore." The line canvas redrew the full width every frame for as long as a page was open, and kept the portfolio's main thread about 60% busy at idle in a test browser; the drifting glows were what made it redraw.
- **Glows are placed once:** a random placement per load keeps each visit slightly different without any motion afterwards.
- **Lines are still and finer:** 1px lines every 3px, each a random run of dots and dashes, masked to the glow with a radial fade. The chromatic coral/cyan split and the motion-driven offsets are dropped; with nothing moving they had no purpose.
- **Values stay raw:** like the rest of the backdrop (2026-11-12), the line pitch, dash lengths, fade stops and strengths were tuned by eye on the portfolio and are not tokens.
- Tried first in the portfolio (Home, then every page) before moving here.

## 2026-11-16: Title build-up, serif section titles, modal zoom, step baseline (v0.8.0)
Alex asked for the Lab tools to be treated the same way as the rest of the portfolio. These four were portfolio-only code, so they move here and every product shares one copy.
- **Title build-up replaces the pop-in:** the drawing language (dots, traced lines, handles) is the one already used for the portfolio's AI field, so titles and tools read as one system. Grayscale and at half strength so it never competes with the brand glows.
- **Serif section titles are opt-in** (`data-serif-reveal`): they suit long reading pages; a page with one or two headings gains little.
- **Zoom lives in the modal** because the fitted picture made diagrams unreadable, and browser zoom would scale the whole page instead.
- **Steps on the baseline:** the title read as floating above its number when aligned to the circle's top.
- Values (timings, dot spacing, mark sizes) were tuned by eye on the portfolio and stay raw, like the backdrop.


## 2026-12-11: Chart tokens (v0.13.0)
Alex: "In the future any charts need to use the design system tokens." The system had no chart colors, so each page picked its own: the portfolio's bar charts used the `cyan.400` and `coral.500` primitives directly, and the catering catalog defined four hex values in its own stylesheet.
- **The catalog's pair is the system's pair.** It had already been checked for lightness band, chroma, color-blind separation and 3:1 contrast in each theme. Rechecked against all three surfaces in both themes before adoption.
- **Light needs its own steps.** `cyan.400` is 1.6:1 on a white card and `coral.500` is 2.8:1, so the portfolio's charts were below the 3:1 non-text minimum in light. Light uses `cyan.700` and `coral.700`.
- **Dark bars get slightly softer.** `cyan.500` replaces the brighter `cyan.400` for data, which stays the brand and focus color. Keeping both series in one lightness band means neither reads as more important by brightness alone.
- **Two series only.** A third is added here, validated, when a chart needs it, rather than picked on a page.

## 2026-12-11: Contextual help joins the system (v0.14.0)
Alex: "make sure that on hover to contextual help icon cursor has a question mark always" and "make sure that we use consistent contextual help popup windows ... Let's define it in the design system."
- **Audit:** four local versions across two products. Cursor: the portfolio's flow and chart cards used `help` (31 icons on 5 pages), the home AI field `default`, the catering catalog `pointer`, the job finder `default`. The cards differed in width, padding, radius, surface and how they opened (CSS hover in two, a script with `hidden` in one, a script with a class in one).
- **One component, behavior in shell.js:** every page already loads `shell.js`, so the open/close logic lives there once, by event delegation, which also covers cards built by scripts after load.
- **The card is placed against its wrapper, and the button can sit anywhere inside it.** The portfolio's flow steps put the icon inside a step box and the card under the whole step; requiring button and card to be siblings would have forced a different layout.
- **The card resets inherited text styles.** The SUS chart's reference label is `white-space: nowrap`, and its card inherited that and ran out of the box.
- **Cursor catch-all:** a button whose icon is the info icon gets `cursor: help` even without the class, so a future local version still shows the question mark. Product CSS loaded outside the layers can still override it; the rule in `docs/help.md` is not to.

## 2026-12-11: Help cards open next to their icon
Alex, on the briefing's trend chart: "Place pop-ups next to the contextual help icons. We should have rules how pop-ups are displayed."
- **What went wrong:** the card was placed against its wrapper. On the briefing, the wrapper is the whole question label, so an icon at the end of a long question opened a card at the far left of the row, away from the icon. The portfolio's flow steps had the same gap by design (card under the whole step).
- **The rule now:** the card is anchored to the icon. `shell.js` measures the icon inside the wrapper and sets `--pm-help-anchor-*`; the CSS uses them, with the wrapper's edges as the fallback without the script. Wrappers can still be any size, so no product markup changes.
- **Written down as numbered rules** in `docs/help.md` (anchor, gap, never covering the icon, edge padding, flip, one at a time, variants), and products may not position cards themselves.

## 2026-12-12: Display options panel and its token modes
From the accessibility audit of perceptionmanager.com (2026-12-11). Alex chose not to change the default design for the visible findings; instead visitors can switch on what they need.

1. **Four options, all off by default:** Higher contrast, Calm motion, Color-blind-safe charts, Larger text and focus. Set on `<html data-pm-a11y>`, saved as `pm-a11y`, built by `shell.js` so every product gets the same panel.
2. **Modes, not page overrides:** contrast and chart values are token modes (`contrast`, `light-contrast`, `charts`, `light-charts`) in the same pipeline as the light theme, so they are validated. A light-* mode must override every path of its dark twin, because the dark one has the same specificity and comes later.
3. **Gates:** text reaches 7:1 (AAA) on every surface in the contrast modes; chart pairs that carry meaning by color stay at least ΔE 20 apart under the three common color-vision deficiencies, and the two series at least ΔL 15 apart in lightness.
4. **Chart patterns live in CSS:** the fills are CSS images, which DTCG cannot express, so they are custom properties in `components.css` that default to `none`.
5. **System settings first:** reduce motion locks Calm motion on; increase contrast turns Higher contrast on until the visitor chooses otherwise.
6. **Fixes that change nothing visible ship regardless of the panel** (scroll padding under the header, tap target, help descriptions, forced-colors rules), because people who rely on assistive technology use their device settings and may never open the panel.

