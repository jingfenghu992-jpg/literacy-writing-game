import { useState } from 'react';
import CartoonTeacher from '../components/CartoonTeacher';
import ColorButton from '../components/ColorButton';
import GameCard from '../components/GameCard';
import GameTopBar from '../components/GameTopBar';
import { categoryQuestion } from '../data/categoryData';

type Props = {
  onHome: () => void;
  onNext: () => void;
  onComplete: (stars: number) => void;
};

export default function CategoryGame({ onHome, onNext, onComplete }: Props) {
  const [selected, setSelected] = useState<string[]>([]);
  const [message, setMessage] = useState('可以多选哦，选好后点“检查答案”。');
  const correctSet = new Set(categoryQuestion.correct);

  const toggle = (word: string) => {
    setSelected((old) => old.includes(word) ? old.filter((item) => item !== word) : [...old, word]);
  };

  const check = () => {
    const allCorrect = categoryQuestion.correct.every((word) => selected.includes(word));
    const noWrong = selected.every((word) => correctSet.has(word));
    if (allCorrect && noWrong) {
      setMessage('太棒啦！木、林、森都是和“木”有关的字。');
      onComplete(3);
      return;
    }
    setMessage('看看哪些字里面有“木”哦！');
  };

  const reset = () => {
    setSelected([]);
    setMessage('可以多选哦，选好后点“检查答案”。');
  };

  return (
    <>
      <GameTopBar gameName="找一找同类字" levelIndex={7} onHome={onHome} />
      <GameCard>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <CartoonTeacher size={96} mood="happy" />
          <div className="rounded-[2rem] border-4 border-orange-300 bg-yellow-100 px-5 py-4 shadow">
            <h1 className="text-2xl font-black text-sky-900 sm:text-3xl">{categoryQuestion.title}</h1>
            <p className="mt-2 text-lg font-black text-teal-700">{categoryQuestion.hint}</p>
          </div>
        </div>
      </GameCard>

      <GameCard className="bg-gradient-to-br from-yellow-50 to-green-50">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categoryQuestion.options.map((word) => (
            <button
              key={word}
              onClick={() => toggle(word)}
              className={`rounded-[2rem] border-4 px-4 py-8 text-5xl font-black shadow-lg transition hover:-translate-y-1 active:scale-95 ${
                selected.includes(word)
                  ? 'border-yellow-300 bg-gradient-to-br from-orange-400 to-red-500 text-white ring-4 ring-yellow-200'
                  : 'border-white bg-gradient-to-br from-sky-300 to-blue-500 text-white'
              }`}
            >
              {word}
            </button>
          ))}
        </div>
        <div className="mt-4 rounded-2xl border-4 border-orange-300 bg-yellow-100 p-4 text-lg font-black text-orange-900">
          {message}
        </div>
      </GameCard>

      <div className="flex flex-wrap justify-end gap-3">
        <ColorButton tone="blue" onClick={check}>检查答案</ColorButton>
        <ColorButton tone="green" onClick={onNext}>下一关</ColorButton>
        <ColorButton tone="orange" onClick={reset}>再玩一次</ColorButton>
        <ColorButton tone="purple" onClick={onHome}>返回首页</ColorButton>
      </div>
    </>
  );
}
