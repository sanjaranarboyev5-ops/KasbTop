import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Kunduzgi rejimga o'tish" : "Tungi rejimga o'tish"}
      title={isDark ? 'Kunduzgi rejim' : 'Tungi rejim'}
      className="min-h-[44px] px-3 rounded-xl border border-[#1C1B29]/12 dark:border-white/15 bg-white dark:bg-[#1B1928] text-[#1C1B29] dark:text-[#F7F5FF] hover:border-[#6C4CF1]/50 inline-flex items-center gap-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer shrink-0 shadow-xs"
    >
      {isDark ? (
        <>
          <Sun className="h-4 w-4 text-amber-400" />
          {!compact && <span>Kunduzgi</span>}
        </>
      ) : (
        <>
          <Moon className="h-4 w-4 text-[#6C4CF1]" />
          {!compact && <span>Tungi</span>}
        </>
      )}
    </button>
  );
}
