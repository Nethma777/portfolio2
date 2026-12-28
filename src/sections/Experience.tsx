import Icon from '../components/Icon';
import MovingLights from '../components/MovingLights';
import Sheet from '../components/Sheet';
import { experience } from '../content';
import styles from './Experience.module.css';

export default function Experience() {
  return (
    <Sheet id="experience" color="ground" background={<MovingLights />} className={styles.experience}>
      <h2 className={styles.title}>{experience.title}</h2>
      <div className={`${styles.glass} ${styles.job}`}>
        <img className={styles.artwork} src={experience.artwork} alt="" width="1200" height="800" loading="lazy" />
        <h3 className={styles.company}>{experience.company}</h3>
        <ol className={styles.roles}>
          {experience.roles.map((role) => (
            <li key={role.title}>
              <div>
                {role.title}
                <span className={styles.length}>{role.length}</span>
              </div>
            </li>
          ))}
        </ol>
        <p className={styles.summary}>{experience.summary}</p>
      </div>
      <h3 className={styles.subtitle}>{experience.expertiseTitle}</h3>
      <div className={styles.cards}>
        {experience.expertise.map((item) => (
          <article key={item.name} className={`${styles.glass} ${styles.card}`}>
            <Icon name={item.icon} />
            <h4>{item.name}</h4>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </Sheet>
  );
}
