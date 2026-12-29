# Saketh Kuppili — portfolio

A static Astro site: a home page with six sections (name, about, skills, projects, journey, contact) beside a pinned particle canvas that morphs into a new shape for each section, plus one case-study page per project.

## Run it locally

Needs Node 22 or newer.

```bash
npm install
npm run dev        # http://localhost:4321, reloads as you edit
npm run build      # writes the static site to dist/
npm run preview    # serves dist/ to check the build
```

## Where to change things

All content lives in `src/data/`. You rarely need to touch the page files.

| What | File |
|---|---|
| Name, one-line focus, about text, email/LinkedIn/GitHub, photo, resume link | `src/data/site.ts` |
| **Skill levels (sliders)** | `src/data/skills.ts`: set `level` (0–100) for each skill. **The current values are placeholders (all 70); set your own before publishing.** Labels (Learning / Working / Strong / Expert) come from `levelLabel()` in the same file. |
| Projects (home page summary + case-study page) | `src/data/projects.ts` |
| Experience and education | `src/data/journey.ts` |
| Colours, type sizes, spacing | `src/styles/global.css` (the `:root` block at the top; dark mode below it) |
| Particle shapes | `src/scripts/shapes.ts` |
| Particle engine (morph, rotation, hold zone, captions) | `src/scripts/particles.ts` |

### Add your photo

1. Put the image in `public/media/`, e.g. `public/media/saketh.jpg` (portrait, about 4:5, at least 440×550).
2. In `src/data/site.ts` set `photo: 'media/saketh.jpg'`.

Until then the About section shows your initials.

### Add a resume download

The resume PDF you have includes your phone number, so it is not on the site. To offer one, export a version without the phone number, put it in `public/`, and set `links.resume` in `src/data/site.ts` to its file name. A "Resume (PDF)" button then appears in Contact.

### Add or change a project

Add an object to the `projects` array in `src/data/projects.ts`. Its page is generated at `/projects/<slug>/`. Put images and videos in `public/media/` and give the paths without a leading slash. `compare` bars only accept real numbers from your results.

### How the particle animation works

- One fixed `<canvas>` on the right half of the screen (full width and faint on phones).
- Always 900 particles. Each shape in `shapes.ts` is 900 target positions plus a colour index, built with simple maths (Fibonacci sphere, grids, spirals, ellipsoids).
- Every section on the home page has `data-shape` (which shape) and `data-cap` (the caption under the canvas).
- As you scroll, the engine finds the two sections the middle of the screen sits between, applies a smoothstep with a hold zone so each shape rests before it morphs, and interpolates every particle's position and colour.
- Fake 3D: Y rotation follows scroll, a slow idle sway, a fixed X tilt, and perspective projection. Each shape is turned to face the front when its section is centred (preferred angles are in `YAW` in `particles.ts`).
- Colours come from `--p1`…`--p4` in `global.css`, re-read when light/dark mode changes.
- Faint lines are drawn only for the `network` shape. With reduced motion turned on there is no idle movement, and the canvas redraws only on scroll.

To add a shape, write a function in `shapes.ts`, register it in `SHAPES`, and use its name in a `data-shape` attribute.

## Deploy to GitHub Pages

1. Create a GitHub repository and push this folder to its `main` branch.
   - Name it `<your-username>.github.io` to serve at `https://<your-username>.github.io/`.
   - Any other name serves at `https://<your-username>.github.io/<repo-name>/`. The workflow sets the base path for you.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Every push to `main` builds and deploys the site (`.github/workflows/deploy.yml`).

## Credits

Project figures and the Hurricane Melissa loop come from the project repositories at github.com/saketh-kuppili. Team projects are credited on their pages.
