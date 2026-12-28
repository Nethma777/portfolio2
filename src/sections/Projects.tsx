import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent } from 'react';
import Icon from '../components/Icon';
import MovingLights from '../components/MovingLights';
import Sheet from '../components/Sheet';
import { projects } from '../content';
import styles from './Projects.module.css';

const COUNT = projects.list.length;
const STEPS: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

const twoDigits = (number: number) => String(number).padStart(2, '0');

// One picture out of the 3 by 2 grid in projects-icons.webp
function Illustration({ place: [column, row] }: { place: number[] }) {
  return <span className={styles.picture} style={{ backgroundPosition: `${column * 50}% ${row * 100}%` }} />;
}

// On phones the buttons scroll sideways, so bring one of them to the middle.
function showInMiddle(list: HTMLElement, button: HTMLElement) {
  const buttonLeft = button.getBoundingClientRect().left - list.getBoundingClientRect().left;
  list.scrollLeft += buttonLeft - (list.clientWidth - button.offsetWidth) / 2;
}

export default function Projects() {
  const [selected, setSelected] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const project = projects.list[selected];

  // After the last project comes the first one again.
  const next = (selected + 1) % COUNT;
  const previous = (selected - 1 + COUNT) % COUNT;

  useEffect(() => {
    const list = listRef.current!;
    showInMiddle(list, list.children[selected] as HTMLElement);
  }, [selected]);

  // Only for the keyboard: moving a button during a click would make the click miss.
  const onFocus = ({ target }: FocusEvent<HTMLElement>) => {
    if (target.matches(':focus-visible')) showInMiddle(listRef.current!, target);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const step = STEPS[event.key];
    if (!step) return;
    event.preventDefault();
    const target = step > 0 ? next : previous;
    setSelected(target);
    (listRef.current!.children[target] as HTMLElement).focus({ preventScroll: true });
  };

  return (
    <Sheet id="projects" color="ground" background={<MovingLights roaming />} className={styles.projects}>
      <div className={styles.top}>
        <h2>{projects.title}</h2>
        <div className={styles.controls}>
          <span>
            {twoDigits(selected + 1)} / {twoDigits(COUNT)}
          </span>
          <button type="button" aria-label={projects.previous} onClick={() => setSelected(previous)}>
            ←
          </button>
          <button type="button" aria-label={projects.next} onClick={() => setSelected(next)}>
            →
          </button>
        </div>
      </div>
      <div className={styles.layout}>
        <div
          ref={listRef}
          className={styles.list}
          role="group"
          aria-label="Select project"
          onKeyDown={onKeyDown}
          onFocus={onFocus}
        >
          {projects.list.map(({ name, icon }, i) => (
            <button key={name} type="button" aria-pressed={i === selected} onClick={() => setSelected(i)}>
              <Illustration place={icon} />
              {name}
            </button>
          ))}
        </div>
        <article className={styles.panel} aria-live="polite">
          <Illustration place={project.icon} />
          <header>
            <p className={styles.type}>
              {project.type} &nbsp;·&nbsp; {project.date}
            </p>
            <h3>{project.name}</h3>
            <p className={styles.role}>{project.role}</p>
          </header>
          <p className={styles.text}>{project.text}</p>
          <p className={styles.highlight}>{project.highlight}</p>
          <ul>
            {project.tech.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          <footer>
            {project.links.map(({ label, url }) => (
              <a key={url} href={url} target="_blank" rel="noopener">
                {label}
                <Icon name="arrow" />
              </a>
            ))}
          </footer>
        </article>
      </div>
    </Sheet>
  );
}
