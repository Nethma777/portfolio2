import Sheet from '../components/Sheet';
import { education } from '../content';
import styles from './Education.module.css';

export default function Education() {
  const { university, school, paper } = education;

  return (
    <Sheet id="education" color="dark">
      <h2>{education.title}</h2>
      <div className={`columns ${styles.schools}`}>
        <div>
          <h3 className={styles.large}>{university.name}</h3>
          <p className={`lines ${styles.universityText}`}>{university.lines.join('\n')}</p>
        </div>
        <div>
          <h3 className={styles.small}>{school.name}</h3>
          <p className={`lines ${styles.schoolText}`}>{school.lines.join('\n')}</p>
        </div>
      </div>
      <div className={`columns ${styles.paper}`}>
        <h3 className={styles.large}>{paper.title}</h3>
        <div>
          <p className={styles.paperText}>{paper.text}</p>
          <a className={styles.link} href={paper.url}>
            {paper.link}
          </a>
        </div>
      </div>
    </Sheet>
  );
}
