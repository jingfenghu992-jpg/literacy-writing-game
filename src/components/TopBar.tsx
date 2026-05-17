type Props = {
  questionIndex?: number;
  total?: number;
  mode?: string;
  timer?: string;
  onHome: () => void;
};

export function TopBar({ questionIndex, total, mode = '小组PK', timer = '00:00', onHome }: Props) {
  return (
    <header className="flex items-center justify-between rounded-3xl border-4 border-white bg-white/80 px-6 py-3 shadow-lg">
      <div className="flex items-center gap-4">
        <div className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-orange-300 to-amber-500 text-3xl font-black text-white shadow-md">字</div>
        <div>
          <div className="text-3xl font-black text-sky-900">识字练字闯关乐园</div>
          <div className="text-lg font-bold text-teal-700">4-8岁儿童认字 · 笔画 · 笔顺 · 趣味闯关</div>
        </div>
      </div>
      <div className="flex items-center gap-3 text-xl font-black">
        {questionIndex !== undefined && total !== undefined && <span className="rounded-full bg-amber-200 px-5 py-2 text-orange-800">第 {questionIndex + 1} 题 / 共 {total} 题</span>}
        <span className="rounded-full bg-emerald-100 px-5 py-2 text-emerald-800">模式：{mode}</span>
        <span className="rounded-full bg-sky-100 px-5 py-2 text-sky-800">课堂计时：{timer}</span>
        <button onClick={onHome} className="rounded-full bg-slate-800 px-5 py-2 text-white transition hover:scale-105">返回首页</button>
      </div>
    </header>
  );
}
type TopBarProps = {
  questionIndex?: number;
  total?: number;
  mode?: string;
  timer?: string;
  onHome: () => void;
};

export function TopBar({ questionIndex, total, mode = '小组PK', timer = '00:00', onHome }: TopBarProps) {
  return (
    <header className="flex items-center justify-between rounded-3xl border-4 border-white bg-white/80 px-6 py-3 shadow-lg">
      <div className="flex items-center gap-4">
        <div className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-orange-300 to-amber-500 text-3xl font-black text-white shadow-md">
          字
        </div>
        <div>
          <div className="text-3xl font-black text-sky-900">识字练字闯关乐园</div>
          <div className="text-lg font-bold text-teal-700">4-8岁儿童认字 · 笔画 · 笔顺 · 趣味闯关</div>
        </div>
      </div>
      <div className="flex items-center gap-3 text-xl font-black">
        {questionIndex !== undefined && total !== undefined && (
          <span className="rounded-full bg-amber-200 px-5 py-2 text-orange-800">
            第 {questionIndex + 1} 题 / 共 {total} 题
          </span>
        )}
        <span className="rounded-full bg-emerald-100 px-5 py-2 text-emerald-800">模式：{mode}</span>
        <span className="rounded-full bg-sky-100 px-5 py-2 text-sky-800">课堂计时：{timer}</span>
        <button onClick={onHome} className="rounded-full bg-slate-800 px-5 py-2 text-white transition hover:scale-105">
          返回首页
        </button>
      </div>
    </header>
  );
}
type TopBarProps = {
  title?: string;
  progress?: string;
  mode?: string;
  elapsedSeconds?: number;
  onHome: () => void;
};

function formatTime(seconds = 0) {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, '0');
  const rest = (seconds % 60).toString().padStart(2, '0');
  return `${minutes}:${rest}`;
}

export function TopBar({ title = '识字练字闯关乐园', progress, mode, elapsedSeconds, onHome }: TopBarProps) {
  return (
    <header className="flex items-center justify-between gap-5 rounded-[28px] border border-gold/25 bg-white/8 px-6 py-4">
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gold text-4xl font-black text-ink">书</div>
        <div>
          <div className="text-3xl font-black">{title}</div>
          <div className="text-xl text-paper/70">大屏互动 · 小组PK · 智能解析</div>
        </div>
      </div>
      <div className="flex items-center gap-4 text-2xl font-bold">
        {progress ? <span className="rounded-full bg-paper px-5 py-3 text-ink">{progress}</span> : null}
        {mode ? <span className="rounded-full border border-lake/50 px-5 py-3 text-lake">{mode}</span> : null}
        {elapsedSeconds !== undefined ? <span className="rounded-full bg-ink px-5 py-3 text-gold">{formatTime(elapsedSeconds)}</span> : null}
        <button type="button" onClick={onHome} className="touch-button rounded-2xl bg-cinnabar px-6 py-3 text-2xl font-black text-white">
          返回首页
        </button>
      </div>
    </header>
  );
}
