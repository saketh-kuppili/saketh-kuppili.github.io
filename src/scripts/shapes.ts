// Particle shapes. Every shape is exactly N target positions (x, y, z),
// roughly inside a unit sphere, plus a colour index per point:
//   0 = --p1 (accent)   1 = --p2   2 = --p3   3 = --p4 (ink)
// Add a shape: write a function that fills `pos` and `col`, then register
// it in SHAPES at the bottom. Use it from a section with data-shape="name".

export const N = 900;

export type Shape = {
  pos: Float32Array; // N * 3
  col: Uint8Array; // N
  edges?: Uint16Array; // pairs of point indices to join with faint lines
};

// Small deterministic PRNG so shapes look the same on every load.
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function make(): Shape {
  return { pos: new Float32Array(N * 3), col: new Uint8Array(N) };
}

function set(s: Shape, i: number, x: number, y: number, z: number, c: number) {
  s.pos[i * 3] = x;
  s.pos[i * 3 + 1] = y;
  s.pos[i * 3 + 2] = z;
  s.col[i] = c;
}

// Point inside a small ball, for clusters.
function ball(r: () => number, radius: number): [number, number, number] {
  const u = r() * 2 - 1;
  const th = r() * Math.PI * 2;
  const rad = radius * Math.cbrt(r());
  const q = Math.sqrt(1 - u * u);
  return [rad * q * Math.cos(th), rad * u, rad * q * Math.sin(th)];
}

const GOLDEN = Math.PI * (3 - Math.sqrt(5));

/** Fibonacci sphere: the opening shape. */
function sphere(): Shape {
  const s = make();
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const th = GOLDEN * i;
    const c = y > 0.55 ? 1 : y < -0.6 ? 2 : 0;
    set(s, i, Math.cos(th) * rad * 0.92, y * 0.92, Math.sin(th) * rad * 0.92, c);
  }
  return s;
}

/** Torus on a regular 75 × 12 grid: the about section. */
function ring(): Shape {
  const s = make();
  const R = 0.72;
  const r0 = 0.2;
  const around = 75;
  const tube = N / around; // 12
  for (let i = 0; i < N; i++) {
    const u = ((i % around) / around) * Math.PI * 2;
    const v = (Math.floor(i / around) / tube) * Math.PI * 2;
    const x = (R + r0 * Math.cos(v)) * Math.cos(u);
    const z = (R + r0 * Math.cos(v)) * Math.sin(u);
    const y = r0 * Math.sin(v);
    const c = Math.cos(u) > 0.7 ? 1 : Math.cos(u) < -0.85 ? 2 : 0;
    set(s, i, x, y, z, c);
  }
  return s;
}

/** Five clusters, one per project to come: the work introduction. */
function constellation(): Shape {
  const s = make();
  const r = rng(29);
  const per = N / 5;
  for (let i = 0; i < N; i++) {
    const k = Math.floor(i / per);
    const a = -Math.PI / 2 + (k / 5) * Math.PI * 2;
    const [dx, dy, dz] = ball(r, 0.2);
    set(s, i, Math.cos(a) * 0.66 + dx, -Math.sin(a) * 0.66 + dy, dz * 0.8, k % 3);
  }
  return s;
}

/** Layered neural network with connecting lines: the skills section. */
function network(): Shape {
  const s = make();
  const r = rng(7);
  const layers = [4, 7, 7, 5, 2];
  const nodes: [number, number, number][] = [];
  const layerStart: number[] = [];
  layers.forEach((count, li) => {
    layerStart.push(nodes.length);
    const x = -0.95 + (li / (layers.length - 1)) * 1.9;
    for (let k = 0; k < count; k++) {
      const y = count === 1 ? 0 : -0.8 + (k / (count - 1)) * 1.6;
      nodes.push([x, y * (0.55 + 0.45 * (count / 7)), (r() - 0.5) * 0.25]);
    }
  });
  const per = Math.floor(N / nodes.length);
  const centre: number[] = []; // index of the point sitting exactly on each node
  let i = 0;
  nodes.forEach(([x, y, z], ni) => {
    const li = layerStart.filter((st) => st <= ni).length - 1;
    const c = li === 0 ? 1 : li === layers.length - 1 ? 2 : 0;
    centre.push(i);
    set(s, i++, x, y, z, c);
    for (let k = 1; k < per; k++) {
      const [dx, dy, dz] = ball(r, 0.07);
      set(s, i++, x + dx, y + dy, z + dz, c);
    }
  });
  // leftover points drift as a faint halo around the hidden layers
  while (i < N) {
    const [dx, dy, dz] = ball(r, 0.9);
    set(s, i++, dx * 0.9, dy * 0.8, dz * 0.4, 3);
  }
  const edges: number[] = [];
  for (let li = 0; li < layers.length - 1; li++) {
    for (let a = 0; a < layers[li]; a++) {
      for (let b = 0; b < layers[li + 1]; b++) {
        edges.push(centre[layerStart[li] + a], centre[layerStart[li + 1] + b]);
      }
    }
  }
  s.edges = new Uint16Array(edges);
  return s;
}

/** Hurricane: eye, eyewall and spiral rain bands. Slow-Motion Storms. */
function storm(): Shape {
  const s = make();
  const r = rng(11);
  for (let i = 0; i < N; i++) {
    let x: number, y: number, z: number, c: number;
    if (i < N * 0.26) {
      // eyewall: a dense, slightly raised ring around a clear eye
      const th = r() * Math.PI * 2;
      const rad = 0.16 + r() * 0.1;
      x = Math.cos(th) * rad;
      z = Math.sin(th) * rad;
      y = 0.06 + (r() - 0.5) * 0.08;
      c = 2; // coldest cloud tops
    } else {
      const arm = Math.floor(r() * 3);
      const t = Math.pow(r(), 0.8);
      const rad = 0.26 + t * 0.74;
      const th = arm * ((Math.PI * 2) / 3) + t * 4.2 + (r() - 0.5) * 0.45;
      x = Math.cos(th) * rad;
      z = Math.sin(th) * rad;
      y = (r() - 0.5) * 0.06 * (1 - t) - t * 0.05;
      c = t < 0.35 ? 1 : 0;
    }
    set(s, i, x, y, z, c);
  }
  return s;
}

/** Two clusters sized 42 : 6, held vs flipped answers. LLM pushback study. */
function split(): Shape {
  const s = make();
  const r = rng(13);
  const flipped = Math.round((N * 6) / 48);
  for (let i = 0; i < N; i++) {
    if (i < N - flipped) {
      const [x, y, z] = ball(r, 0.55);
      set(s, i, x - 0.4, y - 0.08, z * 0.6, 0);
    } else {
      const [x, y, z] = ball(r, 0.24);
      set(s, i, x + 0.72, y + 0.32, z * 0.6, 2);
    }
  }
  return s;
}

/** Agent routing graph: question → router → policies / account tools → answer. ClearBill. */
function router(): Shape {
  const s = make();
  const r = rng(17);
  const nodes: Record<string, [number, number, number]> = {
    q: [-0.95, 0, 0],
    route: [-0.35, 0, 0],
    rag: [0.3, 0.52, 0.1],
    tools: [0.3, -0.52, -0.1],
    ans: [0.95, 0, 0],
  };
  const nodeCol: Record<string, number> = { q: 3, route: 0, rag: 1, tools: 2, ans: 0 };
  const links: [string, string][] = [
    ['q', 'route'],
    ['route', 'rag'],
    ['route', 'tools'],
    ['rag', 'ans'],
    ['tools', 'ans'],
  ];
  const keys = Object.keys(nodes);
  const clusterPts = Math.floor(N * 0.5);
  let i = 0;
  for (; i < clusterPts; i++) {
    const k = keys[i % keys.length];
    const [x, y, z] = nodes[k];
    const [dx, dy, dz] = ball(r, k === 'route' ? 0.13 : 0.1);
    set(s, i, x + dx, y + dy, z + dz, nodeCol[k]);
  }
  for (; i < N; i++) {
    const [a, b] = links[i % links.length];
    const t = r();
    const A = nodes[a];
    const B = nodes[b];
    const j = 0.018;
    const c = a === 'rag' || b === 'rag' ? 1 : a === 'tools' || b === 'tools' ? 2 : 0;
    set(
      s,
      i,
      A[0] + (B[0] - A[0]) * t + (r() - 0.5) * j,
      A[1] + (B[1] - A[1]) * t + (r() - 0.5) * j,
      A[2] + (B[2] - A[2]) * t + (r() - 0.5) * j,
      c,
    );
  }
  return s;
}

/** Two folded hemispheres with one highlighted attention region. Brain tumor classifier. */
function brain(): Shape {
  const s = make();
  for (let i = 0; i < N; i++) {
    const left = i % 2 === 0;
    const k = Math.floor(i / 2);
    const M = N / 2;
    const v = 1 - (k / (M - 1)) * 2;
    const rad = Math.sqrt(1 - v * v);
    const th = GOLDEN * k;
    let x = Math.cos(th) * rad;
    let y = v;
    let z = Math.sin(th) * rad;
    // folds
    const fold = 1 + 0.035 * Math.sin(9 * y + 4 * z) * Math.cos(7 * x);
    x *= 0.4 * fold;
    y *= 0.48 * fold;
    z *= 0.74 * fold;
    x = Math.abs(x) + 0.1;
    if (left) x = -x;
    // attention region on the right hemisphere
    const hot = !left && y > 0.05 && y < 0.36 && z > 0.05 && z < 0.45;
    set(s, i, x, y + 0.04, z, hot ? 2 : left ? 0 : 1);
  }
  return s;
}

/** Six stacked transformer blocks, as DistilBERT has. Quantization pipeline. */
function layers(): Shape {
  const s = make();
  const blocks = 6;
  const per = N / blocks; // 150
  const cols = 15;
  const rows = per / cols; // 10
  for (let i = 0; i < N; i++) {
    const b = Math.floor(i / per);
    const k = i % per;
    const cx = (k % cols) / (cols - 1) - 0.5;
    const cz = Math.floor(k / cols) / (rows - 1) - 0.5;
    const y = -0.75 + (b / (blocks - 1)) * 1.5;
    set(s, i, cx * 1.4, y, cz * 0.9, b === 0 || b === blocks - 1 ? 1 : 0);
  }
  return s;
}

/** A path with four milestones: the journey section. */
function path(): Shape {
  const s = make();
  const r = rng(23);
  const stops = 4;
  const milestonePts = 60;
  for (let i = 0; i < N; i++) {
    let t: number;
    let c: number;
    let jitter: number;
    if (i < stops * milestonePts) {
      const m = Math.floor(i / milestonePts);
      t = 0.08 + (m / (stops - 1)) * 0.84;
      c = 2;
      jitter = 0.075;
    } else {
      t = r();
      c = t < 0.5 ? 0 : 1;
      jitter = 0.02;
    }
    const x = -1 + t * 2;
    const y = Math.sin(t * Math.PI * 2.2) * 0.32;
    const z = Math.cos(t * Math.PI * 1.4) * 0.35;
    const [dx, dy, dz] = ball(r, jitter);
    set(s, i, x * 0.95 + dx, y + dy, z + dz, c);
  }
  return s;
}

/** A calm, gently rippled plane: the closing contact section. */
function wave(): Shape {
  const s = make();
  const side = 30;
  for (let i = 0; i < N; i++) {
    const gx = (i % side) / (side - 1) - 0.5;
    const gz = Math.floor(i / side) / (side - 1) - 0.5;
    const d = Math.hypot(gx, gz);
    const y = Math.cos(d * 18) * 0.06 * (1 - d);
    set(s, i, gx * 1.35, y - 0.1, gz * 1.35, d < 0.12 ? 2 : d < 0.3 ? 0 : 1);
  }
  return s;
}

export const SHAPES: Record<string, () => Shape> = {
  sphere,
  ring,
  constellation,
  network,
  storm,
  split,
  router,
  brain,
  layers,
  path,
  wave,
};
