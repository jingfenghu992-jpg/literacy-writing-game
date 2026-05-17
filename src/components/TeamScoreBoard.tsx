import type { Team } from '../types';

type Props = {
  teams: Team[];
  currentTeamId: string;
  onSelectTeam: (teamId: string) => void;
};

export function TeamScoreBoard({ teams, currentTeamId, onSelectTeam }: Props) {
  const rankedTeams = [...teams].sort((a, b) => b.score - a.score);
  return (
    <aside className="rounded-[2rem] border-4 border-white bg-white/85 p-4 shadow-card">
      <h3 className="mb-3 text-center text-3xl font-black text-orange-700">小组PK榜</h3>
      <div className="space-y-3">
        {rankedTeams.map((team, index) => (
          <button key={team.id} onClick={() => onSelectTeam(team.id)} className={`w-full rounded-3xl border-4 p-3 text-left transition hover:scale-[1.02] ${currentTeamId === team.id ? 'border-yellow-400 bg-yellow-100' : 'border-sky-100 bg-sky-50'}`}>
            <div className="flex items-center gap-3">
              <div className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${team.color} text-2xl font-black text-white`}>{index + 1}</div>
              <div className="flex-1">
                <div className="text-2xl font-black text-slate-900">{team.name}</div>
                <div className="text-lg font-bold text-teal-700">连胜 {team.streak}</div>
              </div>
              <div className="text-4xl font-black text-orange-600">{team.score}</div>
            </div>
          </button>
        ))}
      </div>
    </aside>
  );
}
