# Display options (accessibility panel)

A button in the header, before the theme switch, opens a small panel of switches. Each switch changes the whole site for the visitor and is saved in their browser. With every switch off, the site looks as designed.

| Option | Word in `<html data-pm-a11y>` | What changes |
|---|---|---|
| Higher contrast | `contrast` | Text and border tokens switch to values that reach 7:1 (WCAG AAA) on every surface; the glows, aura and lines fade to a third and the grain and noise go away. Tokens: `contrast.tokens.json`, `light-contrast.tokens.json`. |
| Calm motion | `calm` | The same as the system's "reduce motion" setting: no background animation, parallax, title build, magnetic buttons or entrance effects; everything appears in its final state. Spinners keep turning. |
| Color-blind-safe charts | `charts` | Chart colors switch to a color-blind-safe set (based on Okabe and Ito) whose two series also differ in lightness; watch and bad states and the second series get patterns. Tokens: `charts.tokens.json`, `light-charts.tokens.json`; patterns in `docs/charts.md`. |
| Larger text and focus | `large` | Root font size 125%, so every rem-based size grows; focus ring 3px with a 3px gap; the header links move into the menu at every width. |

## How it works

- `shell.js` builds the button and panel, so every product gets the same ones. It puts the button before the first `[data-theme-toggle]` in `.pm-site-header`. A product can place its own empty `<button data-a11y-toggle>` instead; `<html data-a11y-panel="off">` leaves the panel out (the saved options still apply).
- The choice is saved under `pm-a11y` as the words above, separated by spaces, or `none` once the visitor has turned everything off. It carries across pages that share a domain.
- **System settings:** "increase contrast" (`prefers-contrast: more`) turns Higher contrast on until the visitor chooses otherwise. "Reduce motion" shows Calm motion as on and locked; the panel says it is on in the device settings.
- **Phones:** in a header with a menu, the theme and display options buttons are hidden below 861px and the same controls sit at the bottom of the full-screen menu: a Dark theme switch, then a Display options row that expands the four switches and Reset. Both copies stay in step. A header without a menu (the Lab tools' compact header) keeps both buttons.
- A dot on the button shows that an option is on. **Reset** clears the saved choice and goes back to the system settings.
- `pmShell.calm()` is true when motion should stay still (system setting or Calm motion). Product scripts that animate check it, or the attribute directly if they run before `shell.js`.
- `shell.js` fires `pm:a11y` on `document` with `detail.options` whenever the options change.

## Accessibility of the panel

- The button is named "Display options" and reports `aria-expanded`. Opening it moves focus to the first switch; Escape closes it and returns focus to the button; a click or focus outside closes it.
- Each option is `<input type="checkbox" role="switch">`, named by its label and described by its one-line explanation. The visible text is hidden from screen readers so it is not read twice.
- Rows are at least 44px tall; the switch shows its state by the thumb's position as well as the fill.

## What a product adds

- The boot script in `docs/shell.md`, so options apply before first paint.
- For sticky bars below the header: set `--pm-sticky-extra` on `<html>` to their height (keyboard focus and in-page links stop below them), and in `large` consider letting them scroll away.
- For charts: the chart status tokens and the pattern fills in `docs/charts.md`.
- For any color written on the page instead of a token: an override under `:root[data-pm-a11y~="contrast"]`.

## What it is not

The panel adds choices; it does not replace the fixes that make the site work without it. Screen reader support, keyboard access, forced colors (Windows high contrast) and target sizes have to work with every option off, because people who rely on them use their own device settings and may never open the panel.
