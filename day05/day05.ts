import { readInput } from '../lib/input.ts';

const input = readInput(import.meta);
console.log('Part 1:', part1(input));
console.log('Part 2:', part2(input));

type AppendButton = {
  type: 'append';
  value: number;
  literal: string;
};

type MulButton = {
  type: 'mul';
  value: number;
  literal: string;
};

type DivButton = {
  type: 'div';
  value: number;
  literal: string;
};

type ReplaceButton = {
  type: 'replace';
  from: number;
  to: number;
  literal: string;
};

type OctButton = {
  type: 'oct';
  literal: string;
};

type RemoveRightMostDigitButton = {
  type: 'bksp';
  literal: string;
};

type Button =
  | AppendButton
  | MulButton
  | DivButton
  | ReplaceButton
  | OctButton
  | RemoveRightMostDigitButton;

function part1(input: string) {
  const buttons = parseInput(input);
  const numbers = new Set<number>();
  const combinations = new Set<string>();

  for (const button of initialButtons(buttons)) {
    const index = buttons.findIndex((b) => b.literal === button.literal);
    pressRecursivePart1(buttons, numbers, combinations, {
      visited: [],
      index,
      value: 0,
    });
  }

  return [...numbers].reduce((sum, n) => sum + n, 0);
}

function part2(input: string) {
  const buttons = parseInput(input);
  const numbers = new Set<number>();
  const combinations = new Set<string>();

  for (const button of initialButtons(buttons)) {
    const index = buttons.findIndex((b) => b.literal === button.literal);
    pressRecursivePart2(buttons, numbers, combinations, {
      visited: [],
      index,
      value: 0,
    });
  }

  return [...numbers].reduce((sum, n) => sum + n, 0);
}

function pressRecursivePart1(
  buttons: Button[],
  numbers: Set<number>,
  combinations: Set<string>,
  context: { visited: number[]; index: number; value: number },
) {
  const { visited, index, value } = context;

  if (visited.length >= 3) {
    return;
  }

  const newValue = press(value, buttons[index]);
  const newVisited = [...visited, index];
  const newCombination = combinationOf(newVisited);
  numbers.add(newValue);
  combinations.add(newCombination);

  buttons.forEach((_, i) => {
    const c = combinationOf([...newVisited, i]);
    if (!combinations.has(c)) {
      pressRecursivePart1(buttons, numbers, combinations, {
        visited: newVisited,
        index: i,
        value: newValue,
      });
    }
  });
}

function pressRecursivePart2(
  buttons: Button[],
  numbers: Set<number>,
  combinations: Set<string>,
  context: { visited: number[]; index: number; value: number },
) {
  const { visited, index, value } = context;

  if (visited.length >= buttons.length) {
    return;
  }

  let newValue = press(value, buttons[index]);
  if (newValue > 9999) {
    newValue = value;
  }

  const resolvedValue = newValue > 9999 ? value : newValue;
  const newVisited = [...visited, index];
  const newCombination = combinationOf(newVisited);
  numbers.add(resolvedValue);
  combinations.add(newCombination);

  buttons.forEach((_, i) => {
    const c = combinationOf([...newVisited, i]);
    if (!combinations.has(c)) {
      pressRecursivePart2(buttons, numbers, combinations, {
        visited: newVisited,
        index: i,
        value: resolvedValue,
      });
    }
  });
}

function initialButtons(buttons: Button[]) {
  return buttons.filter((b) => b.type === 'append' || (b.type === 'replace' && b.from === 0));
}

function combinationOf(pressed: number[]) {
  return pressed.map((p) => p.toString()).join('');
}

function press(value: number, button: Button) {
  switch (button.type) {
    case 'append':
      return value === 0 ? button.value : parseInt(`${value.toString()}${button.value.toString()}`);
    case 'mul':
      return value * button.value;
    case 'div':
      return Math.floor(value / button.value);
    case 'replace':
      return parseInt(value.toString().replaceAll(button.from.toString(), button.to.toString()));
    case 'oct':
      return parseInt(value.toString(8));
    case 'bksp':
      return value.toString().length === 1
        ? 0
        : parseInt(value.toString().substring(0, value.toString().length - 1));
  }
}

function parseInput(input: string): Button[] {
  return input.split(' ').map((literal) => parseLiteral(literal));
}

function parseLiteral(literal: string): Button {
  if (literal.includes('*')) {
    return { type: 'mul', literal, value: valueAt(literal, literal.indexOf('*') + 1) };
  }
  if (literal.includes('/')) {
    return { type: 'div', literal, value: valueAt(literal, literal.indexOf('/') + 1) };
  }
  if (literal.includes('->')) {
    return {
      type: 'replace',
      literal,
      from: valueAt(literal, literal.indexOf('-') - 1),
      to: valueAt(literal, literal.indexOf('>') + 1),
    };
  }
  if (literal === '[oct]') {
    return { type: 'oct', literal };
  }
  if (literal === '[bksp]') {
    return { type: 'bksp', literal };
  }
  return { type: 'append', literal, value: valueAt(literal, 1) };

  function valueAt(literal: string, pos: number) {
    return parseInt(literal.charAt(pos));
  }
}
