import { readInput } from '../lib/input.ts';

const input = readInput(import.meta);

function part1(input: string): number | string {
  const lines = input.split('\n');
  return lines.length;
}

function part2(input: string): number | string {
  const lines = input.split('\n');
  return lines.length;
}

console.log('Part 1:', part1(input));
console.log('Part 2:', part2(input));
