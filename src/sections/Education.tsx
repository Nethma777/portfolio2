import Icon from '../components/Icon';
import MovingLights from '../components/MovingLights';
import OrbitingRings from '../components/OrbitingRings';
import { cap } from '../components/orbits';
import Sheet from '../components/Sheet';
import { education } from '../content';
import styles from './Education.module.css';

export default function Education() {
  const { university, paper, school } = education;

  return (
    <Sheet id="education" color="ground" background={<MovingLights roaming />} className={styles.education}>
      <h2 className={styles.title}>{education.title}</h2>
      <article className={`${styles.glass} ${styles.degree}`}>
        <div className={styles.artwork}>
          <OrbitingRings orbit={cap} />
        </div>
        <p className={styles.dates}>{university.dates}</p>
        <h3>{university.name}</h3>
        <p className={styles.degreeName}>{university.degree}</p>
        <dl>
          <div>
            <dt>{university.classLabel}</dt>
            <dd>{university.class}</dd>
          </div>
          <div>
            <dt>{university.gradeLabel}</dt>
            <dd>
              {university.grade} <span>{university.gradeOutOf}</span>
            </dd>
          </div>
        </dl>
      </article>
      <div className={styles.grid}>
        <article className={`${styles.glass} ${styles.card}`}>
          <p className={styles.label}>
            <Icon name="document" />
            {paper.type} &nbsp;·&nbsp; {paper.date}
          </p>
          <h3>{paper.title}</h3>
          <p className={styles.text}>{paper.text}</p>
          <a href={paper.url} target="_blank" rel="noopener">
            {paper.link}
            <Icon name="arrow" />
          </a>
        </article>
        <article className={`${styles.glass} ${styles.card}`}>
          <p className={styles.label}>
            <Icon name="school" />
            {school.type} &nbsp;·&nbsp; {school.date}
          </p>
          <h3>{school.name}</h3>
          <ul>
            {school.results.map(({ exam, result }) => (
              <li key={exam}>
                {exam} <strong>{result}</strong>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </Sheet>
  );
}
