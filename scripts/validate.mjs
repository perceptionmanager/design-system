// Validates tokens/*.tokens.json: DTCG structure, references, tier direction, and WCAG contrast gates.
// Exits non-zero on any failure so it can gate CI and pull requests.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readdirSync, readFileSync } from 'node:fs';
import { loadTokens, loadModes, withMode, refsIn, resolve, contrast, fmt } from './lib.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
let tokens;
let modes;
try { tokens = loadTokens(join(root, 'tokens')); modes = loadModes(join(root, 'tokens')); } catch (e) { console.error(`✗ ${e.message}`); process.exit(1); }

const TYPES = new Set(['color', 'dimension', 'fontFamily', 'fontWeight', 'duration', 'cubicBezier', 'number', 'strokeStyle', 'border', 'transition', 'shadow', 'gradient', 'typography']);
const RANK = { primitives: 0, semantic: 1, components: 2 };

for (const [path, t] of tokens) {
  for (const seg of path.split('.')) if (/[{}.]/.test(seg) || seg.startsWith('$')) errors.push(`${path}: invalid name segment "${seg}"`);
  if (!TYPES.has(t.$type)) errors.push(`${path}: unknown or missing $type "${t.$type}"`);

  for (const r of refsIn(t.$value)) {
    const target = tokens.get(r);
    if (!target) { errors.push(`${path}: unresolved reference {${r}}`); continue; }
    if (RANK[target.tier] > RANK[t.tier]) errors.push(`${path} (${t.tier}) must not reference higher-tier token {${r}} (${target.tier})`);
    if (typeof t.$value === 'string' && target.$type !== t.$type) errors.push(`${path}: alias of {${r}} changes type ${target.$type} → ${t.$type}`);
  }
  if (t.tier === 'primitives' && refsIn(t.$value).length) errors.push(`${path}: primitives hold raw values only`);

  let v;
  try { v = resolve(tokens, t.$value); } catch (e) { errors.push(`${path}: ${e.message}`); continue; }
  if (t.$type === 'color') {
    if (v.colorSpace !== 'srgb' || v.components?.length !== 3 || v.components.some((c) => c < 0 || c > 1)) errors.push(`${path}: color must be sRGB with 3 components in 0–1`);
    if (v.alpha !== undefined && (v.alpha < 0 || v.alpha > 1)) errors.push(`${path}: alpha out of range`);
  }
  if (t.$type === 'dimension' && !['px', 'rem'].includes(v.unit)) errors.push(`${path}: dimension unit must be px or rem`);
  if (t.$type === 'duration' && !['ms', 's'].includes(v.unit)) errors.push(`${path}: duration unit must be ms or s`);
}

// ---- Modes (light): every override must replace an existing semantic token of the same type and may only reference primitives or semantic tokens
for (const [mode, overrides] of modes) {
  for (const [path, t] of overrides) {
    const base = tokens.get(path);
    if (!base) { errors.push(`${mode}: ${path} overrides a token that does not exist`); continue; }
    if (base.tier !== 'semantic') errors.push(`${mode}: ${path} is a ${base.tier} token; modes override semantic tokens only`);
    if (base.$type !== t.$type) errors.push(`${mode}: ${path} changes type ${base.$type} → ${t.$type}`);
    for (const r of refsIn(t.$value)) {
      const target = tokens.get(r);
      if (!target) errors.push(`${mode}: ${path} has unresolved reference {${r}}`);
      else if (RANK[target.tier] > RANK.semantic) errors.push(`${mode}: ${path} must not reference a ${target.tier} token {${r}}`);
    }
  }
}

// ---- WCAG 2.2 contrast gates (opaque colors only), run once per mode
const c = (p) => resolve(tokens, `{${p}}`);
const report = [];
const SURFACES = ['color.surface.page', 'color.surface.raised', 'color.surface.card'];
for (const [modeName, view] of [['dark', tokens], ...[...modes].map(([m, o]) => [m, withMode(tokens, o)])]) {
  const cv = (p) => resolve(view, `{${p}}`);
  const gates = [];
  for (const text of ['color.text.primary', 'color.text.secondary', 'color.text.tertiary', 'color.text.accent', 'color.text.accent-secondary', 'color.text.interactive-hover', 'color.status.success', 'color.status.critical', 'color.status.high', 'color.status.medium', 'color.status.low', 'color.status.error', 'color.status.warning']) {
    for (const s of SURFACES) gates.push([text, s, 4.5, '1.4.3 text']);
  }
  gates.push(['color.text.on-accent', 'color.accent.primary', 4.5, '1.4.3 text']);
  gates.push(['color.text.on-accent', 'color.accent.secondary', 4.5, '1.4.3 text']);
  for (const s of SURFACES) gates.push(['color.focus.ring', s, 3, '1.4.11 non-text']);
  for (const mark of ['color.chart.series-1', 'color.chart.series-2', 'color.chart.reference']) {
    for (const s of SURFACES) gates.push([mark, s, 3, '1.4.11 non-text']);
  }
  // form controls: the edge and the checked state must read against every surface, including the sunken code field
  for (const s of [...SURFACES, 'color.surface.sunken']) {
    gates.push(['field.border', s, 3, '1.4.11 non-text']);
    gates.push(['control.checked-bg', s, 3, '1.4.11 non-text']);
    gates.push(['field.border-invalid', s, 3, '1.4.11 non-text']);
  }
  gates.push(['control.checked-mark', 'control.checked-bg', 3, '1.4.11 non-text']);
  for (const text of ['field.text', 'field.placeholder', 'field.label', 'field.help', 'field.error']) {
    for (const s of ['field.bg', 'field.bg-code', ...SURFACES]) gates.push([text, s, 4.5, '1.4.3 text']);
  }
  for (const [fg, bg, min, sc] of gates) {
    if (!view.has(fg) || !view.has(bg)) { errors.push(`contrast gate references missing token ${fg} / ${bg}`); continue; }
    let ratio;
    try { ratio = contrast(cv(fg), cv(bg)); } catch (e) { errors.push(`contrast gate ${fg} on ${bg} (${modeName}): ${e.message}`); continue; }
    report.push(`${ratio >= min ? "✓" : "✗"} ${ratio.toFixed(2).padStart(6)}:1  [${modeName}] ${fg} on ${bg}  (≥${min}, SC ${sc})`);
    if (ratio < min) errors.push(`contrast ${ratio.toFixed(2)}:1 < ${min}:1 — ${fg} on ${bg} (${modeName})`);
  }
}

// ---- Icons: one drawing per file, on the shared 24px grid, coloured only by the surrounding text colour
for (const f of readdirSync(join(root, 'icons')).filter((x) => x.endsWith('.svg'))) {
  const src = readFileSync(join(root, 'icons', f), 'utf8');
  if (!/^[a-z0-9]+(-[a-z0-9]+)*\.svg$/.test(f)) errors.push(`icons/${f}: name must be lowercase kebab-case`);
  if (!/viewBox="0 0 24 24"/.test(src)) errors.push(`icons/${f}: viewBox must be "0 0 24 24"`);
  if (!/currentColor/.test(src)) errors.push(`icons/${f}: must use currentColor`);
  if (/#[0-9a-fA-F]{3,8}\b|rgb\(|hsl\(/.test(src)) errors.push(`icons/${f}: no fixed colours; use currentColor`);
  if (/<(script|style|image|text)\b/i.test(src)) errors.push(`icons/${f}: contains a disallowed element`);
}

// ---- Text on the brand gradient (primary button). Automated checkers can't evaluate gradients, so sample it here.
if (tokens.has('gradient.brand') && tokens.has('color.text.on-accent')) {
  const stops = tokens.get('gradient.brand').$value.map((st) => ({ pos: st.position, col: resolve(tokens, st.color) }));
  const at = (t) => {
    const hi = stops.findIndex((st) => st.pos >= t);
    const b = stops[Math.max(hi, 1)], a = stops[Math.max(hi, 1) - 1];
    const k = Math.min(1, Math.max(0, (t - a.pos) / (b.pos - a.pos)));
    return { colorSpace: 'srgb', components: a.col.components.map((v, i) => v + (b.col.components[i] - v) * k) };
  };
  let worst = Infinity;
  for (let i = 0; i <= 100; i++) worst = Math.min(worst, contrast(c('color.text.on-accent'), at(i / 100)));
  report.push(`${worst >= 4.5 ? '✓' : '✗'} ${worst.toFixed(2).padStart(6)}:1  color.text.on-accent on gradient.brand, worst of 101 samples  (≥4.5, SC 1.4.3 text)`);
  if (worst < 4.5) errors.push(`contrast ${worst.toFixed(2)}:1 < 4.5:1 — color.text.on-accent somewhere on gradient.brand`);
}

console.log(`${tokens.size} tokens checked (${Object.keys(RANK).map((k) => `${[...tokens.values()].filter((t) => t.tier === k).length} ${k}`).join(', ')})`);
console.log(report.join('\n'));
if (errors.length) { console.error(`\n✗ ${errors.length} problem(s):\n  ` + errors.join('\n  ')); process.exit(1); }
console.log('\n✓ All checks passed');
