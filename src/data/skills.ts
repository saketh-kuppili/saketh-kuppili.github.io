// Content lives in src/content/skills.json. Edit levels there, or in
// Pages CMS (app.pagescms.org → this repository → "Skills").
// level: 0–100. The label is derived from it by levelLabel() below.
import data from '../content/skills.json';

export type Skill = { name: string; level: number };
export type SkillGroup = { id: string; title: string; skills: Skill[] };

export const skillGroups = (data.groups as SkillGroup[]).map((g, i) => ({
  ...g,
  // ids drive the tab/panel wiring; fall back to a safe one if left blank
  id: (g.id || g.title || `group-${i}`).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
}));

export function levelLabel(level: number): string {
  if (level >= 85) return 'Expert';
  if (level >= 65) return 'Strong';
  if (level >= 40) return 'Working';
  return 'Learning';
}
