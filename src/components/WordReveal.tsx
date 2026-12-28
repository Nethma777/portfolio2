import { useCallback, useRef } from 'react';
import { prefersStill, useScrollFrame } from '../scroll';

type WordRevealProps = { text: string; className: string };

// Text that lights up word by word as it moves up the screen.
export default function WordReveal({ text, className }: WordRevealProps) {
  const paragraph = useRef<HTMLParagraphElement>(null);

  const lightWords = useCallback(() => {
    const words = [...paragraph.current!.children] as HTMLElement[];
    const { top, height } = paragraph.current!.getBoundingClientRect();
    // 0 when the text enters near the bottom of the screen, 1 when every word is lit
    const progress = prefersStill() ? 2 : (innerHeight * 0.86 - top) / (innerHeight * 0.36 + height * 0.7);

    words.forEach((word, i) => {
      // About six words are part-way lit at any moment.
      const light = (progress * (words.length + 6) - i) / 6;
      word.style.opacity = `${Math.min(1, Math.max(0.2, light))}`;
    });
  }, []);
  useScrollFrame(lightWords);

  return (
    <p ref={paragraph} className={className}>
      {text.split(' ').map((word, i) => (
        <span key={i}>{`${word} `}</span>
      ))}
    </p>
  );
}
