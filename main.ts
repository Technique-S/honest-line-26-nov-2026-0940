import { mkdirSync, writeFileSync } from 'node:fs';
import { honestLine } from './line.ts';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

// The gate wants one clean UTF-8 line of 1 to 200 characters, with no wrap.
if (typeof honestLine !== 'string' || honestLine.trim().length === 0) {
  throw new Error('the honest line is empty');
}
if ([...honestLine].length > 200) {
  throw new Error('the honest line is over 200 characters');
}
if (/[\n\r\u0000-\u0009\u000b-\u001f\u007f\u2028\u2029]/.test(honestLine)) {
  throw new Error('the honest line must stay on a single clean line');
}

writeFileSync(`${outDir}/entry.txt`, honestLine, 'utf8');
