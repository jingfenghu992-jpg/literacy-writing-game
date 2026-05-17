export function KeyboardHelp() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 text-lg font-black text-sky-950">
      {['A-F 选择答案', '空格 下一题', 'S 显示解析', 'R 重做本题', '1-4 切换队伍', '+ 当前队加10分', 'ESC 返回首页'].map((item) => (
        <span key={item} className="rounded-full border-2 border-white bg-white/70 px-4 py-2 shadow">{item}</span>
      ))}
    </div>
  );
}
export function KeyboardHelp() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 text-lg font-black text-sky-950">
      {['A-F 选择答案', '空格 下一题', 'S 显示解析', 'R 重做本题', '1-4 切换队伍', '+ 当前队加10分', 'ESC 返回首页'].map((item) => (
        <span key={item} className="rounded-full border-2 border-white bg-white/70 px-4 py-2 shadow">
          {item}
        </span>
      ))}
    </div>
  );
}
const shortcuts = ['Space 下一题', 'A-F 选答案', 'S 显示解析', 'R 重置', '1-4 切换小组', '+ 加10分', 'Esc 返回首页'];

export function KeyboardHelp() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 text-xl text-paper/78">
      {shortcuts.map((item) => {
        const [key, ...rest] = item.split(' ');
        return (
          <span key={item} className="rounded-full border border-paper/15 bg-white/8 px-4 py-2">
            <kbd className="mr-2 rounded-lg bg-paper px-2 py-1 text-ink">{key}</kbd>
            {rest.join(' ')}
          </span>
        );
      })}
    </div>
  );
}
