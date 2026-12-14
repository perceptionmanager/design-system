# Page shell

The shell is everything a page shares around its own content: skip link, site header, mobile menu, footer and backdrop. It is the same on the portfolio and every Lab tool, so a change made here reaches all of them.

## Files

| File | What it does |
|---|---|
| `dist/shell.css` | Layout and look of the shell. Load after `tokens.css` and `components.css`. |
| `dist/shell.js` | Menu, theme switch, reading-progress bar, glows (placed once), line pattern, magnetic buttons, copy-on-mailto. |
| `dist/icons.svg` | Icon sprite (sun, moon, LinkedIn, mail…). |
| `dist/logos.svg` | Tool logos for the footer (Figma, Claude, GitHub, Vercel, human). |

SVG `<use>` only reads sprites from the page's own origin, so copy `icons.svg` and `logos.svg` into the product and point `<use href>` at the copies. The CSS and JS can load from the CDN:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/perceptionmanager/design-system@v0.6.0/dist/tokens.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/perceptionmanager/design-system@v0.6.0/dist/components.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/perceptionmanager/design-system@v0.6.0/dist/shell.css">
<script src="https://cdn.jsdelivr.net/gh/perceptionmanager/design-system@v0.6.0/dist/shell.js" defer></script>
```

In a bundled app (Next.js), import the CSS from the package before any app CSS, so the layer order `tokens, base, components, product` is declared first, and serve `shell.js` from the app's public folder.

## Theme boot script

Put this in `<head>`, before any stylesheet, so the page never flashes the wrong theme or display options. It uses the saved choice, then the visitor's system setting. The theme switch in the header saves the choice under the same key, so it carries across the portfolio and the tools that share a domain. It also applies the saved display options (`pm-a11y`, see `docs/a11y-panel.md`) and skips the title build when motion should stay still.

```html
<script>(function(){var d=document.documentElement,t,a=null;try{t=localStorage.getItem('pm-theme');a=localStorage.getItem('pm-a11y')}catch(e){}var m=window.matchMedia;if(t!=='light'&&t!=='dark'){t=(m&&m('(prefers-color-scheme: light)').matches)?'light':'dark'}d.setAttribute('data-theme',t);if(a===null&&m&&m('(prefers-contrast: more)').matches)a='contrast';if(a&&a!=='none')d.setAttribute('data-pm-a11y',a);if(!((m&&m('(prefers-reduced-motion: reduce)').matches)||/(^| )calm( |$)/.test(a||''))){d.classList.add('pm-title-pending')}})();</script>
```

## Markup

Replace `ICONS` with the product's copy of the icon sprite, and `SITE` with the portfolio's address (`https://perceptionmanager.com/` on a tool; nothing on the portfolio itself). Mark the current page with `aria-current="page"` in both navs; the Lab tools mark Lab.

```html
<body>
<a class="pm-skip-link" href="#main">Skip to content</a>
<div class="pm-page">

  <!-- backdrop (optional) -->
  <div class="pm-backdrop__grain"></div>
  <div class="pm-backdrop__aura"></div>
  <div data-blob-group data-blob-role="coral" data-tx-range="90" data-ty-range="85" data-scale-min="0.55" data-scale-max="1.75" data-blur-min="30" data-blur-max="130" data-op-min="0.14" data-op-max="0.62" data-dur-min="4" data-dur-max="8">
    <div class="pm-backdrop__clear" data-blob-target style="width:480px;height:480px;top:-180px;left:-170px"></div>
    <div class="pm-backdrop__blob pm-backdrop__blob--coral" data-blob-target style="width:320px;height:320px;top:-100px;left:-90px"></div>
  </div>
  <div class="pm-backdrop__group--desktop" data-blob-group data-blob-role="cyan" data-tx-range="90" data-ty-range="85" data-scale-min="0.55" data-scale-max="1.7" data-blur-min="30" data-blur-max="130" data-op-min="0.14" data-op-max="0.6" data-dur-min="4.5" data-dur-max="8.5">
    <div class="pm-backdrop__clear" data-blob-target style="width:630px;height:630px;top:35px;right:-265px"></div>
    <div class="pm-backdrop__blob pm-backdrop__blob--cyan" data-blob-target style="width:420px;height:420px;top:140px;right:-160px"></div>
  </div>

  <header class="pm-site-header">
    <div class="pm-site-header__inner">
      <div class="pm-site-header__brand">
        <a class="pm-site-header__name" href="SITE">Alex Grinyayev</a>
        <a class="pm-site-header__cred" href="https://www.nngroup.com/ux-certification/people/" target="_blank" rel="noopener">
          <img class="pm-site-header__badge" src="nng-ux-certified-badge.webp" alt="NN/g UX Certified" width="56" height="53" draggable="false">
          <span class="pm-site-header__badge-label"><span class="pm-site-header__badge-prefix">NNg Certified - </span>ID 1064178</span>
        </a>
      </div>
      <nav class="pm-site-nav" aria-label="Main">
        <a class="pm-site-nav__link" href="SITE">Home</a>
        <a class="pm-site-nav__link" href="SITEcase-studies.html">Case Studies</a>
        <a class="pm-site-nav__link" href="SITElab.html" aria-current="page">Lab</a>
        <a class="pm-site-nav__link" href="SITEabout.html">About Me</a>
        <a class="pm-btn pm-btn--ghost pm-site-nav__cta" data-magnetic href="https://www.linkedin.com/in/userexperiences/" target="_blank" rel="noopener"><svg class="pm-icon" aria-hidden="true" focusable="false"><use href="ICONS#pm-icon-linkedin"/></svg>Let's connect</a>
      </nav>
      <button class="pm-btn pm-btn--ghost pm-btn--icon-only pm-theme-toggle" type="button" aria-label="Switch to light theme" data-theme-toggle><svg class="pm-icon pm-theme-toggle__sun" aria-hidden="true" focusable="false"><use href="ICONS#pm-icon-sun"/></svg><svg class="pm-icon pm-theme-toggle__moon" aria-hidden="true" focusable="false"><use href="ICONS#pm-icon-moon"/></svg></button>
      <button class="pm-menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="siteMenu" data-menu-open><span class="pm-menu-btn__bar"></span><span class="pm-menu-btn__bar"></span><span class="pm-menu-btn__bar"></span></button>
    </div>
    <div class="pm-site-header__rule"></div>
    <div class="pm-site-header__progress" data-scroll-progress></div>
  </header>

  <div class="pm-site-menu" id="siteMenu" data-menu>
    <div class="pm-site-menu__bar">
      <button class="pm-menu-btn pm-menu-btn--close" type="button" aria-label="Close menu" data-menu-close>✕</button>
    </div>
    <nav class="pm-site-menu__nav" aria-label="Mobile menu">
      <a href="SITE">Home</a>
      <a href="SITEcase-studies.html">Case Studies</a>
      <a href="SITElab.html" aria-current="page">Lab</a>
      <a href="SITEabout.html">About Me</a>
      <a class="pm-site-menu__cta" href="https://www.linkedin.com/in/userexperiences/" target="_blank" rel="noopener"><svg class="pm-icon" aria-hidden="true" focusable="false"><use href="ICONS#pm-icon-linkedin"/></svg>Let's connect</a>
    </nav>
  </div>

  <main id="main" tabindex="-1">
    <!-- page content -->
  </main>

  <footer class="pm-site-footer" data-pm-footer></footer>
</div>
</body>
```

**Footer:** every product shows the same standard footer, written once in `shell.js`: the copyright with the current year, and "Built with Figma and Claude, source on GitHub, deployed on Vercel. Validated by human." with the tool logos. Put an empty `<footer class="pm-site-footer" data-pm-footer></footer>` on the page and `shell.js` fills it; the logos are inlined, so the footer needs no sprite copy. To change the footer, change `initFooter` in `components/shell.js` and every product picks it up with its next design system update.

A product that relies on another service can add it with `data-pm-footer-tools`: `<footer class="pm-site-footer" data-pm-footer data-pm-footer-tools="google-cloud"></footer>` reads "Built with Figma, Claude and Google Cloud, …". `google-cloud` is the only extra tool so far; add others in `initFooter` and their logo to `logos/logos.svg`.

## Compact header (Lab tools)

The Lab tools show only the name, the credential, a "Let's connect" button and the theme switch: no nav or menu, and so no mobile menu markup. The name is plain text. The button stays on phones and turns icon-only below 600px; its label stays available to screen readers.

```html
<header class="pm-site-header">
  <div class="pm-site-header__inner">
    <div class="pm-site-header__brand">
      <span class="pm-site-header__name">Alex Grinyayev</span>
      <a class="pm-site-header__cred" href="https://www.nngroup.com/ux-certification/people/" target="_blank" rel="noopener">…badge and label as above…</a>
    </div>
    <a class="pm-btn pm-btn--ghost pm-site-header__cta" data-magnetic href="mailto:perceptionmanager@gmail.com"><svg class="pm-icon" aria-hidden="true" focusable="false"><use href="ICONS#pm-icon-mail"/></svg><span class="pm-site-header__cta-label">Let's connect</span></a>
    <button class="pm-btn pm-btn--ghost pm-btn--icon-only pm-theme-toggle" type="button" aria-label="Switch to light theme" data-theme-toggle>…sun and moon icons as above…</button>
  </div>
  <div class="pm-site-header__rule"></div>
  <div class="pm-site-header__progress" data-scroll-progress></div>
</header>
```

Keep the theme boot script in `<head>`, as on every page.

## Type motion

- **Titles:** every `h1` inside `.pm-page` is built word by word, left to right: each word is outlined and its text line traced in grayscale dots and lines, then the real word fades in (about 2 seconds for a seven-word title; long titles are squeezed so the last word starts within 1.3s). The boot script above adds `pm-title-pending` to `<html>`, which hides the title until the build starts (and shows it after 3s if `shell.js` never runs). A title already split into `.pm-split-word` spans is used as it is; plain text is split into `.pm-title-word` spans. `<h1 data-title-build="manual">` leaves the start to the page: call `pmShell.buildTitle(h1, options)`, which returns `{ finished, cancel() }`; `data-title-build="off"` skips it. Any click, key or focus finishes it at once.
- **Section titles:** with `<body data-serif-reveal>`, each visible `h2` in `<main>` switches from the sans face to the serif face, letter by letter, as it scrolls into view, with a small random dotted mark at each end. Titles that arrive together play in page order. Screen readers get the title from `aria-label`.
- **Figures:** the values in every `.pm-stat-bar` pop in when the bar scrolls into view, each a beat after the one before. A page that fills its numbers in later (from data) marks the bar `data-num-pop="manual"` and calls `pmShell.numPop(bar, '.pm-stat__value')` once they are in. `pmShell.numPop(container, selector)` works for any other row of figures (the portfolio's case-study stat strips use it).
- **Glow-tinted numbers:** add `data-color-slots` to `<body>` and `data-color-slot="stat0"`…`"stat2"` to the stat values and `"step0"`…`"step3"` to the step numbers. Their color is set from where the glows were placed (coral to cyan on desktop, coral to text color by depth on phones), once on load and again on resize. The glow groups need `data-blob-role="coral"` and `"cyan"`. The anchors fit the Lab page layout (four steps); `data-color-slots="three-steps"` fits a page with three steps (`step0`…`step2`). For another layout call `pmShell.colorSlots({ desktop: {…}, mobile: {…} })` from a page script instead.

All of it is off with reduced motion, apart from the color, which changes slowly and does not move anything.

## Behavior notes

- **Menu:** the button opens the full-screen menu below 861px. The open menu is a modal dialog (`role="dialog"`, `aria-modal="true"`, added by `shell.js`): focus moves to the Close button, Tab stays inside the menu, and the rest of the page is `inert` until it closes. Escape or the Close button closes it and returns focus to the menu button; any link closes it too.
- **Theme switch:** flips `data-theme` on `<html>` and saves it as `pm-theme`. A change of the system setting wins over a saved choice.
- **Display options:** a button before the theme switch opens a panel with Higher contrast, Calm motion, Color-blind-safe charts and Larger text and focus. See `docs/a11y-panel.md`. On phones, in a header with a menu, the theme switch and display options move to the bottom of the menu and the header keeps only the name and the menu button.
- **Scroll stops below the header:** `html` gets `scroll-padding-top` of the header height plus `--pm-sticky-extra` plus 16px, so keyboard focus, in-page links and find-in-page never land under the fixed header (WCAG 2.4.11). A product with more sticky bars sets `--pm-sticky-extra` on `<html>`.
- **Backdrop:** the glows are placed once per page load (a random offset, size and strength inside each group's `data-*` ranges) and do not move. The line pattern is fine horizontal lines, one every 3px, each a random run of dots and dashes, shown only inside each glow and the aura: one still element per glow (`.pm-backdrop__lines`, `--coral` / `--cyan` / `--aura`), masked by a dot-and-dash tile drawn once per load. Nothing is redrawn while the page is open. Everything is decorative and `aria-hidden` by being empty. Set `<body data-backdrop-lines="off">` to keep the glows without the lines. `data-dur-min` / `data-dur-max` on a glow group are no longer read.
- **Scattered glows:** on a long page, quieter glows are added below the first window, one every 0.7 to 1.1 window heights on alternating sides, each with its line pattern. They fade in slowly the first time they come into view, scroll at 0.35, and skip stretches that already have a glow. Turn them off for a page with `<body data-scatter-glows="off">`.
- **Scroll depth:** every glow group and the aura scroll slower than the page (aura 0.5; glow groups 0.7, 0.6, 0.8, 0.65, 0.75, 0.6 in page order), and each glow's line pattern moves with it. A glow further down a long page starts moving when it scrolls into view. Set a speed with `data-parallax` on a group, the aura or another decorative element (`0` keeps it still, `1` stays put on screen), or turn it off for a page with `<body data-parallax="off">`. Keep it off page content, since blocks at different speeds close up on each other. Runs on the compositor (a scroll-driven CSS animation) where the browser supports it, with a light script fallback elsewhere; off with reduced motion.
- **Reduced motion:** the glows sit at the middle of their ranges; the noise flicker, the aura spin, the nav underline animation and the magnetic buttons stop.
