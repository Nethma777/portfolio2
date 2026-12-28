import Icon from '../components/Icon';
import MovingLights from '../components/MovingLights';
import OrbitingRings from '../components/OrbitingRings';
import { laptop } from '../components/orbits';
import Sheet from '../components/Sheet';
import { achievements } from '../content';
import styles from './Achievements.module.css';

export default function Achievements() {
  const { events, community } = achievements;
  const [rotaract, leo] = community.clubs;

  return (
    <Sheet id="achievements" color="ground" background={<MovingLights roaming />} className={styles.achievements}>
      <h2 className={styles.title}>{achievements.title}</h2>
      <article className={`${styles.glass} ${styles.events}`}>
        <div className={styles.artwork}>
          <OrbitingRings orbit={laptop} />
        </div>
        <h3>{events.title}</h3>
        <ul>
          {events.list.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </article>
      <article className={`${styles.glass} ${styles.community}`}>
        <Icon name="people" />
        <div>
          <h3>{community.title}</h3>
          <p>
            {community.text} <strong>{rotaract}</strong> and <strong>{leo}</strong> {community.place}
          </p>
        </div>
      </article>
    </Sheet>
  );
}
