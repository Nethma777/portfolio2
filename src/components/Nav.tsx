import { menu } from '../content';
import styles from './Nav.module.css';

export default function Nav() {
  return (
    <nav aria-label="Sections" className={styles.bar}>
      {menu.map((item) => (
        <a key={item.id} href={`#${item.id}`} className={item.onPhone ? undefined : styles.wideOnly}>
          {item.label}
        </a>
      ))}
    </nav>
  );
}
