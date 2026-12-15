// Accordion and Show more: native <details>. Content is made up for the examples.

export default {
  title: 'Components/Accordion',
  parameters: { layout: 'padded' },
};

const wrap = (inner) =>
  `<div style="background:var(--pm-color-surface-page);padding:var(--pm-space-8);display:flex;flex-direction:column;gap:var(--pm-space-10);font-family:var(--pm-font-family-sans);max-width:720px">${inner}</div>`;
const label = (t) => `<div style="font-size:var(--pm-type-caption-size);color:var(--pm-color-text-tertiary);margin-bottom:var(--pm-space-3)">${t}</div>`;
const acc = (title, body, open) => `<details class="pm-accordion"${open ? ' open' : ''}><summary>${title}</summary><div class="pm-accordion__body"><p>${body}</p></div></details>`;

export const Default = {
  render: () => wrap(
    '<div>' + label('One panel, closed and open') + acc('What the AI read', 'The menu item name, its ingredients and the course it belongs to. Nothing else from the menu.') + '<div style="height:var(--pm-space-4)"></div>' + acc('What the AI read for this menu', 'All six items, their ingredients and the service class.', true) + '</div>' +
    '<div>' + label('.pm-accordion-group: stacked panels share their borders') + '<div class="pm-accordion-group">' + acc('How it works', 'Each review step names who owns it.') + acc('What it can’t do', 'It does not check allergens against a supplier’s sheet.', true) + acc('Data it keeps', 'None. Every run starts empty.') + '</div></div>' +
    '<div>' + label('--flush: no border, inside a card') + '<div class="pm-card" style="padding:var(--pm-space-6)">' + `<details class="pm-accordion pm-accordion--flush"><summary>Show the prompt</summary><div class="pm-accordion__body"><p>Write a two-sentence menu description in a warm, plain voice.</p></div></details>` + '</div></div>'),
};

export const ShowMore = {
  name: 'Show more',
  render: () => wrap(
    label('A Ghost button that reveals more of a list; the label says what opening it does') +
    `<details class="pm-show-more">
      <summary class="pm-btn pm-btn--ghost pm-show-more__btn"><span class="pm-show-more__closed">Show 4 more case studies</span><span class="pm-show-more__open">Show fewer case studies</span><svg class="pm-icon pm-show-more__chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 9l6 6 6-6"/></svg></summary>
      <div style="margin-top:var(--pm-space-6);display:grid;gap:var(--pm-space-4)">${['Xcelerate for Drivers', 'Fleet portal', 'Home connections', 'Apply platform'].map((t) => `<div class="pm-card" style="padding:var(--pm-space-5)">${t}</div>`).join('')}</div>
    </details>`),
};
