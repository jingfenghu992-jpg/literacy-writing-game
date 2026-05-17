import ColorButton from './ColorButton';

type GameTopBarProps = {
  title?: string;
  gameName?: string;
  levelIndex?: number;
  subLevelIndex?: number;
  total?: number;
  subTotal?: number;
  elapsed?: string;
  onHome: () => void;
};

export default function GameTopBar({
  title = '识字练字闯关乐园',
  gameName = '儿童闯关',
  levelIndex,
  subLevelIndex,
  total = 8,
  subTotal = 5,
  elapsed = '00:00',
  onHome,
}: GameTopBarProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 rounded-[1.75rem] border-4 border-white bg-gradient-to-r from-sky-100 via-yellow-50 to-green-100 px-3 py-3 shadow-lg sm:px-5">
      <div className="flex min-w-0 items-center gap-3">
        <div className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-full bg-gradient-to-br from-orange-400 to-red-500 text-2xl font-black text-white shadow-md">
          字
        </div>
        <div className="min-w-0">
          <div className="truncate text-xl font-black text-sky-900 sm:text-2xl">{title}</div>
          <div className="text-xs font-black text-teal-700 sm:text-sm">4-8岁儿童认字 · 笔画 · 笔顺 · 趣味闯关</div>
        </div>
      </div>
      <div className="flex w-full flex-wrap items-center gap-2 text-sm font-black sm:w-auto sm:justify-end sm:text-base">
        {levelIndex ? (
          <span className="rounded-full bg-yellow-300 px-3 py-1.5 text-orange-900 shadow">第 {levelIndex} 关 / 共 {total} 关</span>
        ) : null}
        {subLevelIndex ? (
          <span className="rounded-full bg-orange-400 px-3 py-1.5 text-white shadow">第 {subLevelIndex} 小关 / 共 {subTotal} 小关</span>
        ) : null}
        <span className="rounded-full bg-green-500 px-3 py-1.5 text-white shadow">{gameName}</span>
        <span className="rounded-full bg-sky-500 px-3 py-1.5 text-white shadow">课堂计时 {elapsed}</span>
        <ColorButton tone="purple" className="px-4 py-2 text-sm sm:text-base" onClick={onHome}>
          返回首页
        </ColorButton>
      </div>
    </header>
  );
}
