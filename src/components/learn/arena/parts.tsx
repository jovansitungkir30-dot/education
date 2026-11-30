/** Small pieces shared by the games: the status bar, feedback, and the side panel. */
import type { ReactNode } from 'react';

export function Hud({ done, total, score, streak, label }: { done: number; total: number; score?: number; streak?: number; label: string }) {
  return (
    <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-2">
      <div className="h-3 min-w-40 flex-1 overflow-hidden rounded-full bg-ivory/15" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={total} aria-valuenow={done}>
        <div className="h-full rounded-full bg-gold-500 transition-[width] duration-700" style={{ width: `${(done / total) * 100}%` }} />
      </div>
      <span className="text-sm font-extrabold">{label}: {done}/{total}</span>
      {score !== undefined && <span key={score} className="anim-pop rounded-full bg-forest-800 px-3 py-1 text-sm font-extrabold text-gold-300">★ {score}</span>}
      {!!streak && streak > 1 && <span key={`s${streak}`} className="anim-pop rounded-full bg-terracotta-500 px-3 py-1 text-sm font-extrabold">🔥 {streak} beruntun</span>}
    </div>
  );
}

export function Feedback({ tone, title, children }: { tone: 'right' | 'wrong' | 'info'; title: string; children?: ReactNode }) {
  const look = tone === 'right' ? 'border-emerald-600 bg-emerald-50 anim-pop' : tone === 'wrong' ? 'border-amber-600 bg-amber-50 anim-shake' : 'border-ink/25 bg-white/60';
  return (
    <div className={`rounded-lg border-l-4 px-3 py-2.5 text-sm leading-relaxed ${look}`}>
      <strong className="block text-base">{tone === 'right' ? '✓ ' : tone === 'wrong' ? '↻ ' : ''}{title}</strong>
      {children}
    </div>
  );
}

/** The room on the left, the task panel on the right; stacked on narrow screens. */
export function Board({ room, children }: { room: ReactNode; children: ReactNode }) {
  return (
    <div className="grid items-start gap-3 xl:grid-cols-[minmax(0,1fr)_23rem]">
      <div className="min-w-0">{room}</div>
      <div className="paper flex min-w-0 flex-col gap-3 rounded-xl p-4 sm:p-5">{children}</div>
    </div>
  );
}

export function Burst() {
  return (
    <div className="burst" aria-hidden="true">
      {Array.from({ length: 28 }, (_, i) => (
        <span key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 7) * 0.09}s`, background: ['#ffd45e', '#35d39a', '#ff7b5c', '#7fd8ff'][i % 4] }} />
      ))}
    </div>
  );
}
