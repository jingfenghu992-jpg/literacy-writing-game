type Props = {
  title: string;
  description: string;
  icon: string;
  color: string;
  onClick: () => void;
};

export function ModeCard({ title, description, icon, color, onClick }: Props) {
  return (
    <button onClick={onClick} className="group rounded-[2rem] border-[6px] border-white bg-white/85 p-5 text-left shadow-card transition hover:-translate-y-2 hover:border-yellow-300">
      <div className={`mb-4 grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-br ${color} text-5xl shadow-lg transition group-hover:rotate-3 group-hover:scale-110`}>{icon}</div>
      <h3 className="text-4xl font-black text-sky-950">{title}</h3>
      <p className="mt-2 text-2xl font-bold leading-snug text-teal-700">{description}</p>
    </button>
  );
}
type ModeCardProps = {
  title: string;
  description: string;
  icon: string;
  color: string;
  onClick: () => void;
};

export function ModeCard({ title, description, icon, color, onClick }: ModeCardProps) {
  return (
    <button onClick={onClick} className="group rounded-[2rem] border-[6px] border-white bg-white/85 p-5 text-left shadow-card transition hover:-translate-y-2 hover:border-yellow-300">
      <div className={`mb-4 grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-br ${color} text-5xl shadow-lg transition group-hover:rotate-3 group-hover:scale-110`}>
        {icon}
      </div>
      <h3 className="text-4xl font-black text-sky-950">{title}</h3>
      <p className="mt-2 text-2xl font-bold leading-snug text-teal-700">{description}</p>
    </button>
  );
}
type ModeCardProps = {
  title: string;
  subtitle: string;
  badge: string;
  onClick: () => void;
};

export function ModeCard({ title, subtitle, badge, onClick }: ModeCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="touch-button group rounded-[30px] border border-gold/25 bg-paper p-6 text-left text-ink shadow-xl hover:-translate-y-1 hover:border-lake hover:shadow-glow"
    >
      <div className="mb-5 inline-flex rounded-full bg-ink px-4 py-2 text-xl font-bold text-gold">{badge}</div>
      <h3 className="text-4xl font-black">{title}</h3>
      <p className="mt-3 text-2xl text-ink/70">{subtitle}</p>
      <div className="mt-6 text-2xl font-bold text-lake group-hover:translate-x-2">点击进入 →</div>
    </button>
  );
}
