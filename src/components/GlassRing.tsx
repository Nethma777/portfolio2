import { glass } from '../theme';
import styles from './GlassRing.module.css';

type GlassRingProps = {
  view: 'turning' | 'closeup' | 'full';
  className?: string;
  label?: string;
};

// 'turning' is the hero ring: 16 views in one image, showing one at a time.
// The other two are plain background pictures that load when they are needed.
export default function GlassRing({ view, className = '', label }: GlassRingProps) {
  if (view === 'turning') {
    return (
      <div
        role="img"
        aria-label={label}
        className={`${styles.turning} ${className}`}
        style={{ backgroundImage: `url(${glass.ringFrames})` }}
      />
    );
  }
  const src = view === 'closeup' ? glass.ringCloseup : glass.ringFull;
  return <img src={src} alt="" loading="lazy" className={`${styles[view]} ${className}`} />;
}
