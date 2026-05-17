import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ColorButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: 'green' | 'orange' | 'purple' | 'blue' | 'pink' | 'red' | 'yellow';
  children: ReactNode;
};

const tones = {
  green: 'from-green-500 to-emerald-600 text-white',
  orange: 'from-orange-500 to-red-500 text-white',
  purple: 'from-violet-500 to-purple-700 text-white',
  blue: 'from-sky-500 to-blue-700 text-white',
  pink: 'from-pink-500 to-rose-600 text-white',
  red: 'from-red-500 to-pink-600 text-white',
  yellow: 'from-yellow-300 to-orange-400 text-slate-900',
};

export default function ColorButton({ tone = 'green', className = '', children, ...props }: ColorButtonProps) {
  return (
    <button
      {...props}
      className={`rounded-2xl bg-gradient-to-r px-5 py-3 text-base font-black shadow-lg transition hover:-translate-y-1 active:scale-95 disabled:opacity-60 sm:text-lg ${tones[tone]} ${className}`}
    >
      {children}
    </button>
  );
}
