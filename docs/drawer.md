# Drawer

A panel that slides in from the right over a dimmed page, for secondary work that keeps the page in place behind it (an activity log, settings, a record's details). Added in v0.17.0, moved from Job Finder's activity log.

```html
<button type="button" class="pm-btn pm-btn--ghost" data-pm-drawer-open="log">Activity log</button>

<dialog class="pm-drawer" id="log" aria-labelledby="log-title">
  <div class="pm-drawer__inner">
    <div class="pm-drawer__head">
      <h2 class="pm-drawer__title" id="log-title">Activity log</h2>
      <p class="pm-drawer__lede">What the agent did on its own, newest run first.</p>
      <button type="button" class="pm-modal__close" aria-label="Close the activity log">…close icon…</button>
    </div>
    <div class="pm-drawer__body">…</div>
  </div>
</dialog>
```

| Part | What it does |
| --- | --- |
| `dialog.pm-drawer` | 40rem wide (the whole width on phones), full height, on `surface.card` with `elevation-3` and a subtle left border. The page behind is dimmed (`surface.scrim`) and doesn't scroll. `--wide`: 48rem. |
| `.pm-drawer__head` | Title (heading-sm), an optional lede in small secondary text, and the close button at the top right. A rule below. |
| `.pm-drawer__body` | Scrolls on its own; scrolling past its end doesn't move the page. |

## Behavior

- Open it with `showModal()`, or put `data-pm-drawer-open="<id>"` on a button and `shell.js` does. The browser traps focus inside, makes the page inert, closes on Escape and returns focus to the button.
- `shell.js` closes it from its `.pm-modal__close` button and from a click on the dimmed page. A product's own open and close code keeps working alongside.
- It slides in and out in `duration.base`; under reduce motion or Calm motion it appears and disappears without moving.
- Name the dialog with `aria-labelledby` pointing at its title, and give the close button a specific label ("Close the activity log").
