export type Theme = 'emerald' | 'garnet' | 'midnight';

// Change this one word to change the colour of the sections below Education.
// Everything above that, and the menu, stays emerald to match the artwork.
export const theme: Theme = 'emerald';

// The glass images for the chosen colour. No other colour is ever loaded.
export const glass = {
  ringFull: `/glass/${theme}-ring-full.webp`,
};
