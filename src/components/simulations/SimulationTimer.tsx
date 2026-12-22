import { ArrowLeft, Clock } from 'lucide-react';
import { useEffect } from 'react';

interface SimulationTimerProps {
  title: string;
  secondsLeft: number;
  onTick: () => void;
  onExit: () => void;
}

export function SimulationTimer({ title, secondsLeft, onTick, onExit }: SimulationTimerProps) {
  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = window.setInterval(onTick, 1000);
    return () => window.clearInterval(timer);
  }, [secondsLeft, onTick]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  const isLow = secondsLeft <= 60;

  return (
    <div className="kasb-card p-3.5 sm:p-4 flex items-center justify-between gap-3 sticky top-[72px] z-20">
      <div className="flex items-center gap-2.5 min-w-0">
        <button
          type="button"
          onClick={onExit}
          className="h-11 px-3 rounded-xl bg-[#FAF8F5] dark:bg-[#242136] border border-[#1C1B29]/12 dark:border-white/15 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold hover:border-[#6C4CF1]/50 cursor-pointer shrink-0"
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="hidden sm:inline">Chiqish</span>
        </button>
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#6C4CF1] dark:text-[#A594FF]">
            Amaliy sinov
          </p>
          <h1 className="font-display text-sm sm:text-base font-bold truncate">{title}</h1>
        </div>
      </div>

      <div
        className={`h-11 px-3.5 rounded-xl inline-flex items-center gap-2 font-display text-sm font-bold shrink-0 ${
          isLow
            ? 'bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300'
            : 'bg-[#6C4CF1]/10 dark:bg-[#6C4CF1]/25 text-[#6C4CF1] dark:text-[#A594FF]'
        }`}
      >
        <Clock className="h-4 w-4" />
        <span>{formatted}</span>
      </div>
    </div>
  );
}
