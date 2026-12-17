export interface Experience {
  role: string;
  organisation: string;
  /** Free text, e.g. "2021" or "Mar 2021". */
  start: string;
  /** Omit for a current role. */
  end?: string;
  summary: string;
  highlights?: string[];
}

/**
 * The Experience section is hidden while this list is empty.
 *
 * Example entry:
 * {
 *   role: 'Senior Software Engineer',
 *   organisation: 'Example Ltd',
 *   start: '2021',
 *   summary: 'One or two sentences about the role.',
 *   highlights: ['Something you are proud of'],
 * },
 */
export const experience: Experience[] = [];
