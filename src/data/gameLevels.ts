export type GameScreen =
  | 'classroom'
  | 'strokeOrder'
  | 'findBest'
  | 'matching'
  | 'buildCharacter'
  | 'radicalMatch'
  | 'category'
  | 'drawing';

export type GameLevel = {
  screen: GameScreen;
  title: string;
  icon: string;
  desc: string;
  color: string;
};

export const gameLevels: GameLevel[] = [
  { screen: 'classroom', title: '笔画找找看', icon: '✏️', desc: '找出正确笔画', color: 'from-sky-400 to-blue-600' },
  { screen: 'strokeOrder', title: '笔顺排排队', icon: '🌈', desc: '帮笔画排好队', color: 'from-green-400 to-emerald-600' },
  { screen: 'findBest', title: '火眼金睛找好字', icon: '🔍', desc: '找出最稳的字', color: 'from-pink-400 to-rose-500' },
  { screen: 'matching', title: '连一连找朋友', icon: '🔗', desc: '汉字和拼音牵牵手', color: 'from-orange-400 to-red-500' },
  { screen: 'buildCharacter', title: '拼字小工匠', icon: '🧩', desc: '把笔画拼成字', color: 'from-violet-400 to-purple-600' },
  { screen: 'radicalMatch', title: '偏旁找朋友', icon: '🌱', desc: '偏旁和汉字配对', color: 'from-lime-400 to-green-600' },
  { screen: 'category', title: '找一找同类字', icon: '⭐', desc: '找出有关联的字', color: 'from-yellow-300 to-orange-400' },
  { screen: 'drawing', title: '小小书写官', icon: '🖍️', desc: '在田字格里描一描', color: 'from-cyan-400 to-teal-600' },
];

export const getLevelIndex = (screen: GameScreen) => gameLevels.findIndex((level) => level.screen === screen);
export const getNextScreen = (screen: GameScreen) => {
  const index = getLevelIndex(screen);
  return index >= 0 && index < gameLevels.length - 1 ? gameLevels[index + 1].screen : 'report';
};
