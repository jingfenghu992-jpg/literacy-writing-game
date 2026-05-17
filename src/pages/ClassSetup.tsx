import { BigScreenShell } from '../components/BigScreenShell';
import { TopBar } from '../components/TopBar';

type Props = { onStart: () => void; onHome: () => void };

export function ClassSetup({ onStart, onHome }: Props) {
  const topics = ['认识基本笔画', '常用汉字', '偏旁部首', '间架结构', '综合闯关'];
  const modes = ['全班一起答', '小组PK', '上台挑战'];
  const teams = ['青龙队', '白虎队', '朱雀队', '玄武队'];
  return (
    <BigScreenShell>
      <TopBar onHome={onHome} mode="课前设置" />
      <div className="grid min-h-0 flex-1 grid-cols-2 gap-6 pt-6">
        <section className="rounded-[2rem] border-4 border-white bg-white/85 p-7 shadow-card">
          <h1 className="text-6xl font-black text-sky-950">课前设置</h1>
          <h2 className="mt-8 text-3xl font-black text-orange-700">选择课程主题</h2>
          <div className="mt-4 grid grid-cols-2 gap-4">{topics.map((topic, index) => <button key={topic} className={`rounded-3xl border-4 p-5 text-3xl font-black shadow-md ${index === 0 ? 'border-orange-400 bg-yellow-100 text-orange-800' : 'border-sky-100 bg-sky-50 text-sky-900'}`}>{topic}</button>)}</div>
          <h2 className="mt-8 text-3xl font-black text-orange-700">选择课堂模式</h2>
          <div className="mt-4 flex gap-4">{modes.map((mode) => <button key={mode} className={`flex-1 rounded-3xl border-4 p-5 text-3xl font-black shadow-md ${mode === '小组PK' ? 'border-green-400 bg-green-100 text-green-800' : 'border-sky-100 bg-white text-sky-900'}`}>{mode}</button>)}</div>
        </section>
        <section className="flex flex-col gap-6">
          <div className="rounded-[2rem] border-4 border-white bg-white/85 p-7 shadow-card">
            <h2 className="text-4xl font-black text-sky-950">小组设置</h2>
            <div className="mt-5 grid grid-cols-2 gap-4">{teams.map((team) => <div key={team} className="rounded-3xl border-4 border-orange-200 bg-amber-50 p-5 text-3xl font-black text-slate-900">{team}</div>)}</div>
          </div>
          <div className="rounded-[2rem] border-4 border-white bg-white/85 p-7 shadow-card">
            <h2 className="text-4xl font-black text-sky-950">分数规则</h2>
            <div className="mt-5 grid grid-cols-2 gap-4 text-3xl font-black"><div className="rounded-3xl bg-green-100 p-5 text-green-800">答对 +10</div><div className="rounded-3xl bg-yellow-100 p-5 text-orange-800">连续答对 +5</div><div className="rounded-3xl bg-sky-100 p-5 text-sky-800">抢答最快 +3</div><div className="rounded-3xl bg-red-100 p-5 text-red-700">答错 -2</div></div>
          </div>
          <button onClick={onStart} className="mt-auto rounded-[2rem] bg-gradient-to-r from-orange-500 to-red-500 py-7 text-6xl font-black text-white shadow-card transition hover:scale-[1.02]">开始上课</button>
        </section>
      </div>
    </BigScreenShell>
  );
}
import { BigScreenShell } from '../components/BigScreenShell';
import { TopBar } from '../components/TopBar';

type ClassSetupProps = {
  onStart: () => void;
  onHome: () => void;
};

export function ClassSetup({ onStart, onHome }: ClassSetupProps) {
  const topics = ['认识基本笔画', '常用汉字', '偏旁部首', '间架结构', '综合闯关'];
  const modes = ['全班一起答', '小组PK', '上台挑战'];
  const teams = ['青龙队', '白虎队', '朱雀队', '玄武队'];

  return (
    <BigScreenShell>
      <TopBar onHome={onHome} mode="课前设置" />
      <div className="grid min-h-0 flex-1 grid-cols-[1fr_1fr] gap-6 pt-6">
        <section className="rounded-[2rem] border-4 border-white bg-white/85 p-7 shadow-card">
          <h1 className="text-6xl font-black text-sky-950">课前设置</h1>
          <h2 className="mt-8 text-3xl font-black text-orange-700">选择课程主题</h2>
          <div className="mt-4 grid grid-cols-2 gap-4">
            {topics.map((topic, index) => (
              <button key={topic} className={`rounded-3xl border-4 p-5 text-3xl font-black shadow-md ${index === 0 ? 'border-orange-400 bg-yellow-100 text-orange-800' : 'border-sky-100 bg-sky-50 text-sky-900'}`}>
                {topic}
              </button>
            ))}
          </div>
          <h2 className="mt-8 text-3xl font-black text-orange-700">选择课堂模式</h2>
          <div className="mt-4 flex gap-4">
            {modes.map((mode) => (
              <button key={mode} className={`flex-1 rounded-3xl border-4 p-5 text-3xl font-black shadow-md ${mode === '小组PK' ? 'border-green-400 bg-green-100 text-green-800' : 'border-sky-100 bg-white text-sky-900'}`}>
                {mode}
              </button>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-6">
          <div className="rounded-[2rem] border-4 border-white bg-white/85 p-7 shadow-card">
            <h2 className="text-4xl font-black text-sky-950">小组设置</h2>
            <div className="mt-5 grid grid-cols-2 gap-4">
              {teams.map((team) => (
                <div key={team} className="rounded-3xl border-4 border-orange-200 bg-amber-50 p-5 text-3xl font-black text-slate-900">
                  {team}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[2rem] border-4 border-white bg-white/85 p-7 shadow-card">
            <h2 className="text-4xl font-black text-sky-950">分数规则</h2>
            <div className="mt-5 grid grid-cols-2 gap-4 text-3xl font-black">
              <div className="rounded-3xl bg-green-100 p-5 text-green-800">答对 +10</div>
              <div className="rounded-3xl bg-yellow-100 p-5 text-orange-800">连续答对 +5</div>
              <div className="rounded-3xl bg-sky-100 p-5 text-sky-800">抢答最快 +3</div>
              <div className="rounded-3xl bg-red-100 p-5 text-red-700">答错 -2</div>
            </div>
          </div>
          <button onClick={onStart} className="mt-auto rounded-[2rem] bg-gradient-to-r from-orange-500 to-red-500 py-7 text-6xl font-black text-white shadow-card transition hover:scale-[1.02]">
            开始上课
          </button>
        </section>
      </div>
    </BigScreenShell>
  );
}
import { TopBar } from '../components/TopBar';
import { mockTeams } from '../data/mockTeams';
import { scoringRules } from '../data/lessonPlans';

type ClassSetupProps = {
  onStart: () => void;
  onHome: () => void;
};

const topics = ['基础笔画', '常用汉字', '偏旁部首', '间架结构', '综合闯关'];
const modes = ['全班一起答', '小组 PK', '个人上台挑战'];

export function ClassSetup({ onStart, onHome }: ClassSetupProps) {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <TopBar title="课前准备" mode="老师设置台" onHome={onHome} />
      <div className="grid flex-1 grid-cols-[1fr_440px] gap-6">
        <section className="space-y-6">
          <div className="rounded-[32px] border border-gold/25 bg-white/8 p-7">
            <h2 className="mb-5 text-4xl font-black text-gold">选择课堂主题</h2>
            <div className="grid grid-cols-5 gap-4">
              {topics.map((topic, index) => (
                <button
                  type="button"
                  key={topic}
                  className={`touch-button rounded-[24px] border-4 p-5 text-3xl font-black ${
                    index === 0 ? 'border-lake bg-lake/20 text-lake' : 'border-paper/10 bg-ink/55 text-paper hover:border-gold'
                  }`}
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[32px] border border-gold/25 bg-white/8 p-7">
            <h2 className="mb-5 text-4xl font-black text-gold">选择课堂模式</h2>
            <div className="grid grid-cols-3 gap-5">
              {modes.map((mode, index) => (
                <button
                  type="button"
                  key={mode}
                  className={`touch-button rounded-[28px] border-4 p-8 text-4xl font-black ${
                    index === 1 ? 'border-lake bg-lake/20 text-lake shadow-glow' : 'border-paper/10 bg-ink/55 text-paper hover:border-gold'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[32px] border border-gold/25 bg-white/8 p-7">
            <h2 className="mb-5 text-4xl font-black text-gold">小组设置</h2>
            <div className="grid grid-cols-4 gap-4">
              {mockTeams.map((team) => (
                <div key={team.id} className="rounded-[24px] border border-paper/10 bg-ink/60 p-5 text-center">
                  <div className="mx-auto mb-3 h-4 w-24 rounded-full" style={{ backgroundColor: team.color }} />
                  <div className="text-4xl font-black">{team.name}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <aside className="flex flex-col justify-between rounded-[32px] border border-gold/25 bg-paper p-8 text-ink shadow-xl">
          <div>
            <h2 className="text-4xl font-black">分数规则</h2>
            <div className="mt-7 space-y-5">
              {scoringRules.map((rule) => (
                <div key={rule} className="rounded-3xl bg-ink/10 px-6 py-5 text-3xl font-black">
                  {rule}
                </div>
              ))}
            </div>
            <p className="mt-8 text-2xl font-bold text-ink/65">建议老师先分组，再让学生轮流上台点击答案，课堂氛围更好。</p>
          </div>
          <button type="button" onClick={onStart} className="touch-button rounded-[28px] bg-lake px-8 py-7 text-5xl font-black text-ink shadow-glow">
            开始课堂
          </button>
        </aside>
      </div>
    </div>
  );
}
