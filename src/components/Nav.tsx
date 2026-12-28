import { useCallback, useState } from 'react';
import { menu } from '../content';
import { useScrollFrame } from '../scroll';
import styles from './Nav.module.css';

// The current section is the last one whose top has passed the middle of the screen.
function findCurrentSection() {
  const sections = [...document.querySelectorAll('main > [id]')];
  return sections.filter((section) => section.getBoundingClientRect().top <= innerHeight / 2).pop()?.id;
}

export default function Nav() {
  const [current, setCurrent] = useState<string | undefined>('about');
  useScrollFrame(useCallback(() => setCurrent(findCurrentSection()), []));

  return (
    <div className={styles.holder}>
      <nav aria-label="Sections" className={styles.bar}>
        {menu.map((item) => (
          <a key={item.id} href={`#${item.id}`} aria-current={item.id === current ? 'true' : undefined}>
            {item.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
