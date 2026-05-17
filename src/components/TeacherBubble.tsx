type Props = {
  title: string;
  hint?: string;
  mascot?: 'teacher' | 'monkey';
};

export function TeacherBubble({ title, hint, mascot = 'monkey' }: Props) {
  return (
    <div className="flex items-center gap-5">
      <div className="relative grid h-28 w-28 shrink-0 place-items-center rounded-full border-8 border-yellow-200 bg-gradient-to-br from-orange-200 to-amber-400 shadow-lg">
        <span className="text-6xl">{mascot === 'monkey' ? '猴' : '师'}</span>
        <span className="absolute -bottom-2 rounded-full bg-red-500 px-3 py-1 text-base font-black text-white">老师</span>
      </div>
      <div className="relative flex-1 rounded-[2rem] border-4 border-orange-300 bg-white px-8 py-5 shadow-card">
        <div className="absolute -left-4 top-9 h-8 w-8 rotate-45 border-b-4 border-l-4 border-orange-300 bg-white" />
        <h2 className="text-4xl font-black text-sky-950">{title}</h2>
        {hint && <p className="mt-2 text-2xl font-bold text-teal-700">{hint}</p>}
      </div>
    </div>
  );
}
