// In-page navigation: built by shell.js from the page's headings. Scroll the frame to see the bar stick and the
// current section follow; click a link to glide to its section.
import '../dist/shell.css';
import '../dist/shell.js';

export default {
  title: 'Shell/In-page navigation',
  parameters: { layout: 'fullscreen' },
};

const section = (title, n) => `<section style="padding:var(--pm-space-8) 0"><h2 style="font-family:var(--pm-type-heading-md-family);font-size:var(--pm-type-heading-md-size);font-weight:400;margin:0 0 var(--pm-space-4)">${title}</h2>${'<p style="max-width:65ch;color:var(--pm-color-text-secondary);line-height:1.6">Example text for the section. It is long enough to scroll, so the bar sticks and the current link follows the reader down the page.</p>'.repeat(n)}</section>`;

export const Default = {
  render: () => `<div style="background:var(--pm-color-surface-page);color:var(--pm-color-text-primary);font-family:var(--pm-font-family-sans);min-height:100vh;--pm-layout-nav-height:0px">
    <div class="pm-wrap" style="padding-top:var(--pm-space-10)"><h1 style="font-family:var(--pm-type-heading-lg-family);font-weight:400;font-size:var(--pm-type-heading-lg-size)">A long page</h1></div>
    <nav class="pm-in-page-nav" data-pm-in-page-nav="main h2"></nav>
    <main class="pm-wrap">${section('Day in the life', 4)}${section('Challenge', 3)}${section('Approach', 5)}${section('Outcomes', 3)}<h2 data-nav="Learning" style="font-family:var(--pm-type-heading-md-family);font-weight:400">Key learning from the project</h2>${'<p style="max-width:65ch;color:var(--pm-color-text-secondary)">Closing section.</p>'.repeat(12)}</main>
  </div>`,
  play: async () => { if (window.pmShell && window.pmShell.initInPageNav) window.pmShell.initInPageNav(); },
};
