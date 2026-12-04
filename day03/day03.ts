import { readInput } from '../lib/input.ts';

const input = readInput(import.meta);
console.log('Part 1:', part1(input));
console.log('Part 2:', part2(input));

type Tree = '#';
type Ground = '.';
type Tile = Tree | Ground;

function part1(input: string) {
  const tiles = parseInput(input);
  const map = createMap(tiles);
  let count = 0;
  for (let x = 0; x < map.numRows; x++) {
    for (let y = 0; y < map.numCols; y++) {
      count += countSquares(x, y);
    }
  }

  return count;

  function countSquares(x: number, y: number) {
    let numSquares = 0;
    const tile = map.tileAt(x, y);
    if (isTree(tile)) {
      for (let k = y + 1; k < map.numCols; k++) {
        const t = map.tileAt(x, k);
        if (isTree(t)) {
          const d = k - y;
          const inBounds = map.contains(x + d, y) && map.contains(x + d, k);
          if (inBounds && isTree(map.tileAt(x + d, y)) && isTree(map.tileAt(x + d, k))) {
            numSquares++;
          }
        }
      }
    }

    return numSquares;
  }
}

function part2(input: string) {
  // todo
}

function isTree(tile: Tile) {
  return tile === '#';
}

function createMap(tiles: Tile[][]) {
  const numRows = tiles.length;
  const numCols = tiles[0].length;

  function tileAt(x: number, y: number) {
    return tiles[x][y];
  }

  function contains(x: number, y: number) {
    return x >= 0 && x < numRows && y >= 0 && y < numCols;
  }

  return { tileAt, contains, numRows, numCols };
}

function parseInput(input: string): Tile[][] {
  return input.split('\n').map((line) => line.split('')) as Tile[][];
}
