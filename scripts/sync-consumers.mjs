// Updates one product to a design-system release, in a checked-out copy of the product.
//   node scripts/sync-consumers.mjs --repo perceptionmanager/role-analyzer --dir ../role-analyzer --version v0.12.0 [--dist dist] [--commit abc1234] [--dry-run]
// Reads the product's entry in consumers.json. Prints what changed; changes nothing with --dry-run.
// The workflow (.github/workflows/sync-consumers.yml) handles branches, commits and the pull request.
import { readFileSync, writeFileSync, readdirSync, statSync, copyFileSync, existsSync } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const args = Object.fromEntries(process.argv.slice(2).reduce((acc, a, i, all) => {
  if (a.startsWith('--')) acc.push([a.slice(2), all[i + 1] && !all[i + 1].startsWith('--') ? all[i + 1] : true]);
  return acc;
}, []));
const here = dirname(fileURLToPath(import.meta.url));
const { consumers } = JSON.parse(readFileSync(join(here, '..', 'consumers.json'), 'utf8'));
const entry = consumers.find((c) => c.repo === args.repo);
if (!entry) throw new Error(`${args.repo} is not in consumers.json`);
const dir = args.dir, version = args.version, dry = !!args['dry-run'];
if (!dir || !version) throw new Error('--dir and --version are required');
const dist = args.dist || join(here, '..', 'dist');
const changed = [];

if (entry.kind === 'cdn') {
  // design-system@<commit or tag>/dist/  ->  design-system@<version>/dist/   (jsDelivr links, any file type that holds them)
  const re = /(perceptionmanager\/design-system@)[A-Za-z0-9._-]+(\/dist\/)/g;
  const skip = new Set(['.git', 'node_modules', 'data', '.next', 'dist']);
  const types = new Set(['.html', '.htm', '.js', '.mjs', '.jsx', '.ts', '.tsx', '.css', '.json', '.md']);
  const walk = (d) => {
    for (const name of readdirSync(d)) {
      if (skip.has(name)) continue;
      const p = join(d, name), st = statSync(p);
      if (st.isDirectory()) walk(p);
      else if (types.has(extname(name)) && st.size < 2_000_000) {
        const text = readFileSync(p, 'utf8');
        const next = text.replace(re, `$1${version}$2`);
        if (next !== text) { changed.push(p.slice(dir.length + 1)); if (!dry) writeFileSync(p, next); }
      }
    }
  };
  walk(dir);
  if (entry.bump && changed.length) {
    // raise the number in e.g. const VERSION = 'v3' so an offline cache refreshes
    const f = join(dir, entry.bump.file), text = readFileSync(f, 'utf8'), re2 = new RegExp(entry.bump.pattern);
    const m = text.match(re2);
    if (!m) throw new Error(`bump pattern not found in ${entry.bump.file}`);
    const next = text.replace(m[0], m[0].replace(m[1], String(Number(m[1]) + 1)));
    if (!changed.includes(entry.bump.file)) changed.push(entry.bump.file);
    if (!dry) writeFileSync(f, next);
  }
} else if (entry.kind === 'vendor') {
  for (const [from, to] of Object.entries(entry.copy)) {
    const src = join(dist, from), dst = join(dir, to);
    if (!existsSync(src)) throw new Error(`missing ${src}`);
    if (!existsSync(dst) || !readFileSync(dst).equals(readFileSync(src))) { changed.push(to); if (!dry) copyFileSync(src, dst); }
  }
  if (entry.versionFile) {
    const text = `design-system ${version} (${new Date().toISOString().slice(0, 10)})${args.commit ? `, commit ${args.commit}` : ''}\n` +
      `Files: ${Object.keys(entry.copy).join(', ')} copied from the design-system dist/ folder by the design system's sync-consumers workflow.\n` +
      `To update by hand: copy those files from a release's dist/ into vendor/, run npm run build, and read the CHANGELOG for breaking changes.\n`;
    changed.push(entry.versionFile); if (!dry) writeFileSync(join(dir, entry.versionFile), text);
  }
  if (entry.after && !dry && changed.length) execSync(entry.after, { cwd: dir, stdio: 'inherit' });
}
console.log(`${entry.repo}: ${changed.length ? changed.length + ' file(s) ' + (dry ? 'would change' : 'changed') : 'already up to date'}`);
for (const f of changed) console.log('  ' + f);
