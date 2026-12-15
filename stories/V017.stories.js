// v0.17.0: Search, Step indicator, Pagination and Character count. shell.js adds the clear button and the counts.
import '../dist/shell.js';

export default {
  title: 'Components/Search, steps and pagination',
  parameters: { layout: 'padded' },
};

const wrap = (inner) => `<div style="background:var(--pm-color-surface-page);padding:var(--pm-space-8);display:flex;flex-direction:column;gap:var(--pm-space-10);font-family:var(--pm-font-family-sans);max-width:820px">${inner}</div>`;
const label = (t) => `<div style="font-size:var(--pm-type-caption-size);color:var(--pm-color-text-tertiary);margin-bottom:var(--pm-space-3)">${t}</div>`;

export const Search = {
  render: () => wrap(label('Type to show the Clear search button') +
    `<div class="pm-field" style="max-width:360px"><label class="pm-field__label" for="sbSearch">Search</label><div class="pm-search"><input class="pm-input" id="sbSearch" type="search" placeholder="Name, SKU or supplier" autocomplete="off" value="cheddar"></div></div>`),
};

const step = (n, name, sub, attrs, done) => `<li><button type="button" class="pm-step-indicator__item"${attrs}${done ? ' data-done="true"' : ''}><span class="pm-step-indicator__num" aria-hidden="true">${n}</span><span><span class="pm-step-indicator__name">${name}${done ? '<span class="pm-visually-hidden">, done</span>' : ''}</span><span class="pm-step-indicator__sub">${sub}</span></span></button></li>`;
export const StepIndicator = {
  name: 'Step indicator',
  render: () => wrap(label('Step 1 done, step 2 current, step 3 not reachable yet') +
    `<ol class="pm-step-indicator" aria-label="Review steps">${step(1, 'Review descriptions', 'Menu reviewer', '', true)}${step(2, 'Choose pairing', 'Menu owner', ' aria-current="step"', false)}${step(3, 'Published menu', 'Read only', ' disabled', false)}</ol>`),
};

export const Pagination = {
  render: () => wrap(label('Previous and next; the long part of each label hides below 861px') +
    `<nav aria-label="Case studies"><div class="pm-pagination"><a class="pm-btn pm-btn--tertiary pm-pagination__prev" href="#" rel="prev"><span><span aria-hidden="true">←</span> Previous<span class="pm-pagination__long"> case study</span></span></a><a class="pm-btn pm-btn--tertiary pm-pagination__next" href="#" rel="next"><span>Next<span class="pm-pagination__long"> case study</span> <span aria-hidden="true">→</span></span></a></div></nav>`),
};

export const CharacterCount = {
  name: 'Character count',
  render: () => wrap(label('Default: the count appears under the field once it holds text (top, empty: type to see it). With help text the count shares its row (middle). Near the limit it turns coral (bottom, prefilled).') +
    `<div class="pm-field"><label class="pm-field__label" for="sbCount1">Description</label><textarea class="pm-textarea" id="sbCount1" rows="3" maxlength="400" data-pm-count></textarea></div>
     <div class="pm-field"><label class="pm-field__label" for="sbCount3">Summary</label><input class="pm-input" id="sbCount3" maxlength="120" data-pm-count aria-describedby="sbCount3Help" value="Seared salmon with dill"><div class="pm-field__foot"><p class="pm-field__help" id="sbCount3Help">One line, shown on the menu card.</p></div></div>
     <div class="pm-field"><label class="pm-field__label" for="sbCount2">Why it works</label><input class="pm-input" id="sbCount2" maxlength="60" data-pm-count value="Bright acidity lifts the salt and cuts through the soft fruit"></div>`),
  play: async () => { if (window.pmShell && window.pmShell.init) { /* shell.js picks the fields up as they appear */ } },
};
