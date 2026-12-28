import { useEffect, useState } from 'react';
import { prefersStill } from '../scroll';
import { glass } from '../theme';
import styles from './GlassRing.module.css';

type TurningRingProps = { className: string; label: string };

// The hero ring: 16 views in one 4 by 4 image. The pointer's position picks the view.
export function TurningRing({ className, label }: TurningRingProps) {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const turn = (event: PointerEvent) => {
      if (prefersStill()) return;
      const next = Math.round((event.clientX / innerWidth) * 15);
      setFrame(Math.min(15, Math.max(0, next)));
    };
    addEventListener('pointermove', turn);
    return () => removeEventListener('pointermove', turn);
  }, []);

  const column = frame % 4;
  const row = Math.floor(frame / 4);
  return (
    <div
      role="img"
      aria-label={label}
      className={`${styles.turning} ${className}`}
      style={{
        backgroundImage: `url(${glass.ringFrames})`,
        backgroundPosition: `${(column * 100) / 3}% ${(row * 100) / 3}%`,
      }}
    />
  );
}

type GlassRingProps = { view: 'closeup' | 'full'; className: string };

// A still background picture of the ring, loaded when it is needed.
export default function GlassRing({ view, className }: GlassRingProps) {
  const src = view === 'closeup' ? glass.ringCloseup : glass.ringFull;
  return <img src={src} alt="" loading="lazy" className={`${styles[view]} ${className}`} />;
}
