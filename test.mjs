import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const out = mkdtempSync(join(tmpdir(), 'last-slice-'));
execFileSync(process.execPath, ['main.ts'], {
  cwd: new URL('.', import.meta.url).pathname,
  env: { ...process.env, MAKEFUN_OUTPUT_DIR: out },
  stdio: 'inherit',
});

const raw = readFileSync(join(out, 'entry.txt'));
const text = raw.toString('utf8');
const line = text.replace(/\r?\n$/, '');
const chars = [...line].length;

function check(name, ok) {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}`);
  if (!ok) process.exitCode = 1;
}

check('output is valid UTF-8 text', Buffer.from(text, 'utf8').equals(raw));
check('single line', !/[\r\n]/.test(line));
check('1 to 140 characters', chars >= 1 && chars <= 140);
check('not only white space', line.trim().length > 0);
check('voice is the last slice', /leftovers|witness/.test(line) && /lid/.test(line));
console.log(`chars=${chars} bytes=${raw.length}`);
console.log(line);
