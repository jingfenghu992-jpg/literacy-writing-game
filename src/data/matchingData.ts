export type MatchItem = {
  id: string;
  label: string;
  matchId: string;
};

export const pinyinMatchingLeft: MatchItem[] = [
  { id: 'ren', label: '人', matchId: 'ren-pinyin' },
  { id: 'kou', label: '口', matchId: 'kou-pinyin' },
  { id: 'mu', label: '木', matchId: 'mu-pinyin' },
  { id: 'tu', label: '土', matchId: 'tu-pinyin' },
];

export const pinyinMatchingRight: MatchItem[] = [
  { id: 'kou-pinyin', label: 'kǒu', matchId: 'kou' },
  { id: 'tu-pinyin', label: 'tǔ', matchId: 'tu' },
  { id: 'ren-pinyin', label: 'rén', matchId: 'ren' },
  { id: 'mu-pinyin', label: 'mù', matchId: 'mu' },
];
