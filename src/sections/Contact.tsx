import GlassRing from '../components/GlassRing';
import Sheet from '../components/Sheet';
import { contact } from '../content';
import styles from './Contact.module.css';

export default function Contact() {
  return (
    <Sheet
      id="contact"
      color="ground"
      className={styles.contact}
      background={
        <>
          <GlassRing view="full" className={styles.ring} />
          <div className={styles.shade} />
        </>
      }
    >
      <h2 className={`lines ${styles.title}`}>{contact.title.join('\n')}</h2>
      <p className={`display ${styles.email}`}>{contact.email}</p>
      <div className={styles.actions}>
        <button type="button" className="button primary">
          {contact.copy}
        </button>
        {contact.links.map((link) => (
          <a key={link.label} className="button glass" href={link.url}>
            {link.label}
          </a>
        ))}
      </div>
      <p className={styles.references}>{contact.references}</p>
    </Sheet>
  );
}
