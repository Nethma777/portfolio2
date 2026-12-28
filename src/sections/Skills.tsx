import { useState } from 'react';
import Icon from '../components/Icon';
import MovingLights from '../components/MovingLights';
import OrbitingCube from '../components/OrbitingCube';
import Sheet from '../components/Sheet';
import { skills } from '../content';
import styles from './Skills.module.css';

const ALL = skills.filters[0];

export default function Skills() {
  const [filter, setFilter] = useState<(typeof skills.filters)[number]>(ALL);
  const groups = skills.groups.filter((group) => filter === ALL || group.filter === filter);

  return (
    <Sheet id="skills" color="ground" background={<MovingLights roaming />} staysClear className={styles.skills}>
      <div className={styles.layout}>
        <div className={styles.top}>
          <h2>{skills.title}</h2>
          <div className={styles.filters} role="group" aria-label="Filter skills">
            {skills.filters.map((name) => (
              <button key={name} type="button" aria-pressed={name === filter} onClick={() => setFilter(name)}>
                {name}
              </button>
            ))}
          </div>
        </div>
        <div className={styles.grid}>
          <div className={`${styles.artwork} ${filter === ALL ? '' : styles.filtered}`}>
            <OrbitingCube cube={skills.cube} bead={skills.bead} />
          </div>
          {groups.map((group) => (
            <article key={group.name} className={styles.card}>
              <h3>
                <Icon name={group.icon} />
                {group.name}
              </h3>
              <ul>
                {group.list.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </Sheet>
  );
}
