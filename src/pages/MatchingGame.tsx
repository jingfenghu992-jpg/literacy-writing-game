import { useState } from 'react';
import CartoonTeacher from '../components/CartoonTeacher';
import ColorButton from '../components/ColorButton';
import GameCard from '../components/GameCard';
import GameTopBar from '../components/GameTopBar';
import MatchingLineGame from '../components/MatchingLineGame';
import { pinyinMatchingLeft, pinyinMatchingRight } from '../data/matchingData';

type Props = {
  onHome: () => void;
  onNext: () => void;
  onComplete: (stars: number) => void;
};

export default function MatchingGame({ onHome, onNext, onComplete }: Props) {
  const [round, setRound] = useState(0);

  return (
    <>
      <GameTopBar gameName="连一连找朋友" levelIndex={4} onHome={onHome} />
      <GameCard>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <CartoonTeacher size={96} mood="happy" />
          <div className="rounded-[2rem] border-4 border-orange-300 bg-yellow-100 px-5 py-4 shadow">
            <h1 className="text-2xl font-black text-sky-900 sm:text-3xl">汉字和拼音牵牵手</h1>
            <p className="mt-2 text-lg font-black text-teal-700">先点左边的汉字，再点右边正确的拼音。</p>
          </div>
        </div>
      </GameCard>

      <GameCard className="bg-gradient-to-br from-blue-50 to-pink-50">
        <MatchingLineGame key={round} leftItems={pinyinMatchingLeft} rightItems={pinyinMatchingRight} onComplete={() => onComplete(3)} />
      </GameCard>

      <div className="flex flex-wrap justify-end gap-3">
        <ColorButton tone="green" onClick={onNext}>下一关</ColorButton>
        <ColorButton tone="orange" onClick={() => setRound((n) => n + 1)}>再玩一次</ColorButton>
        <ColorButton tone="purple" onClick={onHome}>返回首页</ColorButton>
      </div>
    </>
  );
}
