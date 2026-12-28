import Sheet from '../components/Sheet';
import WordReveal from '../components/WordReveal';
import { about, cv } from '../content';
import styles from './About.module.css';

export default function About() {
  return (
    <Sheet id="about" color="dark">
      <h2>{about.title}</h2>
      <WordReveal className={`display ${styles.text}`} text={about.text} />
      <div className={styles.actions}>
        {cv.ready && (
          <a className="button primary" href={cv.href} download>
            {cv.label}
          </a>
        )}
        <p className={styles.availability}>{about.availability}</p>
      </div>
    </Sheet>
  );
}
