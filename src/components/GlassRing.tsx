import { glass } from '../theme';
import styles from './GlassRing.module.css';

type GlassRingProps = { view: 'closeup' | 'full'; className: string };

// A still background picture of the ring, loaded when it is needed.
export default function GlassRing({ view, className }: GlassRingProps) {
  const src = view === 'closeup' ? glass.ringCloseup : glass.ringFull;
  return <img src={src} alt="" loading="lazy" className={`${styles[view]} ${className}`} />;
}
