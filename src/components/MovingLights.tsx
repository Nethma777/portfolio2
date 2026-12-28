import { useEffect, useRef } from 'react';
import { prefersStill } from '../scroll';
import styles from './MovingLights.module.css';

// Soft lights behind a section's content. CSS makes them drift, and this code
// moves them when the mouse is over the section: one follows the mouse, the
// others lean towards it. The CSS transition makes every move ease into place.
// `roaming` lights start around the middle and travel further on their own.
export default function MovingLights({ roaming = false }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lights = box.current!;
    const section = lights.parentElement!;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || prefersStill()) return;
      const { left, top, width } = section.getBoundingClientRect();
      const x = event.clientX - left;
      const y = event.clientY - top;
      lights.style.setProperty('--mouse-x', `${x}px`);
      lights.style.setProperty('--mouse-y', `${y}px`);
      // -1 at the left or top edge of the screen, 1 at the right or bottom edge
      lights.style.setProperty('--lean-x', `${(x / width) * 2 - 1}`);
      lights.style.setProperty('--lean-y', `${(event.clientY / innerHeight) * 2 - 1}`);
      lights.dataset.mouse = 'over';
    };
    const onLeave = () => delete lights.dataset.mouse;

    section.addEventListener('pointermove', onMove);
    section.addEventListener('pointerleave', onLeave);
    return () => {
      section.removeEventListener('pointermove', onMove);
      section.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={box} className={`${styles.lights} ${roaming ? styles.roaming : ''}`} aria-hidden="true">
      <div className={`${styles.light} ${styles.right}`} />
      <div className={`${styles.light} ${styles.left}`} />
      <div className={`${styles.light} ${styles.middle}`} />
      <div className={styles.mouse} />
    </div>
  );
}
