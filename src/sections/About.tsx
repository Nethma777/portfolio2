import Sheet from '../components/Sheet';
import { about, cv } from '../content';
import styles from './About.module.css';

export default function About() {
  return (
    <Sheet id="about" color="dark">
      <h2>{about.title}</h2>
      <p className={`display ${styles.text}`}>{about.text}</p>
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
