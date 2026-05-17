import { useLayoutEffect, useRef, useState } from 'react';
import type { MatchItem } from '../data/matchingData';

type Line = {
  leftId: string;
  rightId: string;
  color: 'green' | 'red';
};

type MatchingLineGameProps = {
  leftItems: MatchItem[];
  rightItems: MatchItem[];
  onComplete?: () => void;
};

const lineColor = {
  green: '#22c55e',
  red: '#ef4444',
};

export default function MatchingLineGame({ leftItems, rightItems, onComplete }: MatchingLineGameProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const leftRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const rightRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [lines, setLines] = useState<Line[]>([]);
  const [points, setPoints] = useState<Array<Line & { x1: number; y1: number; x2: number; y2: number }>>([]);
  const [message, setMessage] = useState('先点左边，再点右边，帮它们牵牵手。');

  const matchedLeftIds = new Set(lines.filter((line) => line.color === 'green').map((line) => line.leftId));
  const matchedRightIds = new Set(lines.filter((line) => line.color === 'green').map((line) => line.rightId));

  const updatePoints = () => {
    const container = containerRef.current;
    if (!container) return;
    const box = container.getBoundingClientRect();
    const next = lines.flatMap((line) => {
      const left = leftRefs.current[line.leftId];
      const right = rightRefs.current[line.rightId];
      if (!left || !right) return [];
      const leftBox = left.getBoundingClientRect();
      const rightBox = right.getBoundingClientRect();
      return [{
        ...line,
        x1: leftBox.right - box.left,
        y1: leftBox.top + leftBox.height / 2 - box.top,
        x2: rightBox.left - box.left,
        y2: rightBox.top + rightBox.height / 2 - box.top,
      }];
    });
    setPoints(next);
  };

  useLayoutEffect(() => {
    updatePoints();
    window.addEventListener('resize', updatePoints);
    return () => window.removeEventListener('resize', updatePoints);
  }, [lines]);

  const chooseRight = (right: MatchItem) => {
    if (!selectedLeft || matchedRightIds.has(right.id)) return;
    const left = leftItems.find((item) => item.id === selectedLeft);
    if (!left) return;
    if (left.matchId === right.id) {
      const nextLines = [...lines.filter((line) => line.leftId !== left.id), { leftId: left.id, rightId: right.id, color: 'green' as const }];
      setLines(nextLines);
      setSelectedLeft(null);
      setMessage('太棒啦，连对了！');
      if (nextLines.filter((line) => line.color === 'green').length === leftItems.length) {
        setMessage('全部连对啦！小朋友真会观察！');
        onComplete?.();
      }
      return;
    }

    const wrongLine = { leftId: left.id, rightId: right.id, color: 'red' as const };
    setLines((old) => [...old, wrongLine]);
    setMessage('再想一想哦！');
    window.setTimeout(() => {
      setLines((old) => old.filter((line) => line !== wrongLine));
    }, 700);
  };

  const reset = () => {
    setSelectedLeft(null);
    setLines([]);
    setMessage('先点左边，再点右边，帮它们牵牵手。');
  };

  return (
    <div>
      <div ref={containerRef} className="relative grid grid-cols-1 gap-5 sm:grid-cols-[1fr_1fr]">
        <svg className="pointer-events-none absolute inset-0 z-10 hidden h-full w-full sm:block" aria-hidden="true">
          {points.map((line) => (
            <line
              key={`${line.leftId}-${line.rightId}-${line.color}`}
              x1={line.x1}
              y1={line.y1}
              x2={line.x2}
              y2={line.y2}
              stroke={lineColor[line.color]}
              strokeWidth="8"
              strokeLinecap="round"
              className={line.color === 'green' ? 'anim-pop' : 'card-wrong'}
            />
          ))}
        </svg>

        <div className="z-20 grid gap-3">
          {leftItems.map((item) => (
            <button
              key={item.id}
              ref={(node) => { leftRefs.current[item.id] = node; }}
              onClick={() => !matchedLeftIds.has(item.id) && setSelectedLeft(item.id)}
              className={`rounded-3xl border-4 px-5 py-5 text-4xl font-black shadow-lg transition hover:-translate-y-1 active:scale-95 ${
                matchedLeftIds.has(item.id)
                  ? 'border-green-400 bg-green-200 text-green-900'
                  : selectedLeft === item.id
                    ? 'border-yellow-300 bg-orange-400 text-white ring-4 ring-yellow-200'
                    : 'border-white bg-gradient-to-r from-sky-400 to-blue-600 text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="z-20 grid gap-3">
          {rightItems.map((item) => (
            <button
              key={item.id}
              ref={(node) => { rightRefs.current[item.id] = node; }}
              onClick={() => chooseRight(item)}
              className={`rounded-3xl border-4 px-5 py-5 text-4xl font-black shadow-lg transition hover:-translate-y-1 active:scale-95 ${
                matchedRightIds.has(item.id)
                  ? 'border-green-400 bg-green-200 text-green-900'
                  : 'border-white bg-gradient-to-r from-pink-400 to-purple-600 text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-4 border-orange-300 bg-yellow-100 p-4 text-lg font-black text-orange-900 shadow">
        <span>{message}</span>
        <button onClick={reset} className="rounded-2xl bg-gradient-to-r from-orange-500 to-red-500 px-5 py-2 text-white shadow transition hover:-translate-y-1 active:scale-95">
          再玩一次
        </button>
      </div>
    </div>
  );
}
