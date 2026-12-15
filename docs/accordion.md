# Accordion and Show more

Both are native `<details>` with a `<summary>`, so the keyboard (Enter and Space), the expanded state for screen readers and find-in-page (which opens a closed panel to show a match) come from the browser. Added in v0.16.0; they replace the portfolio's "more case studies" toggle (`.cs-more`) and the Meal description prototype's "What the AI read" panels (`.mp-details`).

## Accordion

```html
<details class="pm-accordion">
  <summary>What the AI read</summary>
  <div class="pm-accordion__body"><p>The menu item name, its ingredients and the course.</p></div>
</details>
```

| Part | What it does |
| --- | --- |
| `.pm-accordion` | A panel with a subtle border and medium radius. |
| `summary` | The header: 44px tall, semibold small text, a chevron at the end that turns when open. Hover takes the interactive color; the focus ring sits inside the border. |
| `.pm-accordion__body` | The content: small text in the secondary color, 16px in from the sides. |
| `.pm-accordion--flush` | No border or side padding, for a disclosure inside a card. |
| `.pm-accordion-group` | Wraps several panels so they stack and share borders. |

Write the summary as what opening it shows ("What the AI read", "How it works"), not "Click to expand". Keep a heading out of the summary if the panel's content is the main content of a page section: put the heading above the group instead.

## Show more

For a list that shows its first items and keeps the rest a click away.

```html
<details class="pm-show-more">
  <summary class="pm-btn pm-btn--ghost pm-show-more__btn">
    <span class="pm-show-more__closed">Show 4 more case studies</span>
    <span class="pm-show-more__open">Show fewer case studies</span>
    <svg class="pm-icon pm-show-more__chevron ic-16" aria-hidden="true" focusable="false"><use href="ICONS#pm-icon-chevron-down"/></svg>
  </summary>
  …the rest of the list…
</details>
```

- The summary is a Ghost button, full width below 861px.
- Only the label that matches the state shows, so the button always says what pressing it does.
- The chevron turns when open.

## Motion and modes

The chevrons turn in `duration.fast` (Show more: `duration.base`); under reduce motion or Calm motion they switch without turning. In forced colors the accordion border uses the system text color.
