---
name: Saketh Kuppili — Portfolio
description: Apple-grade restraint beside one living particle field that becomes each idea as you scroll.
colors:
  paper: "#fbfbfd"
  band-grey: "#f2f2f5"
  surface-white: "#ffffff"
  ink: "#1d1d1f"
  ink-secondary: "#5f5f64"
  ink-tertiary: "#6b6b70"
  signal-blue: "#0066cc"
  track-grey: "#e3e3e8"
  particle-violet: "#7a4cd9"
  particle-ember: "#e8572a"
  night: "#000000"
  night-band: "#111113"
  night-surface: "#161618"
  night-ink: "#f5f5f7"
  night-blue: "#2997ff"
typography:
  display:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(2.9rem, 2rem + 4vw, 5.5rem)"
    fontWeight: 650
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(2.2rem, 1.7rem + 2.2vw, 3.5rem)"
    fontWeight: 650
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(1.6rem, 1.35rem + 1.1vw, 2.25rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  lead:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(1.2rem, 1.1rem + 0.45vw, 1.4rem)"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(1rem, 0.96rem + 0.2vw, 1.0625rem)"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(0.84rem, 0.82rem + 0.1vw, 0.9rem)"
    fontWeight: 550
    lineHeight: 1.35
rounded:
  card: "22px"
  pill: "999px"
spacing:
  "1": "0.5rem"
  "2": "1rem"
  "3": "1.5rem"
  "4": "2.5rem"
  "5": "4rem"
  "6": "7rem"
components:
  button-primary:
    backgroundColor: "{colors.signal-blue}"
    textColor: "{colors.surface-white}"
    rounded: "{rounded.pill}"
    padding: "0.6rem 1.25rem"
    height: "44px"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.signal-blue}"
    rounded: "{rounded.pill}"
    padding: "0.6rem 1.25rem"
    height: "44px"
  chip:
    backgroundColor: "{colors.band-grey}"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.pill}"
    padding: "0.25rem 0.7rem"
  segmented-control:
    backgroundColor: "{colors.band-grey}"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.pill}"
    padding: "0.3rem"
  segmented-control-selected:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
  meter-track:
    backgroundColor: "{colors.track-grey}"
    rounded: "{rounded.pill}"
    height: "6px"
  compare-card:
    backgroundColor: "{colors.surface-white}"
    rounded: "{rounded.card}"
    padding: "1.5rem"
---

# Design System: Saketh Kuppili — Portfolio

## Overview

**Creative North Star: "The Living Diagram"**

One object narrates the page. A field of 900 particles is pinned beside the text and re-forms into each idea: a sphere for the opening, a torus for the person, a layered network for skills, then one shape per project (a storm spiral, held-versus-flipped clusters, a routing graph, two hemispheres, six transformer blocks), a path for the journey and a calm plane for contact. Everything else steps back, the way an Apple product page steps back from the phone it is selling.

The page is quiet by design: near-white paper, near-black ink, one signal blue. Type carries the hierarchy through size and weight alone, never through colour or decoration. Numbers are the loudest thing in each project because the product is proof: every claim on the page is a measurement the visitor can check.

**Key Characteristics:**
- One pinned, scroll-driven canvas; text column on the left, field on the right (full width and faint behind text on phones).
- Restrained neutrals plus one committed blue; particle colours read from CSS variables and follow light and dark mode.
- Geist at confident display sizes with tight tracking; generous vertical space between chapters.
- Pills for every control; 22px radius for every framed surface.

## Colors

Restrained: tinted neutrals, one signal blue, and two particle-only accents.

### Primary
- **Signal Blue** (#0066cc light / Night Blue #2997ff dark): primary buttons, links, the proof number in each project, meter and compare-bar fills, focus rings, text selection. Particle role `--p1`.

### Secondary
- **Particle Violet** (#7a4cd9 light / #a98bff dark): particle role `--p2` only, never UI text or fills.
- **Particle Ember** (#e8572a light / #ff7a45 dark): particle role `--p3` only; marks the "hot" part of a shape (coldest cloud tops, flipped answers, attention region, milestones).

### Neutral
- **Paper** (#fbfbfd / Night #000000): page ground.
- **Band Grey** (#f2f2f5 / #111113): alternating case-study sections, chips, segmented-control track.
- **Surface White** (#ffffff / #161618): selected segment, compare cards, figure frames.
- **Ink** (#1d1d1f / #f5f5f7): headings and primary text; particle role `--p4`.
- **Ink Secondary** (#5f5f64 / #a1a1a6): leads, body copy beside headings.
- **Ink Tertiary** (#6b6b70 / #8a8a8f): dates, captions, meter labels (meets 4.5:1 on Paper and Surface White).
- **Track Grey** (#e3e3e8 / #2a2a2e): empty part of meters and bars.

### Named Rules
**The One Blue Rule.** Signal Blue is the only UI colour. Violet and ember exist only as particles.

**The Canvas Reads the Palette Rule.** Particle colours are never hard-coded in script; change `--p1`…`--p4` and the field follows, in both schemes.

## Typography

**Display / Body Font:** Geist Variable (self-hosted via @fontsource), falling back to the platform sans. One family carries the whole page; weight (400 / 550 / 600 / 650) and size do all the work.

### Hierarchy
- **Display** (650, clamp 2.9–5.5rem, line-height 0.98, −0.04em): the name in the hero and "Let’s talk." in contact. Case-study titles use a smaller display (clamp 2.5–4.25rem) because project names are long.
- **Headline** (650, clamp 2.2–3.5rem, 1.06, −0.03em): section and project titles, proof numbers.
- **Title** (600, clamp 1.6–2.25rem, 1.15): the role line under the name.
- **Lead** (400, clamp 1.2–1.4rem, 1.45, −0.01em): the sentence under each heading; case-study prose capped at 50ch.
- **Body** (400, 1–1.0625rem, 1.55): about text, journey points.
- **Label** (550, 0.84–0.9rem): nav, chips, tabs, captions, dates; tabular numerals wherever numbers align.

### Named Rules
**The Weight, Not Colour Rule.** Hierarchy comes from size and weight. No gradient text, no coloured headings.

## Layout

Two layers: a fixed stage (canvas) and a scrolling story. On screens wider than 900px the text column takes the left half of a 1200px container (max 560px), and the stage owns the right half of the viewport. At 900px and below the stage spans the full width at 20% opacity behind the text and its caption is hidden.

Each home chapter is at least 92svh tall (projects 100svh) so one shape holds the screen while its text is read. Spacing steps: 0.5, 1, 1.5, 2.5, 4 and 7rem, with 7rem padding between chapters and more space above a heading than below it. Case-study pages are single-column, alternating Paper and Band Grey sections with 7rem padding.

## Elevation & Depth

Flat with tonal layering. Depth lives in the particle field (perspective, near points larger and more opaque), not in the UI. The one floating layer is the nav: translucent Paper with `saturate(180%) blur(20px)`, solid when reduced transparency is requested.

**Shadow Vocabulary**
- Selected segment: `0 1px 2px rgba(0,0,0,0.08), 0 3px 10px rgba(0,0,0,0.06)`, the only shadow in the system.

## Shapes

Two radii. Pills (999px) for every control: buttons, chips, tabs, meters, bars. Framed surfaces (figure frames, compare cards, photo) use 22px with a 1px hairline (`rgba(0,0,0,0.1)` / `rgba(255,255,255,0.14)`). Step markers in case studies are 2rem circles.

## Components

**Buttons.** Primary: Signal Blue pill, 44px tall, weight 550; hover mixes 12% ink into the blue; press scales to 0.97 in 120ms. Quiet: transparent with a 45% blue outline; hover fills with blue at 10%. Focus: 2px blue outline, 3px offset.

**Text link with arrow.** Weight 550 blue; the icon nudges 3px right on hover.

**Chips.** Band Grey pills, label size, Ink Secondary text; for "built with" lists only.

**Segmented control (skills).** Band Grey pill track, one row that scrolls sideways with snap points; the selected segment lifts onto Surface White with the one shadow. Full ARIA tablist with arrow, Home and End keys.

**Skill meter.** Name and derived label (Learning / Working / Strong / Expert) above a 6px track; the blue fill scales in from the left over 900ms with a 45ms stagger the first time the panel is seen. `role="meter"` with value text.

**Compare card (case studies).** Surface White, 22px radius, hairline; title, "Lower/Higher is better", then 10px bars scaled to the largest value, the winning bar in blue, the baseline in Ink Tertiary.

**Signature: the stage.** Fixed canvas, 900 points, one shape per `data-shape` section, smoothstep morph with a 30% hold zone, Y rotation tied to scroll plus a ±0.3 rad idle sway, fixed X tilt plus per-shape tilt, each shape turned to face front at its section centre, faint lines only for `network`, caption under the field cross-fades in 160ms. Reduced motion: no sway, redraw only on scroll.

## Do's and Don'ts

### Do:
- **Do** give every new home section a `data-shape` and a `data-cap` that describes the shape, not the nav label.
- **Do** keep one shape per idea; a new section earns a new shape in `shapes.ts` rather than reusing the previous one.
- **Do** lead each project with one real number in Signal Blue, with its denominator in the label.
- **Do** use Band Grey alternation only on case-study pages, where no canvas sits behind the sections.

### Don't:
- **Don't** put opaque backgrounds on home chapters; they would hide the fixed stage.
- **Don't** add a second UI accent or use particle violet or ember on text or controls.
- **Don't** add eyebrow labels above headings, section numbers, or grids of equal cards.
- **Don't** invent metrics, logos or testimonials; every figure comes from the owner’s resume or project repositories.
