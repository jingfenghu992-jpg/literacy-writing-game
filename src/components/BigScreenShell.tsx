import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  className?: string;
};

export function BigScreenShell({ children, className = '' }: Props) {
  return (
    <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,#fff8b8_0,#a7f3d0_28%,#7dd3fc_62%,#38bdf8_100%)] p-4 text-slate-900">
      <section className={`mx-auto flex aspect-video max-h-[calc(100vh-2rem)] w-full max-w-[1800px] flex-col overflow-hidden rounded-[2rem] border-[10px] border-white/70 bg-sky-50/75 p-5 shadow-2xl backdrop-blur ${className}`}>
        {children}
      </section>
    </main>
  );
}
import type { ReactNode } from 'react';

type BigScreenShellProps = {
  children: ReactNode;
  className?: string;
};

export function BigScreenShell({ children, className = '' }: BigScreenShellProps) {
  return (
    <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,#fff8b8_0,#a7f3d0_28%,#7dd3fc_62%,#38bdf8_100%)] p-4 text-slate-900">
      <section className={`mx-auto flex aspect-video max-h-[calc(100vh-2rem)] w-full max-w-[1800px] flex-col overflow-hidden rounded-[2rem] border-[10px] border-white/70 bg-sky-50/75 p-5 shadow-2xl backdrop-blur ${className}`}>
        {children}
      </section>
    </main>
  );
}
import type { ReactNode } from 'react';

type BigScreenShellProps = {
  children: ReactNode;
};

export function BigScreenShell({ children }: BigScreenShellProps) {
  return (
    <main className="screen-bg min-h-screen p-6 text-paper">
      <section className="mx-auto flex min-h-[calc(100vh-48px)] w-full max-w-[1800px] flex-col overflow-hidden rounded-[36px] border border-gold/25 bg-ink/72 p-6 shadow-screen backdrop-blur">
        {children}
      </section>
    </main>
  );
}
