// Scroll-driven particle morph on a 2D canvas.
//
// One fixed canvas, N particles. Every element matching `sectionSelector`
// names a shape (data-shape) and a caption (data-cap). As the middle of the
// viewport moves between two sections' centres, every particle interpolates
// from shape A to shape B, with a "hold" zone so each shape rests before it
// morphs. Points are rotated (scroll + slow idle spin + fixed tilt) and
// projected with simple perspective, so no 3D library is needed.
// Colours come from CSS custom properties --p1 … --p4 on :root.

import { N, SHAPES, type Shape } from './shapes';

type Options = {
  sectionSelector?: string;
  caption?: HTMLElement | null;
  /** Portion of each transition spent holding the current shape (0–0.45). */
  hold?: number;
};

// Extra X-axis tilt per shape, so flat shapes are seen from a good angle.
const TILT: Record<string, number> = { ring: 0.75, constellation: -0.32, split: -0.2, brain: 0.15, storm: 0.95, wave: 0.62, layers: 0.28, path: 0.2, router: 0.12, network: 0.1 };
const BASE_TILT = 0.32;
// Preferred Y-axis angle per shape when its section is centred (radians).
const YAW: Record<string, number> = { brain: 0, split: 0.1, router: -0.15, layers: 0.6, wave: 0.785 };
// Radians of spin per pixel scrolled.
const SPIN = 0.0008;

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

function hexToRgb(hex: string): [number, number, number] {
  let h = hex.trim().replace('#', '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  const n = parseInt(h, 16);
  if (Number.isNaN(n)) return [128, 128, 128];
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function initParticles(canvas: HTMLCanvasElement, opts: Options = {}) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const selector = opts.sectionSelector ?? '[data-shape]';
  const hold = opts.hold ?? 0.3;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  const cache = new Map<string, Shape>();
  const getShape = (name: string) => {
    if (!cache.has(name)) cache.set(name, (SHAPES[name] ?? SHAPES.sphere)());
    return cache.get(name)!;
  };

  let sections: { el: HTMLElement; shape: Shape; name: string; cap: string; centre: number; yaw: number }[] = [];
  let palette: [number, number, number][] = [];
  let width = 0;
  let height = 0;
  let dpr = 1;
  let running = true;
  let raf = 0;
  let lastCap = '';

  // Working buffers
  const px = new Float32Array(N);
  const py = new Float32Array(N);
  const pz = new Float32Array(N);
  const pc = new Float32Array(N * 3);
  const sx = new Float32Array(N);
  const sy = new Float32Array(N);
  const sf = new Float32Array(N);
  const order = new Uint16Array(N).map((_, i) => i);

  function readPalette() {
    const cs = getComputedStyle(document.documentElement);
    palette = ['--p1', '--p2', '--p3', '--p4'].map((v) => hexToRgb(cs.getPropertyValue(v) || '#888'));
  }

  function measure() {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    const els = Array.from(document.querySelectorAll<HTMLElement>(selector));
    sections = els.map((el) => {
      const r = el.getBoundingClientRect();
      const name = el.dataset.shape || 'sphere';
      const centre = r.top + window.scrollY + r.height / 2;
      return {
        el,
        name,
        shape: getShape(name),
        cap: el.dataset.cap || '',
        centre,
        // cancels the scroll-driven spin at this section's centre, so each
        // shape faces the front (plus its preferred angle) when it is read
        yaw: -(centre - window.innerHeight / 2) * SPIN + (YAW[name] ?? 0),
      };
    });
  }

  function setCaption(text: string) {
    if (!opts.caption || text === lastCap) return;
    lastCap = text;
    const el = opts.caption;
    el.classList.add('is-changing');
    window.setTimeout(() => {
      el.textContent = text;
      el.classList.remove('is-changing');
    }, 160);
  }

  // Which two sections the viewport middle sits between, and how far along.
  function blendState() {
    const mid = window.scrollY + window.innerHeight / 2;
    if (sections.length === 0) return null;
    if (sections.length === 1 || mid <= sections[0].centre) return { a: sections[0], b: sections[0], t: 0 };
    const last = sections[sections.length - 1];
    if (mid >= last.centre) return { a: last, b: last, t: 0 };
    let i = 0;
    while (i < sections.length - 2 && mid > sections[i + 1].centre) i++;
    const a = sections[i];
    const b = sections[i + 1];
    const raw = clamp01((mid - a.centre) / (b.centre - a.centre));
    const u = clamp01((raw - hold) / (1 - 2 * hold));
    const t = u * u * (3 - 2 * u); // smoothstep
    return { a, b, t };
  }

  let idle = 0;
  let clock = 0;
  let lastTime = performance.now();

  function frame(now: number) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    if (!reduced.matches) {
      // slow idle sway (about ±17°, one cycle every ~25 s) rather than a
      // continuous spin, so flat shapes never drift edge-on to the reader
      clock += dt;
      idle = Math.sin(clock * 0.25) * 0.3;
    }
    draw();
    if (running && !reduced.matches) raf = requestAnimationFrame(frame);
  }

  function draw() {
    const st = blendState();
    if (!st || !palette.length) return;
    const { a, b, t } = st;
    setCaption(t < 0.5 ? a.cap : b.cap);

    const A = a.shape;
    const B = b.shape;
    for (let i = 0; i < N; i++) {
      const i3 = i * 3;
      px[i] = A.pos[i3] + (B.pos[i3] - A.pos[i3]) * t;
      py[i] = A.pos[i3 + 1] + (B.pos[i3 + 1] - A.pos[i3 + 1]) * t;
      pz[i] = A.pos[i3 + 2] + (B.pos[i3 + 2] - A.pos[i3 + 2]) * t;
      const ca = palette[A.col[i]];
      const cb = palette[B.col[i]];
      pc[i3] = ca[0] + (cb[0] - ca[0]) * t;
      pc[i3 + 1] = ca[1] + (cb[1] - ca[1]) * t;
      pc[i3 + 2] = ca[2] + (cb[2] - ca[2]) * t;
    }

    const rotY = window.scrollY * SPIN + idle + a.yaw + (b.yaw - a.yaw) * t;
    const tilt = BASE_TILT + (TILT[a.name] ?? 0) * (1 - t) + (TILT[b.name] ?? 0) * t;
    const cy = Math.cos(rotY);
    const syn = Math.sin(rotY);
    const cx = Math.cos(tilt);
    const sxn = Math.sin(tilt);
    const scale = Math.min(width, height) * 0.4;
    const d = 3.2;
    const ox = width / 2;
    const oy = height / 2;

    for (let i = 0; i < N; i++) {
      // rotate around Y, then tilt around X
      const x1 = px[i] * cy + pz[i] * syn;
      const z1 = -px[i] * syn + pz[i] * cy;
      const y2 = py[i] * cx - z1 * sxn;
      const z2 = py[i] * sxn + z1 * cx;
      const f = d / (d + z2);
      sx[i] = ox + x1 * f * scale;
      sy[i] = oy - y2 * f * scale;
      sf[i] = f;
    }

    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx!.clearRect(0, 0, width, height);

    // Faint connecting lines, only while a shape with edges is on screen.
    const edgeA = A.edges ? 1 - t : 0;
    const edgeB = B.edges ? t : 0;
    const edgeSet = edgeA >= edgeB ? A.edges : B.edges;
    const edgeAlpha = Math.max(edgeA, edgeB);
    if (edgeSet && edgeAlpha > 0.02) {
      const [r, g, bl] = palette[3];
      ctx!.strokeStyle = `rgba(${r},${g},${bl},${0.14 * edgeAlpha})`;
      ctx!.lineWidth = 0.6;
      ctx!.beginPath();
      for (let e = 0; e < edgeSet.length; e += 2) {
        const i = edgeSet[e];
        const j = edgeSet[e + 1];
        ctx!.moveTo(sx[i], sy[i]);
        ctx!.lineTo(sx[j], sy[j]);
      }
      ctx!.stroke();
    }

    // far to near
    order.sort((i, j) => sf[i] - sf[j]);
    const fMin = d / (d + 1.1);
    const fMax = d / (d - 1.1);
    const base = Math.max(1.1, Math.min(width, height) / 340);
    for (let k = 0; k < N; k++) {
      const i = order[k];
      const n = clamp01((sf[i] - fMin) / (fMax - fMin));
      const size = base * (0.55 + n * 0.9);
      const alpha = 0.22 + n * 0.78;
      const i3 = i * 3;
      ctx!.fillStyle = `rgba(${pc[i3] | 0},${pc[i3 + 1] | 0},${pc[i3 + 2] | 0},${alpha.toFixed(3)})`;
      ctx!.beginPath();
      ctx!.arc(sx[i], sy[i], size, 0, Math.PI * 2);
      ctx!.fill();
    }
  }

  function onScroll() {
    if (reduced.matches) draw();
  }

  function onResize() {
    measure();
    draw();
  }

  function onVisibility() {
    running = !document.hidden;
    cancelAnimationFrame(raf);
    if (running && !reduced.matches) {
      lastTime = performance.now();
      raf = requestAnimationFrame(frame);
    }
  }

  function onMotionChange() {
    cancelAnimationFrame(raf);
    if (!reduced.matches) raf = requestAnimationFrame(frame);
    else draw();
  }

  const scheme = window.matchMedia('(prefers-color-scheme: dark)');
  const onScheme = () => {
    readPalette();
    draw();
  };

  readPalette();
  measure();
  draw();
  if (!reduced.matches) raf = requestAnimationFrame(frame);

  // Re-measure once fonts and images settle, since section centres move.
  const ro = new ResizeObserver(() => onResize());
  ro.observe(document.body);
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize);
  document.addEventListener('visibilitychange', onVisibility);
  reduced.addEventListener('change', onMotionChange);
  scheme.addEventListener('change', onScheme);

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onResize);
    document.removeEventListener('visibilitychange', onVisibility);
    reduced.removeEventListener('change', onMotionChange);
    scheme.removeEventListener('change', onScheme);
  };
}
