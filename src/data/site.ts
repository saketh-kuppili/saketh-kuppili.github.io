// Content lives in src/content/site.json. Edit it there, or in Pages CMS
// (app.pagescms.org → this repository → "Profile & links").
import data from '../content/site.json';

export type Site = {
  name: string;
  firstName: string;
  initials: string;
  role: string;
  focus: string;
  location: string;
  status: string;
  /** Path like "/media/saketh.jpg"; empty shows the initials placeholder. */
  photo: string;
  photoAlt: string;
  about: string[];
  links: { email: string; github: string; linkedin: string; resume: string };
};

export const site = data as Site;
