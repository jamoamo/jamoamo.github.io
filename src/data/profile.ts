export interface Profile {
  displayName: string;
  tagline: string;
  description: string;
  links: {
    github: string;
    linkedin: string;
  };
}

export const profile: Profile = {
  displayName: 'James Amoore',
  tagline: 'Software engineer · Java · open source',
  description:
    'Open-source Java libraries and side projects by James Amoore: jfpl, WebJourney, Honeycomb and Armchair Analyst.',
  links: {
    github: 'https://github.com/jamoamo',
    linkedin: 'https://www.linkedin.com/in/james-amoore-7aa15023/',
  },
};
