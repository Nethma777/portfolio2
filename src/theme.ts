export type Theme = 'emerald' | 'garnet' | 'midnight';

// Change this one word to change the colour of the whole site.
export const theme: Theme = 'emerald';

// The glass images for the chosen colour. No other colour is ever loaded.
export const glass = {
  ringFrames: `/glass/${theme}-ring-frames.webp`,
  ringCloseup: `/glass/${theme}-ring-closeup.webp`,
  ringFull: `/glass/${theme}-ring-full.webp`,
  portrait: `/glass/${theme}-portrait.webp`,
};
