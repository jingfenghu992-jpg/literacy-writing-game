type Props = {
  onPrev: () => void;
  onNext: () => void;
  onShowAnswer: () => void;
  onShowExplanation: () => void;
  onAddScore: () => void;
  onReset: () => void;
  onFinish: () => void;
};

export function TeacherControlBar({ onPrev, onNext, onShowAnswer, onShowExplanation, onAddScore, onReset, onFinish }: Props) {
  const buttons = [
    ['上一题', onPrev, 'bg-sky-500'],
    ['下一题', onNext, 'bg-blue-600'],
    ['显示答案', onShowAnswer, 'bg-green-600'],
    ['显示解析', onShowExplanation, 'bg-amber-500'],
    ['当前队加10分', onAddScore, 'bg-orange-500'],
    ['重做本题', onReset, 'bg-violet-500'],
    ['结束课堂', onFinish, 'bg-slate-800'],
  ] as const;
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 rounded-3xl border-4 border-white bg-white/80 p-3 shadow-lg">
      {buttons.map(([label, onClick, color]) => (
        <button key={label} onClick={onClick} className={`${color} rounded-2xl px-5 py-3 text-xl font-black text-white shadow-md transition hover:scale-105`}>{label}</button>
      ))}
    </div>
  );
}
type TeacherControlBarProps = {
  onPrev: () => void;
  onNext: () => void;
  onShowAnswer: () => void;
  onShowExplanation: () => void;
  onAddScore: () => void;
  onReset: () => void;
  onFinish: () => void;
};

export function TeacherControlBar({
  onPrev,
  onNext,
  onShowAnswer,
  onShowExplanation,
  onAddScore,
  onReset,
  onFinish,
}: TeacherControlBarProps) {
  const buttons = [
    ['上一题', onPrev, 'bg-sky-500'],
    ['下一题', onNext, 'bg-blue-600'],
    ['显示答案', onShowAnswer, 'bg-green-600'],
    ['显示解析', onShowExplanation, 'bg-amber-500'],
    ['当前队加10分', onAddScore, 'bg-orange-500'],
    ['重做本题', onReset, 'bg-violet-500'],
    ['结束课堂', onFinish, 'bg-slate-800'],
  ] as const;

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 rounded-3xl border-4 border-white bg-white/80 p-3 shadow-lg">
      {buttons.map(([label, onClick, color]) => (
        <button key={label} onClick={onClick} className={`${color} rounded-2xl px-5 py-3 text-xl font-black text-white shadow-md transition hover:scale-105`}>
          {label}
        </button>
      ))}
    </div>
  );
}
type TeacherControlBarProps = {
  onPrev: () => void;
  onNext: () => void;
  onRevealAnswer: () => void;
  onShowExplanation: () => void;
  onAddScore: () => void;
  onReset: () => void;
  onFinish: () => void;
};

const buttonBase = 'touch-button rounded-2xl px-5 py-3 text-xl font-black shadow-lg';

export function TeacherControlBar({
  onPrev,
  onNext,
  onRevealAnswer,
  onShowExplanation,
  onAddScore,
  onReset,
  onFinish,
}: TeacherControlBarProps) {
  return (
    <div className="grid grid-cols-7 gap-3 rounded-[28px] border border-gold/20 bg-white/8 p-4">
      <button type="button" onClick={onPrev} className={`${buttonBase} bg-paper text-ink`}>
        上一题
      </button>
      <button type="button" onClick={onNext} className={`${buttonBase} bg-lake text-ink`}>
        下一题
      </button>
      <button type="button" onClick={onRevealAnswer} className={`${buttonBase} bg-gold text-ink`}>
        显示答案
      </button>
      <button type="button" onClick={onShowExplanation} className={`${buttonBase} bg-white/15 text-paper`}>
        显示解析
      </button>
      <button type="button" onClick={onAddScore} className={`${buttonBase} bg-emerald-500 text-ink`}>
        当前组加10分
      </button>
      <button type="button" onClick={onReset} className={`${buttonBase} bg-paper/20 text-paper`}>
        重置本题
      </button>
      <button type="button" onClick={onFinish} className={`${buttonBase} bg-cinnabar text-white`}>
        结束课堂
      </button>
    </div>
  );
}
