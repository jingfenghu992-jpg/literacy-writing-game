import { useMemo, useState } from 'react';
import { BigScreenShell } from '../components/BigScreenShell';
import { StrokeGrid } from '../components/StrokeGrid';
import { TeacherBubble } from '../components/TeacherBubble';
import { TopBar } from '../components/TopBar';
import type { StrokeOrderCard } from '../types';

type Props = { onHome: () => void };
const originalCards: StrokeOrderCard[] = [
  { id: 'dot', name: '点', order: 1, svgPath: 'M80 28 C90 42 90 52 80 62' },
  { id: 'hengzhe', name: '横折钩', order: 2, svgPath: 'M52 54 L104 54 L94 104' },
  { id: 'hengpie', name: '横撇', order: 3, svgPath: 'M54 72 L104 72 C84 86 68 100 54 116' },
  { id: 'pie', name: '撇', order: 4, svgPath: 'M86 58 C74 74 60 92 42 112' },
  { id: 'na', name: '捺', order: 5, svgPath: 'M78 58 C94 78 110 96 126 112' },
];

export function StrokeOrderGame({ onHome }: Props) {
  const shuffled = useMemo(() => [originalCards[2], originalCards[0], originalCards[4], originalCards[1], originalCards[3]], []);
  const [cards, setCards] = useState<StrokeOrderCard[]>(shuffled);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState('先点一个笔画，再点另一个笔画，就可以交换位置。');
  const selectCard = (id: string) => {
    if (!selectedId) { setSelectedId(id); return; }
    if (selectedId === id) { setSelectedId(null); return; }
    setCards((prev) => {
      const next = [...prev];
      const a = next.findIndex((card) => card.id === selectedId);
      const b = next.findIndex((card) => card.id === id);
      [next[a], next[b]] = [next[b], next[a]];
      return next;
    });
    setSelectedId(null);
  };
  const checkAnswer = () => setFeedback(cards.every((card, index) => card.order === index + 1) ? '太棒了！笔顺完全正确！' : '再观察一下，点通常在上方，撇捺要最后展开。');
  return (
    <BigScreenShell>
      <TopBar onHome={onHome} mode="笔顺排序" />
      <div className="flex min-h-0 flex-1 flex-col gap-6 pt-6">
        <TeacherBubble title="笔顺排序挑战" hint="请排出“永”字的正确笔顺" mascot="teacher" />
        <div className="grid min-h-0 flex-1 grid-cols-5 gap-5">{cards.map((card, index) => <button key={card.id} onClick={() => selectCard(card.id)} className={`rounded-[2rem] border-[6px] bg-white/90 p-4 shadow-card transition hover:-translate-y-1 ${selectedId === card.id ? 'border-green-500' : 'border-orange-300'}`}><div className="mb-3 flex items-center justify-between"><span className="grid h-14 w-14 place-items-center rounded-2xl bg-sky-600 text-3xl font-black text-white">{index + 1}</span><span className="text-3xl font-black text-orange-700">{card.name}</span></div><StrokeGrid path={card.svgPath} /></button>)}</div>
        <div className="flex items-center gap-4 rounded-3xl border-4 border-white bg-white/85 p-5 shadow-lg"><p className="flex-1 text-3xl font-black text-sky-950">{feedback}</p><button onClick={checkAnswer} className="rounded-2xl bg-green-600 px-8 py-4 text-3xl font-black text-white">检查答案</button><button onClick={() => { setCards(shuffled); setFeedback('先点一个笔画，再点另一个笔画，就可以交换位置。'); }} className="rounded-2xl bg-orange-500 px-8 py-4 text-3xl font-black text-white">重新开始</button><button onClick={onHome} className="rounded-2xl bg-slate-800 px-8 py-4 text-3xl font-black text-white">返回首页</button></div>
      </div>
    </BigScreenShell>
  );
}
