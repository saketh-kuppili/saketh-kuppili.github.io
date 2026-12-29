// Experience and education, newest first.
export type JourneyItem = {
  when: string;
  title: string;
  org: string;
  place: string;
  kind: 'education' | 'work' | 'leadership';
  points: string[];
};

export const journey: JourneyItem[] = [
  {
    when: 'Sep 2025 – May 2027 (expected)',
    title: 'M.S., Artificial Intelligence',
    org: 'Northeastern University',
    place: 'Boston, MA',
    kind: 'education',
    points: ['GPA 3.66.', 'Projects in computer vision, LLM evaluation, agentic RAG and model compression.'],
  },
  {
    when: 'May 2024 – Jun 2024',
    title: 'Software Development Engineer Intern',
    org: 'ACS Technologies Limited',
    place: 'Visakhapatnam, India',
    kind: 'work',
    points: [
      'Built interactive front-end features in JavaScript, HTML and CSS for the company web app, and integrated IoT devices to push real-time updates and notifications to customers.',
      'Wrote Python scripts to preprocess and optimize assets during a content migration, keeping content consistent and improving page-load performance.',
    ],
  },
  {
    when: 'Aug 2022 – Jul 2024',
    title: 'Web Development Member & Joint Secretary',
    org: 'IEEE Computer Society, GITAM University',
    place: 'Visakhapatnam, India',
    kind: 'leadership',
    points: [
      'Built responsive React, JavaScript and CSS interfaces for the society’s event and portfolio websites, using engagement metrics to guide UI changes.',
      'Maintained code, gave UI/UX input on ongoing projects, and coordinated meetings and event logistics between the society and the student batch.',
    ],
  },
  {
    when: 'Aug 2021 – Jun 2025',
    title: 'B.Tech, Computer Science',
    org: 'GITAM University',
    place: 'Visakhapatnam, India',
    kind: 'education',
    points: [],
  },
];
