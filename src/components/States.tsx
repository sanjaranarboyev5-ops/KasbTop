import { AlertTriangle, Compass, RefreshCw, Sparkles } from 'lucide-react';
import type { ReactNode } from 'react';

export function LoadingState({ message = "Yuklanmoqda..." }: { message?: string }) {
  return (
    <div className="min-h-[45vh] flex flex-col items-center justify-center p-6 text-center animate-fade-in-up">
      <div className="h-14 w-14 rounded-2xl bg-[#6C4CF1]/10 dark:bg-[#6C4CF1]/20 flex items-center justify-center mb-4">
        <Compass className="h-7 w-7 text-[#6C4CF1] dark:text-[#A594FF] animate-spin" />
      </div>
      <p className="font-display text-base font-semibold text-[#1C1B29] dark:text-[#F7F5FF]">
        {message}
      </p>
      <p className="text-sm text-[#1C1B29]/60 dark:text-white/60 mt-1">
        Biroz kuting, hammasi tayyor bo&apos;lyapti
      </p>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="kasb-card p-6 sm:p-8 text-center flex flex-col items-center justify-center animate-fade-in-up">
      <div className="h-14 w-14 rounded-2xl bg-[#6C4CF1]/10 dark:bg-[#6C4CF1]/20 flex items-center justify-center mb-4">
        <Sparkles className="h-7 w-7 text-[#6C4CF1] dark:text-[#A594FF]" />
      </div>
      <h3 className="font-display text-lg font-bold text-[#1C1B29] dark:text-[#F7F5FF]">{title}</h3>
      <p className="text-sm text-[#1C1B29]/70 dark:text-white/70 max-w-md mt-2">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function ErrorState({
  title = "Nimadir xato ketdi",
  description,
  onRetry,
}: {
  title?: string;
  description: string;
  onRetry?: () => void;
}) {
  return (
    <div className="kasb-card p-6 sm:p-8 border-rose-200 dark:border-rose-500/30 bg-rose-50/60 dark:bg-rose-950/30 text-center flex flex-col items-center justify-center animate-fade-in-up">
      <div className="h-14 w-14 rounded-2xl bg-rose-100 dark:bg-rose-500/20 flex items-center justify-center mb-4">
        <AlertTriangle className="h-7 w-7 text-rose-600 dark:text-rose-400" />
      </div>
      <h3 className="font-display text-lg font-bold text-[#1C1B29] dark:text-[#F7F5FF]">{title}</h3>
      <p className="text-sm text-[#1C1B29]/75 dark:text-white/75 max-w-md mt-2">{description}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="kasb-btn mt-5 px-5 bg-[#6C4CF1] text-white hover:bg-[#5939DF]"
        >
          <RefreshCw className="h-4 w-4" />
          Qayta urinish
        </button>
      )}
    </div>
  );
}

export function SupabaseConfigNotice() {
  return (
    <div className="rounded-2xl border border-[#6C4CF1]/25 dark:border-[#8E75FF]/30 bg-[#6C4CF1]/8 dark:bg-[#6C4CF1]/15 p-4 text-sm text-[#1C1B29] dark:text-[#F7F5FF] mb-5">
      <p className="font-bold flex items-center gap-2 text-[#6C4CF1] dark:text-[#A594FF]">
        <Sparkles className="h-4 w-4 shrink-0" />
        Lokal rejimda ishlayapti (.env ulanmagan)
      </p>
      <p className="mt-1 text-[#1C1B29]/80 dark:text-white/80 leading-relaxed text-xs sm:text-sm">
        Hozir <code className="font-mono bg-white dark:bg-[#1B1928] px-1.5 py-0.5 rounded">.env</code>{' '}
        faylisiz ham bemalol ro&apos;yxatdan o&apos;tib kirishingiz mumkin — hisobingiz
        brauzeringizda saqlanadi. Haqiqiy Supabase bazasiga ulash uchun{' '}
        <code className="font-mono bg-white dark:bg-[#1B1928] px-1.5 py-0.5 rounded">.env</code> ga
        kalitlarni kiriting.
      </p>
    </div>
  );
}
