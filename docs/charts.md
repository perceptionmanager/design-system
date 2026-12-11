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

## Rules

- **Fixed order.** Series 1, then series 2. A chart that needs more than two series needs a new validated step here first, not a color picked on the page.
- **Color follows the thing, not its rank.** A series keeps its color when a filter or sort changes. One exception: a single-series bar chart may use series 2 for values below a target, when the reference line and labels make that clear.
- **Text uses text tokens.** Labels, values and legends use `text.primary`, `text.secondary` or `text.tertiary`, never a series color. The accent text tokens are fine for one highlighted label.
- **Never color alone.** Two or more series get direct labels or a legend.
- **Status colors stay for status.** Do not use `status.*` as series colors.
- **Two layouts.** Each chart has a horizontal layout for laptop and a vertical one for phones (below 860px).
- **Explain each block.** Each block or series has the contextual help component (`.pm-help`, see `docs/help.md`): an info icon that opens a plain-language card, from the icon only.
- **Accessible name.** The chart wrapper has `role="img"` and an `aria-label` that states the data in words.
