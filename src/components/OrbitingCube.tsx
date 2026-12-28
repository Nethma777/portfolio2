import { useEffect, useRef } from 'react';
import { prefersStill } from '../scroll';

// The size of the cube picture. Every position below is measured in its pixels.
const WIDTH = 900;
const HEIGHT = 546;
const MIDDLE = { x: 450, y: 262 };
// The cube's outline. The back of a ring is not drawn inside it, so it passes behind.
const CUBE = 'M448 50 612 113 629 130 629 348 621 358 447 450 259 358 252 346 252 150 268 124Z';

// In radians a second. A full circle is about 6.3, so the rings take about half a minute.
const TURN = 0.2;
const BEAD_SPEED = 0.15; // on top of the turning

const LEAN = 0.35; // how far each ring leans over
const LOOKING_DOWN = 0.42; // we see the cube slightly from above
const CAMERA = 1500; // how far away the visitor is
const STEPS = 140; // short lines that make up one ring

// The rings lean in opposite directions, so they always cross. The numbers in
// `beads` spread the three beads evenly around the cube.
const RINGS = [
  { radius: 316, start: Math.PI / 2, beads: [1.97] },
  { radius: 334, start: -Math.PI / 2, beads: [0.93, 3.03] },
];

// Where a point on a ring is in the picture. `z` is above 0 in front of the cube.
function place(radius: number, angle: number, turn: number) {
  // A flat circle that leans over...
  const x = radius * Math.cos(angle);
  const up = radius * Math.sin(angle) * Math.sin(LEAN);
  const deep = radius * Math.sin(angle) * Math.cos(LEAN);
  // ...turns around the cube...
  const side = x * Math.cos(turn) + deep * Math.sin(turn);
  const toward = deep * Math.cos(turn) - x * Math.sin(turn);
  // ...and is seen from slightly above.
  const y = up * Math.cos(LOOKING_DOWN) - toward * Math.sin(LOOKING_DOWN);
  const z = toward * Math.cos(LOOKING_DOWN) + up * Math.sin(LOOKING_DOWN);
  const size = CAMERA / (CAMERA - z);
  return { x: MIDDLE.x + side * size, y: MIDDLE.y - y * size, z, size };
}

function drawRings(pen: CanvasRenderingContext2D, bead: HTMLImageElement, time: number, front: boolean) {
  RINGS.forEach(({ radius, start, beads }, index) => {
    const turn = start + time * TURN;
    const points = Array.from({ length: STEPS + 1 }, (_, i) => place(radius, (i / STEPS) * Math.PI * 2, turn));

    for (let i = 0; i < STEPS; i++) {
      const [a, b] = [points[i], points[i + 1]];
      if (a.z + b.z > 0 !== front) continue;
      // Bright places travel around the ring, and the front is brighter than the back.
      const shine = (0.5 + 0.5 * Math.cos((i / STEPS) * Math.PI * 4 + time * BEAD_SPEED * 2 + index)) ** 8;
      const strength = 0.65 + (0.25 * a.z) / radius + 0.4 * shine;
      const length = Math.hypot(b.x - a.x, b.y - a.y);
      const [x, y] = [(b.y - a.y) / length, (a.x - b.x) / length];

      // Two fine lines side by side with a faint fill look like a thin glass tube.
      for (const [offset, width, share] of [[0, 4, 0.22], [-2.2, 1.4, 1], [2.2, 1.4, 0.75]]) {
        const shift = offset * a.size;
        pen.strokeStyle = `rgb(190 255 226 / ${strength * share})`;
        pen.lineWidth = width * a.size;
        pen.beginPath();
        pen.moveTo(a.x + x * shift, a.y + y * shift);
        pen.lineTo(b.x + x * shift, b.y + y * shift);
        pen.stroke();
      }
    }

    for (const beadStart of beads) {
      const { x, y, z, size } = place(radius, beadStart - time * BEAD_SPEED, turn);
      if (z > 0 !== front) continue;
      const side = 58 * size ** 2;
      pen.drawImage(bead, x - side / 2, y - side / 2, side, side);
    }
  });
}

type OrbitingCubeProps = { cube: string; bead: string };

// The glass cube with two glass rings turning slowly around it.
export default function OrbitingCube({ cube, bead }: OrbitingCubeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const pen = canvas.getContext('2d')!;
    const beadImage = new Image();
    const behindCube = new Path2D(`M0 0H${WIDTH}V${HEIGHT}H0Z ${CUBE}`);
    let time = 0;
    let last = 0;
    let frame = 0;

    const draw = (now: number) => {
      // With reduced motion the rings are drawn, but time stands still.
      if (last && !prefersStill()) time += Math.min(0.05, (now - last) / 1000);
      last = now;

      // Match the canvas to its size on the screen, so the lines stay sharp.
      const shown = Math.min(canvas.clientWidth / WIDTH, canvas.clientHeight / HEIGHT);
      const width = Math.round(WIDTH * shown * Math.min(2, devicePixelRatio));
      if (canvas.width !== width) {
        canvas.width = width;
        canvas.height = Math.round((width * HEIGHT) / WIDTH);
      }
      const scale = width / WIDTH;
      pen.setTransform(scale, 0, 0, scale, 0, 0);
      pen.clearRect(0, 0, WIDTH, HEIGHT);

      pen.save();
      pen.clip(behindCube, 'evenodd');
      drawRings(pen, beadImage, time, false);
      pen.restore();
      drawRings(pen, beadImage, time, true);
      frame = requestAnimationFrame(draw);
    };

    // Only work while the cube is on the screen.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(draw);
    });
    beadImage.onload = () => observer.observe(canvas);
    beadImage.src = bead;

    return () => {
      beadImage.onload = null;
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [bead]);

  return (
    <>
      <img src={cube} alt="" width={WIDTH} height={HEIGHT} loading="lazy" />
      <canvas ref={canvasRef} width={WIDTH} height={HEIGHT} aria-hidden="true" />
    </>
  );
}
