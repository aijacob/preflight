// The production topics as text, Markdown and HTML. What needs doing comes first, then the questions only the owner
// can answer. What is fine or not needed is one line each, so nobody reads 111 rows to find three problems.
import { topicSummary, TOPIC_STATUS, FIRST } from '../topics.mjs';

const count = (rows, s) => rows.filter((r) => r.status === s).length;
export const topicLine = (rows) => `${count(rows, 'problem')} to fix · ${count(rows, 'ask')} only you know · ${count(rows, 'in-place') + count(rows, 'answered')} in place · ${count(rows, 'clear')} checked, no problem · ${count(rows, 'later')} not needed now`;

const wrap = (text, width, pad) => {
  const lines = [''];
  for (const w of text.split(' ')) {
    if (lines[lines.length - 1].length + w.length + 1 > width) lines.push('');
    lines[lines.length - 1] += (lines[lines.length - 1] ? ' ' : '') + w;
  }
  return lines.join(`\n${' '.repeat(pad)}`);
};

export function prettyTopics(rows, name, { color = true, all = false } = {}) {
  const c = (code, s) => (color ? `\x1b[${code}m${s}\x1b[0m` : s);
  const dim = (s) => c('2', s);
  const out = ['', ` ${c('1', 'Production topics')}  ${name}`, ` ${dim(topicLine(rows))}`, ''];
  const row = (r, mark, note) => out.push(`  ${mark} ${String(r.n).padStart(3)}  ${r.title.padEnd(27)} ${wrap(note.replace(/`/g, ''), 76, 38)}`);
  const problems = rows.filter((r) => r.status === 'problem');
  const order = { critical: 0, high: 1, medium: 2, low: 3 };
  if (problems.length) {
    out.push(` ${c('1', 'To fix')}`);
    // One problem can touch several topics. It is still one thing to fix.
    const same = new Map();
    for (const r of [...problems].sort((a, b) => order[a.severity] - order[b.severity] || a.n - b.n)) same.set(r.note, [...(same.get(r.note) || []), r]);
    for (const [note, list] of same) {
      const bad = order[list[0].severity] < 2;
      row(list[0], c(bad ? '1;31' : '33', bad ? '✗' : '!'), `${list[0].severity}: ${note}${list.length > 1 ? `. Also: ${list.slice(1).map((r) => r.title).join(', ')}` : ''}`);
    }
    out.push('');
  }
  const asks = rows.filter((r) => r.status === 'ask');
  if (asks.length) {
    // Forty questions at once get no answers. The ones that cost data or money come first.
    const first = all ? asks : FIRST.map((n) => asks.find((r) => r.n === n)).filter(Boolean).slice(0, 7);
    const rest = asks.filter((r) => !first.includes(r));
    out.push(` ${c('1', 'Only you know')}  ${dim(all ? '(the code cannot show it)' : 'answer these first')}`);
    for (const r of first) row(r, c('36', '?'), r.note);
    if (rest.length) out.push(`   ${dim('and later:')} ${wrap(rest.map((r) => r.title).join(', '), 97, 3)}`);
    out.push(`   ${dim(`Save an answer: preflight production . --answer ${(first[0] || asks[0]).n}="..."`)}`);
    out.push('');
  }
  for (const s of ['in-place', 'answered', 'clear', 'later']) {
    const list = rows.filter((r) => r.status === s);
    if (!list.length) continue;
    out.push(` ${c('1', TOPIC_STATUS[s])}  ${dim(`(${list.length})`)}`);
    if (all || s === 'answered') for (const r of list) row(r, s === 'later' ? dim('–') : c('32', '✓'), r.note);
    else out.push(`   ${wrap(list.map((r) => r.title).join(', '), 108, 3)}`);
    out.push('');
  }
  if (!all) out.push(` ${dim('--all shows every question, where each one was seen, and why the others are not needed.')}`, '');
  return out.join('\n');
}

const esc = (s) => String(s ?? '').replace(/\\/g, '\\\\').replace(/\|/g, '\\|').replace(/\s+/g, ' ');

export function markdownTopics(rows, { heading = '## Production topics' } = {}) {
  const out = [heading, '', topicLine(rows), '', '| # | Topic | Status | What was found, or what to ask |', '|---|---|---|---|'];
  for (const r of rows) out.push(`| ${r.n} | ${r.title} | ${TOPIC_STATUS[r.status]}${r.severity ? ` (${r.severity})` : ''} | ${esc(r.note)} |`);
  out.push('');
  return out.join('\n');
}

export function htmlTopics(rows, h) {
  const cls = { problem: 'st-fail', ask: 'st-manual', 'in-place': 'st-pass', answered: 'st-pass', clear: 'st-pass', later: 'st-na' };
  const body = rows.map((r) => `<tr class="${cls[r.status]}"><td class="cn">${r.n}</td><td><span class="ct">${h(r.title)}</span><span class="cg">${h(r.area)}</span></td><td class="cs"><span class="pill">${h(TOPIC_STATUS[r.status])}</span></td><td class="cd">${h(r.note).replace(/`([^`]+)`/g, '<code>$1</code>')}</td></tr>`).join('');
  return `<section class="checklist"><h2>Production topics<span class="count">${h(topicLine(rows))}</span></h2><table><tbody>${body}</tbody></table></section>`;
}

export { topicSummary };
