// Validates tokens/*.tokens.json: DTCG structure, references, tier direction, and WCAG contrast gates.
// Exits non-zero on any failure so it can gate CI and pull requests.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readdirSync, readFileSync } from 'node:fs';
import { loadTokens, loadModes, withMode, modeView, refsIn, resolve, contrast, fmt } from './lib.mjs';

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

// A display option's dark-theme mode has the same specificity as the light theme and comes after it in tokens.css, so in
// the light theme it would win. Its light-theme twin must therefore override every path it sets.
for (const [name, def] of modes.defs) {
  if (def.bases.length || name === 'light' || !modes.has(`light-${name}`)) continue;
  for (const path of modes.get(name).keys()) if (!modes.get(`light-${name}`).has(path)) errors.push(`light-${name}.tokens.json must also set ${path} (set by ${name}.tokens.json), or the dark value leaks into the light theme`);
}

// ---- WCAG 2.2 contrast gates (opaque colors only), run once per mode
const c = (p) => resolve(tokens, `{${p}}`);
const report = [];
const SURFACES = ['color.surface.page', 'color.surface.raised', 'color.surface.card'];
for (const [modeName, view] of [['dark', tokens], ...[...modes.keys()].map((m) => [m, modeView(tokens, modes, m)])]) {
  const cv = (p) => resolve(view, `{${p}}`);
  const gates = [];
  for (const text of ['color.text.primary', 'color.text.secondary', 'color.text.tertiary', 'color.text.accent', 'color.text.accent-secondary', 'color.text.interactive-hover', 'color.status.success', 'color.status.critical', 'color.status.high', 'color.status.medium', 'color.status.low', 'color.status.error', 'color.status.warning']) {
    for (const s of SURFACES) gates.push([text, s, 4.5, '1.4.3 text']);
  }
  gates.push(['color.text.on-accent', 'color.accent.primary', 4.5, '1.4.3 text']);
  gates.push(['color.text.on-accent', 'color.accent.secondary', 4.5, '1.4.3 text']);
  for (const s of SURFACES) gates.push(['color.focus.ring', s, 3, '1.4.11 non-text']);
  // display option "Higher contrast": every text color reaches 7:1 (WCAG AAA 1.4.6) on every surface
  if (modeName.endsWith('contrast')) {
    for (const text of ['color.text.primary', 'color.text.secondary', 'color.text.tertiary', 'color.text.accent', 'color.text.accent-secondary']) {
      for (const s of SURFACES) gates.push([text, s, 7, '1.4.6 text, higher contrast']);
    }
  }
  for (const mark of ['color.chart.series-1', 'color.chart.series-2', 'color.chart.reference', 'color.chart.good', 'color.chart.watch', 'color.chart.bad']) {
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

// ---- Color-blind separation for the display option "Color-blind-safe charts". The pairs that carry meaning by color
// alone must stay apart under the three common color-vision deficiencies (Machado et al. 2009, severity 1) and in
// grayscale. watch vs bad is not checked: those two also carry patterns in that mode (docs/charts.md).
{
  const CVD = {
    deuteranopia: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]],
    protanopia: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
    tritanopia: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.3039]],
  };
  const lin = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const lab = (l) => { // linear sRGB -> CIELAB (D65)
    const M = [[0.4124, 0.3576, 0.1805], [0.2126, 0.7152, 0.0722], [0.0193, 0.1192, 0.9505]], W = [0.95047, 1, 1.08883];
    const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
    const [x, y, z] = M.map((r, i) => f(Math.max(0, r[0] * l[0] + r[1] * l[1] + r[2] * l[2]) / W[i]));
    return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
  };
  const dE = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  const PAIRS = [['color.chart.series-1', 'color.chart.series-2', 20, 15], ['color.chart.good', 'color.chart.bad', 20, 0], ['color.chart.good', 'color.chart.watch', 20, 0]];
  for (const mode of ['charts', 'light-charts']) {
    if (!modes.has(mode)) continue;
    const view = modeView(tokens, modes, mode);
    for (const [a, b, minDE, minDL] of PAIRS) {
      const la = resolve(view, `{${a}}`).components.map(lin), lb = resolve(view, `{${b}}`).components.map(lin);
      const worst = Object.entries(CVD).map(([k, M]) => [k, dE(lab(M.map((r) => r[0] * la[0] + r[1] * la[1] + r[2] * la[2])), lab(M.map((r) => r[0] * lb[0] + r[1] * lb[1] + r[2] * lb[2])))]).sort((x, y) => x[1] - y[1])[0];
      const dL = Math.abs(lab(la)[0] - lab(lb)[0]);
      const ok = worst[1] >= minDE && dL >= minDL;
      report.push(`${ok ? '✓' : '✗'} ΔE ${worst[1].toFixed(0).padStart(3)} (${worst[0]}), ΔL ${dL.toFixed(0).padStart(2)}  [${mode}] ${a} vs ${b}  (ΔE ≥${minDE}${minDL ? `, ΔL ≥${minDL}` : ''}, color-blind separation)`);
      if (!ok) errors.push(`color-blind separation too small — ${a} vs ${b} (${mode}): ΔE ${worst[1].toFixed(0)} under ${worst[0]}, ΔL ${dL.toFixed(0)}`);
    }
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
