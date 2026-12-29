// ─────────────────────────────────────────────────────────────
// SKILLS: set your own proficiency levels here.
//
// level: a number from 0 to 100. It sets how full the slider is.
//        The label (Learning / Working / Strong / Expert) is derived
//        from the number; change the thresholds in `levelLabel` below.
//
// The levels below are PLACEHOLDERS. Set every one before you publish.
// Add, remove or reorder skills and groups as you like.
// ─────────────────────────────────────────────────────────────

export type Skill = { name: string; level: number };
export type SkillGroup = { id: string; title: string; skills: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    id: 'agents',
    title: 'AI agents & LLMs',
    skills: [
      { name: 'LLMs', level: 70 },
      { name: 'LangGraph', level: 70 },
      { name: 'LangChain', level: 70 },
      { name: 'Agentic AI', level: 70 },
      { name: 'Tool calling', level: 70 },
      { name: 'Retrieval-augmented generation', level: 70 },
      { name: 'Hugging Face', level: 70 },
    ],
  },
  {
    id: 'ml',
    title: 'Machine learning',
    skills: [
      { name: 'PyTorch', level: 70 },
      { name: 'scikit-learn', level: 70 },
      { name: 'NumPy', level: 70 },
      { name: 'pandas', level: 70 },
      { name: 'Computer vision', level: 70 },
      { name: 'Classification', level: 70 },
      { name: 'Regression', level: 70 },
    ],
  },
  {
    id: 'eval',
    title: 'Testing & evaluation',
    skills: [
      { name: 'pytest', level: 70 },
      { name: 'Unit testing', level: 70 },
      { name: 'LLM output evaluation', level: 70 },
      { name: 'Benchmarking', level: 70 },
      { name: 'Calibration & uncertainty', level: 70 },
    ],
  },
  {
    id: 'languages',
    title: 'Languages',
    skills: [
      { name: 'Python', level: 70 },
      { name: 'JavaScript', level: 70 },
      { name: 'SQL', level: 70 },
      { name: 'Java', level: 70 },
      { name: 'C', level: 70 },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & data',
    skills: [
      { name: 'FastAPI', level: 70 },
      { name: 'REST APIs', level: 70 },
      { name: 'PostgreSQL', level: 70 },
      { name: 'MySQL', level: 70 },
      { name: 'Streamlit', level: 70 },
      { name: 'React', level: 70 },
      { name: 'HTML/CSS', level: 70 },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    skills: [
      { name: 'AWS', level: 70 },
      { name: 'Docker', level: 70 },
      { name: 'Kubernetes', level: 70 },
      { name: 'Git', level: 70 },
    ],
  },
];

export function levelLabel(level: number): string {
  if (level >= 85) return 'Expert';
  if (level >= 65) return 'Strong';
  if (level >= 40) return 'Working';
  return 'Learning';
}
