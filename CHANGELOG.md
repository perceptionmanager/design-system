# Changelog

Breaking changes are marked **Breaking**. Products pin a tag; see `CONTRIBUTING.md`.

## v0.19.0 (2026-12-15)

The last batch from the USWDS gap analysis: native inputs, styled. Nothing in the products moves.

- **Date, time, file and range inputs (new styles):** native controls keep the browser's own picker, keyboard and screen-reader support. Date, time, datetime-local, month and week use `.pm-input` as is (the picker icon dims until hover). A file input with `.pm-input` gets a system-styled "Choose file" button. `input.pm-range` is a slider with a track filled in the accent color up to the value, a 20px thumb, the focus ring on the thumb and a 44px hit area; shell.js keeps the fill current. Under forced colors the browser's own slider returns. `docs/forms.md`.
- **Fields follow the theme for native parts:** inputs, text areas and selects carry `color-scheme`, so picker popups, a select's options, spin buttons and scrollbars render dark on dark pages and light on light ones. Pixel-compared on the Meal prototype and Role Analyzer: no change to what's on screen.
- **Not built:** Button group, Breadcrumb and Side navigation. No product uses one; build each when a page needs it.

## v0.18.0 (2026-12-14)

Third batch from the USWDS gap analysis: six components, each in Storybook and documented, with the products moved onto them. Everything that moved looks as before (pixel-compared), with the exceptions listed at the end.

- **Tabs (new):** `.pm-tabs` with a `.pm-tabs__list` of interactive pills (`role="tab"`) and `.pm-tabs__panel`s. shell.js adds the keyboard (arrows, Home, End, roving tabindex), keeps the URL hash in step with `data-pm-hash` (the first tab clears it; a link with a tab's hash opens it) and fires `pm:tabchange` with `{ tab, panel }`. Replaces the catering catalog's own tabs. `docs/tabs.md`.
- **Summary box (new):** `dl.pm-summary` of `.pm-summary__row`s: key facts two per line with hairlines, one per line below 861px. Replaces the patient portal case study's "At a glance" grid. `docs/summary.md`.
- **Validation (new):** `ul.pm-validation`: by default the rules still failing, each behind a warning bar; `--checklist` lists every rule with a ✓ or ! mark (`data-state="met|unmet"`). Replaces the Meal prototype's "Fix before approving" lists. `docs/validation.md`.
- **Empty state (new):** `.pm-empty` (a quiet box with `__title`, text and `__actions`) and `.pm-empty--inline` (centered, no box). Replaces the UX Briefing's notices and Job Finder's empty activity log. `docs/empty-state.md`.
- **Prose (new):** `.pm-prose` sets headings, paragraphs, plain lists, links, quotes and code as reading copy. Used for the UX Briefing's "context and next steps". `docs/prose.md`.
- **Chart parts (new):** `.pm-chart-legend`, `.pm-chart-swatch` (`--s2`, `--ref`), status fills `.pm-chart-fill--good|watch|bad|off`, the bar list `.pm-chart-bars` and the tooltip `.pm-chart-tip`, with forced-colors patterns. Replaces the catering catalog's own; its line, column, stacked-bar and bullet charts stay local. `docs/charts.md`.
- **Fix: in-page navigation underline wandered on a click.** With smooth scrolling on (`scroll-behavior: smooth`, the default unless reduce motion is set), each step of the bar's own glide started a second, browser-driven scroll, which outlasted the glide; the underline then followed every section passed on the way. CSS smooth scrolling is now off during the glide, so the underline goes straight to the clicked link. Landing position unchanged.
- **Visible changes in products:** headings in the UX Briefing's notices and "context and next steps" take the type scale's heading line height (2px tighter each). Nothing else moves.

## v0.17.0 (2026-12-14)

Second batch from the USWDS gap analysis: five components, each in Storybook and documented, with the products moved onto them.

- **Drawer (new):** `dialog.pm-drawer` (and `--wide`), a modal panel that slides in from the right, moved from Job Finder's activity log. Open it with any `[data-pm-drawer-open="<id>"]` button; a click on the backdrop or on `.pm-modal__close` closes it and focus returns to the opener. Forced-colors border. `docs/drawer.md`.
- **Search (new):** `.pm-search` around a `type="search"` input adds a magnifier inside the field and a 44px "Clear search" button while it holds text. Clearing fires `input`, so a page's filter runs as if the text had been deleted, and returns focus to the field. The field reserves room for the button only while it shows. `docs/search.md`.
- **Pagination (new):** `.pm-pagination` with `__prev` and `__next` (Ghost buttons with arrows, `rel="prev"`/`"next"`) and an optional `__middle` link; `__long` text hides below 861px. Replaces the portfolio's previous and next bars. `docs/pagination.md`.
- **Step indicator (new):** `.pm-step-indicator`, numbered steps with a name and an optional sub line, the current one marked `aria-current="step"` and finished ones `data-done="true"` (add visually hidden ", done" text). Stacks below 641px. Replaces the Meal prototype's progress bar. `docs/step-indicator.md`.
- **Character count (new):** a field with `maxlength` and `data-pm-count` shows "N characters left" under the field on the right, once it holds text (`typing`, the default; also `near`, from 80% used, and `always`), with a ring before the number that fills as the field fills. Both are neutral like help text and turn coral (the accent text color) in the last 10%; the ring is hidden in forced colors. The row opens and the count fades in, so content below glides instead of jumping. New `.pm-field__foot` puts help or error text on the left and the count on the right. Screen readers hear the count from 80% used, after a one-second pause in typing. Fields added later are picked up; a page that sets the text from script dispatches `pm:count` on the field. `docs/forms.md`.
- **Visible changes in products:** search fields in Job Finder and the portfolio catalog show the magnifier and the clear button (Job Finder's placeholder is now "Title, company or location" so it fits on phones); the portfolio's Ask field shows a count as soon as you type, and so do the Meal prototype's description and reason fields (under the field, on the right), which now use the system's `.pm-textarea`, `.pm-input` and `.pm-select` instead of local styles (system background, border and focus ring). Kiro's own count moves from the label row to the foot, beside its help text. Pagination and the step indicator look as before.

## v0.16.0 (2026-12-14)

First batch from the USWDS gap analysis: three components that products had each built for themselves. Each is in Storybook and has a docs page.

- **Table (new):** `.pm-table` in `.pm-table-wrap`, with caption, caps headers, row headers, number and code cells, a muted row, an empty row, sortable headers (`aria-sort`, 44px targets, a faint ↕ until sorted) and the sorted column tinted. Modifiers: `--compact`, `--sticky`, `--pin-first`, `--stack` (rows become blocks below 861px) and `.pm-table-wrap--flush` (inside a card). New component tokens `table.*`: 16px between columns, 20px between the outer columns and the border, 12px row padding (8px in `--compact`). While a table overflows its wrap, `shell.js` makes the wrap a focusable, named region so the arrow keys scroll it (WCAG 2.1.1). Replaces Job Finder's local table (same class names: add `--compact --sticky --stack`), the portfolio catalog's and Lab evals' tables. `docs/table.md`.
- **In-page navigation (new):** `.pm-in-page-nav`, the portfolio's case study section bar moved into the shell: links built from headings (`pmShell.inPageNav()` or `data-pm-in-page-nav="main h2"`), the current section marked with `aria-current` and a sliding underline, smooth jumps that stop below every sticky bar, and its height added to `scroll-padding-top` as `--pm-in-page-nav-h`. `docs/in-page-nav.md`.
- **Accordion and Show more (new):** `.pm-accordion` (native `<details>`, 44px header, chevron; `--flush` and `.pm-accordion-group`) and `.pm-show-more` (a Ghost button with open and closed labels). Replaces the portfolio's "more case studies" toggle and the Meal prototype's "What the AI read" panels. `docs/accordion.md`.
- **Visible changes in products:** sortable table headers are 44px tall (Job Finder's were 52px with padding, the catalog's 32px), unsorted sortable columns show a faint ↕, and the catalog's sorted column is highlighted like Job Finder's. Lab evals' table takes the card and header band. Everything else looks as before.

## v0.15.1 (2026-12-14)

Accessibility fixes from the design system audit (`DECISIONS.md`, 2026-12-14), a filter group component and a footer logo flip. No visual change to existing components and no markup change; products only need the new tag.

- **Footer logos flip (new, motion only):** when the reader scrolls to the very bottom, the tool logos in the footer turn once around their vertical axis, one after another (700ms each, 90ms apart). It plays again after scrolling more than 160px away and back. It doesn't run on pages too short to scroll, or under the system's reduce-motion setting or Calm motion. No markup change.
- **Filter group (new):** `.pm-filter` with `.pm-filter__label` (caps caption) above `.pm-filter__options` (a row of `.pm-pill--interactive`). New component tokens `filter.label-gap` (24px) and `filter.option-gap` (8px). See `docs/filters.md`.
- **Fix: phone menu keeps keyboard focus (WCAG 2.4.3, 2.4.11):** the open full-screen menu now acts as a modal dialog. Focus moves to its Close button, Tab and Shift+Tab stay inside it, and the page behind it is `inert` (no focus, hidden from screen readers) until it closes. The menu gets `role="dialog"`, `aria-modal="true"` and `aria-label="Menu"` (an existing role or label is kept). The Close button and Escape return focus to the menu button; following a link does not.
- **Fix: zoomed pictures move with the keyboard (WCAG 2.1.1):** while a picture in the image modal is zoomed, its scroll area is focusable (`tabindex="0"`, labelled) so the arrow keys, Page Up/Down and Home/End move it, with an inset focus ring. Zooming with Ctrl + moves focus there; fitting the picture again returns focus to Close. The dialog is described by a visually hidden line explaining how to zoom.

## v0.15.0 (2026-12-12)

- **Display options (new, visible change):** a "Display options" button before the header's theme switch opens a panel with four switches: Higher contrast, Calm motion, Color-blind-safe charts, and Larger text and focus. Each adds a word to `<html data-pm-a11y>` and is saved as `pm-a11y`. With all off the site looks as before; the only default change is the new 44px button (and, at 861–1140px, nav links one step closer so the row still fits). `docs/a11y-panel.md`.
- **Phone header (visible change):** below 861px, in a header with a menu, the theme and display options buttons move to the bottom of the full-screen menu (a Dark theme switch and an expandable Display options row). The header keeps the name and the menu button, so the credential no longer runs under the buttons. Headers without a menu keep both buttons.
- **Fix: phone menu scrolling:** scrolling past the end of the full-screen menu no longer scrolls the page beneath; the page is locked while the menu is open (`.pm-menu-open` on `<html>`) and the menu fills the dynamic viewport height, so the address bar does not slide and uncover the page.
- **Token modes for display options (new):** `contrast`, `light-contrast`, `charts` and `light-charts`. `npm run validate` checks text at 7:1 in the contrast modes, color-blind separation in the chart modes, and that each light mode covers its dark twin. New primitives `neutral.300`, `neutral.350`, `neutral.750`, `coral.800`, `cyan.900`, `blue.*`, `vermillion.*`, `yellow.300`.
- **Chart state tokens (new):** `--pm-color-chart-good`, `-watch`, `-bad`, `-off` (default to the matching status colors), and pattern fills `--pm-chart-fill-series-2`, `-watch`, `-bad` (`none` unless the color-blind-safe option is on). Forced-colors guidance in `docs/charts.md`.
- **Switch (new):** `.pm-switch`, `<input type="checkbox" role="switch">`.
- **Boot script:** also applies saved display options and skips the title build under Calm motion. Update the copy in each product's `<head>` (`docs/shell.md`).
- **`pmShell.calm()` (new):** true under the system's reduce-motion setting or Calm motion; every motion check in `shell.js` uses it.
- **Accessibility fixes (no visual change):** `scroll-padding-top` keeps keyboard focus and in-page links below the fixed header (WCAG 2.4.11), with `--pm-sticky-extra` for products with more sticky bars; the header credential link has a 24px tap target (2.5.8); help buttons are described by their card's text; the current-page underline shows in forced colors.

- **Contextual help placement (visible change):** a card now opens next to its info icon (below it, start edges lined up, 8px away), instead of at the start of its wrapper. Cards whose icon sits at the end of a long label or inside a bigger block (chart columns, flow steps) move to the icon. `--center`, `--end` and `--above` now align against the icon. Placement rules in `docs/help.md`. No markup change.

- **Release automation:** publishing a release updates every product in `consumers.json` on its `preview` branch and opens a pull request (`.github/workflows/sync-consumers.yml`, `scripts/sync-consumers.mjs`). Needs the `DS_SYNC_TOKEN` secret.

## v0.14.0 (2026-12-11)

- **Contextual help (new):** `.pm-help` with `.pm-help__btn` (info icon button) and `.pm-help__card` (the card), plus `__title`, `__list` and `__foot`. `shell.js` pins a card open on click or tap, closes it on Escape or a click elsewhere, and keeps an open card inside the window (flipping it above when there is no room below). Markup and rules in `docs/help.md`.
- **Escape:** closes the card and returns focus to the button without reopening it; it opens again once the pointer or focus leaves and comes back.
- **Question-mark cursor:** `.pm-help__btn`, and any button whose icon is `#pm-icon-info`, shows `cursor: help`.
- **The card never inherits its surroundings:** wrapping, alignment, case, spacing and weight are reset, so a card inside a no-wrap label no longer runs out of its box.
- Replaces four local versions: the portfolio's flow and chart cards (`.ev-info-btn` / `.ev-pop`), the home AI field's help tip, the catering catalog's chart info cards and the job finder's section help.

## v0.13.0 (2026-12-11)

- **Chart tokens (new):** `--pm-color-chart-series-1` (cyan), `--pm-color-chart-series-2` (coral), `--pm-color-chart-reference`, `--pm-color-chart-grid` and `--pm-color-chart-track`, with light-theme values for both series. New primitives `cyan.500`, `cyan.700` and `coral.600`. `npm run validate` now checks the series and reference colors at 3:1 against every surface in both themes. Rules and usage in `docs/charts.md`.
- First used by the portfolio's bar charts, adoption timeline and catering catalog dashboard (2026-12-11).

## v0.12.0 (2026-12-05)

- **Scroll depth on by default (visible change):** every glow group and the aura now scroll slower than the page without any markup, each moving down by scroll × its speed. Defaults: aura 0.5; glow groups 0.7, 0.6, 0.8, 0.65, 0.75, 0.6 in page order, repeating. Each glow's line pattern moves with its glow. A glow lower on a long page starts moving when it scrolls into view, so it is where it belongs when the reader reaches it. `data-parallax="0.3"` on a group, the aura or another decorative element sets its speed, `data-parallax="0"` keeps it still, and `<body data-parallax="off">` turns it off for a page.
- **Scattered glows down long pages (new, visible change):** below the first window, quieter glows (strength 0.10 to 0.26) are added at random, one every 0.7 to 1.1 window heights, on alternating sides, coral or cyan, each with its dot-and-dash pattern. Each fades in slowly (2.6s) the first time it comes into view and scrolls at 0.35. Stretches that already have a glow get none. `<body data-scatter-glows="off">` turns it off. Checked on the portfolio's longest page (5,830px): scroll and idle cost, script heap and DOM size stayed within run-to-run noise of the page without them.
- **Fix:** a glow's line pattern keeps its place after a resize on a scrolled page (it used to add the scroll offset twice).
- Tried on every portfolio page (2026-12-05).

## v0.11.0 (2026-12-05)

- **Scroll depth (new, opt-in):** `data-parallax="0.7"` on a glow group, the aura or another decorative element makes it scroll slower than the page (it moves down by scroll × the value). Each glow's line pattern takes its glow's value, so it stays on its glow. Runs as a scroll-driven CSS animation (`.pm-parallax`) on the compositor where supported (Chrome, Edge, Safari 26+), with no script per frame; a `requestAnimationFrame` fallback elsewhere. Off with reduced motion. Pages without the attribute are unchanged.
- **Footer (visible change):** the standard footer has the page-color background, like the header, so the glows and lines stop at its top line instead of showing through.
- Tried on the portfolio home page first (2026-12-05).

## v0.10.0 (2026-11-17)

- **Icons (new):** `eye`, `skip-forward`, `file-text`, `send` and `circle-x` (19 icons in total). Drawn from Lucide (ISC license) and kept to the set's rules: 24px grid, 2px stroke, round caps and joins, `currentColor`. First used by the job finder's status dropdown (Reviewed, Skipped, Resume ready, Applied, Closed by me; New uses `sparkle`).

## v0.9.0 (2026-11-17)

- **Footer, extra tools (new):** `<footer data-pm-footer data-pm-footer-tools="google-cloud">` adds Google Cloud to the standard footer: "Built with Figma, Claude and Google Cloud, source on GitHub, deployed on Vercel. Validated by human." Products that don't set the attribute keep the footer as it was. First used by the job-finder, which stores resumes in Google Drive through Google Cloud.
- **Logos:** `pm-logo-googlecloud` in `dist/logos.svg` (Simple Icons artwork, single color like the others).

## v0.8.1 (2026-11-16)

- **Fix:** the title build-up drawing (`.pm-tb`) sat above everything, so on a short screen, where the page is scrolled while the title is still being drawn, the dots and lines showed on top of the fixed site header. It now sits under the header and the sticky Lab and case-study bars (`calc(var(--pm-z-nav) - 3)`).

## v0.8.0 (2026-11-16)

- **Title build-up (visible change, replaces the title pop-in):** every `h1` in `.pm-page` is built word by word in grayscale dots and lines, then each word fades in. Add `pm-title-pending` in the `<head>` boot script (new version in `docs/shell.md`) so the title is hidden until the build starts. `<h1 data-title-build="manual">` with `pmShell.buildTitle(h1, options)` for pages that start it themselves; `data-title-build="off"` to skip. **Breaking** for pages that styled `.pm-title-pop` or its `.pm-num-pop__word` spans in titles: those are no longer added to titles.
- **Section titles, sans to serif (new):** `<body data-serif-reveal>` switches each visible `h2` in `<main>` from sans to serif, letter by letter, as it scrolls in, with small random dotted marks at the ends.
- **Image modal zoom (new):** click or tap, Ctrl +/- (Cmd on a Mac), Ctrl + scroll or pinch to zoom the picture; drag or swipe to move around; Escape or close resets. The fitted dialog is only as wide as the picture, so the close button sits just above its corner.
- **Steps (visible change):** `.pm-step` aligns on the baseline, so a step's title sits on the baseline of its number instead of the circle's top.
- Tried on the portfolio first (title build-up and section titles since 2026-11-16, zoom and step alignment the same day).

## v0.7.0 (2026-11-16)

- **Still backdrop (visible change):** the glows no longer drift. Each `[data-blob-group]` is placed once per page load at a random offset, size and strength inside its `data-*` ranges (the middle of them with reduced motion). `data-dur-min` / `data-dur-max` are no longer read; `group.blobState` still gives the placement.
- **Line pattern (visible change):** the engraved lines inside the glows and the aura are now still elements instead of a canvas redrawn every frame. They are finer (1px, one every 3px) and each line is a random run of dots and dashes (a tile drawn once per load, used as a mask). `.pm-backdrop__lines` is now one element per glow, with `--coral`, `--cyan` and `--aura` modifiers. `<body data-backdrop-lines="off">` still turns them off. On the portfolio this took the idle main thread from about 60% to about 2% in a test browser.
- **Glow-tinted numbers:** `pmShell.colorSlots()` sets the colors once (and on resize) instead of every 300ms, since the glows no longer move.
- `shell.js` no longer sets `data-fx="lite"` (it existed for the line canvas). The CSS rule stays, so a product can still set it.

## v0.6.2 (2026-11-13)

- **Hero spacing (visible change):** new token `layout.hero-top`, the space between the site header and the first line of a page's hero: 84px on a laptop, 40px on a phone, scaling in between. `.pm-hero` uses it, so the Lab tools' heroes start lower on a laptop (was 48px) and on a phone (was 24px), the same as the portfolio's top-level pages.

## v0.6.1 (2026-11-13)

- **Glow-tinted numbers:** `<body data-color-slots="three-steps">` for pages with three method steps, so the portfolio's case studies no longer carry their own copy of the tinting script.

## v0.6.0 (2026-11-13)

- **Check item:** the checkmark is now drawn (the Figma library's 10×7 mark, 2px stroke) instead of a ✓ text glyph, which every font drew differently. Existing markup with ✓ inside `.pm-check` keeps working; the glyph is hidden.
- **Standard footer:** `shell.js` fills any `<footer data-pm-footer>` with the one footer every product shows (copyright with the current year; built with Figma and Claude, source on GitHub, deployed on Vercel, validated by human; logos inlined). Products no longer write their own footer text.
- **Tokens:** `color.border.control` (control edges at 3:1 or more in both themes), `field.*`, `control.*`, `meter.*`, `spinner.*`, `font.family.mono`, and `color.status.success-subtle` / `-border`. New contrast gates for controls. Inventory behind them: `docs/inventory-v0.6.md`.
- **Form fields (new):** `.pm-field` with label, helper, error and character count; `.pm-input`, `.pm-textarea` (+ `--code`), `.pm-select`, `.pm-checkbox`, `.pm-radio`, `.pm-choice` and `.pm-fieldset`. Markup in `docs/forms.md`.
- **Feedback (new):** status badge (`.pm-badge`, severity and result tones), status line (`.pm-status`), alert (`.pm-alert`, error, warning, success, neutral, inline), loading indicator (`.pm-spinner`, `.pm-loading`, spinner in an `aria-busy` button) and meter (`.pm-meter`). Markup in `docs/feedback.md`.
- **Modal (new):** `.pm-modal` on a native `<dialog>` (focus trap, Escape, inert page and focus return from the browser). Image modal wired by `shell.js` for any `data-modal-src` button, plus `pmShell.openImage()`; panel modal for confirmations and short forms. Markup in `docs/modal.md`.
- **Page layout (new, in `shell.css`):** the base reset (including `[hidden]` always hiding, even on a component with its own display) and the Lab page patterns the three tools each copied: `.pm-wrap`, `.pm-hero`, `.pm-section`, `.pm-split`, `.pm-fade-in`, `.pm-split-word`. Markup in `docs/layout.md`. Most of the ~340 lines each tool copied were portfolio case-study styles the tools never used; those go away in the migration rather than into the design system.

## v0.5.0 (2026-11-12)

- **Pills and tags are opaque (visible change):** `pm-pill`, `pm-tag` and the selected interactive pill now use the page color instead of a see-through tint, so the backdrop glows no longer show through them. Matches what the portfolio already did with an override.
- **Page shell (new):** `dist/shell.css` and `dist/shell.js`, with the markup in `docs/shell.md`. Covers the skip link, site header (name, NN/g credential, nav with current-page marker, theme switch, menu button, reading-progress bar), full-screen mobile menu, footer with tool logos, and the backdrop (grain, aura, drifting glows, engraved line pattern). Taken from the portfolio, where it was built; the portfolio and the Lab tools now load the same files instead of keeping copies. One fix on the way: between 861px and 1140px the header was wider than the window and pushed the theme switch off the right edge; there the links now close up and the credential shows only its ID.
- **Compact header:** `.pm-site-header__cta` for headers with only the name, credential, one button and the theme switch (the Lab tools). The button stays on phones and turns icon-only below 600px.
- **Type motion:** the portfolio's title pop-in (every `h1` in `.pm-page`), a figure pop-in (automatic on every `.pm-stat-bar`, or `pmShell.numPop` for other figures) and glow-tinted stat and step numbers (`<body data-color-slots>` with `data-color-slot` on the figures), plus `pmShell.mixColor` for page scripts.
- **Logos:** `dist/logos.svg`, a sprite of the footer's tool logos (`pm-logo-figma`, `-claude`, `-github`, `-vercel`, `-human`).
- **Package exports:** `components.css`, `shell.css`, `shell.js`, `icons.svg` and `logos.svg` are now exported, so a bundled app can import them by version instead of keeping a copy. Package version is 0.5.0 (it had stayed at 0.1.0).
- **Storybook:** a Shell section with the header (desktop and phone), the compact header, the open mobile menu, the footer and the backdrop. Storybook's own frame and docs pages now use the design system: IBM Plex type, the surface, text, border and accent tokens (read from `dist/tokens.resolved.json`), display-face headings, and "Alex Grinyayev · Design System" in the sidebar. The frame, docs and previews open in the visitor's system theme; the toolbar switch still flips the previews.

## v0.4.0 (2026-10-18)

- **Disabled buttons and interactive pills are inert:** `pointer-events: none`, so no hover shadow, colour change or lift, and no transition. Previously a disabled primary button still picked up the hover shadow and a disabled ghost button changed border and text colour on hover. The not-allowed cursor is gone with it, since an inert element no longer reports a cursor.
- **Light theme:** set `data-theme="light"` on `<html>` and the semantic color and shadow tokens switch to a light set (cool blue-gray surfaces, ink text). Dark stays the default; nothing follows the operating system setting by itself, so each product decides when to opt in. Accent colors, the brand gradient, type, spacing and motion are shared by both themes. Coral text uses `color.text.accent` and cyan text uses the new `color.text.accent-secondary` (both darker in light), because the vivid colors are only about 2.9:1 and 1.6:1 on a light page. Use `color.focus.ring` for focus outlines.
- **Icons:** `sun` and `moon`, for a theme switch (14 icons in total).
- **Validation:** the contrast gates now run for every theme, and a theme may only override existing semantic tokens of the same type.
- **Build:** `tokens/light.tokens.json` is a mode file; `dist/tokens.css` gets a `:root[data-theme="light"]` block and `dist/tokens.resolved.json` gets a `$modes` section. 28 new primitives (light neutrals, darker accent steps, ink and tinted alphas).
- **Storybook:** a Theme switch in the toolbar, and IBM Plex Sans and IBM Plex Serif now load from Google Fonts (previously Storybook showed fallback fonts).

## v0.3.0 (2026-10-18)

- **Typography (visible change):** `font.family.display` is now IBM Plex Serif (was Fraunces), so headings, stat values and step numbers change face in every product. Load IBM Plex Serif 400, 500 and 600 where Fraunces was loaded. Sizes, weights and line heights are unchanged.
- **Card:** `pm-card--accent-gradient`, a 3px brand-gradient bar along the top edge. Found while migrating the portfolio: its patient-portal scenario cards used a custom gradient bar the card did not cover.

## v0.2.0 (2026-10-18)

- **Components** (`dist/components.css`, `@layer components`, `.pm-*` classes): button (primary, ghost, tertiary, with leading, trailing or icon-only icons), card with accent bar, pill (static and interactive: hover, selected, focus, disabled), tag, stat and stat bar, step, check item. Responsive rules at 860px and a forced-colors block are included.
- **Links:** text link, external link, nav link with current-page marker, skip link, with a focus ring that stays clear of the underline.
- **Icons:** shared set of 12 icons in `icons/`, built to `dist/icons.svg` (sprite) and `dist/icons.json`. Copy the sprite into each product at a pinned version; a browser will not load it cross-origin.
- **Validation:** icon rules (24px viewBox, `currentColor`, no fixed colors) and a contrast gate on `gradient.brand` against `color.text.on-accent` (worst case 6.91:1).
- **Governance:** `CONTRIBUTING.md` (change path, new-component checklist, versioning, deprecation).
- Not breaking: tokens are unchanged from v0.1.0.

## Roadmap

Based on a comparison with GitHub Primer, the GOV.UK Design System and IBM Carbon (October 2026). Each version is tagged only when its components are in Storybook and meet the checklist in `CONTRIBUTING.md`.

- **v0.2.0 (released):** responsive rules for the existing components, stat bar, card accent bar, interactive pill, text link, external link, nav link, skip link, buttons with icons, and a shared icon set (12 icons). Then the portfolio migrates onto it.
- **v0.3.0 (released):** display font changes to IBM Plex Serif.
- **v0.4.0 (released):** light theme (`data-theme="light"`), sun and moon icons, theme switch in Storybook, inert disabled buttons and pills.
- **v0.5.0:** form controls (text input, textarea, select, checkbox, radio, toggle, form field with label, hint and error) and feedback (status badge, banner, inline message).
- **v0.6.0:** tabs, table and accordion.
- **Later, only when a product needs them:** modal, tooltip, progress and loading, breadcrumbs, pagination.
- **Not planned:** date picker, tree view, file upload, data-table features.

## v0.1.0

- Design tokens in the W3C design-token format (primitives, semantic roles, component values), built to `dist/tokens.css`, `dist/legacy-aliases.css` and `dist/tokens.resolved.json`, with a validator that enforces structure, tier direction and WCAG 2.2 contrast.
