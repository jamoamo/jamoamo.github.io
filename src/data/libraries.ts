export interface Library {
  name: string;
  description: string;
  /** GitHub repository name under github.com/jamoamo. */
  repo: string;
  groupId: string;
  /** The artifact users depend on (or the BOM, when `isBom` is true). */
  artifactId: string;
  /** When true, the snippet is a <dependencyManagement> BOM import. */
  isBom?: boolean;
  /** Example module shown under the BOM import. */
  exampleModule?: string;
  /** Used when Maven Central cannot be reached at build time. */
  fallbackVersion: string;
}

export const libraries: Library[] = [
  {
    name: 'jfpl',
    description:
      'Java API wrapper for the unofficial Fantasy Premier League API (fantasy.premierleague.com).',
    repo: 'jfpl',
    groupId: 'io.github.jamoamo',
    artifactId: 'jfpl',
    fallbackVersion: '1.1.0',
  },
  {
    name: 'WebJourney',
    description:
      'Annotation-based web scraping and automation for Java, built on Selenium. Define the journey, a sequence of actions on the web, and let it run.',
    repo: 'WebJourney',
    groupId: 'io.github.jamoamo',
    artifactId: 'webjourney',
    fallbackVersion: '0.11.0',
  },
  {
    name: 'Honeycomb',
    description:
      'Java libraries for services built on the Adapted Use Cases architecture: business logic lives in use cases, everything else is an adapter. REST, messaging, Telegram and scheduling adapters included.',
    repo: 'Honeycomb',
    groupId: 'io.github.jamoamo.honeycomb',
    artifactId: 'honeycomb-bom',
    isBom: true,
    exampleModule: 'honeycomb-usecase',
    fallbackVersion: '1.2.1',
  },
];
