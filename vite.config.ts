import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { photo } from './src/content.ts';
import { glass, theme } from './src/theme.ts';

// Writes the chosen colour into index.html and preloads the hero's images,
// so the browser starts fetching them before any JavaScript runs.
function heroPreload(): Plugin {
  const images = [glass.ringFrames, photo.ready ? photo.src : glass.portrait];
  return {
    name: 'hero-preload',
    transformIndexHtml: (html) => ({
      html: html.replace('<html lang="en">', `<html lang="en" data-theme="${theme}">`),
      tags: images.map((href) => ({
        tag: 'link',
        attrs: { rel: 'preload', as: 'image', href },
        injectTo: 'head',
      })),
    }),
  };
}

export default defineConfig({ plugins: [react(), heroPreload()] });
