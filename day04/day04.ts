import { readInput } from '../lib/input.ts';

const colors = ['r', 'o', 'y', 'g', 'b', 'v'] as const;
type Color = (typeof colors)[number];
type UnknownColor = '?';
type IncompleteBarcode = (Color | UnknownColor)[];

const input = readInput(import.meta);
console.log('Part 1:', part1(input));
console.log('Part 2:', part2(input));

function part1(input: string) {
  const barcodes = parseInput(input);
  return barcodes.reduce((count, code) => count + minInstructions(code), 0);
}

function part2(input: string) {
  const barcodes = parseInput(input);
  const barcode = barcodes.flatMap((codes) => codes);
  return minInstructions(barcode);
}

function minInstructions(barcode: IncompleteBarcode) {
  const chars = [...barcode];

  for (let width = 1; width <= chars.length; width++) {
    const columnColor = Array.from({ length: width }).fill(null);
    let ok = true;

    for (let i = 0; i < chars.length; i++) {
      const c = chars[i];
      if (c === '?') continue;
      const col = i % width;
      if (columnColor[col] === null) {
        columnColor[col] = c;
      } else if (columnColor[col] !== c) {
        ok = false;
        break;
      }
    }

    if (ok) {
      return width;
    }
  }

  return 1;
}

function parseInput(input: string): IncompleteBarcode[] {
  return input.split('\n').map((line) => line.split('')) as IncompleteBarcode[];
}
