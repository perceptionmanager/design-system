# Pagination

Previous and next links between the items of a series: case studies, Lab items. Added in v0.17.0, moved from the portfolio's case study bar. (Numbered pages are not built; add them when a long list needs them.)

```html
<nav aria-label="Case studies">
  <div class="pm-pagination">
    <a class="pm-btn pm-btn--tertiary pm-pagination__prev" href="fleet-portal.html" rel="prev"><span><span aria-hidden="true">←</span> Previous<span class="pm-pagination__long"> case study</span></span></a>
    <a class="pm-btn pm-btn--tertiary pm-pagination__next" href="xcelerate.html" rel="next"><span>Next<span class="pm-pagination__long"> case study</span> <span aria-hidden="true">→</span></span></a>
  </div>
</nav>
```

- Tertiary button links at either end; anything between them (`.pm-pagination__middle`, or the portfolio's case study name) takes the room left.
- Below 861px the links lose their side padding and the long part of each label (`.pm-pagination__long`) is hidden from sight, so "← Previous" and "Next →" fit on one line; screen readers still hear "Previous case study".
- At the ends of a series, link back to the list instead ("Back to the Lab", "More case studies"), without `rel`.
- The arrows are `aria-hidden`; the words carry the meaning.
- Making the bar stick under the header is the page's choice (the portfolio's `.pt-pinned-nav`).
