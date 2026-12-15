// v0.18.0: Tabs, Summary box, Validation, Empty state, Prose and chart parts. shell.js runs the tabs.
import '../dist/shell.js';

export default {
  title: 'Components/Tabs, summary, validation, empty state, prose and charts',
  parameters: { layout: 'padded' },
};

const wrap = (inner) => `<div style="background:var(--pm-color-surface-page);padding:var(--pm-space-8);display:flex;flex-direction:column;gap:var(--pm-space-10);font-family:var(--pm-font-family-sans);max-width:820px">${inner}</div>`;
const label = (t) => `<div style="font-size:var(--pm-type-caption-size);color:var(--pm-color-text-tertiary);margin-bottom:var(--pm-space-3)">${t}</div>`;

export const Tabs = {
  render: () => wrap(label('Pills in a tablist. Arrow keys, Home and End move between tabs; only the selected tab is in the Tab order.') +
    `<div class="pm-tabs"><div class="pm-tabs__list" role="tablist" aria-label="Catalog views">
      <button class="pm-pill pm-pill--interactive" role="tab" id="sbTab1" aria-controls="sbPanel1" aria-selected="true">Overview</button>
      <button class="pm-pill pm-pill--interactive" role="tab" id="sbTab2" aria-controls="sbPanel2" aria-selected="false" tabindex="-1">Ingredients</button>
      <button class="pm-pill pm-pill--interactive" role="tab" id="sbTab3" aria-controls="sbPanel3" aria-selected="false" tabindex="-1">Assets and suppliers</button></div>
      <section class="pm-tabs__panel" id="sbPanel1" role="tabpanel" aria-labelledby="sbTab1" tabindex="0"><p style="margin:0;color:var(--pm-color-text-secondary)">Stock, spend and supplier performance at a glance.</p></section>
      <section class="pm-tabs__panel" id="sbPanel2" role="tabpanel" aria-labelledby="sbTab2" tabindex="0" hidden><p style="margin:0;color:var(--pm-color-text-secondary)">Every ingredient, its stock and its supplier.</p></section>
      <section class="pm-tabs__panel" id="sbPanel3" role="tabpanel" aria-labelledby="sbTab3" tabindex="0" hidden><p style="margin:0;color:var(--pm-color-text-secondary)">Packaging, equipment and who supplies them.</p></section></div>`),
};

export const SummaryBox = {
  name: 'Summary box',
  render: () => wrap(label('Key facts, two per line; one per line below 861px.') +
    `<dl class="pm-summary" style="max-width:56rem">
      <div class="pm-summary__row"><dt>Client</dt><dd>Medical Specialists, PA, a small practice in the Twin Cities</dd></div>
      <div class="pm-summary__row"><dt>Timeframe</dt><dd>July to September 2026</dd></div>
      <div class="pm-summary__row"><dt>Role</dt><dd>Independent UX consultant: concept and clickable prototype</dd></div>
      <div class="pm-summary__row"><dt>Status</dt><dd>Prototype built and tested with patients</dd></div></dl>`),
};

export const Validation = {
  render: () => wrap(label('Default: only the rules still failing (top). Checklist: every rule with its state (bottom).') +
    `<ul class="pm-validation" aria-label="Fix before approving" style="max-width:36rem"><li>15 to 45 words. 3 words</li><li>Uses only the listed ingredients<span class="pm-validation__detail">“Truffle” isn’t in the ingredient list.</span></li></ul>
     <ul class="pm-validation pm-validation--checklist" aria-label="Password rules" style="max-width:36rem">
      <li data-state="met">At least 12 characters<span class="pm-visually-hidden">, done</span></li>
      <li data-state="met">A number<span class="pm-visually-hidden">, done</span></li>
      <li data-state="unmet">A symbol<span class="pm-visually-hidden">, not done yet</span></li></ul>`),
};

export const EmptyState = {
  name: 'Empty state',
  render: () => wrap(label('Boxed, with an action (top); inline, inside a panel or list (bottom).') +
    `<div class="pm-empty" style="max-width:40rem"><h2 class="pm-empty__title">First briefing pending</h2><p>The pipeline hasn’t completed its first run. Briefings appear here after the next scheduled Monday run.</p><div class="pm-empty__actions"><a class="pm-btn pm-btn--ghost" href="#">See how it works</a></div></div>
     <p class="pm-empty pm-empty--inline" style="max-width:40rem">Nothing of this kind in the last 12 runs.</p>`),
};

export const Prose = {
  render: () => wrap(label('Reading copy: headings, paragraphs, a plain list, a link, a quote and code.') +
    `<div class="pm-prose" style="max-width:70ch">
      <h3>Context</h3><p>Both sources aim to make research routine for product teams, and neither rejects the other’s approach. One offers a <a href="#">map of methods by stage</a>; the other is about habits and rhythm.</p>
      <ul><li>Run a weekly <strong>discovery hour</strong>.</li><li>Keep a shared log of what changed.</li></ul>
      <blockquote>Pilots think in schedules, not dollars.</blockquote>
      <h3>What to try</h3><p>Start with one team for a few cycles, then compare how decisions were informed. Set <code>data-pm-count</code> on the field.</p></div>`),
};

export const ChartParts = {
  name: 'Chart parts',
  render: () => wrap(label('Legend with swatches and a reference line; bar list with a second series; status fills; the tooltip as shown on hover.') +
    `<div style="max-width:40rem;background:var(--pm-color-surface-card);border:1px solid var(--pm-color-border-subtle);border-radius:var(--pm-radius-lg);padding:var(--pm-space-6)">
      <div class="pm-chart-legend pm-chart-legend--top"><span><i class="pm-chart-swatch"></i>Premium cabin</span><span><i class="pm-chart-swatch pm-chart-swatch--s2"></i>Main cabin</span><span><i class="pm-chart-swatch pm-chart-swatch--ref"></i>Target</span></div>
      <div class="pm-chart-bars">
        <span class="pm-chart-bars__label">Chicken</span><div class="pm-chart-bars__group"><div class="pm-chart-bars__track"><div class="pm-chart-bars__area"><div class="pm-chart-bars__bar" style="width:88%"></div><span class="pm-chart-bars__val" style="left:88%">88</span></div></div><div class="pm-chart-bars__track"><div class="pm-chart-bars__area"><div class="pm-chart-bars__bar pm-chart-bars__bar--s2" style="width:72%"></div><span class="pm-chart-bars__val" style="left:72%">72</span></div></div></div>
        <span class="pm-chart-bars__label">Salmon</span><div class="pm-chart-bars__group"><div class="pm-chart-bars__track"><div class="pm-chart-bars__area"><div class="pm-chart-bars__bar" style="width:76%"></div><span class="pm-chart-bars__val" style="left:76%">76</span></div></div><div class="pm-chart-bars__track"><div class="pm-chart-bars__area"><div class="pm-chart-bars__bar pm-chart-bars__bar--s2" style="width:91%"></div><span class="pm-chart-bars__val" style="left:91%">91</span></div></div></div>
      </div>
      <div class="pm-chart-legend"><span><i class="pm-chart-swatch pm-chart-fill--good"></i>In stock</span><span><i class="pm-chart-swatch pm-chart-fill--watch"></i>Low stock</span><span><i class="pm-chart-swatch pm-chart-fill--bad"></i>Critical</span><span><i class="pm-chart-swatch pm-chart-fill--off"></i>On hold</span></div>
      <div class="pm-chart-tip" role="tooltip" data-show style="position:static;margin-top:var(--pm-space-5);display:inline-block"><b>Salmon: 91</b><br><span>Main cabin, 9 points over target</span></div></div>`),
};

export const NativeInputs = {
  name: 'Native inputs',
  render: () => wrap(label('Date, time and file are .pm-input on native inputs; the range is .pm-range. Pickers and the file dialog are the browser’s own, in the page’s theme.') +
    `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:var(--pm-space-6);max-width:56rem">
      <div class="pm-field"><label class="pm-field__label" for="sbDate">Start date</label><input class="pm-input" type="date" id="sbDate" value="2027-01-04"></div>
      <div class="pm-field"><label class="pm-field__label" for="sbTime">Time</label><input class="pm-input" type="time" id="sbTime" value="08:30"></div>
      <div class="pm-field"><label class="pm-field__label" for="sbFile">Resume</label><input class="pm-input" type="file" id="sbFile" accept=".pdf,.docx" aria-describedby="sbFileHelp"><div class="pm-field__foot"><p class="pm-field__help" id="sbFileHelp">PDF or Word, up to 5 MB.</p></div></div>
      <div class="pm-field"><label class="pm-field__label" for="sbRange">Fit cutoff: <output id="sbRangeOut" for="sbRange">70</output></label><input class="pm-range" type="range" id="sbRange" min="0" max="100" value="70" oninput="document.getElementById('sbRangeOut').value=this.value"></div>
    </div>`),
};

