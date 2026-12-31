// Odd files, such as one with a hundred thousand blank lines, used to keep preflight busy for a minute or more.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const cli = fileURLToPath(new URL('../skills/preflight/scripts/preflight.mjs', import.meta.url));
const long = {
  'a file of blank lines': 'exec' + '\n'.repeat(120_000),
};

for (const [name, text] of Object.entries(long)) {
  test(`${name} is checked quickly`, () => {
    const dir = mkdtempSync(join(tmpdir(), 'preflight-slow-'));
    try {
      for (const file of ['a.js', 'a.py', 'a.rb', 'a.yml', 'Dockerfile', 'pyproject.toml']) writeFileSync(join(dir, file), text);
      const r = spawnSync(process.execPath, [cli, '.'], { cwd: dir, encoding: 'utf8', timeout: 30_000 });
      assert.equal(r.error, undefined, `stopped after 30 seconds: ${name}`);
      assert.equal(r.signal, null);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
}

// A pattern that can split the same text in two ways at every step doubles its work with each step. Forty steps of that
// in one of these files kept preflight busy for good, so the project decided whether it was checked at all.
const hostile = {
  'a value of capital letters': { 'src/config.js': `const apiSecret = "Hq${'XWVRTZPLNBDGFJM'.repeat(4)}-";\n` },
  'a Nest controller with many decorators': { 'src/a.controller.ts': `@Controller('a')\nexport class A {\n${'  @Get ( ) \n '.repeat(40)}!\n}\n` },
  'a long chain of calls before a Laravel group': { 'routes/web.php': `<?php\nrequire __DIR__.'/x.php';\nRoute::${'a()->'.repeat(40)}!\n` },
  'a long chain of calls after a Laravel route': { 'routes/web.php': `<?php\nRoute::get('a', x)${'->a()'.repeat(40)}!\n` },
};

for (const [name, files] of Object.entries(hostile)) {
  test(`${name} does not stop the check`, () => {
    const dir = mkdtempSync(join(tmpdir(), 'preflight-hostile-'));
    try {
      for (const [file, text] of Object.entries(files)) {
        mkdirSync(dirname(join(dir, file)), { recursive: true });
        writeFileSync(join(dir, file), text);
      }
      const r = spawnSync(process.execPath, [cli, '.'], { cwd: dir, encoding: 'utf8', timeout: 30_000 });
      assert.equal(r.error, undefined, `stopped after 30 seconds: ${name}`);
      assert.equal(r.signal, null);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
}
