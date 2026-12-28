import react from '@vitejs/plugin-react';
import { defineConfig, type HtmlTagDescriptor, type Plugin } from 'vite';
import { about, page } from './src/content.ts';
import { theme } from './src/theme.ts';

const meta = (attrs: Record<string, string>): HtmlTagDescriptor => ({ tag: 'meta', attrs, injectTo: 'head' });

// Fills in the <head> of index.html from content.ts and theme.ts, so the title,
// link preview and colour are there before any JavaScript runs. It also tells the
// browser to fetch the opening artwork early.
function pageHead(): Plugin {
  return {
    name: 'page-head',
    transformIndexHtml: (html) => ({
      html: html.replace('<html lang="en">', `<html lang="en" data-theme="${theme}">`),
      tags: [
        { tag: 'title', children: page.title, injectTo: 'head' },
        meta({ name: 'description', content: page.description }),
        { tag: 'link', attrs: { rel: 'canonical', href: `${page.address}/` }, injectTo: 'head' },
        meta({ property: 'og:type', content: 'website' }),
        meta({ property: 'og:url', content: `${page.address}/` }),
        meta({ property: 'og:title', content: page.title }),
        meta({ property: 'og:description', content: page.description }),
        meta({ property: 'og:image', content: `${page.address}/share.jpg` }),
        meta({ property: 'og:image:width', content: '1200' }),
        meta({ property: 'og:image:height', content: '630' }),
        meta({ property: 'og:image:alt', content: page.shareImageAlt }),
        meta({ name: 'twitter:card', content: 'summary_large_image' }),
        {
          tag: 'link',
          attrs: { rel: 'preload', as: 'image', href: about.artwork, fetchpriority: 'high' },
          injectTo: 'head',
        },
      ],
    }),
  };
}

export default defineConfig({ plugins: [react(), pageHead()] });
