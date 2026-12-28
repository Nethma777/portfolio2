import { useEffect, useRef } from 'react';
import { prefersStill } from '../scroll';

// A picture and the rings that turn around it. Lengths and places are in the picture's pixels.
export type Orbit = {
  picture: string;
  bead: string; // a picture of one glass bead
  width: number;
  height: number;
  middle: { x: number; y: number };
  outline: string; // the object's edge. The back of a ring is not drawn inside it, so it passes behind.
  rings: { radius: number; start: number; beads: number[] }[]; // `beads` are places on the ring
  lean: number; // how far each ring leans over
  lookingDown: number; // how far above the object we are
  camera: number; // how far away the visitor is
  thickness: number;
  beadSize: number;
  brightness: number; // of the rings
};

// In radians a second. A full circle is about 6.3, so the rings take about half a minute.
const TURN = 0.2;
const BEAD_SPEED = 0.15; // on top of the turning

// Each ring is made of short pieces, and each piece is a line through a few points.
// Few pieces keep it fast, and many points keep it round.
const PIECES = 30;
const POINTS = 5; // in one piece
const STEPS = PIECES * POINTS;

// Where a point on a ring is in the picture. `z` is above 0 in front of the object.
function place({ middle, lean, lookingDown, camera }: Orbit, radius: number, angle: number, turn: number) {
  // A flat circle that leans over...
  const x = radius * Math.cos(angle);
  const up = radius * Math.sin(angle) * Math.sin(lean);
  const deep = radius * Math.sin(angle) * Math.cos(lean);
  // ...turns around the object...
  const side = x * Math.cos(turn) + deep * Math.sin(turn);
  const toward = deep * Math.cos(turn) - x * Math.sin(turn);
  // ...and is seen from slightly above.
  const y = up * Math.cos(lookingDown) - toward * Math.sin(lookingDown);
  const z = toward * Math.cos(lookingDown) + up * Math.sin(lookingDown);
  const size = camera / (camera - z);
  return { x: middle.x + side * size, y: middle.y - y * size, z, size };
}

function drawRings(pen: CanvasRenderingContext2D, orbit: Orbit, bead: HTMLImageElement, time: number, front: boolean) {
  const { rings, thickness, beadSize, brightness } = orbit;
  rings.forEach(({ radius, start, beads }, index) => {
    const turn = start + time * TURN;
    const points = Array.from({ length: STEPS + 1 }, (_, i) =>
      place(orbit, radius, (i / STEPS) * Math.PI * 2, turn),
    );

    // Which way is across the tube, at each point
    const sideways = points.map((_, i) => {
      const before = points[(i - 1 + STEPS) % STEPS];
      const after = points[(i + 1) % STEPS];
      const length = Math.hypot(after.x - before.x, after.y - before.y);
      return { x: (after.y - before.y) / length, y: (before.x - after.x) / length };
    });

    for (let i = 0; i < STEPS; i += POINTS) {
      const [a, b] = [points[i], points[i + POINTS]];
      if (a.z + b.z > 0 !== front) continue;
      // Bright places travel around the ring, and the front is brighter than the back.
      const shine = (0.5 + 0.5 * Math.cos((i / STEPS) * Math.PI * 4 + time * BEAD_SPEED * 2 + index)) ** 8;
      const strength = brightness * (0.65 + (0.25 * a.z) / radius + 0.4 * shine);

      // Two fine lines side by side with a faint fill look like a thin glass tube.
      for (const [offset, width, share] of [[0, 4, 0.22], [-2.2, 1.4, 1], [2.2, 1.4, 0.75]]) {
        const shift = offset * thickness * a.size;
        pen.strokeStyle = `rgb(190 255 226 / ${strength * share})`;
        pen.lineWidth = width * thickness * a.size;
        pen.beginPath();
        for (let j = i; j <= i + POINTS; j++) pen.lineTo(points[j].x + sideways[j].x * shift, points[j].y + sideways[j].y * shift);
        pen.stroke();
      }
    }

    for (const beadStart of beads) {
      const { x, y, z, size } = place(orbit, radius, beadStart - time * BEAD_SPEED, turn);
      if (z > 0 !== front) continue;
      const side = beadSize * size ** 2;
      pen.drawImage(bead, x - side / 2, y - side / 2, side, side);
    }
  });
}

// A glass object with glass rings turning slowly around it.
export default function OrbitingRings({ orbit }: { orbit: Orbit }) {
  const { picture, width, height } = orbit;
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const pen = canvas.getContext('2d')!;
    const beadImage = new Image();
    const behind = new Path2D(`M0 0H${width}V${height}H0Z ${orbit.outline}`);
    let time = 0;
    let last = 0;
    let frame = 0;

    const section = canvas.closest('section')!;

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      // No work while another section covers this one.
      if (section.hasAttribute('data-resting')) return;
      // With reduced motion the rings are drawn, but time stands still.
      if (last && !prefersStill()) time += Math.min(0.05, (now - last) / 1000);
      last = now;

      // Match the canvas to its size on the screen, so the lines stay sharp.
      const shown = Math.min(canvas.clientWidth / width, canvas.clientHeight / height);
      const sharpWidth = Math.round(width * shown * Math.min(2, devicePixelRatio));
      if (canvas.width !== sharpWidth) {
        canvas.width = sharpWidth;
        canvas.height = Math.round((sharpWidth * height) / width);
      }
      const scale = sharpWidth / width;
      pen.setTransform(scale, 0, 0, scale, 0, 0);
      pen.clearRect(0, 0, width, height);

      pen.save();
      pen.clip(behind, 'evenodd');
      drawRings(pen, orbit, beadImage, time, false);
      pen.restore();
      drawRings(pen, orbit, beadImage, time, true);
    };

    // Only work while the object is on the screen.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(draw);
    });
    beadImage.onload = () => observer.observe(canvas);
    beadImage.src = orbit.bead;

    return () => {
      beadImage.onload = null;
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [orbit, width, height]);

  return (
    <>
      <img src={picture} alt="" width={width} height={height} loading="lazy" />
      <canvas ref={canvasRef} width={width} height={height} aria-hidden="true" />
    </>
  );
}
