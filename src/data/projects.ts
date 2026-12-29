// Content lives in src/content/projects.json, editable in Pages CMS.
//
// shape: particle shape for this project's section. Options: sphere, ring,
//        constellation, network, storm, split, router, brain, layers, path,
//        wave (see src/scripts/shapes.ts).
// compare: optional before/after bars. Use real numbers only.
// Media paths may start with "/media/..." (Pages CMS uploads) or "media/...".
import data from '../content/projects.json';

export type Figure = { src: string; alt: string; caption: string; width?: number; height?: number };
export type Compare = {
  title: string;
  unit: string;
  better: 'lower' | 'higher';
  bars: { label: string; value: number; highlight?: boolean }[];
};

export type Project = {
  slug: string;
  title: string;
  short: string;
  oneLine: string;
  stack: string[];
  team?: string;
  shape: string;
  caption: string;
  metric: { value: string; label: string };
  repo: string;
  video?: { mp4: string; webm: string; poster: string; alt: string; caption: string };
  problem: string;
  approach: string[];
  results: string[];
  compare: Compare[];
  figures: Figure[];
};

export const projects = (data.projects as Project[]).map((p) => ({
  ...p,
  stack: p.stack ?? [],
  approach: p.approach ?? [],
  results: p.results ?? [],
  compare: p.compare ?? [],
  figures: p.figures ?? [],
  video: p.video && p.video.mp4 ? p.video : undefined,
}));
