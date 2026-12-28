import Artwork from '../components/Artwork';
import GlassName from '../components/GlassName';
import Icon from '../components/Icon';
import { about, cv, links } from '../content';
import styles from './About.module.css';

// The opening screen. The artwork adds the 3D rings and symbols by itself.
export default function About() {
  return (
    <header id="about" className={styles.about}>
      <div className={styles.frame}>
        <div className={styles.layout}>
          <div className={styles.copy}>
            <p className={styles.status}>
              <span className={styles.dot} />
              {about.availability}
            </p>
            <GlassName className={styles.name} name={about.name} />
            <p className={styles.role}>{about.role}</p>
            <p className={styles.text}>{about.text}</p>
            <p className={styles.status}>
              <Icon name="pin" />
              {about.location}
            </p>
            <ul className={styles.highlights}>
              {about.highlights.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong>
                  {item.text}
                </li>
              ))}
            </ul>
            <div className={styles.actions}>
              <a className={`${styles.button} ${styles.bright}`} href="#contact">
                {about.button}
                <Icon name="arrow" />
              </a>
              {cv.ready && (
                <a className={styles.button} href={cv.href} download>
                  {cv.label}
                  <Icon name="download" />
                </a>
              )}
            </div>
            <div className={styles.social}>
              <a href={links.github} aria-label="GitHub">
                <Icon name="github" />
              </a>
              <a href={links.linkedin} aria-label="LinkedIn">
                <Icon name="linkedin" />
              </a>
            </div>
          </div>
          <Artwork className={styles.artwork} src={about.artwork} alt={about.artworkAlt} />
        </div>
      </div>
    </header>
  );
}
