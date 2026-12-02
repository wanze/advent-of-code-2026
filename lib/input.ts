import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export function readInput(meta: ImportMeta): string {
  const name = process.argv[2] ?? 'input';
  return readFileSync(join(meta.dirname, `${name}.txt`), 'utf8').trimEnd();
}
