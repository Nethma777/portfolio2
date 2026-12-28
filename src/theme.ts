export type Theme = 'emerald' | 'garnet' | 'midnight';

// Change this one word to change the colour of the sections below About.
// About and the menu stay emerald, to match the artwork in public/kaumi.png.
export const theme: Theme = 'emerald';

// The glass images for the chosen colour. No other colour is ever loaded.
export const glass = {
  ringCloseup: `/glass/${theme}-ring-closeup.webp`,
  ringFull: `/glass/${theme}-ring-full.webp`,
};
