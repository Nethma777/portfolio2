import { glass } from '../theme';

// A still picture of the ring beside Contact, loaded when it is needed.
export default function GlassRing({ className }: { className: string }) {
  return <img src={glass.ringFull} alt="" loading="lazy" className={className} style={{ objectFit: 'contain' }} />;
}
