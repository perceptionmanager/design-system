// Drawer: a panel that slides in from the right. Press the button; Escape, the close button or a click on the dimmed
// page closes it. Content is made up for the example.
import '../dist/shell.js';

export default {
  title: 'Components/Drawer',
  parameters: { layout: 'padded' },
};

export const Default = {
  render: () => `<div style="background:var(--pm-color-surface-page);padding:var(--pm-space-8);font-family:var(--pm-font-family-sans);min-height:60vh">
    <button type="button" class="pm-btn pm-btn--ghost" data-pm-drawer-open="sbDrawer" style="width:auto">Open the activity log</button>
    <dialog class="pm-drawer" id="sbDrawer" aria-labelledby="sbDrawerTitle">
      <div class="pm-drawer__inner">
        <div class="pm-drawer__head">
          <h2 class="pm-drawer__title" id="sbDrawerTitle">Activity log</h2>
          <p class="pm-drawer__lede">What the agent did on its own, newest run first, and why.</p>
          <button type="button" class="pm-modal__close" aria-label="Close the activity log"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
        </div>
        <div class="pm-drawer__body">${'<p style="color:var(--pm-color-text-secondary);font-size:var(--pm-type-small-size)">Run at 6:02: 14 roles found, 3 above the cutoff, 2 resumes drafted.</p>'.repeat(18)}</div>
      </div>
    </dialog>
  </div>`,
};
