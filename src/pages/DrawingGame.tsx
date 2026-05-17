import { useEffect, useRef, useState } from 'react';
import CartoonTeacher from '../components/CartoonTeacher';
import ColorButton from '../components/ColorButton';
import GameCard from '../components/GameCard';
import GameTopBar from '../components/GameTopBar';

type Props = {
  onHome: () => void;
  onNext: () => void;
  onComplete: (stars: number) => void;
};

export default function DrawingGame({ onHome, onNext, onComplete }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const [showDemo, setShowDemo] = useState(true);
  const [message, setMessage] = useState('用手指或鼠标，在田字格里描一描“木”字。');

  const getPoint = (event: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const client = 'touches' in event ? event.touches[0] || event.changedTouches[0] : event;
    return {
      x: (client.clientX - rect.left) * (canvas.width / rect.width),
      y: (client.clientY - rect.top) * (canvas.height / rect.height),
    };
  };

  const start = (event: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    event.preventDefault();
    const canvas = canvasRef.current;
    const point = getPoint(event);
    if (!canvas || !point) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    drawingRef.current = true;
    ctx.beginPath();
    ctx.moveTo(point.x, point.y);
  };

  const move = (event: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    event.preventDefault();
    if (!drawingRef.current) return;
    const canvas = canvasRef.current;
    const point = getPoint(event);
    if (!canvas || !point) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#1e3a5f';
    ctx.lineTo(point.x, point.y);
    ctx.stroke();
  };

  const stop = () => {
    drawingRef.current = false;
  };

  const clear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height);
    setMessage('清空啦，再描一次吧！');
  };

  const done = () => {
    setMessage('太棒啦！你完成了一次书写练习！');
    onComplete(3);
  };

  useEffect(() => {
    clear();
  }, []);

  return (
    <>
      <GameTopBar gameName="小小书写官" levelIndex={8} onHome={onHome} />
      <GameCard>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <CartoonTeacher size={96} mood="cheer" />
          <div className="rounded-[2rem] border-4 border-orange-300 bg-yellow-100 px-5 py-4 shadow">
            <h1 className="text-2xl font-black text-sky-900 sm:text-3xl">在田字格里写“木”</h1>
            <p className="mt-2 text-lg font-black text-teal-700">先横，再竖，再撇，最后捺。慢慢写，写稳就很棒！</p>
          </div>
        </div>
      </GameCard>

      <GameCard className="bg-gradient-to-br from-sky-50 to-yellow-50">
        <div className="mx-auto w-full max-w-[620px]">
          <div className="relative aspect-square overflow-hidden rounded-[2rem] border-[6px] border-orange-300 bg-[#fffdf5] shadow-xl">
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 500 500" aria-hidden="true">
              <rect x="14" y="14" width="472" height="472" rx="24" fill="#fffdf5" stroke="#f59e0b" strokeWidth="8" />
              <line x1="250" y1="14" x2="250" y2="486" stroke="#fbbf24" strokeWidth="5" strokeDasharray="16 14" />
              <line x1="14" y1="250" x2="486" y2="250" stroke="#fbbf24" strokeWidth="5" strokeDasharray="16 14" />
              <line x1="14" y1="14" x2="486" y2="486" stroke="#fde68a" strokeWidth="4" strokeDasharray="12 14" />
              <line x1="486" y1="14" x2="14" y2="486" stroke="#fde68a" strokeWidth="4" strokeDasharray="12 14" />
              {showDemo ? (
                <text x="250" y="340" textAnchor="middle" fontSize="260" fontWeight="900" fill="#1e3a5f" opacity="0.14">木</text>
              ) : null}
            </svg>
            <canvas
              ref={canvasRef}
              width={500}
              height={500}
              className="absolute inset-0 h-full w-full touch-none"
              onMouseDown={start}
              onMouseMove={move}
              onMouseUp={stop}
              onMouseLeave={stop}
              onTouchStart={start}
              onTouchMove={move}
              onTouchEnd={stop}
            />
          </div>
        </div>
        <div className="mt-4 rounded-2xl border-4 border-orange-300 bg-yellow-100 p-4 text-lg font-black text-orange-900">
          {message}
        </div>
      </GameCard>

      <div className="flex flex-wrap justify-end gap-3">
        <ColorButton tone="orange" onClick={clear}>清空</ColorButton>
        <ColorButton tone="blue" onClick={() => setShowDemo((value) => !value)}>{showDemo ? '隐藏示范' : '看示范'}</ColorButton>
        <ColorButton tone="green" onClick={done}>完成</ColorButton>
        <ColorButton tone="green" onClick={onNext}>看报告</ColorButton>
        <ColorButton tone="purple" onClick={onHome}>返回首页</ColorButton>
      </div>
    </>
  );
}
