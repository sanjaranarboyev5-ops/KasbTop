import { ArrowLeft, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';

export function StagePlaceholderPage({
  title,
  stageLabel,
  description,
}: {
  title: string;
  stageLabel: string;
  description: string;
}) {
  return (
    <div className="max-w-xl mx-auto py-8 animate-fade-in-up">
      <div className="kasb-card p-6 sm:p-8 text-center">
        <div className="h-14 w-14 rounded-2xl bg-[#6C4CF1]/10 dark:bg-[#6C4CF1]/25 text-[#6C4CF1] dark:text-[#A594FF] flex items-center justify-center mx-auto mb-4">
          <Compass className="h-7 w-7" />
        </div>
        <span className="inline-block px-3 py-1 rounded-full bg-[#6C4CF1]/10 dark:bg-[#6C4CF1]/25 text-[#6C4CF1] dark:text-[#A594FF] text-xs font-bold mb-2">
          {stageLabel}
        </span>
        <h1 className="font-display text-2xl font-bold text-[#1C1B29] dark:text-[#F7F5FF]">
          {title}
        </h1>
        <p className="text-sm text-[#1C1B29]/70 dark:text-white/70 mt-2 leading-relaxed">
          {description}
        </p>
        <Link
          to="/"
          className="kasb-btn mt-6 px-6 bg-[#6C4CF1] text-white hover:bg-[#5939DF]"
        >
          <ArrowLeft className="h-4 w-4" />
          Bosh sahifaga qaytish
        </Link>
      </div>
    </div>
  );
}
