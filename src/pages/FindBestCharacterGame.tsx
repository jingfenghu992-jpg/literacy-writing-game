import { useState } from 'react';
import { BigScreenShell } from '../components/BigScreenShell';
import { StrokeGrid } from '../components/StrokeGrid';
import { TeacherBubble } from '../components/TeacherBubble';
import { TopBar } from '../components/TopBar';

type Props = { onHome: () => void; onReport: () => void };
const characters = [
  { id: 'A', title: '标准', path: 'M82 26 C92 38 92 48 82 58 M52 58 L108 58 L96 102 M58 76 L98 76 M82 62 C70 78 58 92 42 112 M84 62 C98 82 110 98 124 112' },
  { id: 'B', title: '重心偏左', path: 'M66 26 C76 38 76 48 66 58 M42 58 L98 58 L86 102 M48 76 L88 76 M66 62 C54 78 44 92 30 112 M68 62 C82 82 96 98 112 112' },
  { id: 'C', title: '横画过长', path: 'M82 26 C92 38 92 48 82 58 M30 58 L134 58 L96 102 M40 76 L122 76 M82 62 C70 78 58 92 42 112 M84 62 C98 82 110 98 124 112' },
  { id: 'D', title: '撇捺不舒展', path: 'M82 26 C92 38 92 48 82 58 M52 58 L108 58 L96 102 M58 76 L98 76 M82 62 C74 74 68 82 60 92 M84 62 C92 74 98 82 104 92' },
];

export function FindBestCharacterGame({ onHome, onReport }: Props) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  return (
    <BigScreenShell>
      <TopBar onHome={onHome} mode="火眼金睛" />
      <div className="flex min-h-0 flex-1 flex-col gap-6 pt-6">
        <TeacherBubble title="火眼金睛找好字" hint="请找出写得最稳的一个“永”字" />
        <div className="grid min-h-0 flex-1 grid-cols-4 gap-5">{characters.map((item) => {
          const isCorrect = item.id === 'A';
          const selected = selectedId === item.id;
          const reveal = selectedId !== null;
          return <button key={item.id} onClick={() => setSelectedId(item.id)} className={`relative rounded-[2rem] border-[6px] bg-white/90 p-5 shadow-card transition hover:-translate-y-1 ${reveal && isCorrect ? 'border-green-500 bg-green-50' : reveal && selected ? 'border-red-500 bg-red-50' : 'border-orange-300'} ${reveal && !isCorrect && !selected ? 'opacity-50' : ''}`}><div className="mb-4 flex items-center justify-between"><span className="grid h-16 w-16 place-items-center rounded-2xl bg-blue-600 text-4xl font-black text-white">{item.id}</span><span className="text-3xl font-black text-orange-700">{item.title}</span></div><StrokeGrid path={item.path} />{reveal && (isCorrect || selected) && <div className={`absolute right-7 top-24 grid h-20 w-20 place-items-center rounded-full text-6xl font-black text-white shadow-xl ${isCorrect ? 'bg-green-500' : 'bg-red-500'}`}>{isCorrect ? '✓' : '×'}</div>}</button>;
        })}</div>
        <div className="flex items-center gap-4 rounded-3xl border-4 border-white bg-white/85 p-5 shadow-lg"><p className="flex-1 text-3xl font-black text-sky-950">{selectedId ? '好的字不只是笔画对，还要重心稳、主笔明确、左右舒展。' : '请同学们观察：哪个“永”字重心最稳、结构最舒展？'}</p><button onClick={() => setSelectedId(null)} className="rounded-2xl bg-orange-500 px-8 py-4 text-3xl font-black text-white">再来一次</button><button onClick={onHome} className="rounded-2xl bg-slate-800 px-8 py-4 text-3xl font-black text-white">返回首页</button><button onClick={onReport} className="rounded-2xl bg-green-600 px-8 py-4 text-3xl font-black text-white">查看课堂报告</button></div>
      </div>
    </BigScreenShell>
  );
}
