import { useEffect, useRef } from 'react';
import { prefersStill } from '../scroll';
import { figureFragment, figureVertex, glassFragment, glassVertex } from './artworkShader';
import { placeRing, ringShapes, symbolShapes, symbolThicknesses, type Shape } from './rings';
import { createSimpleRings } from './simpleRings';
import styles from './Artwork.module.css';

// Made from the artwork: the figure without the painted rings, where the figure is,
// and how near each part of it is.
const LAYERS = ['/kaumi-no-rings.webp', '/kaumi-cutout.webp', '/kaumi-depth.webp'];

// In radians a second. A full circle is about 6.3.
const SPIN = 0.5;
const SPIN_HOVERED = 2;

const RING_THICKNESS = 0.0088;
const GLOW_THICKNESS = 0.042;

// How sharp the 3D drawing is. After too many slow frames it moves one step down,
// and after the last step the simple rings take over.
const SHARPNESS = [1, 0.6];
const SLOW_LIMIT = 12;

// The simple rings are for slow phones, so they draw a smaller picture, about 30 times a second.
const SIMPLE_WIDTH = 720;
const SIMPLE_PAUSE = 30;

// How far the picture turns, in degrees
const TILT = 9;

type GL = WebGL2RenderingContext;

function createProgram(gl: GL, vertex: string, fragment: string) {
  const program = gl.createProgram();
  const parts = [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const;
  for (const [type, source] of parts) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('The graphics program did not start');
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  return { program, uniform };
}

// Sends a list of points to the graphics card. `parts` says what the numbers mean.
function addPoints(gl: GL, program: WebGLProgram, points: number[], parts: [name: string, size: number][]) {
  const list = gl.createVertexArray();
  gl.bindVertexArray(list);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW);
  const stride = parts.reduce((sum, [, size]) => sum + size, 0) * 4;
  let offset = 0;
  for (const [name, size] of parts) {
    const place = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(place);
    gl.vertexAttribPointer(place, size, gl.FLOAT, false, stride, offset);
    offset += size * 4;
  }
  return list;
}

function addShape(gl: GL, program: WebGLProgram, { points, triangles }: Shape) {
  const list = addPoints(gl, program, points, [['centre', 3], ['facing', 3], ['around', 1]]);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(triangles), gl.STATIC_DRAW);
  return { list, count: triangles.length };
}

function addTexture(gl: GL, slot: number, image: ImageBitmap) {
  gl.activeTexture(gl.TEXTURE0 + slot);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
}

async function loadPicture(src: string) {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
}

async function loadImage(src: string) {
  const image = await loadPicture(src);
  // Unpacks the picture in the background, so the page stays responsive.
  return createImageBitmap(image);
}

const clamp = (value: number) => Math.min(1, Math.max(-1, value));

type ArtworkProps = { src: string; alt: string; className: string };

// The plain picture is always there. The canvas on top of it draws the figure and
// the 3D rings as separate parts. Devices that cannot do that get simpler rings on
// a second canvas, and with reduced motion visitors see the plain picture.
export default function Artwork({ src, alt, className }: ArtworkProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const simpleRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = boxRef.current!;
    const canvas = canvasRef.current!;
    const simpleCanvas = simpleRef.current!;
    const section = box.closest('header')!;
    const target = { x: 0, y: 0, touched: 0 };
    const now = { x: 0, y: 0, touched: 0, angle: 0 };
    const pointer = { x: 0.5, y: 0.5 };
    let frame = 0;
    let stopped = false;

    const onMove = (event: PointerEvent) => {
      const { left, top, width, height } = box.getBoundingClientRect();
      pointer.x = (event.clientX - left) / width;
      pointer.y = (event.clientY - top) / height;
      const inside = pointer.x > 0 && pointer.x < 1 && pointer.y > 0 && pointer.y < 1;
      target.touched = inside ? 1 : 0;
      // Turn towards the mouse, wherever it is on the page.
      target.x = clamp((pointer.x - 0.5) * 1.6);
      target.y = clamp((pointer.y - 0.35) * 1.6);
    };
    const onLeave = () => Object.assign(target, { x: 0, y: 0, touched: 0 });

    // Moves everything part of the way each frame, so it eases into place.
    const move = (seconds: number) => {
      const ease = 1 - Math.exp(-5 * seconds);
      now.x += (target.x - now.x) * ease;
      now.y += (target.y - now.y) * ease;
      now.touched += (target.touched - now.touched) * ease;
      now.angle += (SPIN + (SPIN_HOVERED - SPIN) * now.touched) * seconds;
      // Tilt the whole picture too. It pivots on its bottom edge, which stays in place.
      box.style.transform = `perspective(1300px) rotateY(${now.x * TILT}deg) rotateX(${-now.y * TILT * 0.4}deg)`;
    };

    const startSimple = async () => {
      const [picture, cutout] = await Promise.all(LAYERS.slice(0, 2).map(loadPicture));
      if (stopped) return;
      simpleCanvas.width = Math.min(SIMPLE_WIDTH, Math.round(simpleCanvas.clientWidth * Math.min(2, devicePixelRatio)));
      simpleCanvas.height = Math.round((simpleCanvas.width * picture.height) / picture.width);
      const drawRings = createSimpleRings(simpleCanvas, picture, cutout);

      let last = performance.now();
      const draw = (time: number) => {
        frame = requestAnimationFrame(draw);
        const passed = time - last;
        if (passed < SIMPLE_PAUSE) return;
        last = time;
        const still = prefersStill();
        simpleCanvas.style.opacity = still ? '0' : '1';
        if (still) box.style.transform = '';
        if (still || section.hasAttribute('data-resting')) return;
        move(Math.min(0.1, passed / 1000));
        drawRings(now.angle, now);
        canvas.style.opacity = '0';
      };
      frame = requestAnimationFrame(draw);
    };

    const start = async () => {
      // Without a graphics card this would make the page slow, so the option
      // below makes the browser refuse and the simple rings are used.
      const gl = canvas.getContext('webgl2', { alpha: false, antialias: true, failIfMajorPerformanceCaveat: true });
      if (!gl) return startSimple();
      const images = await Promise.all(LAYERS.map(loadImage));
      if (stopped) return;

      const figure = createProgram(gl, figureVertex, figureFragment);
      const glass = createProgram(gl, glassVertex, glassFragment);
      const screen = addPoints(gl, figure.program, [-1, -1, 3, -1, -1, 3], [['corner', 2]]);
      const rings = ringShapes.map((shape) => addShape(gl, glass.program, shape));
      const symbols = symbolShapes.map((shape) => addShape(gl, glass.program, shape));

      images.forEach((image, slot) => addTexture(gl, slot, image));
      for (const { program, uniform } of [figure, glass]) {
        gl.useProgram(program);
        ['picture', 'cutout', 'depth'].forEach((name, slot) => gl.uniform1i(uniform(name), slot));
      }
      const figureTurn = figure.uniform('turn');
      const at = {
        turn: glass.uniform('turn'),
        pointer: glass.uniform('pointer'),
        touched: glass.uniform('touched'),
        front: glass.uniform('front'),
        kind: glass.uniform('kind'),
        matrix: glass.uniform('matrix'),
        place: glass.uniform('place'),
        thickness: glass.uniform('thickness'),
      };
      // Only draw the side of the glass that faces the visitor.
      gl.enable(gl.CULL_FACE);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

      const drawGlass = (
        shape: (typeof rings)[number],
        kind: number,
        thickness: number,
        matrix: number[],
        place: number[],
      ) => {
        gl.uniform1i(at.kind, kind);
        gl.uniform1f(at.thickness, thickness);
        gl.uniformMatrix3fv(at.matrix, false, matrix);
        gl.uniform3fv(at.place, place);
        gl.bindVertexArray(shape.list);
        gl.drawElements(gl.TRIANGLES, shape.count, gl.UNSIGNED_SHORT, 0);
      };

      let last = performance.now();
      let slowFrames = 0;
      let step = 0;
      const draw = (time: number) => {
        frame = requestAnimationFrame(draw);
        const passed = time - last;
        const seconds = Math.min(0.05, passed / 1000);
        last = time;

        const still = prefersStill();
        canvas.style.opacity = still ? '0' : '1';
        if (still) box.style.transform = '';
        // No work while the next section covers the artwork.
        if (still || section.hasAttribute('data-resting')) return;

        // Too slow: first draw a less sharp picture, then change to the simple rings.
        slowFrames = passed > 45 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
        if (slowFrames >= SLOW_LIMIT) {
          slowFrames = 0;
          step += 1;
        }
        if (step === SHARPNESS.length || gl.isContextLost()) {
          cancelAnimationFrame(frame);
          startSimple().catch(() => {
            canvas.style.opacity = '0';
          });
          return;
        }

        move(seconds);

        const sharp = canvas.clientWidth * Math.min(2, devicePixelRatio) * SHARPNESS[step];
        const width = Math.min(images[0].width, Math.round(sharp));
        if (canvas.width !== width) {
          canvas.width = width;
          canvas.height = Math.round((width * images[0].height) / images[0].width);
          gl.viewport(0, 0, canvas.width, canvas.height);
        }

        // First the figure and its background
        gl.disable(gl.BLEND);
        gl.useProgram(figure.program);
        gl.uniform2f(figureTurn, now.x, now.y);
        gl.bindVertexArray(screen);
        gl.drawArrays(gl.TRIANGLES, 0, 3);

        // Then the back halves of the rings, which the figure hides, and last the front halves
        gl.enable(gl.BLEND);
        gl.useProgram(glass.program);
        gl.uniform2f(at.turn, now.x, now.y);
        gl.uniform2f(at.pointer, pointer.x, pointer.y);
        gl.uniform1f(at.touched, now.touched);
        const placed = rings.map((_, index) => placeRing(index, now.angle, now));
        for (const front of [0, 1]) {
          gl.uniform1f(at.front, front);
          placed.forEach(({ matrix, symbolMatrix, symbolPlace }, index) => {
            drawGlass(rings[index], 0, RING_THICKNESS, matrix, [0, 0, 0]);
            drawGlass(rings[index], 2, GLOW_THICKNESS, matrix, [0, 0, 0]);
            drawGlass(symbols[index], 1, symbolThicknesses[index], symbolMatrix, symbolPlace);
          });
        }
      };
      frame = requestAnimationFrame(draw);
    };

    addEventListener('pointermove', onMove);
    document.documentElement.addEventListener('pointerleave', onLeave);
    start()
      .catch(startSimple)
      .catch(() => {
        // Something did not load, so the plain picture stays.
      });

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      box.style.transform = '';
      removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [src]);

  return (
    <div ref={boxRef} className={`${styles.artwork} ${className}`}>
      <img src={src} alt={alt} width={1448} height={1086} fetchPriority="high" />
      <canvas ref={canvasRef} aria-hidden="true" />
      <canvas ref={simpleRef} aria-hidden="true" />
    </div>
  );
}
