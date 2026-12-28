import { useRef, useState } from 'react';
import Icon from '../components/Icon';
import MovingLights from '../components/MovingLights';
import Sheet from '../components/Sheet';
import { about, contact } from '../content';
import styles from './Contact.module.css';

export default function Contact() {
  const [message, setMessage] = useState('');
  const address = useRef<HTMLSpanElement>(null);
  const timer = useRef(0);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setMessage(contact.copied);
    } catch {
      // The browser blocked copying, so select the address for the visitor to copy.
      getSelection()?.selectAllChildren(address.current!);
      setMessage(contact.selected);
    }
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMessage(''), 4000);
  };

  return (
    <Sheet id="contact" color="ground" background={<MovingLights roaming />} className={styles.contact}>
      <div className={styles.card}>
        <img src={contact.artwork} alt="" width={1200} height={960} loading="lazy" className={styles.plane} />
        <p className={styles.status}>{about.availability}</p>
        <h2>{contact.title}</h2>
        <p className={styles.text}>{contact.text}</p>
        <a className={styles.email} href={`mailto:${contact.email}`}>
          <span ref={address}>{contact.email}</span>
          <Icon name="arrow" />
        </a>
        <div className={styles.actions}>
          <button type="button" onClick={copyEmail}>
            <Icon name="copy" />
            {contact.copy}
          </button>
          {contact.links.map(({ icon, label, url }) => (
            <a key={label} href={url} target="_blank" rel="noopener">
              <Icon name={icon} />
              {label}
            </a>
          ))}
        </div>
        <p role="status" className={styles.message}>
          {message}
        </p>
      </div>
      <footer className={styles.footer}>
        <p>
          <Icon name="pin" />
          {about.location}
        </p>
        <p>{contact.references}</p>
      </footer>
    </Sheet>
  );
}
