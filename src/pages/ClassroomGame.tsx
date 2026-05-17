import { useEffect, useState } from 'react';
import { AnswerCard } from '../components/AnswerCard';
import { BigScreenShell } from '../components/BigScreenShell';
import { KeyboardHelp } from '../components/KeyboardHelp';
import { TeacherBubble } from '../components/TeacherBubble';
import { TeacherControlBar } from '../components/TeacherControlBar';
import { TeamScoreBoard } from '../components/TeamScoreBoard';
import { TopBar } from '../components/TopBar';
import { mockQuestions } from '../data/mockQuestions';
import type { GameResult, Team } from '../types';

type Props = {
  teams: Team[];
  setTeams: React.Dispatch<React.SetStateAction<Team[]>>;
  setResult: React.Dispatch<React.SetStateAction<GameResult>>;
  onHome: () => void;
  onFinish: () => void;
};

export function ClassroomGame({ teams, setTeams, setResult, onHome, onFinish }: Props) {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [currentTeamId, setCurrentTeamId] = useState(teams[0]?.id ?? 'dragon');
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const question = mockQuestions[questionIndex];
  const isLocked = selectedOptionId !== null || showAnswer;
  const isCorrect = selectedOptionId === question.correctOptionId;

  const updateCurrentTeam = (updater: (team: Team) => Team) => setTeams((prev) => prev.map((team) => (team.id === currentTeamId ? updater(team) : team)));
  const chooseOption = (optionId: string) => {
    if (isLocked) return;
    const correct = optionId === question.correctOptionId;
    setSelectedOptionId(optionId);
    setShowAnswer(true);
    updateCurrentTeam((team) => ({ ...team, score: correct ? team.score + 10 : team.score, streak: correct ? team.streak + 1 : 0 }));
    setResult((prev) => ({ ...prev, answeredQuestions: Math.min(prev.answeredQuestions + 1, mockQuestions.length), correctAnswers: prev.correctAnswers + (correct ? 1 : 0), wrongKnowledgePoints: correct ? prev.wrongKnowledgePoints : [...prev.wrongKnowledgePoints, question.teachingPoint] }));
  };
  const clear = () => { setSelectedOptionId(null); setShowAnswer(false); setShowExplanation(false); };
  const nextQuestion = () => { if (questionIndex >= mockQuestions.length - 1) onFinish(); else { setQuestionIndex((i) => i + 1); clear(); } };
  const prevQuestion = () => { setQuestionIndex((i) => Math.max(0, i - 1)); clear(); };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toUpperCase();
      if (['A', 'B', 'C', 'D', 'E', 'F'].includes(key)) chooseOption(key);
      if (event.code === 'Space') { event.preventDefault(); nextQuestion(); }
      if (key === 'S') setShowExplanation(true);
      if (key === 'R') clear();
      if (['1', '2', '3', '4'].includes(event.key)) setCurrentTeamId(teams[Number(event.key) - 1]?.id ?? currentTeamId);
      if (event.key === '+') updateCurrentTeam((team) => ({ ...team, score: team.score + 10 }));
      if (event.key === 'Escape') onHome();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const explanation = !selectedOptionId ? '请同学们先观察：这笔从哪里起笔？方向是直的还是弯的？' : isCorrect ? question.successExplanation : question.wrongExplanation;
  return (
    <BigScreenShell>
      <TopBar questionIndex={questionIndex} total={mockQuestions.length} mode="小组PK" timer="00:00" onHome={onHome} />
      <div className="grid min-h-0 flex-1 grid-cols-[1fr_330px] gap-5 pt-5">
        <section className="flex min-h-0 flex-col gap-4">
          <TeacherBubble title={question.title} hint={question.hint} />
          <div className="grid min-h-0 flex-1 grid-cols-3 grid-rows-2 gap-4">
            {question.options.map((option) => <AnswerCard key={option.id} option={option} isLocked={isLocked} isSelected={selectedOptionId === option.id} isCorrect={option.id === question.correctOptionId} showAnswer={showAnswer} onClick={() => chooseOption(option.id)} />)}
          </div>
        </section>
        <TeamScoreBoard teams={teams} currentTeamId={currentTeamId} onSelectTeam={setCurrentTeamId} />
      </div>
      <div className="grid grid-cols-[1fr_auto] gap-4 pt-4">
        <section className="rounded-3xl border-4 border-white bg-white/85 p-4 shadow-lg">
          <h3 className="text-2xl font-black text-orange-700">老师讲解</h3>
          <p className="text-2xl font-black text-slate-900">{showExplanation || selectedOptionId ? `${explanation} 教学重点：${question.teachingPoint}` : explanation}</p>
        </section>
        <TeacherControlBar onPrev={prevQuestion} onNext={nextQuestion} onShowAnswer={() => setShowAnswer(true)} onShowExplanation={() => setShowExplanation(true)} onAddScore={() => updateCurrentTeam((team) => ({ ...team, score: team.score + 10 }))} onReset={clear} onFinish={onFinish} />
      </div>
      <div className="pt-3"><KeyboardHelp /></div>
    </BigScreenShell>
  );
}
