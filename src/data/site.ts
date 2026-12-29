// ─────────────────────────────────────────────────────────────
// Everything about you that appears on the site lives here.
// Edit freely; the pages read from these values.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Saketh Kuppili',
  firstName: 'Saketh',
  initials: 'SK',

  // One line under your name in the first screen.
  role: 'AI/ML engineer',
  focus: 'I build LLM agents, evaluation pipelines and computer vision models, and I measure where they work and where they break.',

  location: 'Boston, MA',
  status: 'M.S. in Artificial Intelligence at Northeastern University, graduating May 2027.',

  // Your photo. Put the file in /public/media/ and set the path, e.g. 'media/saketh.jpg'.
  // While this is null, the site shows a placeholder with your initials.
  photo: null as string | null,
  photoAlt: 'Portrait of Saketh Kuppili',

  about: [
    'I’m a master’s student in Artificial Intelligence at Northeastern University in Boston. Before that I studied Computer Science at GITAM University in India, where I also built websites for the IEEE Computer Society and interned as a software engineer.',
    'My projects follow one habit: compare against a baseline, then find the cause. In my storm-interpolation project, I traced the error to RIFE’s blend mask rather than its motion estimate, then cut storm-top warming error by 83%. My billing agent answers 100% of a 32-question eval set, compared with 21.9% for the same model with no retrieval or tools.',
    'I’m looking for AI/ML engineering roles where models ship to real users and the evaluation is part of the job.',
  ],

  links: {
    email: 'kuppili90@gmail.com',
    github: 'https://github.com/saketh-kuppili',
    linkedin: 'https://www.linkedin.com/in/saketh-kuppili/',
    // Optional: put a resume PDF in /public and set e.g. 'Saketh_Kuppili_Resume.pdf'.
    // Left empty on purpose: the current resume PDF includes a phone number.
    resume: '',
  },
};
