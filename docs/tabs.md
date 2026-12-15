# Tabs

Views of one page that the reader switches between, such as a catalog's Overview, Ingredients and Suppliers. Use tabs only when each view stands on its own and the reader rarely needs two at once; for steps in order use the Step indicator, and for one long page use In-page navigation. Added in v0.18.0, from the portfolio's catering catalog.

```html
<div class="pm-tabs">
  <div class="pm-tabs__list" role="tablist" aria-label="Catalog views">
    <button class="pm-pill pm-pill--interactive" role="tab" id="tab-overview" aria-controls="panel-overview" aria-selected="true" data-pm-hash="overview">Overview</button>
    <button class="pm-pill pm-pill--interactive" role="tab" id="tab-items" aria-controls="panel-items" aria-selected="false" tabindex="-1" data-pm-hash="items">Items</button>
  </div>
  <section class="pm-tabs__panel" id="panel-overview" role="tabpanel" aria-labelledby="tab-overview" tabindex="0">…</section>
  <section class="pm-tabs__panel" id="panel-items" role="tabpanel" aria-labelledby="tab-items" tabindex="0" hidden>…</section>
</div>
```

- **Look:** the tabs are interactive pills (`.pm-pill--interactive`); the selected one takes the pill's selected style. The list sits above a hairline, 32px over the panel.
- **Keyboard (shell.js):** Left and Right arrows move to the previous or next tab and select it (wrapping); Home and End go to the first and last. Only the selected tab is in the Tab order; Tab moves on into the panel.
- **URL:** with `data-pm-hash` on the tabs, the hash follows the selection (`#items`; the first tab clears it), and a link to `page.html#items` opens that tab.
- **Drawing on change:** shell.js fires `pm:tabchange` on the `.pm-tabs` (it bubbles) with `detail: { tab, panel }`. Draw charts or lazy content there; at load, draw whichever panel is visible.
- **Selecting from script:** call `.click()` on the tab (and `.focus()` if focus should move).
