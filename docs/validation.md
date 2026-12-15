# Validation

What an entry still needs before it can go ahead: live feedback against a set of rules, under the field or form it checks. From the Meal prototype's "Fix before approving". Added in v0.18.0.

```html
<ul class="pm-validation" id="descChecks" aria-label="Fix before approving">
  <li>15 to 45 words. 3 words</li>
</ul>
```

- **Default: failing rules only.** Each rule that still fails is listed behind a warning bar; passing rules drop out, and the list is hidden when all pass. Use it where the rules are many or obvious once met.
- **Checklist:** `.pm-validation--checklist` lists every rule with a mark: `data-state="met"` (✓, success) or `"unmet"` (!, warning). Add visually hidden ", done" or ", not done yet" text to each item so screen readers hear the state. Use it where the person benefits from seeing what's already right (password rules, a submission checklist).
- `.pm-validation__detail` adds a secondary line under a rule.
- Tie the list to the field with `aria-describedby` and update it as the person types or leaves the field. Don't make it a live region: it would talk over typing. Field-level errors after submitting stay `.pm-field__error` with `aria-invalid`.
- Forced colors: bars and marks are drawn in the text color.
