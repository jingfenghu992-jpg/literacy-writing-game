type Props = {
  path: string;
  label?: string;
  className?: string;
};

export function StrokeGrid({ path, label, className = '' }: Props) {
  return (
    <div className={`relative aspect-square overflow-hidden rounded-2xl bg-[#fffdf5] ${className}`}>
      <svg viewBox="0 0 160 160" className="h-full w-full">
        <rect x="8" y="8" width="144" height="144" rx="8" fill="#fffdf5" stroke="#c98b3b" strokeWidth="4" />
        <path d="M80 8 V152 M8 80 H152" stroke="#efb469" strokeWidth="3" strokeDasharray="8 8" />
        <path d="M8 8 L152 152 M152 8 L8 152" stroke="#f4d49b" strokeWidth="2" strokeDasharray="8 10" />
        <path d={path} fill="none" stroke="#102a43" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {label && <div className="absolute left-3 top-2 text-2xl font-black text-orange-600">{label}</div>}
    </div>
  );
}
type StrokeGridProps = {
  path: string;
  label?: string;
  className?: string;
};

export function StrokeGrid({ path, label, className = '' }: StrokeGridProps) {
  return (
    <div className={`relative aspect-square overflow-hidden rounded-2xl bg-[#fffdf5] ${className}`}>
      <svg viewBox="0 0 160 160" className="h-full w-full">
        <rect x="8" y="8" width="144" height="144" rx="8" fill="#fffdf5" stroke="#c98b3b" strokeWidth="4" />
        <path d="M80 8 V152 M8 80 H152" stroke="#efb469" strokeWidth="3" strokeDasharray="8 8" />
        <path d="M8 8 L152 152 M152 8 L8 152" stroke="#f4d49b" strokeWidth="2" strokeDasharray="8 10" />
        <path d={path} fill="none" stroke="#102a43" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {label && <div className="absolute left-3 top-2 text-2xl font-black text-orange-600">{label}</div>}
    </div>
  );
}
type StrokeGridProps = {
  svgPath?: string;
  className?: string;
  strokeColor?: string;
  children?: React.ReactNode;
};

export function StrokeGrid({ svgPath, className = '', strokeColor = '#21130d', children }: StrokeGridProps) {
  return (
    <div className={`rice-grid relative aspect-square overflow-hidden rounded-3xl border-2 border-amber-800/30 ${className}`}>
      <svg viewBox="0 0 176 176" className="absolute inset-0 h-full w-full" aria-hidden="true">
        {svgPath ? (
          <path
            d={svgPath}
            fill="none"
            stroke={strokeColor}
            strokeWidth="14"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : null}
      </svg>
      {children}
    </div>
  );
}
