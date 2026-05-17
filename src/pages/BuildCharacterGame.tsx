import { useState } from 'react';
import { BigScreenShell } from '../components/BigScreenShell';
import { StrokeGrid } from '../components/StrokeGrid';
import { TeacherBubble } from '../components/TeacherBubble';
import { TopBar } from '../components/TopBar';
import type { BuildCharacterStroke } from '../types';

type Props = { onHome: () => void; onReport: () => void };
const strokes: BuildCharacterStroke[] = [
  { id: 'heng', name: '横', svgPath: 'M42 72 L122 72' },
  { id: 'shu', name: '竖', svgPath: 'M82 34 L82 122' },
  { id: 'pie', name: '撇', svgPath: 'M82 66 C70 82 56 98 40 116' },
  { id: 'na', name: '捺', svgPath: 'M84 66 C98 84 112 100 126 116' },
];

export function BuildCharacterGame({ onHome, onReport }: Props) {
  const [placed, setPlaced] = useState<BuildCharacterStroke[]>([]);
  const [feedback, setFeedback] = useState('点击左侧笔画零件，依次放入田字格。');
  const placeStroke = (stroke: BuildCharacterStroke) => {
    if (placed.some((item) => item.id === stroke.id)) return;
    setPlaced((prev) => [...prev, stroke]);
    setFeedback(`已放入：${stroke.name}`);
  };
  const check = () => setFeedback(placed.map((stroke) => stroke.name).join('') === '横竖撇捺' ? '太棒了！你成功拼出了“木”字。' : '再试一次，“木”字要先横后竖，再写撇和捺。');
  return (
    <BigScreenShell>
      <TopBar onHome={onHome} mode="拼字组字" />
      <div className="flex min-h-0 flex-1 flex-col gap-6 pt-6">
        <TeacherBubble title="拼字组字小游戏" hint="把笔画拖到田字格里，拼出一个“木”字" mascot="teacher" />
        <div className="grid min-h-0 flex-1 grid-cols-[360px_1fr_360px] gap-6">
          <section className="rounded-[2rem] border-4 border-white bg-white/85 p-6 shadow-card"><h2 className="text-4xl font-black text-orange-700">笔画零件</h2><div className="mt-5 grid grid-cols-2 gap-4">{strokes.map((stroke) => <button key={stroke.id} onClick={() => placeStroke(stroke)} className="rounded-3xl border-4 border-orange-300 bg-amber-50 p-4 text-center shadow-md transition hover:scale-105 disabled:opacity-40" disabled={placed.some((item) => item.id === stroke.id)}><StrokeGrid path={stroke.svgPath} /><div className="mt-2 text-4xl font-black text-sky-950">{stroke.name}</div></button>)}</div></section>
          <section className="grid place-items-center rounded-[2rem] border-4 border-white bg-white/85 p-8 shadow-card"><div className="w-[520px] max-w-full"><StrokeGrid path={placed.map((stroke) => stroke.svgPath).join(' ') || 'M0 0'} className="border-[6px] border-orange-300" /></div></section>
          <section className="rounded-[2rem] border-4 border-white bg-white/85 p-6 shadow-card"><h2 className="text-4xl font-black text-orange-700">已放顺序</h2><div className="mt-5 space-y-4">{placed.map((stroke, index) => <div key={stroke.id} className="rounded-3xl bg-sky-100 p-4 text-3xl font-black text-sky-900">{index + 1}. {stroke.name}</div>)}</div><p className="mt-6 rounded-3xl bg-yellow-100 p-4 text-2xl font-black text-orange-800">{feedback}</p></section>
        </div>
        <div className="flex justify-end gap-4"><button onClick={check} className="rounded-2xl bg-green-600 px-10 py-4 text-3xl font-black text-white">检查</button><button onClick={() => { setPlaced([]); setFeedback('点击左侧笔画零件，依次放入田字格。'); }} className="rounded-2xl bg-orange-500 px-10 py-4 text-3xl font-black text-white">重新开始</button><button onClick={onHome} className="rounded-2xl bg-slate-800 px-10 py-4 text-3xl font-black text-white">返回首页</button><button onClick={onReport} className="rounded-2xl bg-blue-600 px-10 py-4 text-3xl font-black text-white">查看课堂报告</button></div>
      </div>
    </BigScreenShell>
  );
}
