import CartoonTeacher from '../components/CartoonTeacher';
import ColorButton from '../components/ColorButton';
import GameCard from '../components/GameCard';
import StarReward from '../components/StarReward';
import type { GameLevel, SubLevel } from '../types';

type Props = {
  level: GameLevel;
  subLevel: SubLevel;
  stars: number;
  isLast: boolean;
  onNext: () => void;
  onReplay: () => void;
  onHome: () => void;
};

export default function SubLevelComplete({ level, subLevel, stars, isLast, onNext, onReplay, onHome }: Props) {
  return (
    <GameCard className="bg-gradient-to-br from-yellow-100 to-green-100">
      <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
        <CartoonTeacher size={120} mood="cheer" />
        <div className="flex-1">
          <div className="text-lg font-black text-teal-700">第 {level.levelNumber} 关 · 第 {subLevel.subLevelNumber} 小关</div>
          <h2 className="mt-1 text-3xl font-black text-sky-900 sm:text-4xl">太棒啦！完成这一小关！</h2>
          <p className="mt-2 text-lg font-black text-orange-700">{subLevel.successText}</p>
          <div className="mt-3"><StarReward count={stars} /></div>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        <ColorButton tone="green" onClick={onNext}>{isLast ? '看小报告' : '下一小关'}</ColorButton>
        <ColorButton tone="orange" onClick={onReplay}>再玩一次</ColorButton>
        <ColorButton tone="purple" onClick={onHome}>返回首页</ColorButton>
      </div>
    </GameCard>
  );
}
