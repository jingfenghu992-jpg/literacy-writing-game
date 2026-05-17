export type LevelType =
  | 'strokeChoice'
  | 'strokeOrder'
  | 'findBest'
  | 'matching'
  | 'buildCharacter'
  | 'radicalMatch'
  | 'category'
  | 'drawing';

export type GameOption = {
  id: string;
  label: string;
  text?: string;
  pinyin?: string;
  description?: string;
  svgPath?: string;
  isCorrect?: boolean;
};

export type MatchingPair = {
  left: string;
  right: string;
};

export type StrokeItem = {
  id: string;
  name: string;
  svgPath?: string;
};

export type SubLevel = {
  id: string;
  parentLevelId: string;
  subLevelNumber: number;
  title: string;
  instruction: string;
  targetChar?: string;
  questionText: string;
  hint: string;
  successText: string;
  wrongText: string;
  teachingPoint: string;
  options?: GameOption[];
  correctOptionIds?: string[];
  correctOrder?: string[];
  matchingPairs?: MatchingPair[];
  strokes?: StrokeItem[];
  sampleCharacter?: string;
};

export type GameLevel = {
  id: string;
  levelNumber: number;
  title: string;
  type: LevelType;
  icon: string;
  color: string;
  description: string;
  subLevels: SubLevel[];
};

export type QuestionBank = {
  version: 1;
  levels: GameLevel[];
};

export type LevelResult = {
  levelId: string;
  subLevelId: string;
  correct: boolean;
  stars: number;
  usedHint?: boolean;
};

export type GameProgress = {
  currentLevelIndex: number;
  currentSubLevelIndex: number;
  completedSubLevels: string[];
  totalCorrect: number;
  totalWrong: number;
  stars: number;
  levelResults: LevelResult[];
};
export type AppScreen = 'dashboard' | 'setup' | 'classroom' | 'strokeOrder' | 'findBest' | 'buildCharacter' | 'report';

export type Team = {
  id: string;
  name: string;
  score: number;
  streak: number;
  color: string;
};

export type QuestionOption = {
  id: string;
  label: string;
  svgPath: string;
  description: string;
};

export type Question = {
  id: string;
  title: string;
  targetCharacter: string;
  correctOptionId: string;
  hint: string;
  successExplanation: string;
  wrongExplanation: string;
  teachingPoint: string;
  difficulty: '入门' | '基础' | '提高';
  options: QuestionOption[];
};

export type GameResult = {
  totalQuestions: number;
  answeredQuestions: number;
  correctAnswers: number;
  wrongKnowledgePoints: string[];
};

export type StrokeOrderCard = {
  id: string;
  name: string;
  order: number;
  svgPath: string;
};

export type BuildCharacterStroke = {
  id: string;
  name: '横' | '竖' | '撇' | '捺';
  svgPath: string;
};
export type AppScreen =
  | 'dashboard'
  | 'setup'
  | 'classroom'
  | 'strokeOrder'
  | 'findBest'
  | 'buildCharacter'
  | 'report';

export type Team = {
  id: string;
  name: string;
  score: number;
  streak: number;
  color: string;
};

export type QuestionOption = {
  id: string;
  label: string;
  svgPath: string;
  description: string;
};

export type Question = {
  id: string;
  title: string;
  targetCharacter: string;
  correctOptionId: string;
  hint: string;
  successExplanation: string;
  wrongExplanation: string;
  teachingPoint: string;
  difficulty: '入门' | '基础' | '提高';
  options: QuestionOption[];
};

export type GameResult = {
  totalQuestions: number;
  answeredQuestions: number;
  correctAnswers: number;
  wrongKnowledgePoints: string[];
};

export type StrokeOrderCard = {
  id: string;
  name: string;
  order: number;
  svgPath: string;
};

export type BuildCharacterStroke = {
  id: string;
  name: '横' | '竖' | '撇' | '捺';
  svgPath: string;
};
export type PageKey = 'dashboard' | 'setup' | 'classroom' | 'strokeOrder' | 'findMistake' | 'report';

export type StrokeOption = {
  id: string;
  label: string;
  svgPath: string;
  description: string;
};

export type Question = {
  id: string;
  title: string;
  targetChar: string;
  correctOptionId: string;
  hint: string;
  successExplanation: string;
  wrongExplanation: string;
  teachingPoint: string;
  difficulty: '入门' | '进阶' | '挑战';
  options: StrokeOption[];
};

export type Team = {
  id: string;
  name: string;
  score: number;
  streak: number;
  color: string;
};

export type AnswerState = 'idle' | 'correct' | 'wrong' | 'revealed';

export type ReportData = {
  totalQuestions: number;
  correctCount: number;
  teams: Team[];
  weakestPoint: string;
  teachingFocus: string[];
};
