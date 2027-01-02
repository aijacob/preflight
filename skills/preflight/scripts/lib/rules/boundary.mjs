// Trust boundaries nobody checked: where a saved secret is sent, who reaches a new server first, who wrote an email.
// From an outside audit of a production support desk. The patterns are in boundary-checks.mjs.
import { defineRules, finding } from './registry.mjs';
import { view } from '../context.mjs';
import { boundaryChecks, endedImages, CHECKS_SENDER, KEY_ENDS_LATER } from './boundary-checks.mjs';

defineRules([
  { id: 'web/secret-follows-address', category: 'web', severity: 'medium', confidence: 'medium', title: 'Saved secret kept when the address it is sent to changes', why: 'The settings form shows a mask instead of the secret, and saving the mask keeps the stored value. The server address in the same form can change at the same time, so anyone who can edit the settings points it at their own server and receives the API key, mail password or client secret they were never shown.', fix: 'When the host, URL or issuer differs from the saved one, ask for the secret again and refuse the mask. Compare scheme, host and port before restoring the stored value, in test-connection endpoints too.', cwe: 'CWE-522' },
  { id: 'auth/open-first-setup', category: 'auth', severity: 'high', confidence: 'medium', title: 'First visitor to a new server becomes the administrator', why: 'While there are no users, the setup or sign-up handler creates an administrator for whoever asks. A new server on a public address is found by scanners within minutes, so a stranger can claim it before its owner does. The same happens again if the users table is ever empty.', fix: 'Require a one-time setup code that only the person at the server can read: print it in the server log or take it from an environment variable, compare it in constant time and throw it away after use. Creating the first administrator from the command line works too.', cwe: 'CWE-306' },
  { id: 'auth/two-factor-replaced-early', category: 'auth', severity: 'medium', confidence: 'medium', title: 'Starting two-step setup switches the current one off', why: 'The handler that begins setup stores a new secret over the one in use and marks two-step verification as off. Someone with a stolen session only has to open the setup page to remove the second step, and a person who stops halfway loses their protection without noticing.', fix: 'Keep the new secret apart (`totp_pending_secret`) and swap it in only after a code made with it is accepted. Ask for the password, and a current code when two-step verification is on, before setup, disabling or new recovery codes.', cwe: 'CWE-308' },
  { id: 'auth/private-peer-is-proxy', category: 'auth', severity: 'medium', confidence: 'medium', title: 'Every private address is trusted as the proxy', why: 'X-Forwarded-For is believed whenever the connection comes from a private or loopback address. Another container, a colleague on the same network or a published Docker port (where every visitor seems to come from the bridge address) can then write any client IP, which defeats rate limits, lockouts, IP blocks and audit logs.', fix: 'Trust the header only from proxies named in a setting (`TRUSTED_PROXIES`, as addresses or ranges), use the connection address when the setting is empty, and walk the header from the right.', cwe: 'CWE-348' },
  { id: 'auth/inbound-email-unverified', category: 'auth', severity: 'medium', confidence: 'low', title: 'Incoming email matched to a person by its From address alone', why: 'Anyone can write any From address. The mail is matched to a customer or user without reading whether SPF, DKIM or DMARC passed, so a forged message lands in that person\'s history and can join their conversation, get replies with their details or trigger actions in their name.', fix: 'Read the Authentication-Results header your own mail server added (the topmost one with its name) or check DKIM yourself. Treat a message without a pass for the From domain as unverified: label it, give it its own record and keep it out of existing threads.', cwe: 'CWE-290' },
  { id: 'auth/api-key-never-ends', category: 'auth', severity: 'low', confidence: 'medium', title: 'API keys have no end date', why: 'The table that stores the keys this app hands out has no expiry column. A key that leaks in a log, an old laptop or a former supplier\'s system works for ever, and nobody is prompted to replace it.', fix: 'Add `expires_at`, check it on every request, offer a default such as 90 days when a key is made, and show when each key was last used. Limit what each key may do as well.', cwe: 'CWE-613' },
  { id: 'payments/webhook-answered-first', category: 'payments', severity: 'medium', confidence: 'medium', title: 'Webhook answered before the event is saved', why: 'The handler says 200 and only then stores the event. If the process restarts or the database refuses the write in between, the sender believes it was delivered and never sends it again: a lost payment, message or cancellation that leaves no trace.', fix: 'Check the signature, write the raw event to a table or durable queue, then answer 200, and work on it from there. Answer with an error when the write fails so the sender tries again, and skip event ids you already have.', cwe: 'CWE-754' },
  { id: 'infra/base-image-ended', category: 'infra', severity: 'medium', confidence: 'high', title: 'Container built on a version that no longer gets security fixes', why: 'The base image, or the system inside it, is past its end-of-life date. New holes in its packages stay open however often you rebuild, and package scanners may say nothing because no fix exists.', fix: 'Move to a supported version, rebuild, and let Dependabot or Renovate watch the Dockerfile. Dates are on https://endoflife.date.', cwe: 'CWE-1104' },
]);

const RULE = {
  'secret-follows-address': 'web/secret-follows-address', 'open-first-setup': 'auth/open-first-setup', 'two-factor-replaced-early': 'auth/two-factor-replaced-early',
  'private-peer-is-proxy': 'auth/private-peer-is-proxy', 'inbound-email-unverified': 'auth/inbound-email-unverified', 'api-key-never-ends': 'auth/api-key-never-ends',
  'webhook-answered-first': 'payments/webhook-answered-first', 'base-image-ended': 'infra/base-image-ended',
};

const LANG = { '.go': 'go', '.rb': 'rb', '.java': 'java', '.cs': 'cs', '.prisma': 'prisma' };
const langOf = (f) => (['js', 'py', 'php', 'sql'].includes(f.lang) ? f.lang : LANG[f.ext]);
const isCompose = (f) => /(^|\/)(?:docker-)?compose[^/]*\.ya?ml$/i.test(f.path);

export function checkBoundary(ctx) {
  const out = [];
  const files = [];
  let senderChecked = false;
  let keysEnd = false;
  for (const f of ctx.files) {
    if (f.isBuilt || f.isNonProd || f.isLockfile) continue;
    const lang = langOf(f);
    const image = f.lang === 'docker' || isCompose(f);
    if (!lang && !image) continue;
    const v = view(f);
    if (!v) continue;
    if (image) {
      for (const r of endedImages(v.code)) {
        out.push(finding(RULE[r.check], { file: f, index: r.index, severity: r.last ? 'medium' : 'low', message: `${r.detail} ${r.last ? 'New holes in its packages stay open however often you rebuild.' : 'This stage only builds, so what it leaves in the final image matters most.'}` }));
      }
      continue;
    }
    senderChecked ||= CHECKS_SENDER.test(v.code); // the check is often in a file of its own
    keysEnd ||= KEY_ENDS_LATER.test(v.code); // added by a later migration
    files.push([f, lang, v.code]);
  }
  const prisma = files.some(([, lang]) => lang === 'prisma'); // the schema says what the migrations add up to
  let keys = false;
  for (const [f, lang, code] of files) {
    for (const r of boundaryChecks(code, { path: f.path, lang, senderChecked, keysEnd })) {
      if (r.check === 'api-key-never-ends') {
        if (keys || (prisma && lang !== 'prisma')) continue;
        keys = true;
      }
      out.push(finding(RULE[r.check], { file: f, index: r.index }));
    }
  }
  return out;
}
