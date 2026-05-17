import type { ReactNode } from 'react';

type GameCardProps = {
  children: ReactNode;
  className?: string;
};

export default function GameCard({ children, className = '' }: GameCardProps) {
  return (
    <section className={`rounded-[2rem] border-4 border-white bg-gradient-to-br from-yellow-50 to-sky-50 p-4 shadow-xl sm:p-5 ${className}`}>
      {children}
    </section>
  );
}
