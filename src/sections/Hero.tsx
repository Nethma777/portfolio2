import GlassRing from '../components/GlassRing';
import { hero, photo } from '../content';
import { glass } from '../theme';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <header id="top" className={styles.hero}>
      <div className={styles.glow} />
      <GlassRing view="turning" className={styles.ring} label={hero.ringAlt} />
      <img
        className={styles.portrait}
        src={photo.ready ? photo.src : glass.portrait}
        alt={photo.ready ? photo.alt : hero.portraitAlt}
      />
      <div className={styles.fade} />
      <div className={`wrap ${styles.inner}`}>
        <h1 className={styles.name}>{hero.name}</h1>
        <div className={styles.intro}>
          <p className={styles.role}>{hero.role}</p>
          <a className="button primary" href="#contact">
            {hero.button}
          </a>
        </div>
      </div>
    </header>
  );
}
