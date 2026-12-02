import { readInput } from '../lib/input.ts';

const input = readInput(import.meta);
console.log('Part 1:', part1(input));
console.log('Part 2:', part2(input));

function part1(input: string) {
  const occurances = new Map<number, number>();
  const numbers = parseInput(input);
  const highestCounts = [0, 0, 0];
  const candidates = [0, 0, 0];
  for (const number of numbers) {
    const count = (occurances.get(number) ?? 0) + 1;
    occurances.set(number, count);
    const index = highestCounts.findIndex((i) => i < count);
    if (index > -1) {
      highestCounts[index] = count;
      candidates[index] = number;
    }
  }

  return candidates.reduce((prev, n) => prev * n, 1);
}

function part2(input: string) {
  const occurances = new Map<number, number>();
  const store = new Map<number, { count: number; number: number }>();
  const numbers = parseInput(input);
  for (const number of numbers) {
    const count = (occurances.get(number) ?? 0) + 1;
    occurances.set(number, count);
    store.set(number, { count, number });
  }
  const numbersByLowestCount = [...store.values()]
    .sort((a, b) => a.count - b.count)
    .slice(0, 3)
    .map((p) => p.number);

  return numbersByLowestCount.reduce((prev, n) => prev * n, 1);
}

function parseInput(input: string): number[] {
  return input.split('\n').map((line) => parseInt(line, 10));
}
