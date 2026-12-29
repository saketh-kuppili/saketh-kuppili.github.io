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

## Edit content without code (Pages CMS)

Once the repository is on GitHub:

1. Go to https://app.pagescms.org and sign in with GitHub.
2. Install the Pages CMS GitHub App on your account (it asks the first time) and give it access to this repository.
3. Open the repository. The sidebar shows **Profile & links**, **Skills**, **Projects** and **Journey**.
4. Change anything (slider levels, profile photo, about text, projects, links) and choose **Save**.

Each save is a commit to `main`. The GitHub Actions workflow then rebuilds and redeploys the site, which takes about a minute. Uploaded images go to `public/media/`. The editor is configured in `.pages.yml`.

## Where the content lives

All editable content is JSON in `src/content/`. The CMS edits these files, and you can also edit them by hand.

| What | File |
|---|---|
| Name, focus line, about text, photo, email/LinkedIn/GitHub, resume | `src/content/site.json` |
| **Skill levels (sliders)**: `level` is 0–100 per skill. **The current values are placeholders (all 70); set your own.** | `src/content/skills.json` |
| Projects (home summary and case-study page) | `src/content/projects.json` |
| Experience and education | `src/content/journey.json` |
| Colours, type sizes, spacing | `src/styles/global.css` |
| Particle shapes / engine | `src/scripts/shapes.ts`, `src/scripts/particles.ts` |

`src/data/*.ts` only add types and defaults on top of the JSON. Labels for the slider levels (Learning / Working / Strong / Expert) come from `levelLabel()` in `src/data/skills.ts`.

### Add your photo

In the CMS: **Profile & links → Profile photo**, upload, Save. By hand: put the file in `public/media/` and set `"photo": "/media/your-file.jpg"` in `site.json`. While it's empty, the About section shows your initials.

### Add a resume download

The resume PDF you have includes your phone number, so it isn't on the site. Upload a version without it under **Profile & links → Links → Resume PDF**, and a "Resume (PDF)" button appears in Contact.

### Add or change a project

In the CMS: **Projects**, add an entry, fill in the title, slug and so on. Its page is generated at `/projects/<slug>/`. Only enter real numbers in the before/after bars.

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

1. Push this folder to the `main` branch of `saketh-kuppili.github.io` (serves at https://saketh-kuppili.github.io/). Any other repository name serves at `https://saketh-kuppili.github.io/<repo-name>/`; the workflow sets the base path for you.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Every push to `main` builds and deploys the site (`.github/workflows/deploy.yml`).

## Credits

Project figures and the Hurricane Melissa loop come from the project repositories at github.com/saketh-kuppili. Team projects are credited on their pages.

## Custom domain later (optional)

A domain like `saketh-kuppili.com` costs about $10–12 a year from a registrar such as Cloudflare or Porkbun. After buying it, add it under **Settings → Pages → Custom domain** in the repository and follow GitHub's DNS instructions. Nothing in the code changes.
