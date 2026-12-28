import { useEffect, useRef } from 'react';
import { prefersStill } from '../scroll';
import styles from './GlassName.module.css';

// The mouse light's strength when the mouse is away. At exactly 0, Chrome paints the letters black.
const LIGHT_OFF = 0.01;
const LIGHT_ON = 1.2;

// How close the mouse must be to affect a letter, in letter heights
const REACH = 1.5;

type GlassNameProps = { name: string; className: string };

// A name in glass letters. Letters near the mouse lift, lean and catch its light.
// The filter at the end shapes the glass, and GlassName.module.css moves the letters.
export default function GlassName({ name, className }: GlassNameProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const lampRef = useRef<SVGFEPointLightElement>(null);
  const shineRef = useRef<SVGFESpecularLightingElement>(null);

  useEffect(() => {
    const heading = ref.current!;
    const lamp = lampRef.current!;
    const shine = shineRef.current!;
    const letters = [...heading.querySelectorAll<HTMLElement>('[data-letter]')];
    const strengths = letters.map(() => 0);
    const mouse = { x: 0, y: 0, here: false };
    let frame = 0;

    const draw = () => {
      frame = 0;
      const box = heading.getBoundingClientRect();
      const size = parseFloat(getComputedStyle(heading).fontSize);
      let moving = false;

      letters.forEach((letter, i) => {
        // The mouse's place, measured from the middle of this letter
        const x = mouse.x - box.left - letter.offsetLeft - letter.offsetWidth / 2;
        const y = mouse.y - box.top - letter.offsetTop - letter.offsetHeight / 2;
        const closeness = Math.max(0, 1 - Math.hypot(x, y) / (size * REACH));
        const goal = mouse.here ? closeness * closeness * (3 - 2 * closeness) : 0;

        // Move part of the way each frame, so letters ease up and settle back.
        strengths[i] += (goal - strengths[i]) * 0.16;
        if (Math.abs(goal - strengths[i]) > 0.002) moving = true;
        else strengths[i] = goal;

        letter.style.setProperty('--near', strengths[i].toFixed(3));
        if (mouse.here) {
          letter.style.setProperty('--x', `${x.toFixed(1)}px`);
          letter.style.setProperty('--y', `${y.toFixed(1)}px`);
          letter.style.setProperty('--lean', Math.max(-1, Math.min(1, x / size)).toFixed(3));
        }
      });
      // The lamp hangs over the mouse and lights up the edges of the letters below it.
      if (mouse.here) {
        lamp.setAttribute('x', (mouse.x - box.left).toFixed(1));
        lamp.setAttribute('y', (mouse.y - box.top).toFixed(1));
        lamp.setAttribute('z', (size * 0.55).toFixed(1));
      }
      shine.setAttribute('specularConstant', Math.max(LIGHT_OFF, Math.max(...strengths) * LIGHT_ON).toFixed(3));
      if (moving) wake();
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const onMove = (event: PointerEvent) => {
      const { left, right, top, bottom } = heading.getBoundingClientRect();
      const reach = bottom - top;
      const { clientX: x, clientY: y } = event;
      const here =
        !prefersStill() && x > left - reach && x < right + reach && y > top - reach && y < bottom + reach;
      if (!here && !mouse.here) return;
      Object.assign(mouse, { x, y, here });
      wake();
    };
    const onLeave = () => {
      mouse.here = false;
      wake();
    };
    // After a touch there is no mouse left on the page, so the letters settle.
    const onLift = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') onLeave();
    };

    addEventListener('pointermove', onMove);
    addEventListener('pointerdown', onMove);
    addEventListener('pointerup', onLift);
    addEventListener('pointercancel', onLift);
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('pointermove', onMove);
      removeEventListener('pointerdown', onMove);
      removeEventListener('pointerup', onLift);
      removeEventListener('pointercancel', onLift);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [name]);

  // Screen readers and search engines get the plain name, not single letters.
  return (
    <h1 ref={ref} className={`${styles.name} ${className}`}>
      <span className={styles.plain}>{name}</span>
      <span aria-hidden="true">
        {name.split(' ').map((word, i) => (
          <span key={i}>
            {i > 0 && ' '}
            <span className={styles.word}>
              {[...word].map((letter, j) => (
                <span key={j} className={styles.letter} data-letter>
                  {letter}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
      <svg className={styles.plain} aria-hidden="true">
        <filter id="glass-letters" x="-5%" y="-30%" width="110%" height="160%" colorInterpolationFilters="sRGB">
          {/* The shape of the letters, with softly rounded corners */}
          <feGaussianBlur in="SourceAlpha" stdDeviation="1" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 9 -1.3" result="shape" />
          <feComposite in="SourceGraphic" in2="shape" operator="in" result="glass" />
          {/* A blurred copy acts as the rounded surface */}
          <feGaussianBlur in="shape" stdDeviation="3.2" result="surface" />
          {/* The glass gets gently lighter towards its edges, with no line around it */}
          <feFlood floodColor="#c4ffe6" floodOpacity="0.55" />
          <feComposite in2="shape" operator="in" />
          <feComposite in2="surface" operator="out" result="edges" />
          {/* A soft fixed light from the top left */}
          <feSpecularLighting in="surface" surfaceScale="5" specularConstant="0.95" specularExponent="16" lightingColor="#fff">
            <feDistantLight azimuth="240" elevation="42" />
          </feSpecularLighting>
          <feGaussianBlur stdDeviation="0.7" />
          <feComposite in2="shape" operator="in" result="highlight" />
          {/* The light that follows the mouse */}
          <feSpecularLighting
            ref={shineRef}
            in="surface"
            surfaceScale="5"
            specularConstant={LIGHT_OFF}
            specularExponent="9"
            lightingColor="#d9fff0"
          >
            <fePointLight ref={lampRef} x="0" y="0" z="40" />
          </feSpecularLighting>
          <feComposite in2="shape" operator="in" result="mouse-light" />
          <feMerge>
            <feMergeNode in="glass" />
            <feMergeNode in="edges" />
            <feMergeNode in="highlight" />
            <feMergeNode in="mouse-light" />
          </feMerge>
        </filter>
      </svg>
    </h1>
  );
}
