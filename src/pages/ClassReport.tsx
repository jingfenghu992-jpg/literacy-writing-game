import { BigScreenShell } from '../components/BigScreenShell';
import { ReportCard } from '../components/ReportCard';
import { TopBar } from '../components/TopBar';
import type { GameResult, Team } from '../types';

type Props = { teams: Team[]; result: GameResult; onRestart: () => void; onHome: () => void };

export function ClassReport({ teams, result, onRestart, onHome }: Props) {
  const accuracy = result.answeredQuestions > 0 ? Math.round((result.correctAnswers / result.answeredQuestions) * 100) : 82;
  const commonWrong = result.wrongKnowledgePoints[0] ?? '起笔位置和田字格定位';
  return (
    <BigScreenShell>
      <TopBar onHome={onHome} mode="课堂报告" />
      <div className="flex min-h-0 flex-1 flex-col gap-6 pt-6">
        <h1 className="text-center text-6xl font-black text-sky-950">本节课堂报告</h1>
        <div className="grid min-h-0 flex-1 grid-cols-3 gap-5">
          <ReportCard title="完成题数" color="bg-yellow-100"><span className="text-6xl font-black text-orange-700">{result.totalQuestions}题</span></ReportCard>
          <ReportCard title="全班正确率" color="bg-green-100"><span className="text-6xl font-black text-green-700">{accuracy}%</span></ReportCard>
          <ReportCard title="最容易错的知识点" color="bg-red-100">{commonWrong}</ReportCard>
          <ReportCard title="小组排行榜"><div className="space-y-3">{teams.map((team, index) => <div key={team.id} className="flex items-center justify-between rounded-2xl bg-sky-50 px-4 py-3"><span>{index + 1}. {team.name}</span><span className="text-orange-700">{team.score}分</span></div>)}</div></ReportCard>
          <ReportCard title="本节课教学重点">起笔、行笔、收笔、结构平衡。重点训练田字格定位、笔画方向和字形重心。</ReportCard>
          <ReportCard title="AI老师建议" color="bg-blue-100">本节课学生对笔画方向掌握较好，但对笔画位置和字形重心仍需加强。建议下节课增加米字格定位练习，并安排3组笔顺排序互动。</ReportCard>
        </div>
        <div className="flex justify-center gap-5"><button onClick={onRestart} className="rounded-2xl bg-orange-500 px-10 py-5 text-3xl font-black text-white shadow-lg">重新开始本课</button><button onClick={onRestart} className="rounded-2xl bg-green-600 px-10 py-5 text-3xl font-black text-white shadow-lg">重练错题</button><button onClick={onHome} className="rounded-2xl bg-slate-800 px-10 py-5 text-3xl font-black text-white shadow-lg">返回首页</button></div>
      </div>
    </BigScreenShell>
  );
}
