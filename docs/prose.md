# Prose

Long-form text set as reading copy. Put `.pm-prose` on the element that holds it; headings, paragraphs, lists, links, quotes and code inside get the system's reading rhythm. Added in v0.18.0, from the UX Briefing's detail text.

```html
<div class="pm-prose" style="max-width: 70ch">
  <h3>Context</h3>
  <p>Both sources aim to make research routine for product teams…</p>
  <ul><li>…</li></ul>
</div>
```

- Text is secondary at a relaxed line height; headings (serif, regular) and strong text are primary.
- 16px between blocks, 32px above a heading that follows other content, 8px under a heading.
- Plain lists are indented with 8px between items; a list with a class keeps its own layout, so custom lists (numbered steps, link lists) aren't disturbed.
- Links without a class are underlined, turning cyan on hover; links that are buttons or pills keep their component style.
- Width is the container's. Cap reading text near 70ch.
