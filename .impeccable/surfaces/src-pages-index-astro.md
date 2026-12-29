---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/projects"]
---

# Home + project pages — Saketh Kuppili portfolio

Mode: Experience. Audience: AI/ML engineering recruiters and hiring managers (see PRODUCT.md).
Job: in under two minutes, know who Saketh is, what he builds, and leave with one measured result.
Sections (owner-pinned order): 1 name + specialization, 2 about (with photo placeholder), 3 skills with proficiency sliders (levels owner-set in src/data/skills.ts), 4 projects (brief on home, own page each, GitHub link), 5 experience/journey, 6 contact.
Constraints: no phone number; owner edits code later, so content lives in src/data/*.ts; static Astro on GitHub Pages; reduced motion honored.

## Direction contract

THESIS: One pinned field of 900 particles that becomes each idea as you scroll, the way Apple's product pages turn one phone as you read. It refuses the template portfolio of a hero card plus a grid of equal project tiles: the work is narrated, one thing at a time, beside a single living object.

OWN-WORLD: Apple product-page restraint. Light ground #fbfbfd with #f5f5f7 bands, ink #1d1d1f, secondary #6e6e73; dark mode true black with #f5f5f7 ink. One committed blue (#0066cc light / #2997ff dark) plus two particle roles (violet, ember) read from CSS variables. Geist variable, tight display tracking, large confident sizes, hairline-free sections separated by space and tone. Pill buttons, translucent sticky nav.

STORY: The visitor reads his name and focus, sees the particle field form a sphere; reads about him; watches skills as meters while the field becomes a neural network; walks five projects, each with its shape (storm spiral, two splitting clusters, routing graph, brain ellipsoid, layer stack) and one real number; scans the journey; emails him.

FIRST VIEWPORT: Left half: name at display scale, one-line specialization, two actions (See the work, Email). Right half: the fixed canvas, sphere forming, caption beneath. Nav translucent on top.

FORM: seed: none (pinned) — "use apple style with similar style animation like this … One pinned canvas … 900 points … data-shape … smoothstep with a hold zone … colours come from CSS variables".

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
