type CartoonTeacherProps = {
  size?: number;
  mood?: 'happy' | 'thinking' | 'cheer' | 'oops';
  className?: string;
};

const moodClass = {
  happy: 'anim-float',
  thinking: 'anim-float',
  cheer: 'anim-cheer',
  oops: 'anim-wiggle',
};

export default function CartoonTeacher({ size = 120, mood = 'happy', className = '' }: CartoonTeacherProps) {
  return (
    <div
      className={`cartoon-teacher relative flex-shrink-0 ${moodClass[mood]} ${className}`}
      style={{ width: size, height: size + 34 }}
      aria-label="卡通猴子老师"
    >
      <div className="absolute -right-2 top-1 z-20 rotate-12 rounded-full border-2 border-orange-500 bg-yellow-300 px-2.5 py-1 text-sm font-black text-orange-800 shadow-lg">
        加油！
      </div>

      <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2">
        <div className="h-3 rounded-md bg-slate-800 shadow" style={{ width: size * 0.56 }} />
        <div className="mx-auto h-4 rounded-b-lg bg-slate-700" style={{ width: size * 0.36 }} />
        <div className="absolute -right-4 top-2 h-8 w-1.5 rotate-12 rounded-full bg-yellow-400" />
      </div>

      <svg
        viewBox="0 0 140 150"
        width={size}
        height={size + 28}
        className="drop-shadow-xl"
        role="img"
        aria-hidden="true"
      >
        <circle cx="24" cy="70" r="20" fill="#b96a2a" />
        <circle cx="116" cy="70" r="20" fill="#b96a2a" />
        <circle cx="24" cy="70" r="12" fill="#f6b66f" />
        <circle cx="116" cy="70" r="12" fill="#f6b66f" />
        <circle cx="70" cy="76" r="49" fill="#d98232" />
        <circle cx="70" cy="70" r="36" fill="#f5b766" />
        <ellipse cx="70" cy="94" rx="30" ry="22" fill="#ffd08a" />

        <g className="teacher-eyes">
          <circle cx="53" cy="67" r="10" fill="#fff" />
          <circle cx="87" cy="67" r="10" fill="#fff" />
          <circle cx="56" cy="68" r="5" fill="#24140a" />
          <circle cx="90" cy="68" r="5" fill="#24140a" />
          <circle cx="58" cy="65" r="2" fill="#fff" />
          <circle cx="92" cy="65" r="2" fill="#fff" />
        </g>

        <path d="M44 55 Q53 47 63 54" fill="none" stroke="#64320e" strokeWidth="4" strokeLinecap="round" />
        <path d="M77 54 Q87 47 97 55" fill="none" stroke="#64320e" strokeWidth="4" strokeLinecap="round" />
        <circle cx="43" cy="84" r="8" fill="#ff7777" opacity="0.4" />
        <circle cx="97" cy="84" r="8" fill="#ff7777" opacity="0.4" />
        <path d="M52 98 Q70 113 88 98" fill="none" stroke="#7a3b11" strokeWidth="5" strokeLinecap="round" />

        <path d="M23 120 Q52 137 70 120 Q88 137 117 120 L112 148 L28 148 Z" fill="#4fc3f7" />
        <rect x="51" y="123" width="38" height="18" rx="9" fill="#ff4f7d" />
        <text x="70" y="136" textAnchor="middle" fontSize="13" fontWeight="900" fill="white">老师</text>

        <line x1="113" y1="118" x2="132" y2="96" stroke="#7c4a1d" strokeWidth="5" strokeLinecap="round" />
        <circle cx="132" cy="96" r="5" fill="#ffd84d" />
      </svg>
    </div>
  );
}
