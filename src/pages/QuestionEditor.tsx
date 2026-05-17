import { useState } from 'react';
import ColorButton from '../components/ColorButton';
import GameCard from '../components/GameCard';
import GameTopBar from '../components/GameTopBar';
import { resetQuestionBank, saveQuestionBank } from '../utils/questionBankStorage';
import type { GameLevel, MatchingPair, QuestionBank, SubLevel } from '../types';

type Props = {
  questionBank: QuestionBank;
  onChange: (bank: QuestionBank) => void;
  onHome: () => void;
};

const cloneBank = (bank: QuestionBank): QuestionBank => structuredClone(bank);

function updateSubLevel(bank: QuestionBank, levelId: string, subLevelId: string, patch: Partial<SubLevel>): QuestionBank {
  const next = cloneBank(bank);
  const level = next.levels.find((item) => item.id === levelId);
  if (!level) return bank;
  level.subLevels = level.subLevels.map((sub) => sub.id === subLevelId ? { ...sub, ...patch } : sub);
  return next;
}

function validateBank(bank: QuestionBank) {
  for (const level of bank.levels) {
    for (const sub of level.subLevels) {
      if (!sub.title.trim() || !sub.questionText.trim()) return false;
      if (['strokeChoice', 'findBest', 'category'].includes(level.type) && (!sub.correctOptionIds || sub.correctOptionIds.length === 0)) return false;
      if (['matching', 'radicalMatch'].includes(level.type) && (!sub.matchingPairs || sub.matchingPairs.some((pair) => !pair.left.trim() || !pair.right.trim()))) return false;
      if (['strokeOrder', 'buildCharacter'].includes(level.type) && (!sub.correctOrder || sub.correctOrder.length === 0)) return false;
    }
  }
  return true;
}

function PairEditor({ pairs, onChange }: { pairs: MatchingPair[]; onChange: (pairs: MatchingPair[]) => void }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {pairs.map((pair, index) => (
        <div key={index} className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-2xl bg-sky-100 p-3">
          <input className="rounded-xl border-4 border-sky-200 px-3 py-2 font-black" value={pair.left} onChange={(e) => onChange(pairs.map((item, i) => i === index ? { ...item, left: e.target.value } : item))} />
          <span className="font-black text-orange-600">连</span>
          <input className="rounded-xl border-4 border-pink-200 px-3 py-2 font-black" value={pair.right} onChange={(e) => onChange(pairs.map((item, i) => i === index ? { ...item, right: e.target.value } : item))} />
        </div>
      ))}
    </div>
  );
}

function SubLevelEditor({ level, sub, bank, onChange }: { level: GameLevel; sub: SubLevel; bank: QuestionBank; onChange: (bank: QuestionBank) => void }) {
  const update = (patch: Partial<SubLevel>) => onChange(updateSubLevel(bank, level.id, sub.id, patch));
  const textInput = 'rounded-2xl border-4 border-sky-200 bg-white px-4 py-3 text-base font-black text-sky-950 shadow-sm outline-none focus:border-orange-300';

  return (
    <GameCard className="bg-gradient-to-br from-white to-yellow-50">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xl font-black text-orange-700">第 {level.levelNumber}-{sub.subLevelNumber} 小关</h3>
        <span className="rounded-full bg-green-500 px-3 py-1 text-sm font-black text-white">{level.title}</span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
        <label className="grid gap-1 font-black text-sky-900">小关标题<input className={textInput} value={sub.title} onChange={(e) => update({ title: e.target.value })} /></label>
        <label className="grid gap-1 font-black text-sky-900">目标汉字<input className={textInput} value={sub.targetChar || sub.sampleCharacter || ''} onChange={(e) => update({ targetChar: e.target.value, sampleCharacter: level.type === 'drawing' ? e.target.value : sub.sampleCharacter })} /></label>
        <label className="grid gap-1 font-black text-sky-900 md:col-span-2">题目文字<input className={textInput} value={sub.questionText} onChange={(e) => update({ questionText: e.target.value })} /></label>
        <label className="grid gap-1 font-black text-sky-900">小朋友提示<input className={textInput} value={sub.hint} onChange={(e) => update({ hint: e.target.value })} /></label>
        <label className="grid gap-1 font-black text-sky-900">答对提示<input className={textInput} value={sub.successText} onChange={(e) => update({ successText: e.target.value })} /></label>
        <label className="grid gap-1 font-black text-sky-900">答错提示<input className={textInput} value={sub.wrongText} onChange={(e) => update({ wrongText: e.target.value })} /></label>
        <label className="grid gap-1 font-black text-sky-900">教学重点<input className={textInput} value={sub.teachingPoint} onChange={(e) => update({ teachingPoint: e.target.value })} /></label>
      </div>

      {sub.options ? (
        <div className="mt-4">
          <h4 className="mb-2 text-lg font-black text-purple-700">选项设置</h4>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {sub.options.map((option) => (
              <div key={option.id} className="rounded-2xl bg-sky-100 p-3">
                <div className="mb-2 font-black text-sky-900">{option.id}</div>
                <input className={`${textInput} mb-2 w-full`} value={option.text || option.label} onChange={(e) => update({ options: sub.options?.map((item) => item.id === option.id ? { ...item, text: e.target.value, label: e.target.value } : item) })} />
                <input className={`${textInput} w-full`} value={option.description || ''} placeholder="选项说明" onChange={(e) => update({ options: sub.options?.map((item) => item.id === option.id ? { ...item, description: e.target.value } : item) })} />
                <label className="mt-2 flex items-center gap-2 font-black text-green-700">
                  <input type="checkbox" checked={sub.correctOptionIds?.includes(option.id) || false} onChange={(e) => {
                    const old = sub.correctOptionIds || [];
                    update({ correctOptionIds: e.target.checked ? [...old, option.id] : old.filter((id) => id !== option.id) });
                  }} />
                  正确答案
                </label>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {sub.correctOrder ? (
        <div className="mt-4 grid gap-2">
          <label className="font-black text-sky-900">正确顺序 / 笔画零件（用顿号、逗号或空格分隔）</label>
          <input className={textInput} value={sub.correctOrder.join('、')} onChange={(e) => {
            const order = e.target.value.split(/[、,\s]+/).filter(Boolean);
            update({ correctOrder: order, strokes: order.map((name) => ({ id: name, name })) });
          }} />
        </div>
      ) : null}

      {sub.matchingPairs ? (
        <div className="mt-4">
          <h4 className="mb-2 text-lg font-black text-purple-700">连线配对</h4>
          <PairEditor pairs={sub.matchingPairs} onChange={(pairs) => update({ matchingPairs: pairs })} />
        </div>
      ) : null}
    </GameCard>
  );
}

export default function QuestionEditor({ questionBank, onChange, onHome }: Props) {
  const [activeLevelId, setActiveLevelId] = useState(questionBank.levels[0]?.id || '');
  const [message, setMessage] = useState('');
  const activeLevel = questionBank.levels.find((level) => level.id === activeLevelId) || questionBank.levels[0];

  const save = () => {
    if (!validateBank(questionBank)) {
      setMessage('请先把题目填完整哦！');
      return;
    }
    saveQuestionBank(questionBank);
    setMessage('题库保存好啦！返回首页后小朋友就能玩新题目。');
  };

  const reset = () => {
    const next = resetQuestionBank();
    onChange(next);
    setActiveLevelId(next.levels[0].id);
    setMessage('已经恢复默认题库。');
  };

  return (
    <>
      <GameTopBar title="识字练字闯关乐园" gameName="老师出题" onHome={onHome} />
      <GameCard className="bg-gradient-to-br from-yellow-100 to-sky-100">
        <h1 className="text-3xl font-black text-sky-900 sm:text-4xl">老师出题</h1>
        <p className="mt-2 text-lg font-black text-teal-700">可以给每个大关设置5个小关题目，保存后小朋友就可以闯关啦！</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <ColorButton tone="green" onClick={save}>保存题库</ColorButton>
          <ColorButton tone="orange" onClick={reset}>恢复默认题库</ColorButton>
          <ColorButton tone="purple" onClick={onHome}>返回首页</ColorButton>
        </div>
        {message ? <div className="mt-3 rounded-2xl bg-white px-4 py-3 text-lg font-black text-orange-700 shadow">{message}</div> : null}
      </GameCard>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[300px_1fr]">
        <GameCard>
          <div className="grid gap-2">
            {questionBank.levels.map((level) => (
              <button
                key={level.id}
                onClick={() => setActiveLevelId(level.id)}
                className={`rounded-2xl bg-gradient-to-r px-4 py-3 text-left font-black text-white shadow transition hover:-translate-y-1 ${level.color} ${activeLevelId === level.id ? 'ring-4 ring-yellow-300' : ''}`}
              >
                第{level.levelNumber}关 {level.title}
              </button>
            ))}
          </div>
        </GameCard>

        <div className="grid gap-4">
          {activeLevel.subLevels.map((sub) => (
            <SubLevelEditor key={sub.id} level={activeLevel} sub={sub} bank={questionBank} onChange={onChange} />
          ))}
        </div>
      </div>
    </>
  );
}
