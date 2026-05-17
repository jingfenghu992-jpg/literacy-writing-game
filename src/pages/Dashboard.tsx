import { BigScreenShell } from '../components/BigScreenShell';
import { KeyboardHelp } from '../components/KeyboardHelp';
import { ModeCard } from '../components/ModeCard';
import type { AppScreen } from '../types';

type Props = {
  onNavigate: (screen: AppScreen) => void;
};

export function Dashboard({ onNavigate }: Props) {
  return (
    <BigScreenShell>
      <div className="flex items-center justify-between rounded-3xl border-4 border-white bg-white/75 px-6 py-4 shadow-lg">
        <div className="flex items-center gap-4">
          <div className="grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-yellow-300 to-orange-500 text-5xl font-black text-white shadow-xl">字</div>
          <div>
            <h1 className="text-4xl font-black text-sky-950">识字练字闯关乐园</h1>
            <p className="text-2xl font-bold text-teal-700">4-8岁儿童认字 · 笔画 · 笔顺 · 趣味闯关</p>
          </div>
        </div>
        <div className="rounded-full bg-amber-200 px-6 py-3 text-2xl font-black text-orange-800">16:9 教室大屏版</div>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-[1.35fr_0.65fr] gap-6 pt-6">
        <section className="flex min-h-0 flex-col">
          <div className="rounded-[2rem] border-[8px] border-white bg-gradient-to-r from-white via-yellow-100 to-sky-100 p-8 shadow-card">
            <p className="text-3xl font-black text-teal-700">让孩子边玩边学，快速掌握认字、笔画、笔顺和结构</p>
            <h2 className="mt-4 text-7xl font-black leading-tight tracking-tight"><span className="text-slate-950">书法老师</span><span className="mx-3 rounded-2xl bg-orange-500 px-4 py-1 text-white">必备的</span><span className="rounded-2xl bg-yellow-300 px-5 py-1 text-blue-800">「互动课堂」</span></h2>
          </div>
          <div className="mt-6 grid min-h-0 flex-1 grid-cols-2 gap-5">
            <ModeCard title="开始上课" description="进入大屏互动课堂" icon="课" color="from-orange-300 to-red-500" onClick={() => onNavigate('setup')} />
            <ModeCard title="笔画选择" description="选出正确笔画，全班一起抢答" icon="笔" color="from-sky-300 to-blue-600" onClick={() => onNavigate('classroom')} />
            <ModeCard title="笔顺排序" description="排一排，掌握正确书写顺序" icon="顺" color="from-emerald-300 to-teal-600" onClick={() => onNavigate('strokeOrder')} />
            <ModeCard title="火眼金睛" description="找出写得最稳的字" icon="眼" color="from-yellow-300 to-orange-500" onClick={() => onNavigate('findBest')} />
          </div>
        </section>
        <aside className="flex min-h-0 flex-col gap-5">
          <section className="rounded-[2rem] border-[6px] border-orange-300 bg-white/90 p-6 shadow-card">
            <h3 className="text-4xl font-black text-orange-700">今日互动课</h3>
            <div className="mt-5 space-y-4 text-2xl font-black text-slate-800">
              <p>主题：我们来找“示”字的正确笔画</p><p>适合：硬笔书法入门班</p><p>时长：15分钟</p><p>题目：5题</p>
              <p className="rounded-2xl bg-yellow-100 p-4 text-teal-800">目标：看懂起笔、行笔、收笔</p>
            </div>
          </section>
          <button onClick={() => onNavigate('buildCharacter')} className="rounded-[2rem] border-[6px] border-white bg-gradient-to-br from-lime-300 to-emerald-500 p-6 text-left shadow-card transition hover:scale-[1.02]">
            <div className="text-5xl font-black text-white">拼字组字小游戏</div>
            <p className="mt-3 text-2xl font-black text-emerald-950">把笔画放进田字格，拼出一个“木”字</p>
          </button>
        </aside>
      </div>
      <div className="pt-4"><KeyboardHelp /></div>
    </BigScreenShell>
  );
}
import { BigScreenShell } from '../components/BigScreenShell';
import { KeyboardHelp } from '../components/KeyboardHelp';
import { ModeCard } from '../components/ModeCard';
import type { AppScreen } from '../types';

type DashboardProps = {
  onNavigate: (screen: AppScreen) => void;
};

export function Dashboard({ onNavigate }: DashboardProps) {
  return (
    <BigScreenShell>
      <div className="flex items-center justify-between rounded-3xl border-4 border-white bg-white/75 px-6 py-4 shadow-lg">
        <div className="flex items-center gap-4">
          <div className="grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-yellow-300 to-orange-500 text-5xl font-black text-white shadow-xl">
            字
          </div>
          <div>
            <h1 className="text-4xl font-black text-sky-950">识字练字闯关乐园</h1>
            <p className="text-2xl font-bold text-teal-700">4-8岁儿童认字 · 笔画 · 笔顺 · 趣味闯关</p>
          </div>
        </div>
        <div className="rounded-full bg-amber-200 px-6 py-3 text-2xl font-black text-orange-800">16:9 教室大屏版</div>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-[1.35fr_0.65fr] gap-6 pt-6">
        <section className="flex min-h-0 flex-col">
          <div className="rounded-[2rem] border-[8px] border-white bg-gradient-to-r from-white via-yellow-100 to-sky-100 p-8 shadow-card">
            <p className="text-3xl font-black text-teal-700">让孩子边玩边学，快速掌握认字、笔画、笔顺和结构</p>
            <h2 className="mt-4 text-7xl font-black leading-tight tracking-tight">
              <span className="text-slate-950">书法老师</span>
              <span className="mx-3 rounded-2xl bg-orange-500 px-4 py-1 text-white">必备的</span>
              <span className="rounded-2xl bg-yellow-300 px-5 py-1 text-blue-800">「互动课堂」</span>
            </h2>
          </div>

          <div className="mt-6 grid min-h-0 flex-1 grid-cols-2 gap-5">
            <ModeCard title="开始上课" description="进入大屏互动课堂" icon="课" color="from-orange-300 to-red-500" onClick={() => onNavigate('setup')} />
            <ModeCard title="笔画选择" description="选出正确笔画，全班一起抢答" icon="笔" color="from-sky-300 to-blue-600" onClick={() => onNavigate('classroom')} />
            <ModeCard title="笔顺排序" description="排一排，掌握正确书写顺序" icon="顺" color="from-emerald-300 to-teal-600" onClick={() => onNavigate('strokeOrder')} />
            <ModeCard title="火眼金睛" description="找出写得最稳的字" icon="眼" color="from-yellow-300 to-orange-500" onClick={() => onNavigate('findBest')} />
          </div>
        </section>

        <aside className="flex min-h-0 flex-col gap-5">
          <section className="rounded-[2rem] border-[6px] border-orange-300 bg-white/90 p-6 shadow-card">
            <h3 className="text-4xl font-black text-orange-700">今日互动课</h3>
            <div className="mt-5 space-y-4 text-2xl font-black text-slate-800">
              <p>主题：我们来找“示”字的正确笔画</p>
              <p>适合：硬笔书法入门班</p>
              <p>时长：15分钟</p>
              <p>题目：5题</p>
              <p className="rounded-2xl bg-yellow-100 p-4 text-teal-800">目标：看懂起笔、行笔、收笔</p>
            </div>
          </section>
          <button
            onClick={() => onNavigate('buildCharacter')}
            className="rounded-[2rem] border-[6px] border-white bg-gradient-to-br from-lime-300 to-emerald-500 p-6 text-left shadow-card transition hover:scale-[1.02]"
          >
            <div className="text-5xl font-black text-white">拼字组字小游戏</div>
            <p className="mt-3 text-2xl font-black text-emerald-950">把笔画放进田字格，拼出一个“木”字</p>
          </button>
        </aside>
      </div>
      <div className="pt-4">
        <KeyboardHelp />
      </div>
    </BigScreenShell>
  );
}
import { KeyboardHelp } from '../components/KeyboardHelp';
import { ModeCard } from '../components/ModeCard';
import { lessonPlans } from '../data/lessonPlans';
import type { PageKey } from '../types';

type DashboardProps = {
  onNavigate: (page: PageKey) => void;
};

export function Dashboard({ onNavigate }: DashboardProps) {
  const today = lessonPlans[0];

  return (
    <div className="flex flex-1 flex-col gap-8">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-5">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gold text-5xl font-black text-ink shadow-xl">书</div>
          <div>
            <div className="text-4xl font-black">识字练字闯关乐园</div>
            <div className="text-2xl text-paper/65">儿童认字 · 笔画 · 笔顺 · 趣味闯关</div>
          </div>
        </div>
        <div className="rounded-full border border-lake/40 bg-lake/10 px-6 py-3 text-2xl font-bold text-lake">16:9 教室大屏模式</div>
      </header>

      <section className="grid flex-1 grid-cols-[1fr_420px] gap-8">
        <div className="flex flex-col justify-center">
          <p className="mb-4 text-3xl font-bold text-gold">互动书法教学游戏系统</p>
          <h1 className="max-w-[1050px] text-7xl font-black leading-tight tracking-tight">让书法课像游戏一样好玩</h1>
          <p className="mt-6 text-4xl font-bold text-paper/78">大屏互动 · 小组PK · AI笔画解析 · 课堂报告</p>

          <div className="mt-10 grid grid-cols-2 gap-6">
            <ModeCard title="开始互动课堂" subtitle="课前设置，小组进入主课堂" badge="课堂" onClick={() => onNavigate('setup')} />
            <ModeCard title="笔画选择游戏" subtitle="6 选 1 大屏抢答" badge="选择" onClick={() => onNavigate('classroom')} />
            <ModeCard title="笔顺排序挑战" subtitle="点击交换，排出正确笔顺" badge="笔顺" onClick={() => onNavigate('strokeOrder')} />
            <ModeCard title="火眼金睛找错字" subtitle="观察重心与结构差异" badge="找错" onClick={() => onNavigate('findMistake')} />
          </div>
        </div>

        <aside className="flex flex-col justify-center">
          <div className="rounded-[34px] border border-gold/30 bg-paper p-8 text-ink shadow-2xl">
            <div className="mb-6 inline-flex rounded-full bg-ink px-5 py-2 text-2xl font-black text-gold">今日课堂</div>
            <h2 className="text-4xl font-black leading-snug">今日课题：{today.title}</h2>
            <div className="mt-8 space-y-5 text-3xl font-bold">
              <p>适合班级：{today.className}</p>
              <p>预计时长：{today.duration}</p>
              <p>题目数量：{today.questionCount} 题</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {today.keywords.map((keyword) => (
                <span key={keyword} className="rounded-full bg-gold/25 px-4 py-2 text-xl font-bold">
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </section>

      <KeyboardHelp />
    </div>
  );
}
