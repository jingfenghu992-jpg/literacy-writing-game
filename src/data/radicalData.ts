import type { MatchItem } from './matchingData';

export const radicalLeft: MatchItem[] = [
  { id: 'water', label: '氵', matchId: 'river' },
  { id: 'person', label: '亻', matchId: 'you' },
  { id: 'mouth', label: '口', matchId: 'eat' },
  { id: 'wood', label: '木', matchId: 'forest' },
];

export const radicalRight: MatchItem[] = [
  { id: 'eat', label: '吃', matchId: 'mouth' },
  { id: 'forest', label: '林', matchId: 'wood' },
  { id: 'river', label: '河', matchId: 'water' },
  { id: 'you', label: '你', matchId: 'person' },
];
