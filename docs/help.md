# Contextual help

An info icon that opens a short, plain-language card. Use it wherever a label, chart block or score needs a sentence of explanation. Every product uses this component; do not build a local version or restyle it.

```html
<span class="pm-help">
  <button class="pm-help__btn" type="button" aria-expanded="false" aria-controls="help-target" aria-label="About the 80% target">
    <svg class="pm-icon" aria-hidden="true" focusable="false"><use href="icons.svg#pm-icon-info"/></svg>
  </button>
  <div class="pm-help__card" id="help-target" role="tooltip">
    <p class="pm-help__title">Delivery predictability target</p>
    <p>How much of the committed work gets delivered. The target was 80%.</p>
  </div>
</span>
```

## Parts

| Class | What it is |
|---|---|
| `.pm-help` | The wrapper. The card is placed against it. Any element works, including a bigger block that holds the button somewhere inside (a chart column, a flow step); the card must be its direct child. |
| `.pm-help__btn` | The icon button: 24px circle, secondary text color, tint on hover, focus ring, **question-mark cursor**. Needs an `aria-label`. |
| `.pm-help__card` | The card: card surface, strong border, large radius, elevation 2, at most 400px wide and never wider than the window. |
| `.pm-help__title` | Optional first line, small and secondary. |
| `.pm-help__list` | Optional list. A `<span>` inside an item becomes its secondary line. |
| `.pm-help__foot` | Optional note under a rule. |

Placement follows the rules below; the variants change the alignment only.

## Placement rules

Every card in every product is placed the same way. Product CSS never sets `top`, `left`, `right`, `bottom` or `transform` on a card.

1. **Next to its icon.** The card opens below the info icon, 8px away (`space.2`), with its start edge lined up with the icon's start edge. This holds wherever the icon sits inside the wrapper: at the end of a long label, in the corner of a chart column, inside a flow step. `shell.js` measures the icon each time the card opens.
2. **Never covers its icon** or the text the icon explains. It opens below, or above when rule 4 applies, never on top.
3. **Stays inside the window.** When the card would run past an edge, it moves sideways to keep 16px from that edge, and only as far as needed.
4. **Flips above when there is no room below,** and only if there is room above. It then opens 8px above the icon.
5. **One at a time.** Opening a card closes any other.
6. **Variants change the alignment, still against the icon:** `.pm-help--center` centers the card on the icon (icons above a centered column or chart bar), `.pm-help--end` lines up the card's end edge with the icon's end edge (icons near the right edge of a layout), and `.pm-help--above` opens it upward first.
7. **Without the script** (shell.js not loaded), the card falls back to the wrapper's edges. Pages load shell.js, so this is a safety net, not a layout to design for.

## Behavior (shell.js)

- Opens on hover or keyboard focus of the button, and stays open while the pointer is on the card.
- A click or tap pins it open; a second click, Escape or a click anywhere else closes it. Escape returns focus to the button.
- Gives the button `aria-describedby` pointing at the card (adding an id if the card has none), so a screen reader reads the card's text with the button. The card shows on focus, so it has to be announced too.
- Works for helps added after the page loads.

## Rules

- **Question-mark cursor, always.** `.pm-help__btn` sets `cursor: help`, and so does any button whose icon is `#pm-icon-info`. Never set another cursor on a help button.
- **The card keeps its own look.** It resets text wrapping, alignment, case, spacing and weight, so it reads the same inside a no-wrap label, a caps heading or a centered caption.
- **Opens from the icon only**, not from the whole block.
- **Plain language, a few sentences.** Facts only, the same ones the page can defend.
