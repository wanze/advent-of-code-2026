import { readInput } from '../lib/input.ts';

const input = readInput(import.meta);
console.log('Part 1:', part1(input));
console.log('Part 2:', part2(input));

type Color = 'r' | 'o' | 'y' | 'g' | 'b' | 'v';
const colors: Color[] = ['r', 'o', 'y', 'g', 'b', 'v'];

function part1(input: string) {
  const instructions = parseInput(input);
  return solve(instructions);
}

function part2(input: string) {
  const instructions = parseInput(input);
  return solve(rewriteInstructions(instructions));
}

function solve(instructions: Color[]) {
  let count = 0;
  let currentColor = colors[0];
  for (const color of instructions) {
    count += distance(currentColor, color);
    currentColor = color;
  }
  return count;
}

function rewriteInstructions(instructions: Color[]) {
  const countByInstruction = new Map<Color, number>();
  let availableColors: Color[] = [];
  for (const color of colors) {
    const numInstructions = instructions.filter((i) => i === color).length;
    countByInstruction.set(color, numInstructions);
    if (numInstructions > 0) {
      availableColors.push(color);
    }
  }

  const newInstructions: Color[] = [];
  let currentColor = colors[0];
  do {
    newInstructions.push(...Array(countByInstruction.get(currentColor) ?? 0).fill(currentColor));
    availableColors.splice(availableColors.indexOf(currentColor), 1);
    const { color } = maxDistance(availableColors, currentColor);
    currentColor = color;
  } while (availableColors.length > 0);

  return newInstructions;
}

function maxDistance(availableColors: Color[], fromColor: Color) {
  let maxDistance = 0;
  let resolvedColor = fromColor;
  for (const color of availableColors) {
    const d = distance(fromColor, color);
    if (d > maxDistance) {
      maxDistance = d;
      resolvedColor = color;
    }
  }

  return { color: resolvedColor, distance: maxDistance };
}

function distance(from: Color, to: Color) {
  if (from === to) return 6;
  const fromIndex = colors.indexOf(from);
  const toIndex = colors.indexOf(to);
  if (toIndex > fromIndex) {
    return toIndex - fromIndex;
  }
  return colors.length - fromIndex + toIndex;
}

function parseInput(input: string): Color[] {
  return input.split('') as Color[];
}
