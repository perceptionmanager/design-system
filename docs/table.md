# Table

A data table: rows of records with named columns. Added in v0.16.0; it replaces the local tables in Job Finder (`.pm-table`, same class names), the portfolio's catering catalog (`.cat-table`) and Lab evals (`.eval-table`), and the Meal description prototype (`.mp-table`).

```html
<div class="pm-table-wrap">
  <table class="pm-table">
    <caption>Ingredient register</caption>
    <thead>
      <tr>
        <th scope="col">Code</th>
        <th scope="col">Item</th>
        <th scope="col" class="pm-table__num">Lead time (days)</th>
      </tr>
    </thead>
    <tbody>
      <tr><td class="pm-table__code">ING-1042</td><td>Cheddar, aged</td><td class="pm-table__num">12</td></tr>
    </tbody>
  </table>
</div>
```

## Parts

| Class or attribute | What it does |
| --- | --- |
| `.pm-table-wrap` | The card around the table (`table.bg`, `table.border`, `table.radius`). Scrolls sideways when the table is wider. |
| `.pm-table` | Small text, tabular figures, a line between rows (`table.border`), a row tint on hover (`table.row-hover`). Cells are `table.cell-padding-y` (12px) by `table.cell-padding-x` (16px); the first and last columns get `table.edge-padding-x` (20px) against the border. |
| `<caption>` | The table's name, semibold, at the top left. Recommended: it also names the scroll region (below). |
| `thead th` | Caps caption-size headers in `table.header-text` on `table.header-bg`, with `table.header-rule` under them. |
| `tbody th scope="row"` | A row header, semibold. |
| `.pm-table__num` | Right-aligned, no wrapping. Put it on the header too. |
| `.pm-table__code` | Codes and ids in the mono font, secondary text. |
| `.pm-table__nowrap` | Keeps a cell on one line. |
| `.pm-table__primary`, `.pm-table__sub` | A cell with a semibold title and a small tertiary line under it. |
| `.pm-table__empty` | The one cell of an empty table (`colspan` across all columns): roomy, centered, secondary text. |
| `tr[data-muted]` | A row in secondary text (closed, discontinued). |

## Sorting

A sortable header holds a button, and the header carries `aria-sort`:

```html
<th scope="col" aria-sort="descending"><button type="button" class="pm-table__sort">Fit</button></th>
```

- The button keeps a 44px target and shows a faint ↕ while the column isn't sorted, then ↑ for `ascending` or ↓ for `descending`. `aria-sort="none"` on the other sortable headers tells screen readers they can be sorted.
- The sorted header turns secondary-accent with an underline; give the sorted column's cells `data-sorted` to tint them (`table.sorted-bg`).
- Your script sorts the rows and updates `aria-sort`. Announce the new order in a `role="status"` line if it is not obvious.
- Older markup that sets `data-dir="asc|desc"` on the button and `data-sorted` on the header still works.

## Modifiers

| Modifier | Use |
| --- | --- |
| `.pm-table-wrap--flush` | On the wrap: no outline, background or radius, for a table that already sits in a card. |
| `.pm-table--compact` | Dense working tables (Job Finder): rows padded `table.compact-padding-y` (8px), cells centered vertically. |
| `.pm-table--sticky` | Column headers stay under the fixed site header while the page scrolls. The wrap clips instead of scrolling, so give the table room (or a `min-width` with its own scroll container). |
| `.pm-table--pin-first` | The first column stays in place while the table scrolls sideways. |
| `.pm-table--stack` | Below 861px each row becomes a block and each cell shows its `data-label` before its value. Give every cell a `data-label`; a cell without one (a title) runs full width. The header row is hidden visually but kept for screen readers. |

## Tuning one table

The component tokens are CSS custom properties, so a product can tune one table without new classes, for example a dense register inside a card:

```css
.cat-card .pm-table { --pm-table-cell-padding-x: var(--pm-space-2); }
.cat-card .pm-table td { vertical-align: middle; }
```

Cells sit at the top by default, which suits rows with a line of text that wraps; center them when every cell is one line or a badge.

## Accessibility

- `scope="col"` on column headers and `scope="row"` on row headers.
- **Scrolling sideways:** while a wrap is narrower than its table, `shell.js` makes it a focusable region (`tabindex="0"`, `role="region"`, named by the caption plus "(scrolls sideways)"), so keyboard users can Tab to it and scroll with the arrow keys (WCAG 2.1.1). It undoes this when the table fits again. A role or name the page set is kept, and a `tabindex="-1"` (focusable by script only, for a skip link) is raised to 0 while the table overflows, then restored. Tables added by script later are picked up.
- Forced colors: the header rule turns solid and the sorted header is underlined.
- Don't use a table for layout, and don't put a whole form row in one cell.
