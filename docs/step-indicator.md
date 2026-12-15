# Step indicator

Where a person is in a short flow of two to five steps, each often done by a different role. Added in v0.17.0, moved from the Meal description prototype.

```html
<ol class="pm-step-indicator" aria-label="Review steps">
  <li><button type="button" class="pm-step-indicator__item" aria-current="step" data-done="true">
    <span class="pm-step-indicator__num" aria-hidden="true">1</span>
    <span><span class="pm-step-indicator__name">Review descriptions<span class="pm-visually-hidden">, done</span></span>
    <span class="pm-step-indicator__sub">Menu reviewer</span></span>
  </button></li>
  …
</ol>
```

| State | How |
| --- | --- |
| Current | `aria-current="step"`: accent border and tint, primary text. |
| Done | `data-done="true"` fills the number in the primary accent; add a visually hidden ", done" after the name so screen readers hear it too. |
| Not reachable yet | `disabled` on the button: 55% opacity, not clickable. |
| Not clickable at all | Use a `<span class="pm-step-indicator__item">` instead of a button. |

- Side by side, as many columns as steps; stacked below 641px.
- Every item is at least 44px tall.
- In forced colors the current step has a 2px Highlight border and a done number is filled with the system text color.
