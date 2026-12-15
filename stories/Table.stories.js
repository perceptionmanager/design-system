// Table: .pm-table inside .pm-table-wrap. Default, compact with sortable headers, row headers, stacked on phones.
// Data is made up for the examples. shell.js makes a wrap that overflows (phones) a focusable, named region.
import '../dist/shell.js';

export default {
  title: 'Components/Table',
  parameters: { layout: 'padded' },
};

const wrap = (inner) =>
  `<div style="background:var(--pm-color-surface-page);padding:var(--pm-space-8);display:flex;flex-direction:column;gap:var(--pm-space-10);font-family:var(--pm-font-family-sans)">${inner}</div>`;
const label = (t) => `<div style="font-size:var(--pm-type-caption-size);color:var(--pm-color-text-tertiary);margin-bottom:var(--pm-space-3)">${t}</div>`;

const items = [
  ['ING-1042', 'Cheddar, aged', 'Dairy', 4.2, 12, 'In stock'],
  ['ING-2210', 'Water crackers', 'Bakery', -1.5, 30, 'Low'],
  ['ING-3307', 'Red grapes', 'Produce', 0.0, 8, 'In stock'],
  ['ING-4415', 'Toasted almonds', 'Nuts', 7.8, 21, 'Discontinued'],
];

export const Default = {
  render: () => wrap(
    label('Default: caption, code column, numbers right-aligned, a muted row') +
    `<div class="pm-table-wrap"><table class="pm-table">
      <caption>Ingredient register</caption>
      <thead><tr><th scope="col">Code</th><th scope="col">Item</th><th scope="col">Category</th><th scope="col" class="pm-table__num">Price change</th><th scope="col" class="pm-table__num">Lead time (days)</th><th scope="col">Status</th></tr></thead>
      <tbody>${items.map(([c, n, cat, chg, lead, st]) => `<tr${st === 'Discontinued' ? ' data-muted' : ''}><td class="pm-table__code">${c}</td><td>${n}</td><td>${cat}</td><td class="pm-table__num">${chg > 0 ? '+' : ''}${chg.toFixed(1)}%</td><td class="pm-table__num">${lead}</td><td>${st}</td></tr>`).join('')}</tbody>
    </table></div>`),
};

export const Sortable = {
  name: 'Compact, sortable',
  render: () => wrap(
    label('--compact for dense working tables. The sorted column: aria-sort on the header, data-sorted on its cells') +
    `<div class="pm-table-wrap"><table class="pm-table pm-table--compact">
      <thead><tr>
        <th scope="col" aria-sort="none"><button type="button" class="pm-table__sort">Role</button></th>
        <th scope="col" aria-sort="none"><button type="button" class="pm-table__sort">Company</button></th>
        <th scope="col" aria-sort="descending" class="pm-table__num"><button type="button" class="pm-table__sort">Fit</button></th>
        <th scope="col" aria-sort="none"><button type="button" class="pm-table__sort">Location</button></th>
      </tr></thead>
      <tbody>
        <tr><td><span class="pm-table__primary">Principal UX Designer</span><span class="pm-table__sub">Posted 2 days ago</span></td><td>Northwind</td><td class="pm-table__num" data-sorted>92</td><td>Minneapolis, MN</td></tr>
        <tr><td><span class="pm-table__primary">UX Architect</span><span class="pm-table__sub">Posted today</span></td><td>Contoso</td><td class="pm-table__num" data-sorted>87</td><td>Remote</td></tr>
        <tr><td><span class="pm-table__primary">Head of Design</span><span class="pm-table__sub">Posted last week</span></td><td>Fabrikam</td><td class="pm-table__num" data-sorted>74</td><td>St. Paul, MN</td></tr>
      </tbody>
    </table></div>`),
};

export const RowHeaders = {
  name: 'Row headers, stacked on phones',
  render: () => wrap(
    label('&lt;th scope="row"&gt; names each row. --stack: below 861px each row becomes a block and each cell shows its data-label') +
    `<div class="pm-table-wrap"><table class="pm-table pm-table--stack">
      <thead><tr><th scope="col">Course</th><th scope="col">Description</th><th scope="col">Pairing</th></tr></thead>
      <tbody>
        <tr><th scope="row">Starter</th><td data-label="Description">Chilled melon with mint and sea salt.</td><td data-label="Pairing">Prosecco</td></tr>
        <tr><th scope="row">Main</th><td data-label="Description">Herb-crusted chicken, roasted root vegetables.</td><td data-label="Pairing">Pinot Noir</td></tr>
        <tr><th scope="row">Dessert</th><td data-label="Description">Dark chocolate tart with sea salt.</td><td data-label="Pairing">Port</td></tr>
      </tbody>
    </table></div>`),
};

export const Empty = {
  render: () => wrap(
    label('No rows: one cell across the table with .pm-table__empty') +
    `<div class="pm-table-wrap"><table class="pm-table">
      <thead><tr><th scope="col">Role</th><th scope="col">Company</th><th scope="col">Location</th></tr></thead>
      <tbody><tr><td class="pm-table__empty" colspan="3">No roles match these filters.</td></tr></tbody>
    </table></div>`),
};
