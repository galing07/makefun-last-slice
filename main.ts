// Last Slice, One Line: the abandoned slice testifies.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "Eight hands passed, one diet testified, the lid shut like a verdict—I'm not leftovers, I'm the witness.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${line}\n`, 'utf8');
