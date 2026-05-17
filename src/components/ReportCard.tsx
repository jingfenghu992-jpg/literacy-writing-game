import type { ReactNode } from 'react';

type Props = {
  title: string;
  children: ReactNode;
  color?: string;
};

export function ReportCard({ title, children, color = 'bg-white/85' }: Props) {
  return (
    <section className={`rounded-[2rem] border-4 border-white ${color} p-6 shadow-card`}>
      <h3 className="mb-3 text-3xl font-black text-sky-950">{title}</h3>
      <div className="text-2xl font-bold leading-relaxed text-slate-800">{children}</div>
    </section>
  );
}
