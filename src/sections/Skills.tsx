import Sheet from '../components/Sheet';
import { skills } from '../content';
import styles from './Skills.module.css';

export default function Skills() {
  return (
    <Sheet id="skills" color="deep">
      <h2>{skills.title}</h2>
      <div className={`rows ${styles.rows}`}>
        {skills.groups.map((group) => (
          <div key={group.name} className={`columns row ${styles.row}`}>
            <h3 className={styles.name}>{group.name}</h3>
            <p className={`display ${styles.list}`}>{group.list}</p>
          </div>
        ))}
      </div>
    </Sheet>
  );
}
