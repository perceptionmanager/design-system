# Empty state

What shows where content would be: no results, nothing yet, or data that couldn't load. Say why it's empty and what to do next. Added in v0.18.0, from the UX Briefing's notices and Job Finder's activity log.

```html
<div class="pm-empty">
  <h2 class="pm-empty__title">First briefing pending</h2>
  <p>The pipeline hasn't completed its first run. Briefings appear here after the next scheduled Monday run.</p>
  <div class="pm-empty__actions"><a class="pm-btn pm-btn--ghost" href="…">See how it works</a></div>
</div>

<p class="pm-empty pm-empty--inline">Nothing of this kind in the last 12 runs.</p>
```

- **Boxed** (`.pm-empty`): a quiet card with a heading-sm title, secondary text and optional actions. Use it where a whole feed or page section is empty or failed to load.
- **Inline** (`.pm-empty--inline`): no box, centered, 32px above and below. Use it inside a panel, list or drawer.
- In a table, use the table's own `.pm-table__empty` row.
- Pick the heading level that fits the page outline; the class sets the look.
