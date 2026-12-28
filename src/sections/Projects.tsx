import { useState } from 'react';
import GlassRing from '../components/GlassRing';
import Sheet from '../components/Sheet';
import { projects } from '../content';
import styles from './Projects.module.css';

export default function Projects() {
  const [selected, setSelected] = useState(projects.list[0]);

  return (
    <Sheet
      id="projects"
      color="ground"
      background={
        <>
          <GlassRing view="closeup" className={styles.ring} />
          <div className={styles.shade} />
        </>
      }
    >
      <h2>{projects.title}</h2>
      <div className={`columns ${styles.layout}`}>
        <div className={styles.list}>
          {projects.list.map((project) => (
            <button
              key={project.name}
              type="button"
              aria-pressed={project === selected}
              className={styles.project}
              onClick={() => setSelected(project)}
            >
              {project.name}
            </button>
          ))}
        </div>
        <div className={`glass ${styles.panel}`} aria-live="polite">
          <div>
            <p className={styles.meta}>{selected.meta}</p>
            <p className={`display ${styles.text}`}>{selected.text}</p>
          </div>
          <div>
            <p className={styles.tech}>{selected.tech}</p>
            <a className={`button primary ${styles.code}`} href={selected.url}>
              {projects.button}
            </a>
          </div>
        </div>
      </div>
    </Sheet>
  );
}
