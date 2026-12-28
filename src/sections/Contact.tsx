import { useEffect, useState } from 'react';
import GlassRing from '../components/GlassRing';
import Sheet from '../components/Sheet';
import { contact } from '../content';
import styles from './Contact.module.css';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  // If the browser blocks copying, the address is still on the page to select.
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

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
        <button type="button" className="button primary" aria-live="polite" onClick={copyEmail}>
          {copied ? contact.copied : contact.copy}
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
