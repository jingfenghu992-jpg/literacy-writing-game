import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import CartoonTeacher from './components/CartoonTeacher';
import ColorButton from './components/ColorButton';
import GameCard from './components/GameCard';
import GameTopBar from './components/GameTopBar';
import StarReward from './components/StarReward';
import QuestionEditor from './pages/QuestionEditor';
import SubLevelComplete from './pages/SubLevelComplete';
import { loadQuestionBank } from './utils/questionBankStorage';
import { createInitialProgress, recordSubLevel, starsForAttempt } from './utils/gameProgress';
import type { GameLevel, GameOption, GameProgress, LevelType, QuestionBank, SubLevel } from './types';

type Screen = 'dashboard' | 'game' | 'questionEditor' | 'complete' | 'report';

const cx = (...args: Array<string | false | null | undefined>) => args.filter(Boolean).join(' ');

const strokePath: Record<string, string> = {
  横: 'M42 72 L122 72',
  竖: 'M82 34 L82 122',
  撇: 'M86 44 C74 68 58 92 40 116',
  捺: 'M74 48 C90 72 106 96 126 116',
  点: 'M80 28 C90 42 90 52 80 62',
  横折: 'M52 54 L108 54 L108 108',
  横折钩: 'M52 54 L104 54 L94 104',
  横撇: 'M54 72 L104 72 C84 86 68 100 54 116',
};

function BgDecor() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute left-[6%] top-6 h-10 w-28 rounded-full bg-white/55 blur-sm" />
      <div className="absolute right-[10%] top-5 h-12 w-36 rounded-full bg-white/50 blur-sm" />
      <div className="anim-twinkle absolute left-[22%] top-24 text-2xl text-yellow-200/80">★</div>
      <div className="anim-twinkle absolute right-[28%] top-16 text-xl text-yellow-100/80">✦</div>
      <div className="absolute left-[72%] top-[24%] rotate-12 rounded-md bg-yellow-300/70 px-3 py-1 text-xs font-black text-orange-800">ABC</div>
      <div className="absolute left-[4%] bottom-28 rotate-[-18deg] rounded-full bg-pink-400/70 px-4 py-2 text-sm font-black text-white">小书本</div>
      <div className="absolute right-[4%] bottom-32 rotate-12 rounded-full bg-violet-400/70 px-4 py-2 text-sm font-black text-white">彩虹关</div>
      <div className="absolute bottom-0 left-0 right-0 h-28 rounded-t-[60%] bg-emerald-300/25" />
    </div>
  );
}

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden overflow-y-auto bg-gradient-to-br from-[#4FC3F7] via-[#FFF3A6] to-[#65D66E]">
      <BgDecor />
      <main className="relative z-10 mx-auto flex min-h-screen max-w-[1500px] flex-col gap-4 px-3 py-3 sm:px-4 lg:px-6">
        {children}
      </main>
    </div>
  );
}

function StrokeGrid({ path, faintChar }: { path?: string; faintChar?: string }) {
  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#fffdf5]">
      <svg viewBox="0 0 160 160" className="h-full w-full">
        <rect x="4" y="4" width="152" height="152" rx="10" fill="#fffdf5" stroke="#D4A04A" strokeWidth="4" />
        <line x1="80" y1="4" x2="80" y2="156" stroke="#F0C060" strokeWidth="2.5" strokeDasharray="8,6" />
        <line x1="4" y1="80" x2="156" y2="80" stroke="#F0C060" strokeWidth="2.5" strokeDasharray="8,6" />
        <line x1="4" y1="4" x2="156" y2="156" stroke="#F8D890" strokeWidth="1.5" strokeDasharray="6,8" />
        <line x1="156" y1="4" x2="4" y2="156" stroke="#F8D890" strokeWidth="1.5" strokeDasharray="6,8" />
        {faintChar ? <text x="80" y="112" textAnchor="middle" fontSize="92" fontWeight="900" fill="#1e3a5f" opacity="0.16">{faintChar}</text> : null}
        {path ? <path d={path} fill="none" stroke="#1E3A5F" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" /> : null}
      </svg>
    </div>
  );
}

function TeacherBubble({ subLevel, mood = 'thinking' }: { subLevel: SubLevel; mood?: 'happy' | 'thinking' | 'cheer' | 'oops' }) {
  return (
    <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
      <CartoonTeacher size={92} mood={mood} />
      <div className="relative w-full min-w-0 flex-1 rounded-[2rem] border-4 border-orange-300 bg-gradient-to-br from-yellow-50 to-white px-4 py-3 shadow-lg sm:px-5 sm:py-4">
        <p className="text-lg font-black leading-snug text-sky-900 sm:text-xl lg:text-2xl">{subLevel.questionText}</p>
        <p className="mt-1 text-sm font-bold text-teal-700 sm:text-base lg:text-lg">{subLevel.hint}</p>
      </div>
    </div>
  );
}

function MatchingBoard({ pairs, selectedLeft, matched, onLeft, onRight }: {
  pairs: NonNullable<SubLevel['matchingPairs']>;
  selectedLeft: string | null;
  matched: string[];
  onLeft: (left: string) => void;
  onRight: (right: string) => void;
}) {
  const rightItems = useMemo(() => [...pairs].sort((a, b) => a.right.localeCompare(b.right, 'zh-CN')), [pairs]);
  return (
    <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-2">
      <svg className="pointer-events-none absolute inset-0 z-10 hidden h-full w-full sm:block" aria-hidden="true">
        {pairs.filter((pair) => matched.includes(pair.left)).map((pair, index) => (
          <line key={pair.left} x1="24%" y1={`${14 + index * 24}%`} x2="76%" y2={`${14 + rightItems.findIndex((item) => item.right === pair.right) * 24}%`} stroke="#22c55e" strokeWidth="8" strokeLinecap="round" />
        ))}
      </svg>
      <div className="z-20 grid gap-3">
        {pairs.map((pair) => (
          <button key={pair.left} onClick={() => onLeft(pair.left)} className={cx('rounded-3xl border-4 px-5 py-5 text-4xl font-black shadow-lg transition hover:-translate-y-1 active:scale-95', matched.includes(pair.left) ? 'border-green-400 bg-green-200 text-green-900' : selectedLeft === pair.left ? 'border-yellow-300 bg-orange-400 text-white ring-4 ring-yellow-200' : 'border-white bg-gradient-to-r from-sky-400 to-blue-600 text-white')}>
            {pair.left}
          </button>
        ))}
      </div>
      <div className="z-20 grid gap-3">
        {rightItems.map((pair) => (
          <button key={pair.right} onClick={() => onRight(pair.right)} className={cx('rounded-3xl border-4 px-5 py-5 text-3xl font-black shadow-lg transition hover:-translate-y-1 active:scale-95', matched.includes(pair.left) ? 'border-green-400 bg-green-200 text-green-900' : 'border-white bg-gradient-to-r from-pink-400 to-purple-600 text-white')}>
            {pair.right}
          </button>
        ))}
      </div>
    </div>
  );
}

function GameRenderer({
  level,
  subLevel,
  attempts,
  onAttempt,
  onComplete,
}: {
  level: GameLevel;
  subLevel: SubLevel;
  attempts: number;
  onAttempt: () => void;
  onComplete: (correct: boolean) => void;
}) {
  const [selected, setSelected] = useState<string[]>([]);
  const [order, setOrder] = useState<string[]>(subLevel.strokes?.map((stroke) => stroke.name).reverse() || []);
  const [pick, setPick] = useState<number | null>(null);
  const [message, setMessage] = useState('认真看一看，再开始闯关。');
  const [placed, setPlaced] = useState<string[]>([]);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [showDemo, setShowDemo] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    setSelected([]);
    setOrder(subLevel.strokes?.map((stroke) => stroke.name).reverse() || []);
    setPick(null);
    setMessage('认真看一看，再开始闯关。');
    setPlaced([]);
    setSelectedLeft(null);
    setMatched([]);
    setShowDemo(true);
  }, [subLevel.id]);

  const finish = (correct: boolean) => {
    onComplete(correct);
  };

  if (level.type === 'strokeChoice' || level.type === 'findBest') {
    return (
      <>
        <TeacherBubble subLevel={subLevel} />
        <div className={cx('grid grid-cols-1 gap-3', level.type === 'findBest' ? 'sm:grid-cols-4' : 'min-[420px]:grid-cols-2 lg:grid-cols-3')}>
          {(subLevel.options || []).map((option) => {
            const picked = selected.includes(option.id);
            const correct = subLevel.correctOptionIds?.includes(option.id) || option.isCorrect;
            return (
              <button
                key={option.id}
                onClick={() => {
                  onAttempt();
                  setSelected([option.id]);
                  setMessage(correct ? subLevel.successText : subLevel.wrongText);
                  if (correct) finish(true);
                }}
                className={cx('relative rounded-[1.75rem] border-[5px] bg-gradient-to-br from-yellow-50 to-orange-50 p-3 text-left shadow-lg transition hover:-translate-y-1 active:scale-95', picked && correct ? 'card-correct border-green-500 bg-green-50' : picked ? 'card-wrong border-red-500 bg-red-50' : 'border-orange-300')}
              >
                <div className="mb-2 flex items-center gap-2">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-600 text-2xl font-black text-white">{option.label}</span>
                  <span className="font-black text-sky-900">{option.description || option.text}</span>
                </div>
                <StrokeGrid path={option.svgPath} faintChar={level.type === 'findBest' ? subLevel.targetChar : undefined} />
                {picked ? <div className={cx('absolute right-2 top-2 grid h-14 w-14 place-items-center rounded-full text-4xl font-black text-white shadow-xl', correct ? 'bg-green-500' : 'bg-red-500')}>{correct ? '✓' : '✗'}</div> : null}
              </button>
            );
          })}
        </div>
        <Feedback message={message} />
      </>
    );
  }

  if (level.type === 'strokeOrder') {
    const check = () => {
      onAttempt();
      const correct = order.join('') === (subLevel.correctOrder || []).join('');
      setMessage(correct ? subLevel.successText : subLevel.wrongText);
      if (correct) finish(true);
    };
    return (
      <>
        <TeacherBubble subLevel={subLevel} />
        <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          {order.map((name, index) => (
            <button key={`${name}-${index}`} onClick={() => {
              if (pick === null) setPick(index);
              else {
                const next = [...order];
                [next[pick], next[index]] = [next[index], next[pick]];
                setOrder(next);
                setPick(null);
              }
            }} className={cx('rounded-2xl border-[5px] bg-gradient-to-br from-yellow-50 to-sky-50 p-3 text-left shadow-lg transition hover:-translate-y-1 active:scale-95', pick === index ? 'border-green-500 ring-4 ring-green-300' : 'border-orange-300')}>
              <div className="mb-2 flex items-center gap-2 text-lg font-black text-orange-700"><span className="grid h-9 w-9 place-items-center rounded-full bg-purple-500 text-white">{index + 1}</span>{name}</div>
              <StrokeGrid path={strokePath[name]} />
            </button>
          ))}
        </div>
        <Feedback message={message} />
        <ColorButton tone="blue" onClick={check}>检查答案</ColorButton>
      </>
    );
  }

  if (level.type === 'matching' || level.type === 'radicalMatch') {
    return (
      <>
        <TeacherBubble subLevel={subLevel} />
        <GameCard>
          <MatchingBoard
            pairs={subLevel.matchingPairs || []}
            selectedLeft={selectedLeft}
            matched={matched}
            onLeft={setSelectedLeft}
            onRight={(right) => {
              if (!selectedLeft) return;
              onAttempt();
              const pair = subLevel.matchingPairs?.find((item) => item.left === selectedLeft);
              if (pair?.right === right) {
                const next = [...new Set([...matched, selectedLeft])];
                setMatched(next);
                setMessage(next.length === subLevel.matchingPairs?.length ? '全部连对啦！' : subLevel.successText);
                setSelectedLeft(null);
                if (next.length === subLevel.matchingPairs?.length) finish(true);
              } else {
                setMessage(subLevel.wrongText);
              }
            }}
          />
        </GameCard>
        <Feedback message={message} />
      </>
    );
  }

  if (level.type === 'buildCharacter') {
    const correct = placed.join('') === (subLevel.correctOrder || []).join('');
    return (
      <>
        <TeacherBubble subLevel={subLevel} />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <GameCard>
            <h3 className="text-xl font-black text-orange-700">彩色积木笔画</h3>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {(subLevel.correctOrder || []).map((name) => (
                <button key={name} onClick={() => !placed.includes(name) && setPlaced((old) => [...old, name])} className="rounded-2xl border-4 border-white bg-gradient-to-r from-sky-400 to-blue-600 p-4 text-3xl font-black text-white shadow">
                  {name}
                </button>
              ))}
            </div>
          </GameCard>
          <GameCard className="flex items-center justify-center">
            <div className="w-full max-w-[280px]"><StrokeGrid path={placed.map((name) => strokePath[name]).join(' ')} faintChar={subLevel.sampleCharacter} /></div>
          </GameCard>
          <GameCard>
            <h3 className="text-xl font-black text-orange-700">已放顺序</h3>
            <div className="mt-3 space-y-2">{placed.map((name, index) => <div key={`${name}-${index}`} className="rounded-xl bg-sky-100 px-4 py-2 text-lg font-black text-sky-900">{index + 1}. {name}</div>)}</div>
            <Feedback message={placed.length === (subLevel.correctOrder?.length || 0) ? (correct ? subLevel.successText : subLevel.wrongText) : message} />
          </GameCard>
        </div>
        <ColorButton tone="blue" onClick={() => { onAttempt(); if (correct) finish(true); else setMessage(subLevel.wrongText); }}>检查答案</ColorButton>
      </>
    );
  }

  if (level.type === 'category') {
    const correctIds = subLevel.correctOptionIds || [];
    const ok = correctIds.every((id) => selected.includes(id)) && selected.every((id) => correctIds.includes(id));
    return (
      <>
        <TeacherBubble subLevel={subLevel} />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {(subLevel.options || []).map((option) => (
            <button key={option.id} onClick={() => setSelected((old) => old.includes(option.id) ? old.filter((id) => id !== option.id) : [...old, option.id])} className={cx('rounded-[2rem] border-4 px-4 py-8 text-5xl font-black shadow-lg transition hover:-translate-y-1 active:scale-95', selected.includes(option.id) ? 'border-yellow-300 bg-gradient-to-br from-orange-400 to-red-500 text-white ring-4 ring-yellow-200' : 'border-white bg-gradient-to-br from-sky-300 to-blue-500 text-white')}>
              {option.text || option.label}
            </button>
          ))}
        </div>
        <Feedback message={message} />
        <ColorButton tone="blue" onClick={() => { onAttempt(); setMessage(ok ? subLevel.successText : subLevel.wrongText); if (ok) finish(true); }}>检查答案</ColorButton>
      </>
    );
  }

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
  const drawing = useRef(false);
  const startDraw = (event: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    event.preventDefault();
    const point = getPoint(event);
    const ctx = canvasRef.current?.getContext('2d');
    if (!point || !ctx) return;
    drawing.current = true;
    ctx.beginPath();
    ctx.moveTo(point.x, point.y);
  };
  const draw = (event: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    event.preventDefault();
    if (!drawing.current) return;
    const point = getPoint(event);
    const ctx = canvasRef.current?.getContext('2d');
    if (!point || !ctx) return;
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#1e3a5f';
    ctx.lineTo(point.x, point.y);
    ctx.stroke();
  };
  const clearCanvas = () => {
    const canvas = canvasRef.current;
    canvas?.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <>
      <TeacherBubble subLevel={subLevel} mood="cheer" />
      <GameCard>
        <div className="mx-auto w-full max-w-[520px]">
          <div className="relative aspect-square rounded-[2rem] border-[6px] border-orange-300 bg-[#fffdf5] shadow-xl">
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 500 500">
              <rect x="14" y="14" width="472" height="472" rx="24" fill="#fffdf5" stroke="#f59e0b" strokeWidth="8" />
              <line x1="250" y1="14" x2="250" y2="486" stroke="#fbbf24" strokeWidth="5" strokeDasharray="16 14" />
              <line x1="14" y1="250" x2="486" y2="250" stroke="#fbbf24" strokeWidth="5" strokeDasharray="16 14" />
              {showDemo ? <text x="250" y="340" textAnchor="middle" fontSize="260" fontWeight="900" fill="#1e3a5f" opacity="0.14">{subLevel.sampleCharacter}</text> : null}
            </svg>
            <canvas
              ref={canvasRef}
              width={500}
              height={500}
              className="absolute inset-0 h-full w-full touch-none"
              onMouseDown={startDraw}
              onMouseMove={draw}
              onMouseUp={() => { drawing.current = false; }}
              onMouseLeave={() => { drawing.current = false; }}
              onTouchStart={startDraw}
              onTouchMove={draw}
              onTouchEnd={() => { drawing.current = false; }}
            />
          </div>
        </div>
        <Feedback message={message} />
      </GameCard>
      <div className="flex flex-wrap gap-3">
        <ColorButton tone="orange" onClick={clearCanvas}>清空</ColorButton>
        <ColorButton tone="blue" onClick={() => setShowDemo((value) => !value)}>{showDemo ? '隐藏示范' : '看示范'}</ColorButton>
        <ColorButton tone="green" onClick={() => { onAttempt(); finish(true); }}>完成</ColorButton>
      </div>
    </>
  );
}

function Feedback({ message }: { message: string }) {
  return <div className="rounded-2xl border-4 border-orange-300 bg-yellow-100 p-4 text-lg font-black text-orange-900 shadow">{message}</div>;
}

export default function App() {
  const [questionBank, setQuestionBank] = useState<QuestionBank>(() => loadQuestionBank());
  const [screen, setScreen] = useState<Screen>('dashboard');
  const [levelIndex, setLevelIndex] = useState(0);
  const [subLevelIndex, setSubLevelIndex] = useState(0);
  const [progress, setProgress] = useState<GameProgress>(() => createInitialProgress());
  const [attempts, setAttempts] = useState(0);
  const [lastStars, setLastStars] = useState(3);

  const level = questionBank.levels[levelIndex];
  const subLevel = level.subLevels[subLevelIndex];
  const isLastSubLevel = levelIndex === questionBank.levels.length - 1 && subLevelIndex === level.subLevels.length - 1;

  const goHome = () => setScreen('dashboard');
  const startAt = (nextLevelIndex: number) => {
    setLevelIndex(nextLevelIndex);
    setSubLevelIndex(0);
    setAttempts(0);
    setScreen('game');
  };
  const nextSubLevel = () => {
    if (isLastSubLevel) {
      setScreen('report');
      return;
    }
    if (subLevelIndex < level.subLevels.length - 1) {
      setSubLevelIndex((index) => index + 1);
    } else {
      setLevelIndex((index) => index + 1);
      setSubLevelIndex(0);
    }
    setAttempts(0);
    setScreen('game');
  };
  const completeSubLevel = (correct: boolean) => {
    const stars = starsForAttempt(Math.max(attempts, 1));
    setLastStars(stars);
    setProgress((old) => recordSubLevel(old, subLevel, correct, stars));
    setScreen('complete');
  };
  const resetAll = () => {
    setProgress(createInitialProgress());
    setLevelIndex(0);
    setSubLevelIndex(0);
    setAttempts(0);
    setScreen('game');
  };

  if (screen === 'questionEditor') {
    return (
      <Shell>
        <QuestionEditor questionBank={questionBank} onChange={setQuestionBank} onHome={goHome} />
      </Shell>
    );
  }

  if (screen === 'dashboard') {
    return (
      <Shell>
        <GameTopBar title="识字练字闯关乐园" gameName="儿童闯关" onHome={goHome} />
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[2fr_1fr]">
          <GameCard className="overflow-hidden bg-gradient-to-br from-yellow-100 via-sky-100 to-green-100">
            <div className="flex flex-col-reverse gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-base font-black text-teal-700 sm:text-xl">8个大关，40个小关，跟着猴子老师一起闯关！</p>
                <div className="mt-4">
                  <div className="text-3xl font-black leading-tight text-sky-600 sm:text-4xl lg:text-5xl">小朋友的</div>
                  <div className="mt-3 inline-block -rotate-1 rounded-2xl bg-orange-500 px-3 py-1.5 text-3xl font-black text-white shadow-lg sm:text-5xl">识字练字</div>
                  <div className="mt-3 inline-block rotate-1 rounded-2xl bg-yellow-300 px-3 py-2 text-3xl font-black text-purple-700 shadow-lg sm:text-5xl">闯关乐园</div>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <ColorButton tone="green" className="px-8 py-4 text-2xl" onClick={() => startAt(0)}>开始闯关</ColorButton>
                  <ColorButton tone="blue" className="px-8 py-4 text-2xl" onClick={() => setScreen('questionEditor')}>老师出题</ColorButton>
                </div>
              </div>
              <div><CartoonTeacher size={150} mood="cheer" /><div className="mt-2 rounded-3xl border-4 border-orange-300 bg-white px-4 py-3 text-center text-lg font-black text-orange-700 shadow-lg">小朋友，准备好开始闯关了吗？</div></div>
            </div>
          </GameCard>
          <GameCard>
            <h2 className="text-2xl font-black text-orange-700 sm:text-3xl">今天玩什么？</h2>
            <div className="mt-3 space-y-2 text-base font-black text-slate-800 sm:text-lg">
              <p>大关：8关</p>
              <p>小关：40小关</p>
              <p>适合：4-8岁小朋友</p>
              <p className="rounded-2xl bg-green-200 p-3 text-teal-900">目标：认字、笔画、笔顺、拼音、偏旁、书写</p>
            </div>
          </GameCard>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {questionBank.levels.map((item, index) => (
            <button key={item.id} onClick={() => startAt(index)} className={`group flex min-h-36 items-center gap-4 rounded-3xl border-[5px] border-white bg-gradient-to-br p-4 text-left shadow-lg transition hover:-translate-y-1 active:scale-95 ${item.color}`}>
              <div className="grid h-16 w-16 flex-shrink-0 place-items-center rounded-2xl bg-white/25 text-3xl shadow-md">{item.icon}</div>
              <div className="min-w-0"><div className="rounded-full bg-white/25 px-3 py-1 text-sm font-black text-white">第 {item.levelNumber} 关 · 5小关</div><h3 className="mt-2 text-xl font-black text-white drop-shadow sm:text-2xl">{item.title}</h3><p className="mt-0.5 text-sm font-black text-white/95 sm:text-base">{item.description}</p></div>
            </button>
          ))}
        </div>
      </Shell>
    );
  }

  if (screen === 'complete') {
    return (
      <Shell>
        <GameTopBar title="识字练字闯关乐园" gameName={level.title} levelIndex={level.levelNumber} subLevelIndex={subLevel.subLevelNumber} onHome={goHome} />
        <SubLevelComplete level={level} subLevel={subLevel} stars={lastStars} isLast={isLastSubLevel} onNext={nextSubLevel} onReplay={() => setScreen('game')} onHome={goHome} />
      </Shell>
    );
  }

  if (screen === 'report') {
    const completedLevels = questionBank.levels.filter((item) => item.subLevels.every((sub) => progress.completedSubLevels.includes(sub.id))).length;
    const total = progress.totalCorrect + progress.totalWrong;
    const accuracy = total ? Math.round((progress.totalCorrect / total) * 100) : 100;
    return (
      <Shell>
        <GameTopBar title="识字练字闯关乐园" gameName="今日闯关小报告" onHome={goHome} />
        <div className="flex flex-wrap items-center justify-center gap-4"><CartoonTeacher size={130} mood="cheer" /><h1 className="text-center text-4xl font-black text-sky-900 sm:text-5xl">今日闯关小报告</h1></div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {[
            ['完成大关', `${completedLevels}关`],
            ['完成小关', `${progress.completedSubLevels.length}小关`],
            ['获得星星', `${progress.stars}颗`],
            ['正确率', `${accuracy}%`],
            ['最棒表现', progress.totalCorrect >= progress.totalWrong ? '观察笔画方向' : '勇敢尝试'],
            ['还要练习', progress.totalWrong ? '笔顺和田字格定位' : '继续保持'],
          ].map(([label, value]) => <section key={label} className="rounded-2xl border-4 border-yellow-300 bg-yellow-50 p-5 shadow-lg"><h3 className="text-xl font-black text-sky-950">{label}</h3><p className="mt-2 text-lg font-black text-orange-700">{value}</p></section>)}
        </div>
        <GameCard>
          <h2 className="text-2xl font-black text-orange-700">8大关 · 40小关完成情况</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
            {questionBank.levels.map((item) => (
              <div key={item.id} className="rounded-2xl border-4 border-white bg-gradient-to-br from-sky-100 to-yellow-100 p-4 shadow">
                <h3 className="text-xl font-black text-sky-900">第{item.levelNumber}关 {item.title}</h3>
                <div className="mt-3 grid gap-2">
                  {item.subLevels.map((sub) => {
                    const result = progress.levelResults.find((entry) => entry.subLevelId === sub.id);
                    return <div key={sub.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white/80 px-3 py-2 font-black"><span>第{sub.subLevelNumber}小关 {sub.title}</span><span className="text-orange-600">{result ? '⭐'.repeat(result.stars) : '需练习'}</span></div>;
                  })}
                </div>
              </div>
            ))}
          </div>
        </GameCard>
        <GameCard><h2 className="text-2xl font-black text-purple-700">猴子老师建议</h2><p className="mt-2 text-lg font-black leading-relaxed text-slate-900">今天小朋友们表现很棒！大家已经会观察笔画方向啦。下次可以多练一练田字格里的位置，让字写得更稳、更漂亮。</p></GameCard>
        <div className="flex flex-wrap justify-center gap-4"><ColorButton tone="orange" onClick={resetAll}>再闯一次</ColorButton><ColorButton tone="green" onClick={() => startAt(0)}>练练错题</ColorButton><ColorButton tone="purple" onClick={goHome}>返回首页</ColorButton></div>
      </Shell>
    );
  }

  return (
    <Shell>
      <GameTopBar title="识字练字闯关乐园" gameName={level.title} levelIndex={level.levelNumber} subLevelIndex={subLevel.subLevelNumber} onHome={goHome} />
      <div className="rounded-3xl border-4 border-white bg-gradient-to-r from-yellow-100 to-sky-100 p-4 shadow-lg">
        <div className="text-lg font-black text-orange-700">第 {level.levelNumber} 大关 / 共 8 大关</div>
        <h1 className="text-3xl font-black text-sky-900">{level.title}</h1>
        <div className="mt-1 text-lg font-black text-teal-700">第 {subLevel.subLevelNumber} 小关 / 共 5 小关：{subLevel.title}</div>
      </div>
      <GameRenderer level={level} subLevel={subLevel} attempts={attempts} onAttempt={() => setAttempts((count) => count + 1)} onComplete={completeSubLevel} />
      <div className="flex flex-wrap justify-end gap-3"><ColorButton tone="orange" onClick={() => setScreen('game')}>再玩一次</ColorButton><ColorButton tone="purple" onClick={goHome}>返回首页</ColorButton></div>
    </Shell>
  );
}
