// The shapes and positions of the three glass rings and the symbols riding on them.
// Measurements use the artwork's width as 1. x points right, y up and z at the visitor.

type Vector = [number, number, number];
export type Matrix = number[]; // 3 by 3, stored one column after another

const cross = (a: Vector, b: Vector): Vector => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const normalize = (v: Vector): Vector => {
  const length = Math.hypot(...v);
  return [v[0] / length, v[1] / length, v[2] / length];
};
export const transform = (m: Matrix, v: Vector): Vector => [
  m[0] * v[0] + m[3] * v[1] + m[6] * v[2],
  m[1] * v[0] + m[4] * v[1] + m[7] * v[2],
  m[2] * v[0] + m[5] * v[1] + m[8] * v[2],
];
const multiply = (a: Matrix, b: Matrix): Matrix =>
  [0, 3, 6].flatMap((i) => transform(a, [b[i], b[i + 1], b[i + 2]]));

const turnSideways = (a: number): Matrix => [Math.cos(a), 0, -Math.sin(a), 0, 1, 0, Math.sin(a), 0, Math.cos(a)];
const turnUp = (a: number): Matrix => [1, 0, 0, 0, Math.cos(a), Math.sin(a), 0, -Math.sin(a), Math.cos(a)];

// Turns a shape that stands upright so that it points along the given direction.
function pointAlong(direction: Vector): Matrix {
  const y = normalize(direction);
  const x = normalize(cross(y, Math.abs(y[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1]));
  return [...x, ...y, ...cross(x, y)];
}

// ---------- Shapes ----------

// Every shape is an outline spun around a pole, like clay on a potter's wheel.
// Each outline point has a distance from the pole, a height, and the direction it faces.
type Outline = [distance: number, height: number, out: number, up: number][];
export type Shape = { points: number[]; triangles: number[] };

const arc = (from: number, to: number, steps: number) =>
  Array.from({ length: steps + 1 }, (_, i) => from + ((to - from) * i) / steps);

const hoop = (radius: number): Outline =>
  arc(-Math.PI, Math.PI, 20).map((a) => [radius, 0, Math.cos(a), Math.sin(a)]);
const disc = (radius: number): Outline => [
  [0, 0, 0, -1],
  ...arc(-Math.PI / 2, Math.PI / 2, 10).map((a): Outline[number] => [radius, 0, Math.cos(a), Math.sin(a)]),
  [0, 0, 0, 1],
];
const stick = (length: number): Outline =>
  arc(-Math.PI / 2, Math.PI / 2, 11).map((a) => [0, (Math.sign(a) * length) / 2, Math.cos(a), Math.sin(a)]);

// Adds one spun outline to a shape. Each point is stored as centre line (3 numbers),
// facing direction (3) and angle around the pole (1).
function add(shape: Shape, outline: Outline, segments: number, direction: Vector = [0, 1, 0], middle: Vector = [0, 0, 0]) {
  const matrix = pointAlong(direction);
  const first = shape.points.length / 7;
  for (const angle of arc(0, Math.PI * 2, segments)) {
    const [c, s] = [Math.cos(angle), Math.sin(angle)];
    for (const [distance, height, out, up] of outline) {
      const centre = transform(matrix, [distance * c, height, distance * s]);
      const facing = transform(matrix, [out * c, up, out * s]);
      shape.points.push(...centre.map((value, i) => value + middle[i]), ...facing, angle);
    }
  }
  const row = outline.length;
  for (let i = 0; i < segments; i++) {
    for (let j = 0; j < row - 1; j++) {
      const a = first + i * row + j;
      shape.triangles.push(a, a + 1, a + row, a + 1, a + row + 1, a + row);
    }
  }
}

type Point = [number, number];
function addLine(shape: Shape, from: Point, to: Point) {
  const direction: Vector = [to[0] - from[0], to[1] - from[1], 0];
  add(shape, stick(Math.hypot(...direction)), 14, direction, [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2, 0]);
}

const emptyShape = (): Shape => ({ points: [], triangles: [] });

function ringShape(radius: number) {
  const shape = emptyShape();
  add(shape, hoop(radius), 220);
  return shape;
}

function codeSymbol() {
  const shape = emptyShape();
  for (const side of [-1, 1]) {
    addLine(shape, [side * 0.019, 0.015], [side * 0.036, 0]);
    addLine(shape, [side * 0.036, 0], [side * 0.019, -0.015]);
  }
  addLine(shape, [-0.009, -0.024], [0.009, 0.024]);
  return shape;
}

function databaseSymbol() {
  const shape = emptyShape();
  for (const height of [-0.019, 0, 0.019]) {
    add(shape, disc(0.026), 40, [0, 1, 0.35], [0, height, 0]);
  }
  return shape;
}

function branchSymbol() {
  const shape = emptyShape();
  const dots: Point[] = [[-0.015, 0.026], [-0.015, -0.026], [0.017, 0.014]];
  for (const [x, y] of dots) add(shape, hoop(0.0075), 28, [0, 0, 1], [x, y, 0]);
  addLine(shape, [-0.015, 0.0165], [-0.015, -0.0165]);
  addLine(shape, [0.0135, 0.0055], [0.009, -0.003]);
  addLine(shape, [0.009, -0.003], [-0.013, -0.0125]);
  return shape;
}

// ---------- Movement ----------

type Ring = {
  radius: number;
  symbol: () => Shape;
  symbolThickness: number;
  speed: number; // a minus sign means it goes the other way
  start: number; // where its swing begins
  symbolStart: number; // where its symbol begins on the ring
  sideways: number; // how far it swings to each side
  forward: [number, number]; // how far its front dips: the middle, and the swing around it
};

// Each ring is slightly bigger than the last, with the same centre, so they never touch.
const RINGS: Ring[] = [
  { radius: 0.424, symbol: branchSymbol, symbolThickness: 0.0036, speed: -1.15, start: 2.6, symbolStart: 5.8, sideways: 0.24, forward: [0.36, 0.12] },
  { radius: 0.446, symbol: codeSymbol, symbolThickness: 0.0045, speed: 1, start: 4.4, symbolStart: 3.7, sideways: 0.8, forward: [0.43, 0.3] },
  { radius: 0.468, symbol: databaseSymbol, symbolThickness: 0.0075, speed: -0.85, start: 4.4 - Math.PI, symbolStart: 5.5, sideways: 0.8, forward: [0.43, 0.3] },
];

export const RING_RADII = RINGS.map(({ radius }) => radius);
export const ringShapes = RINGS.map(({ radius }) => ringShape(radius));
export const symbolShapes = RINGS.map(({ symbol }) => symbol());
export const symbolThicknesses = RINGS.map(({ symbolThickness }) => symbolThickness);

// Where ring number `index` is now. `angle` is how far everything has spun,
// and `turn` is the mouse's position, from -1 to 1.
export function placeRing(index: number, angle: number, turn: { x: number; y: number }) {
  const { radius, speed, start, symbolStart, sideways, forward } = RINGS[index];
  const mouse = multiply(turnUp(turn.y * 0.08), turnSideways(turn.x * 0.3));

  // The ring swings around like a gyroscope. Its front always stays below the face.
  // All three swing at the same speed, so they never line up into one.
  const swing = start + angle * 0.45;
  const pole: Vector = [sideways * Math.sin(swing), 1, forward[0] + forward[1] * Math.cos(swing)];

  // It also spins like a wheel, which carries its symbol and its lights around.
  const spin = multiply(pointAlong(pole), turnSideways(-angle * speed - symbolStart));
  const matrix = multiply(mouse, spin);
  return {
    matrix,
    symbolPlace: transform(matrix, [radius, 0, 0]),
    // Symbols sway a little but keep facing the visitor, so they stay readable.
    symbolMatrix: multiply(mouse, turnSideways(0.45 * Math.sin(angle * speed))),
  };
}
