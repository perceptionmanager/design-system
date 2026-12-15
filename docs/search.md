# Search

A search field with a magnifier and a clear button. Added in v0.17.0; used by the portfolio's catering catalog and Job Finder.

```html
<div class="pm-field">
  <label class="pm-field__label" for="ingSearch">Search</label>
  <div class="pm-search"><input class="pm-input" id="ingSearch" type="search" placeholder="Name, SKU or supplier" autocomplete="off"></div>
</div>
```

- The magnifier sits inside the start of the field, in the helper-text color; it is decoration only.
- `shell.js` adds a **Clear search** button (44px target) at the end of the field while it holds text. Pressing it empties the field, fires `input` and `change` so a page's filter runs as if the person had deleted the text, and puts focus back in the field. The browser's own clear button is hidden so every browser shows the same one.
- Label the field as any other: a visible `.pm-field__label`, or a `.pm-visually-hidden` label where the context makes the purpose plain.
- Filter as the person types where the list is on the page; say how many results remain in a `role="status"` line nearby (the catalog's "14 items").
- In forced colors both icons use the system text color.
