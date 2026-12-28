import Sheet from '../components/Sheet';
import { experience } from '../content';
import styles from './Experience.module.css';

export default function Experience() {
  return (
    <Sheet id="experience" color="ground">
      <h2>{experience.title}</h2>
      <div className={`columns ${styles.job}`}>
        <div>
          <h3 className={styles.company}>{experience.company}</h3>
          <p className={`lines ${styles.role}`}>{`${experience.role}\n${experience.dates}`}</p>
        </div>
        <p className={styles.summary}>{experience.summary}</p>
      </div>
      <div className={`rows ${styles.rows}`}>
        {experience.work.map((item) => (
          <div key={item.name} className={`columns row ${styles.row}`}>
            <h3 className={styles.name}>{item.name}</h3>
            <p className={styles.text}>{item.text}</p>
          </div>
        ))}
      </div>
    </Sheet>
  );
}
