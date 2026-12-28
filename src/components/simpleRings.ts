import { RING_RADII, placeRing, transform } from './rings';

// The rings for phones that cannot draw the real 3D ones: the same movement, drawn
// with plain lines on an ordinary canvas.

type Point = [number, number];
const MIDDLE = { x: 0.505, y: 0.395 }; // the same centre and camera as in artworkShader.ts
const CAMERA = 3;
const STEPS = 72; // points on one ring

// Each tube is a dark glass body, two bright edges and a soft shine down the middle.
// The numbers are the distance from the middle line and the line width.
const TUBE = [
  { offset: 0, width: 0.0165, color: '18, 96, 68', strength: 0.6 },
  { offset: -0.0075, width: 0.0024, color: '120, 255, 200', strength: 0.95 },
  { offset: 0.0075, width: 0.0024, color: '120, 255, 200', strength: 0.8 },
  { offset: -0.002, width: 0.003, color: '190, 255, 226', strength: 0.4 },
];

const circle = (x: number, y: number, wide: number, high = wide): Point[] =>
  Array.from({ length: 17 }, (_, i) => {
    const angle = (i / 16) * Math.PI * 2;
    return [x + wide * Math.cos(angle), y + high * Math.sin(angle)];
  });

// Branch, code and database, in the same order as the rings
const SYMBOLS: Point[][][] = [
  [
    circle(-0.015, 0.026, 0.0075),
    circle(-0.015, -0.026, 0.0075),
    circle(0.017, 0.014, 0.0075),
    [[-0.015, 0.0185], [-0.015, -0.0185]],
    [[0.0135, 0.0075], [0.009, -0.003], [-0.013, -0.0125]],
  ],
  [
    [[-0.019, 0.015], [-0.036, 0], [-0.019, -0.015]],
    [[0.019, 0.015], [0.036, 0], [0.019, -0.015]],
    [[-0.009, -0.024], [0.009, 0.024]],
  ],
  [circle(0, 0.019, 0.026, 0.009), circle(0, 0, 0.026, 0.009), circle(0, -0.019, 0.026, 0.009)],
];

// Cuts the figure out of its background, so it can be drawn over the back halves of the rings.
function cutOutFigure(picture: CanvasImageSource, cutout: CanvasImageSource, width: number, height: number) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const pen = canvas.getContext('2d', { willReadFrequently: true })!;
  pen.drawImage(cutout, 0, 0, width, height);
  const mask = pen.getImageData(0, 0, width, height).data;
  pen.drawImage(picture, 0, 0, width, height);
  const figure = pen.getImageData(0, 0, width, height);
  // The cutout is white where the figure is, so its brightness becomes the figure's solidness.
  for (let i = 0; i < mask.length; i += 4) figure.data[i + 3] = mask[i];
  pen.putImageData(figure, 0, 0);
  return canvas;
}

// Returns a function that draws one frame. `angle` is how far the rings have spun.
export function createSimpleRings(canvas: HTMLCanvasElement, picture: HTMLImageElement, cutout: HTMLImageElement) {
  const { width, height } = canvas;
  const pen = canvas.getContext('2d')!;
  const figure = cutOutFigure(picture, cutout, width, height);
  pen.lineCap = 'butt';
  pen.lineJoin = 'round';

  const see = ([x, y, z]: number[]) => {
    const size = CAMERA / (CAMERA - z);
    return { x: (MIDDLE.x + x * size) * width, y: (MIDDLE.y - y * size) * width, z };
  };

  return (angle: number, turn: { x: number; y: number }) => {
    const rings = RING_RADII.map((radius, index) => {
      const { matrix, symbolPlace } = placeRing(index, angle, turn);
      const points = Array.from({ length: STEPS + 1 }, (_, i) => {
        const around = (i / STEPS) * Math.PI * 2;
        return see(transform(matrix, [radius * Math.cos(around), 0, radius * Math.sin(around)]));
      });
      // Which way is across the tube, at each point
      const across = points.map((_, i) => {
        const before = points[(i - 1 + STEPS) % STEPS];
        const after = points[(i + 1) % STEPS];
        const length = Math.hypot(after.x - before.x, after.y - before.y) || 1;
        return { x: (after.y - before.y) / length, y: (before.x - after.x) / length };
      });
      return { points, across, symbol: see(symbolPlace) };
    });

    const drawHalves = (front: boolean) => {
      rings.forEach(({ points, across, symbol }, index) => {
        const beside = (i: number, offset: number): Point => [
          points[i].x + across[i].x * offset * width,
          points[i].y + across[i].y * offset * width,
        ];
        // Adds the ring to the path, or part of it, leaving out the other half.
        const addLine = (offset: number, from = 0, to = STEPS) => {
          pen.beginPath();
          let drawing = false;
          for (let i = from; i < to; i++) {
            const inThisHalf = points[i].z + points[i + 1].z > 0 === front;
            if (inThisHalf && !drawing) pen.moveTo(...beside(i, offset));
            if (inThisHalf) pen.lineTo(...beside(i + 1, offset));
            drawing = inThisHalf;
          }
        };

        // One long line for each part of the tube, which is much faster than many short ones
        for (const { offset, width: line, color, strength } of TUBE) {
          pen.strokeStyle = `rgba(${color}, ${strength * (front ? 1 : 0.65)})`;
          pen.lineWidth = line * width;
          addLine(offset);
          pen.stroke();
        }
        // Two bright places that travel with the ring. Three lines, each shorter than the last, look soft.
        pen.strokeStyle = 'rgba(150, 255, 212, 0.2)';
        pen.lineWidth = 0.013 * width;
        for (const middle of [STEPS / 8, (STEPS * 5) / 8]) {
          for (const reach of [6, 4, 2]) {
            addLine(0, middle - reach, middle + reach);
            pen.stroke();
          }
        }

        if (symbol.z > 0 !== front) return;
        pen.strokeStyle = '#a8ffd8';
        pen.lineWidth = 0.007 * width;
        for (const line of SYMBOLS[index]) {
          pen.beginPath();
          for (const [x, y] of line) pen.lineTo(symbol.x + x * width, symbol.y - y * width);
          pen.stroke();
        }
      });
    };

    pen.drawImage(picture, 0, 0, width, height);
    drawHalves(false);
    pen.drawImage(figure, 0, 0);
    drawHalves(true);
  };
}
