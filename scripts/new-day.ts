import { copyFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const day = Number(process.argv[2]);
if (!Number.isInteger(day) || day < 1 || day > 25) {
  console.error('Usage: npm run new -- <day>');
  process.exit(1);
}

const name = `day${String(day).padStart(2, '0')}`;
const dir = join(import.meta.dirname, '..', name);
const file = join(dir, `${name}.ts`);

if (existsSync(file)) {
  console.error(`${file} already exists`);
  process.exit(1);
}

mkdirSync(dir, { recursive: true });
copyFileSync(join(import.meta.dirname, 'template.ts'), file);
for (const txt of ['input.txt', 'example.txt']) {
  if (!existsSync(join(dir, txt))) writeFileSync(join(dir, txt), '');
}
console.log(`Created ${name}/ — run with: node ${name}/${name}.ts`);
