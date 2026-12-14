# Filter group

A caps label above a row of interactive pills (`.pm-pill--interactive`). Used for filters such as the portfolio's case study domains.

```html
<div class="pm-filter" role="group" aria-labelledby="domainLabel">
  <p class="pm-filter__label" id="domainLabel">Domain</p>
  <div class="pm-filter__options">
    <button type="button" class="pm-pill pm-pill--interactive" aria-pressed="true">All <span class="pm-pill__count">13</span></button>
    <button type="button" class="pm-pill pm-pill--interactive" aria-pressed="false">Aviation <span class="pm-pill__count">4</span></button>
  </div>
</div>
```

| Part | What it does |
| --- | --- |
| `.pm-filter` | Stacks the label and the pills, `filter.label-gap` (24px) apart. |
| `.pm-filter__label` | Caption size, caps tracking, uppercase, tertiary text. |
| `.pm-filter__options` | Wraps the pills, `filter.option-gap` (8px) apart in both directions. |

- **Name the group.** Use `role="group"` with `aria-labelledby` pointing at the label when the label names the choice. When the label says something else (a count or a tagline), keep it visible but name the group with `aria-label` instead, e.g. "Filter case studies by domain".
- **Selected state:** `aria-pressed="true"` on the chosen pill (or `aria-selected` in a tab list).
- **Announce the result:** after a filter changes what is shown, update a `role="status"` line (it can be visually hidden) with the new count.
- A label beside the pills (one line) is a page-level layout; this component is the stacked form.
