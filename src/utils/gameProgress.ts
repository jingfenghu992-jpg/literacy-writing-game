import type { GameProgress, LevelResult, SubLevel } from '../types';

export function createInitialProgress(): GameProgress {
  return {
    currentLevelIndex: 0,
    currentSubLevelIndex: 0,
    completedSubLevels: [],
    totalCorrect: 0,
    totalWrong: 0,
    stars: 0,
    levelResults: [],
  };
}

export function starsForAttempt(attempts: number) {
  if (attempts <= 1) return 3;
  if (attempts === 2) return 2;
  return 1;
}

export function recordSubLevel(progress: GameProgress, subLevel: SubLevel, correct: boolean, stars: number, usedHint = false): GameProgress {
  const result: LevelResult = {
    levelId: subLevel.parentLevelId,
    subLevelId: subLevel.id,
    correct,
    stars,
    usedHint,
  };
  const previous = progress.levelResults.filter((item) => item.subLevelId !== subLevel.id);
  const completed = new Set(progress.completedSubLevels);
  completed.add(subLevel.id);

  return {
    ...progress,
    completedSubLevels: [...completed],
    totalCorrect: previous.filter((item) => item.correct).length + (correct ? 1 : 0),
    totalWrong: previous.filter((item) => !item.correct).length + (correct ? 0 : 1),
    stars: previous.reduce((sum, item) => sum + item.stars, 0) + stars,
    levelResults: [...previous, result],
  };
}
