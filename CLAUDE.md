# Kaumi Nethma: portfolio site

A one-page portfolio. The live link goes on Kaumi's CV, so visitors are recruiters with little time and engineers who will look closely.

**The design is finished and approved.** `design/reference.html` is a working version of it. Open it in a browser, scroll it, and read its code. The job is to rebuild it as a clean React project that looks and moves the same. Don't redesign it, and don't add sections, icons, cards or decoration.

## Stack

- React, TypeScript and Vite. Plain CSS with custom properties, one CSS Module per section.
- No UI kit, no Tailwind, no animation library. The scroll effects are about 40 lines of code in the reference.
- Static site: no backend, no contact form, no API keys.
- This folder already holds `CLAUDE.md`, `design/`, `public/` and git history. Set Vite up around them and never delete or overwrite them.
- `design/` is only for comparison. The site must not import anything from it.

```
src/
  content.ts        all text and links, so Kaumi can edit them in one place
  theme.ts          the chosen colour: 'emerald' | 'garnet' | 'midnight'
  App.tsx
  components/       Nav, Sheet, GlassRing, WordReveal
  sections/         Hero, About, Experience, Skills, Projects, Education, Achievements, Contact
  styles/           tokens.css, global.css
public/
  glass/            pre-rendered glass images, three colours
  fonts/            Funnel Display and Funnel Sans (variable, 300 to 800)
```

## Look

Deep, dark, elegant, modern. Huge type, a lot of space, one glowing colour, one big glass object.

| Token | Emerald (default) | Garnet | Midnight |
|---|---|---|---|
| `--g` ground | `#020907` | `#090205` | `#04030C` |
| `--s` dark sheet | `#041A14` | `#21030D` | `#0F0730` |
| `--d` deep sheet | `#06402F` | `#560820` | `#28127A` |
| `--v` vivid | `#0E9464` | `#C0143F` | `#5A32D6` |
| `--l` light | `#B9F5DC` | `#FFC4BE` | `#D3CBFF` |

- Text is white. Main buttons are white with `--g` text. `--l` is only for link hover.
- Sheet colours in order: Hero g, About s, Experience g, Skills d, Projects g, Education s, Achievements d, Contact g.
- Funnel Display for headings and large text, Funnel Sans for reading text. Take sizes, weights and spacing from the reference.
- Real glass panels appear in only three places: the menu bar, the project panel, and the LinkedIn and GitHub buttons.

**Never add:** pastel colours, small floating objects, icons, emoji, gradient text, bento grids, rows of cards, numbered labels like 01 / 02, small all-caps labels, skill percentage bars, typewriter text, or fade-up on every section.

## The glass ring

A Möbius ring, one ribbon whose front and back are the same surface. It is Kaumi's full-stack idea: front end and back end as one continuous piece.

- `{colour}-ring-frames.webp`: 16 views in a 4 by 4 grid, each 760 by 760. Hero only. The pointer's horizontal position picks the frame, using `background-position`.
- `{colour}-ring-closeup.webp`: behind Projects.
- `{colour}-ring-full.webp`: beside Contact.
- `{colour}-portrait.webp`: a stand-in for Kaumi's photo.

Load only the chosen colour's images. Preload the hero ones and lazy-load the rest.

## Movement

1. **Sliding sheets.** Each section is `position: sticky` with a rounded top and slides over the one before. The covered section shrinks slightly and fades. A section taller than the screen scrolls to its end first.
2. **About text** lights up word by word while scrolling.
3. **Ring** turns with the pointer.
4. **Skills and Experience rows:** pointing at one dims the others.
5. **Projects:** clicking a name changes the glass panel.

Sticky sections break normal `#` links, so menu clicks need the calculated scroll position used in the reference.

With `prefers-reduced-motion`, nothing moves or fades and all text is fully visible.

## Content

Copy the text exactly from the reference into `content.ts`. Never invent facts, numbers, links or testimonials. Ask Kaumi if something is missing.

**Never publish:** her referees' names or contact details, her phone number, her home area beyond "Moratuwa, Sri Lanka", or the names of Genesis IT Labs' clients.

Two pieces come later. Build the site so that adding the file is enough, with one switch each in `content.ts`:

- **Photo:** `public/me.png`, a cut-out with a transparent background. Until then show the stand-in portrait. Don't show the words "Your photo here" on the site.
- **CV:** `public/Kaumi-Nethma-CV.pdf`. Until then hide the "Download my CV" button.

## Quality bar

- Matches the reference side by side at 1440x900, 1280x800 and 390x844.
- No sideways scrolling from 360px to 1920px.
- Works with keyboard only. Focus is always visible. The project list says which item is selected.
- Lighthouse on mobile: performance 90+, accessibility 95+.
- No console errors. `npm run build` passes with no TypeScript errors.
- Page title, description, favicon and a 1200x630 share image in the same style.

## How to work

1. Go step by step and stop where Kaumi's prompt says to stop.
2. After each step, open the site and `design/reference.html` with Playwright, take the same screenshots of both, look at them, and fix the differences before showing Kaumi.
3. Use Context7 for current docs instead of guessing.
4. Prefer simple code with clear names. Kaumi must be able to explain it in an interview, so finish each step with a short, plain explanation.
5. Commit only after Kaumi approves a step, with a short message.
