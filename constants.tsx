
import { NavItem, ContentCard } from './types';

export const NAV_ITEMS: NavItem[] = [
  { id: 'shows', label: 'SHOWS', path: '#shows' },
  { id: 'geography', label: 'GEOGRAPHY', path: '#geography' },
  { id: 'nature', label: 'NATURE', path: '#nature' },
  { id: 'science', label: 'SCIENCE', path: '#science' },
  { id: 'space', label: 'SPACE', path: '#space' },
  { id: 'blog', label: 'BLOG', path: '#blog' },
];

export const MOCK_CONTENT: ContentCard[] = [
  {
    id: '1',
    title: 'Deep Sea Mysteries',
    category: 'NATURE',
    imageUrl: 'https://picsum.photos/seed/ocean/800/450',
    description: 'Explore the uncharted depths of our oceans and meet its strange inhabitants.'
  },
  {
    id: '2',
    title: 'The Mars Rover Mission',
    category: 'SPACE',
    imageUrl: 'https://picsum.photos/seed/mars/800/450',
    description: 'A deep dive into the technology and findings of the Perseverance rover.'
  },
  {
    id: '3',
    title: 'Forgotten Civilizations',
    category: 'GEOGRAPHY',
    imageUrl: 'https://picsum.photos/seed/ancient/800/450',
    description: 'Uncovering the secrets of lost cities across the globe.'
  },
  {
    id: '4',
    title: 'The Future of Quantum Computing',
    category: 'SCIENCE',
    imageUrl: 'https://picsum.photos/seed/quantum/800/450',
    description: 'How qubits are changing the landscape of information technology.'
  }
];
