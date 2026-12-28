import { useCallback, useEffect, useLayoutEffect, type RefObject } from 'react';

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
export const prefersStill = () => reducedMotion.matches;

// How far down the screen the menu bar reaches, in pixels
const menuBottom = () => document.querySelector('nav')!.getBoundingClientRect().bottom;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

// Runs `update` once, then at most once per frame while the page scrolls or changes size.
export function useScrollFrame(update: () => void) {
  useLayoutEffect(() => {
    let frame = 0;
    const request = () => {
      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = 0;
          update();
        });
      }
    };

    update();
    const sizeObserver = new ResizeObserver(request);
    sizeObserver.observe(document.body);
    addEventListener('scroll', request, { passive: true });
    addEventListener('resize', request);
    reducedMotion.addEventListener('change', request);

    return () => {
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      removeEventListener('scroll', request);
      removeEventListener('resize', request);
      reducedMotion.removeEventListener('change', request);
    };
  }, [update]);
}

// Works out where every section belongs on the page. We can't ask the browser,
// because a sticky section reports where it is stuck, not where it started.
function measureSheets(main: HTMLElement) {
  const sheets = [...main.children] as HTMLElement[];
  const overlap = -parseFloat(getComputedStyle(sheets[1]).marginTop);
  let start = main.getBoundingClientRect().top + scrollY;

  return sheets.map((element) => {
    // A section taller than the screen sticks only once its end is reached.
    const stickyTop = Math.min(0, innerHeight - element.offsetHeight);
    const sheet = { element, start, stickyTop, stuckAt: Math.max(0, start - stickyTop) };
    start += element.offsetHeight - overlap;
    return sheet;
  });
}

// Each section stays in place, shrinks and fades while the next one slides over it.
// A section marked data-stays-clear does not fade.
function layOutSheets(main: HTMLElement) {
  const sheets = measureSheets(main);
  sheets.forEach(({ element, start, stickyTop, stuckAt }, i) => {
    element.style.top = `${stickyTop}px`;
    const next = sheets[i + 1];

    // 0 when this section sticks, 1 when the next one covers it completely
    const covered = !next || prefersStill() ? 0 : clamp((scrollY - stuckAt) / (next.start - stuckAt), 0, 1);
    // A section nobody can see rests: its lights, rings and blur stop, which keeps the page fast.
    element.toggleAttribute('data-resting', covered === 1 || start > scrollY + innerHeight);
    if (!next) return;

    const content = element.lastElementChild as HTMLElement;
    content.style.transform = covered ? `translateY(${-70 * covered}px) scale(${1 - 0.06 * covered})` : '';
    const fade = element.dataset.staysClear ? 1 : 1 - 0.75 * covered;
    // Fully covered text is not drawn, but the Tab key and screen readers still reach it.
    content.style.opacity = covered === 1 ? '0' : covered ? `${fade}` : '';
    // Tells the next section how far it has arrived. The glass sections, from Experience to Contact, get frosted with this.
    const arrived = prefersStill() ? 1 : covered;
    next.element.style.setProperty('--arrived', `${arrived}`);
    next.element.toggleAttribute('data-arrived', arrived === 1);
  });
}

// Used for every link that starts with #
function scrollToSection(main: HTMLElement, id: string) {
  const sheets = measureSheets(main);
  const sheet = sheets.find(({ element }) => element.id === id);
  if (!sheet) return;
  // Stop with the section's heading 16px below the menu.
  const headingTop = sheet.start + parseFloat(getComputedStyle(sheet.element).paddingTop);
  scrollTo({ top: headingTop - menuBottom() - 16, behavior: prefersStill() ? 'auto' : 'smooth' });
  // Pressing Tab next continues from the section, not from the menu.
  sheet.element.tabIndex = -1;
  sheet.element.focus({ preventScroll: true });
}

// Pressing Tab can reach something hidden under another section, so scroll it into view.
function showFocused(main: HTMLElement, focused: HTMLElement) {
  const sheets = measureSheets(main);
  const i = sheets.findIndex(({ element }) => element !== focused && element.contains(focused));
  if (i < 0) return;

  const { element, start, stuckAt } = sheets[i];
  const box = focused.getBoundingClientRect();
  const nextTop = sheets[i + 1]?.element.getBoundingClientRect().top ?? innerHeight;
  if (box.top > menuBottom() && box.bottom < Math.min(nextTop, innerHeight)) return;

  const position = start + box.top - element.getBoundingClientRect().top;
  scrollTo({ top: Math.min(stuckAt, position - innerHeight * 0.4) });
}

export function useSlidingSheets(mainRef: RefObject<HTMLElement | null>) {
  useScrollFrame(useCallback(() => layOutSheets(mainRef.current!), [mainRef]));

  useEffect(() => {
    const main = mainRef.current!;
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest('a[href^="#"]');
      if (!link) return;
      event.preventDefault();
      scrollToSection(main, link.getAttribute('href')!.slice(1));
    };
    const onFocus = (event: FocusEvent) => {
      const focused = event.target as HTMLElement;
      if (focused.matches(':focus-visible')) showFocused(main, focused);
    };
    document.addEventListener('click', onClick);
    document.addEventListener('focusin', onFocus);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('focusin', onFocus);
    };
  }, [mainRef]);
}
