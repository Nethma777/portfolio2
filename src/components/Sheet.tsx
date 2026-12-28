import type { ReactNode } from 'react';
import styles from './Sheet.module.css';

type SheetProps = {
  id: string;
  color: 'ground' | 'dark' | 'deep';
  background?: ReactNode;
  className?: string;
  children: ReactNode;
};

// One full-width section with a rounded top that overlaps the section before it.
export default function Sheet({ id, color, background, className = '', children }: SheetProps) {
  return (
    <section id={id} className={`${styles.sheet} ${styles[color]} ${className}`}>
      {background}
      <div className={`wrap ${styles.inner}`}>{children}</div>
    </section>
  );
}
