// Content lives in src/content/journey.json (newest first), editable in Pages CMS.
import data from '../content/journey.json';

export type JourneyItem = {
  when: string;
  title: string;
  org: string;
  place: string;
  kind: 'education' | 'work' | 'leadership';
  points: string[];
};

export const journey = data.items.map((j) => ({ ...j, points: j.points ?? [] })) as JourneyItem[];
