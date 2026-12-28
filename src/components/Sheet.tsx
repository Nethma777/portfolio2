import type { ReactNode } from 'react';
import styles from './Sheet.module.css';

type SheetProps = {
  id: string;
  color: 'ground' | 'dark' | 'deep';
  background?: ReactNode;
  /** Keeps the content at full strength while the next section slides over it */
  staysClear?: boolean;
  className?: string;
  children: ReactNode;
};

// One full-width section with a rounded top that overlaps the section before it.
export default function Sheet({ id, color, background, staysClear, className = '', children }: SheetProps) {
  return (
    <section id={id} data-stays-clear={staysClear} className={`${styles.sheet} ${styles[color]} ${className}`}>
      {background}
      <div className={`wrap ${styles.inner}`}>{children}</div>
    </section>
  );
}
