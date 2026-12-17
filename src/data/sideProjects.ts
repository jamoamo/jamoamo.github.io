import type { ImageMetadata } from 'astro';
import armchairAnalystIcon from '../assets/projects/armchair-analyst.jpg';

export interface SideProject {
  name: string;
  description: string;
  url: string;
  image: ImageMetadata;
  imageAlt: string;
}

export const sideProjects: SideProject[] = [
  {
    name: 'Armchair Analyst',
    description: 'The home of international scorecards and player analysis features.',
    url: 'https://armchairanalyst.cricket',
    image: armchairAnalystIcon,
    imageAlt: 'Armchair Analyst logo: a cricket bat decorated with chart icons',
  },
];
