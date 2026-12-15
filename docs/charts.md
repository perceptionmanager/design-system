# Charts

Every chart in every product uses these tokens. No page-local or hard-coded colors.

## Color tokens

| Token | Use | Dark | Light |
|---|---|---|---|
| `--pm-color-chart-series-1` | First series (cyan); the default for a single series | `cyan.500` #22a6c4 | `cyan.700` #0782a0 |
| `--pm-color-chart-series-2` | Second series (coral), or the comparison against series 1 | `coral.600` #f2603f | `coral.700` #c43a1c |
| `--pm-color-chart-reference` | Target, average and other reference lines | `text.tertiary` | `text.tertiary` |
| `--pm-color-chart-grid` | Gridlines and axis rules | `border.subtle` | `border.subtle` |
| `--pm-color-chart-track` | Empty part of a bar, meter or timeline track | `surface.tint-strong` | `surface.tint-strong` |

The two series colors are a validated categorical pair: same lightness band, enough chroma, at least 18 ΔE apart for color-blind readers, and at least 3:1 against the page, raised and card surfaces in both themes. `npm run validate` checks the contrast; rerun the palette checks if a value changes.

| `--pm-color-chart-good` | A good or on-target state (bars, segments, swatches) | `status.success` | `status.success` |
| `--pm-color-chart-watch` | A state to watch | `status.medium` | `status.medium` |
| `--pm-color-chart-bad` | A bad or off-target state | `status.critical` | `status.critical` |
| `--pm-color-chart-off` | An inactive or on-hold state | `status.low` | `status.low` |

Use the four state tokens for marks that show a status, so the color-blind-safe option can swap them. Text about a status still uses the `status.*` text colors.

## Color-blind-safe option and patterns

When a visitor turns on **Color-blind-safe charts** (`docs/a11y-panel.md`), the series and state tokens switch to a color-blind-safe set: the two series differ in lightness as well as hue, and good is blue. `npm run validate` checks that series 1 and 2, good and bad, and good and watch stay apart under deuteranopia, protanopia and tritanopia (ΔE ≥ 20), and that the two series differ in lightness (ΔL ≥ 15).

Watch and bad cannot be kept apart by color for every reader at 3:1, so they also get patterns. Lay them over the mark's color:

```css
.bar--s2   { background-color: var(--pm-color-chart-series-2); background-image: var(--pm-chart-fill-series-2); }
.bar--watch { background-color: var(--pm-color-chart-watch); background-image: var(--pm-chart-fill-watch); }
.bar--bad  { background-color: var(--pm-color-chart-bad);   background-image: var(--pm-chart-fill-bad); }
```

Each fill is `none` until the option is on, so the default look is unchanged. Use the longhands: the bad fill has two layers, and a `background` shorthand with a color before two images is invalid, which drops the whole background.

## Windows high contrast (forced colors)

Forced colors paints every background in the page color, so bars, segments and swatches drawn as backgrounds disappear. Every chart needs a forced-colors rule: draw marks in `CanvasText` with `forced-color-adjust: none`, the second series as an outline (`background: Canvas` plus an inset `CanvasText` border), and watch and bad with the same patterns in `CanvasText`. Text inside a mark uses `Canvas`. SVG strokes in `currentColor` and the meter already work.

## Rules

- **Fixed order.** Series 1, then series 2. A chart that needs more than two series needs a new validated step here first, not a color picked on the page.
- **Color follows the thing, not its rank.** A series keeps its color when a filter or sort changes. One exception: a single-series bar chart may use series 2 for values below a target, when the reference line and labels make that clear.
- **Text uses text tokens.** Labels, values and legends use `text.primary`, `text.secondary` or `text.tertiary`, never a series color. The accent text tokens are fine for one highlighted label.
- **Never color alone.** Two or more series get direct labels or a legend.
- **Status colors stay for status.** Do not use `status.*` as series colors.
- **Two layouts.** Each chart has a horizontal layout for laptop and a vertical one for phones (below 860px).
- **Explain each block.** Each block or series has the contextual help component (`.pm-help`, see `docs/help.md`): an info icon that opens a plain-language card, from the icon only.
- **Accessible name.** The chart wrapper has `role="img"` and an `aria-label` that states the data in words.

## Chart parts (v0.18.0)

HTML pieces for simple charts, from the portfolio's catering catalog. They use the chart tokens above, so the color-blind-safe and contrast options and forced colors apply. Every chart still needs a text alternative.

- **Legend:** `.pm-chart-legend` (a list, or a div of spans) of items, each a swatch and a label; caption size, secondary. `--top` puts it above the chart.
- **Swatch:** `.pm-chart-swatch` (series 1), `--s2` (series 2, with its pattern under the color-blind-safe option), `--ref` (dashed reference line).
- **Status fills:** `.pm-chart-fill--good`, `--watch`, `--bad`, `--off` on any bar, segment or swatch. They win over a mark's series color. Color backs up a word; never let it carry the meaning alone.
- **Bar list:** `.pm-chart-bars` with `__label` and `__track > __area > __bar` (`style="width: …%"`) `+ __val`. `__bar--s2` for series 2; `__group` holds two tracks for one label. Bars grow over 600ms (none under reduce motion). Below 641px each label sits above its bar.
- **Tooltip:** one `.pm-chart-tip` per page (`role="tooltip"`), placed by the page at the pointer (`position: fixed`) and shown with `data-show`. Pointer only, so the same facts must be in the text alternative.
- Line, column, stacked-bar and bullet charts stay in the catalog; promote them when a second product needs one.

