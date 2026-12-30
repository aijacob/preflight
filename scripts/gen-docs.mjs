// Regenerates the rule catalog and the secret rotation table from the rule registry.
// Run: npm run docs   (CI fails if the committed files are out of date: npm run docs:check)
import { writeFileSync, readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { RULES } from '../skills/preflight/scripts/lib/rules/registry.mjs';
import '../skills/preflight/scripts/lib/scan.mjs';
import '../skills/preflight/scripts/lib/probe.mjs';
import { SECRET_PATTERNS } from '../skills/preflight/scripts/lib/rules/secrets.mjs';
import { TOPICS } from '../skills/preflight/scripts/lib/topics.mjs';
import { rulesMarkdown } from '../skills/preflight/scripts/preflight.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const list = [...RULES.values()].sort((a, b) => a.id.localeCompare(b.id));
const rules = rulesMarkdown(list);

const rotation = [
  '# Secret rotation',
  '',
  'Where to revoke or rotate each credential type preflight detects. Rotate first, then remove the value from code and history. Generated from the rule registry; do not edit by hand.',
  '',
  '| Credential | Rule | Default severity | How to rotate |',
  '|---|---|---|---|',
  ...SECRET_PATTERNS.map((p) => `| ${p.name} | \`secrets/${p.id}\` | ${p.severity} | ${p.rotate.replace(/\|/g, '\\|')} |`),
  '',
  'After rotating: update the value in your hosting provider environment settings and in `.env.local`, redeploy, and confirm the old credential no longer works.',
  '',
].join('\n');

const fits = (p, id) => new RegExp(`^${p.replace(/\*/g, '.*')}$`).test(id);
const topics = [
  '# Production topics',
  '',
  'The 111 things a vibe-coded app is rarely told about, and what preflight does about each. `preflight production` shows them for your project. Generated from `lib/topics.mjs`; do not edit by hand.',
  '',
  'Rules look for a problem. "Looks for it" means preflight also searches the code and settings for a sign that it is there. What no scanner can see is a question for you. A topic that your project does not need is marked "Not needed now", with the reason.',
  '',
  ...[...new Set(TOPICS.map((t) => t.area))].flatMap((area) => [
    `## ${area}`, '', '| # | Topic | Rules | Looks for it | Question for you | When it can wait |', '|---|---|---|---|---|---|',
    ...TOPICS.filter((t) => t.area === area).map((t) => {
      const n = list.filter((r) => (t.rules || []).some((p) => fits(p, r.id))).length;
      return `| ${t.n} | ${t.title} | ${n ? `${n}: ${t.rules.map((r) => `\`${r}\``).join(', ')}` : ''} | ${t.seen || t.dep || t.file ? 'Yes' : ''} | ${t.ask || ''} | ${t.when ? t.later : ''} |`;
    }), '',
  ]),
].join('\n');

const outputs = {
  'docs/production-topics.md': topics,
  'skills/preflight/references/production-topics.md': topics,
  'docs/rules.md': rules,
  'skills/preflight/references/rules.md': rules,
  'skills/preflight/references/secret-rotation.md': rotation,
};

const check = process.argv.includes('--check');
let stale = false;
for (const [rel, content] of Object.entries(outputs)) {
  const abs = join(root, rel);
  if (check) {
    if (!existsSync(abs) || readFileSync(abs, 'utf8') !== content) {
      console.error(`${rel} is out of date. Run: npm run docs`);
      stale = true;
    }
  } else {
    writeFileSync(abs, content);
    console.log(`wrote ${rel}`);
  }
}
if (stale) process.exit(1);
