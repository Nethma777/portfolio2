import Sheet from '../components/Sheet';
import { achievements } from '../content';
import styles from './Achievements.module.css';

export default function Achievements() {
  return (
    <Sheet id="achievements" color="deep">
      <h2>{achievements.title}</h2>
      <p className={styles.intro}>{achievements.intro}</p>
      <p className={`display ${styles.events}`}>{achievements.events}</p>
      <div className={styles.others}>
        {achievements.others.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
    </Sheet>
  );
}
