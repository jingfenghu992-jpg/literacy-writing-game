import type { QuestionOption } from '../types';
import { StrokeGrid } from './StrokeGrid';

type Props = {
  option: QuestionOption;
  isLocked: boolean;
  isSelected: boolean;
  isCorrect: boolean;
  showAnswer: boolean;
  onClick: () => void;
};

export function AnswerCard({ option, isLocked, isSelected, isCorrect, showAnswer, onClick }: Props) {
  const revealCorrect = showAnswer && isCorrect;
  const revealWrong = isLocked && isSelected && !isCorrect;
  const dim = isLocked && !isSelected && !isCorrect;

  return (
    <button onClick={onClick} disabled={isLocked} className={`relative flex min-h-0 gap-4 rounded-[1.8rem] border-[6px] p-4 text-left shadow-card transition ${revealCorrect ? 'border-green-500 bg-green-50' : revealWrong ? 'border-red-500 bg-red-50' : 'border-orange-300 bg-amber-50 hover:-translate-y-1 hover:border-orange-500'} ${dim ? 'opacity-45 grayscale' : ''}`}>
      <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-sky-500 to-blue-700 text-4xl font-black text-white shadow-md">{option.label}</div>
      <StrokeGrid path={option.svgPath} className="h-full max-h-44 flex-1 border-2 border-amber-200" />
      <div className="flex w-32 shrink-0 items-center text-2xl font-black leading-tight text-slate-800">{option.description}</div>
      {(revealCorrect || revealWrong) && <div className={`absolute right-5 top-4 grid h-16 w-16 place-items-center rounded-full text-5xl font-black text-white shadow-xl ${revealCorrect ? 'bg-green-500' : 'bg-red-500'}`}>{revealCorrect ? '✓' : '×'}</div>}
    </button>
  );
}
