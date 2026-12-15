# In-page navigation

A row of links to a long page's sections. It sits in the page under the opening and sticks under the site header once the reader scrolls past it. Added in v0.16.0; it is the portfolio's case study section bar, moved into the design system.

## Markup only

```html
<nav class="pm-in-page-nav" data-pm-in-page-nav="main h2"></nav>
```

`shell.js` fills it with a link to every heading that matches the selector and comes after the nav. It needs at least two; with fewer the nav is hidden.

- `data-nav="Short label"` on a heading gives its link a shorter label (the full heading stays in the link's title).
- `data-nav-skip` on a heading leaves it out (a closing call to action, for example).
- A heading without an id gets one made from its text (`sec-key-learning`).

Markup added after the page loads (client-rendered pages) can call `pmShell.initInPageNav()` once it is in place.

## From a script

```js
const ipn = pmShell.inPageNav({
  headings: [...document.querySelectorAll('main h2')],   // required, two or more
  before: firstSection,                                   // where to put the nav (or nav: an empty <nav class="pm-in-page-nav">)
  label: 'On this page',                                  // the nav's aria-label (default)
  listClass: 'pm-wrap',                                   // extra class on the list, to align it with the content column
  onStuck: (stuck) => { /* the bar stuck or came loose */ },
});
ipn.update();   // after layout changes the page's own code makes
```

The portfolio uses this form: it places the bar after the hero or the "Results at a glance" block, leaves out the closing heading, and shows the case study's name in its previous/next bar while the section bar is stuck.

## Behavior

- **Current section:** as the page scrolls, the link of the section whose heading has passed under the bar gets `aria-current="location"`, and an underline slides to it. The row scrolls sideways to keep it in view.
- **Clicking a link** glides to the section in a steady time (shorter and capped under the system's reduce-motion setting or Calm motion; a wheel, touch or key press stops it). It stops below the header and every sticky bar, then moves focus to the heading and updates the address.
- **Stop position:** `shell.css` pads every scroll stop on `<html>` by the header, `--pm-sticky-extra` (other sticky bars a product adds), `--pm-in-page-nav-h` (this bar's height, which `shell.js` sets while it sticks) and 16px. A heading's own `scroll-margin-top` adds to that.
- **Another sticky bar above it:** set `--pm-in-page-nav-above` to that bar's height, and add it to `--pm-sticky-extra`.
- **Once stuck** (`.is-stuck`): the top line goes (the bar above draws it), with a soft cyan glow and a fade below the bar.
- **Larger text:** the bar scrolls with the page instead of sticking, and adds nothing to the scroll stops.
- **Forced colors:** the underline uses Highlight and the current link is underlined.

## Accessibility

- A `<nav>` named "On this page" (change it with `label`), with a list of links.
- `aria-current="location"` on the current link.
- Focus moves to the heading after a jump, so the next Tab continues from the section.
- Each link's focus ring sits inside the bar, so it is not clipped by the row's sideways scroll.
