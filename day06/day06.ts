import { readInput } from '../lib/input.ts';

const input = readInput(import.meta);
console.log('Part 1:', part1(input));
console.log('Part 2:', part2(input));

type Light = {
  id: number;
  connections: Set<number>;
};

function part1(input: string) {
  const { lights, edges, corners } = parseInput(input);

  const startLights = [...corners, ...edges];
  const dist = shortestPaths(startLights, lights);

  return dist
    .entries()
    .map(([light, distance]) => ({ light, distance }))
    .toArray()
    .sort((a, b) => b.distance - a.distance)
    .at(0)?.light;
}

function shortestPaths(startLights: Light[], lights: Map<number, Light>) {
  const dist = new Map<number, number>();
  const queue: Light[] = [];

  for (const l of startLights) {
    dist.set(l.id, 0);
    queue.push(l);
  }

  while (queue.length > 0) {
    const light = queue.shift() as Light;
    const d = dist.get(light.id) ?? 0;
    for (const c of light.connections) {
      if (!dist.has(c)) {
        dist.set(c, d + 1);
        queue.push(lights.get(c) as Light);
      }
    }
  }

  return dist;
}

function part2(input: string) {
  return 0;
}

function parseInput(input: string) {
  const lights = new Map<number, Light>();

  input.split('\n').forEach((line) => {
    const [i, c] = line.split('-');
    const id = parseInt(i);
    const connections = new Set(c.split(',').map((c) => parseInt(c)));
    lights.set(id, { id, connections });
    for (const c of connections) {
      if (!lights.has(c)) {
        lights.set(c, { id: c, connections: new Set() });
      }
    }
  });

  lights.forEach((light) => {
    light.connections.forEach((c) => {
      lights.get(c)?.connections.add(light.id);
    });
  });

  const edges = lights
    .values()
    .filter((l) => l.connections.size === 3)
    .toArray();

  const corners = lights
    .values()
    .filter((l) => l.connections.size === 2)
    .toArray();

  const middles = lights
    .values()
    .filter((l) => l.connections.size === 4)
    .toArray();

  return { lights, edges, corners, middles };
}
