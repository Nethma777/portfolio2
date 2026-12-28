# Kaumi Nethma: portfolio site

A one-page portfolio. The live link goes on Kaumi's CV, so visitors are recruiters with little time and engineers who will look closely.

**The design is finished and approved.** `design/reference.html` is a working version of it. Open it in a browser, scroll it, and read its code. The job is to rebuild it as a clean React project that looks and moves the same. Don't redesign it, and don't add sections, icons, cards or decoration.

**Seven parts have changed since then:** Kaumi replaced the hero and About sections with one new opening section, and redesigned Experience, Skills, Projects, Education, Achievements and Contact. Each is described in its own part below. Where this file and the reference disagree about them, this file is right.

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
  components/       Nav, Sheet, Icon, MovingLights, OrbitingRings (with orbits.ts), Artwork (with rings.ts, artworkShader.ts and simpleRings.ts)
  sections/         About, Experience, Skills, Projects, Education, Achievements, Contact
  styles/           tokens.css, global.css
public/
  glass/            pre-rendered glass images, three colours
  kaumi*.webp       the opening artwork and its layers
  experience-stack.webp  the glass stack in Experience
  skills-*.webp     the glass cube in Skills and the bead on its rings
  projects-icons.webp  the five glass illustrations in Projects
  education-*.webp  the graduation cap in Education and the bead on its ring
  achievements-laptop.webp  the glass laptop in Achievements
  contact-plane.webp  the glass paper airplane in Contact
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

- Sheet colours in order: About (its own dark green), Experience, Skills, Projects, Education, Achievements and Contact (the same dark green, with moving lights).
- Every section uses Arial now. The Funnel fonts are no longer loaded.
- Real glass panels appear in only eight places: the menu bar, the opening section's buttons, the Experience panels, the Skills cards, the project buttons and panel, the Education cards, the Achievements panels, and the Contact card.

**Never add:** pastel colours, small floating objects, icons (except in the opening section, Experience, Skills, Projects, Education, Achievements and Contact), emoji, gradient text, bento grids, rows of cards (except in Experience, Skills and Education), numbered labels like 01 / 02, small all-caps labels, skill percentage bars, typewriter text, or fade-up on every section.

## The opening section

Kaumi's name and details on the left, their artwork on the right. On phones the artwork goes below the text. The opening section and the menu use Arial and always stay emerald.

- `kaumi.webp`: the full artwork, shown first. It stays as a still picture with reduced motion. The original is `kaumi-about/kaumi.png`, which is not part of the site.
- `kaumi-no-rings.webp`, `kaumi-cutout.webp`, `kaumi-depth.webp`: the artwork without its painted rings, where the figure is, and how near each part is.
- The three glass rings and their symbols are real 3D shapes drawn with WebGL, with no library. They pass behind and in front of the figure and must never cross the face. Slow phones get a less sharp version first. If that is still too slow, or the device cannot do 3D, `simpleRings.ts` draws the same rings with plain lines, so they always rotate.
- Never redraw or change Kaumi's face or figure.

## The Experience section

The design is `experience-glass/index.html`, with screenshots at 1440 and 390 beside it. Like the opening section, it uses Arial and always stays emerald.

- One glass panel for Genesis IT Labs: two roles of seven months each, from Software Engineer Intern to Associate Software Engineer, and a short summary.
- Four capability cards, always visible: four columns on wide screens, two on tablets, one on phones.
- `experience-stack.webp` is decoration, shown with `mix-blend-mode: screen`. Its background is transparent, so the lights show behind it. The original is `experience-glass/stack.png`, which is not part of the site.
- The section is a sheet of glass. While it slides over About, About blurs more and more until it is gone. `scroll.ts` sets `--arrived` from 0 to 1 for this.
- `MovingLights` drift behind the panels. One light follows the mouse and the others lean towards it. With reduced motion they stay still.
- Leave out dates, client and project names, project counts and specific technology names.

## The Skills section

Kaumi supplied this design too. Like Experience, it is a sheet of glass in Arial that blurs the section before it, with moving lights behind the cards.

- Eight cards with every skill as text: three columns on wide screens, two on tablets, one on phones.
- Four filter buttons (All, Development, Data, Tools & practices) that say which one is pressed. All is on at first.
- The glass cube is decoration: in the middle of the grid with All, beside the heading below 981px. Its colours are already adjusted, so it needs no CSS filter.
- `OrbitingRings` draws two glass rings with three beads that turn slowly around the cube, using `skills-cube-only.webp` and `skills-bead.webp`. Both were made from `skills-cube.webp`, the original picture with painted rings, which is no longer shown.
- Skills never fade: not when pointing at a card, and not while Projects slides over (`staysClear` on `Sheet`).
- `MovingLights roaming` makes the lights travel further on their own.

## The Projects section

Kaumi supplied this design too. Like Skills, it is a sheet of glass in Arial that blurs the section before it, with `MovingLights roaming` behind it.

- Five project buttons on the left and one glass panel on the right. Below 851px the buttons become a row that scrolls sideways above the panel.
- Choosing a project changes the illustration, role, text, highlight, technologies and links together. The previous and next buttons and the arrow keys go round in a circle. Dengue prediction is first.
- `projects-icons.webp` holds the five illustrations in a 3 by 2 grid, shown with `mix-blend-mode: screen`. Its colours are already adjusted and its background is transparent, so it needs no CSS filter.

## The Education section

Kaumi supplied this design too. It is another sheet of glass in Arial that blurs the section before it, with `MovingLights roaming` behind it.

- One wide panel for the degree, with the honours and CGPA prominent. Below it, the IEEE paper in a panel of the same width. Kaumi removed the school details, so leave them out.
- `education-cap.webp` is decoration, shown with `mix-blend-mode: screen`. It was made from the supplied artwork by taking out its painted ring, adjusting its colours and making its background transparent.
- `OrbitingRings` draws one glass ring with two beads that turns slowly around the cap. The cube, the cap and the laptop share this component, and `orbits.ts` holds their sizes.

## The Achievements section

Kaumi supplied this design too. It is another sheet of glass in Arial that blurs the section before it, with `MovingLights roaming` behind it.

- One panel lists the hackathons and coding competitions as text. Don't show a count or suggest any awards.
- A second panel says Kaumi was a member of the Rotaract and Leo clubs at the University of Moratuwa. No school activities.
- `achievements-laptop.webp` is decoration, shown with `mix-blend-mode: screen`. It was made from the supplied artwork in the same way as the cap.
- `OrbitingRings` draws one glass ring with two beads that turns slowly around the laptop. It uses the cap's bead.

## The Contact section

Kaumi supplied this design too. It is another sheet of glass in Arial that blurs the section before it, with `MovingLights roaming` behind it.

- One panel: availability, "Let’s connect.", a `mailto` link, and the copy, LinkedIn and GitHub buttons. The location and references are in the footer.
- Availability and location come from `about` in `content.ts`, so both sections always match.
- The copy button says when the email is copied. If the browser blocks copying, it selects the address instead.
- `contact-plane.webp` is decoration, shown with `mix-blend-mode: screen`. It is the whole supplied picture, trail included, with a transparent background. It floats gently, and the availability dot pulses like the one in About.

## The glass ring

A Möbius ring, one ribbon whose front and back are the same surface. It is Kaumi's full-stack idea: front end and back end as one continuous piece.

- `{colour}-ring-frames.webp`: 16 views in a 4 by 4 grid, each 760 by 760. No longer used on the site.
- `{colour}-ring-closeup.webp`: no longer used on the site.
- `{colour}-ring-full.webp`: no longer used on the site.
- `{colour}-portrait.webp`: a stand-in photo. No longer used on the site.

Preload the opening artwork and lazy-load the rest.

## Movement

1. **Sliding sheets.** Each section is `position: sticky` with a rounded top and slides over the one before. The covered section shrinks slightly and fades. A section taller than the screen scrolls to its end first.
2. **Rings** rotate around the figure, faster while the mouse is over the artwork.
3. **Artwork** turns towards the mouse.
4. **Experience and Skills cards:** pointing at one brightens its border. Nothing dims.
5. **Projects:** choosing a project changes the glass panel.

Sticky sections break normal `#` links, so menu clicks need the calculated scroll position used in the reference.

**Keep it fast.** `scroll.ts` marks a section `data-resting` while nobody can see it, and its lights, rings and blur stop. New effects must respect this. Animate only `transform` and `opacity`, never borders, colours or shadows on large elements.

With `prefers-reduced-motion`, nothing moves or fades and all text is fully visible.

## Content

Copy the text exactly from the reference into `content.ts` (for Experience, from `experience-glass/index.html`). Never invent facts, numbers, links or testimonials. Ask Kaumi if something is missing.

**Never publish:** her referees' names or contact details, her phone number, her home area beyond "Moratuwa, Sri Lanka", or the names of Genesis IT Labs' clients.

One piece comes later, with a switch in `content.ts`:

- **CV:** `public/Kaumi-Nethma-CV.pdf`. Until then hide the "Download CV" button.

## Quality bar

- Matches the reference side by side at 1440x900, 1280x800 and 390x844 (Experience, Skills, Projects, Education, Achievements and Contact match their own references).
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
