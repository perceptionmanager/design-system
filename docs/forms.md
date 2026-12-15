# Form fields

Text field, number, text area, dropdown, checkbox and radio. All in `dist/components.css`; no JavaScript. Every state is in Storybook under **Components / Forms**.

## Anatomy

A `.pm-field` holds one label, one control, and optional helper and error text. Tie the helper and error text to the control with `aria-describedby`.

```html
<div class="pm-field">
  <label class="pm-field__label" for="salary-min">Salary min ($) <span class="pm-field__optional">(optional)</span></label>
  <input class="pm-input" id="salary-min" type="number" min="0" step="5000" aria-describedby="salary-min-help salary-min-err">
  <p class="pm-field__help" id="salary-min-help">Leave blank to skip the salary check.</p>
  <p class="pm-field__error" id="salary-min-err">Enter a number, like 120000.</p>
</div>
```

- **Errors:** set `aria-invalid="true"` on the control. The border turns red and the field's `.pm-field__error` appears. Write the error as what to do, not what went wrong in the code.
- **Optional fields:** mark the optional ones, not the required ones; most fields in these tools are required.
- **Disabled:** the native `disabled` attribute. Prefer leaving a control enabled and explaining with an error over disabling it without a reason.

## Controls

| Control | Markup |
|---|---|
| Text, number, email, search | `<input class="pm-input" type="…">` |
| Text area | `<textarea class="pm-textarea">` |
| Text area for pasted code | `<textarea class="pm-textarea pm-textarea--code">` (sunken fill, monospace) |
| Dropdown | `<div class="pm-select"><select>…</select></div>` |
| Checkbox | `<label class="pm-choice"><input class="pm-checkbox" type="checkbox"> Label</label>` |
| Radio | `<label class="pm-choice"><input class="pm-radio" type="radio" name="…"> Label</label>` |

The dropdown is a native `<select>` with the design system's chevron, so keyboard use, screen readers and phone pickers work without script.

Group checkboxes and radios in a fieldset, so the question is read with each option:

```html
<fieldset class="pm-fieldset">
  <legend class="pm-field__label">Work arrangement</legend>
  <label class="pm-choice"><input class="pm-radio" type="radio" name="arrangement" value="remote" checked> Remote</label>
  <label class="pm-choice"><input class="pm-radio" type="radio" name="arrangement" value="hybrid"> Hybrid</label>
</fieldset>
```

## Character count

Give the field a `maxlength` and `data-pm-count`, and `shell.js` (v0.17.0) shows how many characters are left under the field, on the right: "42 characters left", with a small ring before it that fills as the field fills. Both are neutral like help text and turn coral (the accent text color) in the last 10%.

```html
<div class="pm-field">
  <label class="pm-field__label" for="desc">Description</label>
  <textarea class="pm-textarea" id="desc" maxlength="400" data-pm-count></textarea>
</div>
```

With help or error text, put it in a `.pm-field__foot` after the control; the count joins that row on the right:

```html
<div class="pm-field">
  <label class="pm-field__label" for="sum">Summary</label>
  <input class="pm-input" id="sum" maxlength="120" data-pm-count aria-describedby="sumHelp">
  <div class="pm-field__foot"><p class="pm-field__help" id="sumHelp">One line, shown on the menu card.</p></div>
</div>
```

- **When it shows:** `data-pm-count` (or `="typing"`) shows it once the field holds text and hides it when the field is emptied; `="near"` only from 80% used; `="always"` all the time.
- **No jumps:** when the foot holds only the count, the row is closed until the count appears, then opens over 300ms while the count fades in, so content below glides down. Under reduce motion and Calm motion it appears at once.
- **Where it goes:** the element named by `data-pm-count-for="<field id>"` (for custom layouts, such as a count placed by hand), else the wrapper's `.pm-field__count`, else a new one in the wrapper's `.pm-field__foot`, else a new `.pm-field__foot` right after the field. The wrapper is `.pm-field` or any element marked `data-pm-field`.
- **Screen readers** hear the count only from 80% used, once the person pauses typing (after a second), not on every key, and when they reach the field (it is added to its `aria-describedby`). The visible count is hidden from them so it isn't read twice.
- **The ring** reads `--pm-count-used` (0–1), which shell.js sets. A page that draws its own count (for a soft limit without `maxlength`) sets it on the `.pm-field__count` itself. It is decorative and hidden in forced colors; the number carries the meaning.
- `maxlength` stops typing at the limit, so the count never goes past it.
- If your script changes the text (a clear button, voice input, a suggestion), dispatch `new Event('pm:count')` on the field so the count follows.

## Sizes and behavior

- Every field is at least 44px tall with a medium radius, like the buttons. Checkbox and radio boxes are 20px; their label makes the target 44px tall.
- Fields use 16px text on phones so iOS does not zoom in on focus. The code text area drops to 14px above 860px.
- The control edge is `color.border.control`, 3:1 or more against every surface in both themes (WCAG 1.4.11). Hover turns it cyan; focus replaces it with the focus ring.
- Windows high-contrast mode redraws the edges and checked states with system colors.

## Date, time, file and range (v0.18.1)

Native controls, styled: the browser keeps its own picker, keyboard and screen-reader support, so there are no custom widgets to maintain.

```html
<input class="pm-input" type="date" id="start">
<input class="pm-input" type="time" id="at">
<input class="pm-input" type="file" id="cv" accept=".pdf,.docx">
<input class="pm-range" type="range" id="fit" min="0" max="100" value="70">
```

- **Theme:** fields (inputs, text areas, selects) carry `color-scheme`, so a date or time picker's icon and popup, a select's options, spin buttons and scrollbars follow the page's theme.
- **Date and time** (also `datetime-local`, `month`, `week`): `.pm-input` as is. The picker icon dims until hover. Show the expected format in help text if people may type it.
- **File:** `.pm-input` on a file input gives the "Choose file" button the system's look (tint, strong border, semibold). Say what files are accepted in help text, and set `accept`.
- **Range:** `.pm-range` on `<input type="range">`: a 6px track filled in the accent color up to the value, a 20px thumb, the focus ring on the thumb and a 44px tall hit area. shell.js keeps the fill current (`--pm-range-fill`), including when a page sets the value and dispatches `input` or `change`. Show the value next to it in text; under forced colors the browser's own slider returns.

