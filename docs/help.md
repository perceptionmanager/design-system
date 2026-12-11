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

Placement: the card opens below the wrapper, lined up with its start. `.pm-help--center` and `.pm-help--end` line it up differently, and `.pm-help--above` opens it upward. When a card would run past the window, `shell.js` moves it back inside and flips it above if there is no room below.

## Behavior (shell.js)

- Opens on hover or keyboard focus of the button, and stays open while the pointer is on the card.
- A click or tap pins it open; a second click, Escape or a click anywhere else closes it. Escape returns focus to the button.
- Works for helps added after the page loads.

## Rules

- **Question-mark cursor, always.** `.pm-help__btn` sets `cursor: help`, and so does any button whose icon is `#pm-icon-info`. Never set another cursor on a help button.
- **The card keeps its own look.** It resets text wrapping, alignment, case, spacing and weight, so it reads the same inside a no-wrap label, a caps heading or a centered caption.
- **Opens from the icon only**, not from the whole block.
- **Plain language, a few sentences.** Facts only, the same ones the page can defend.
