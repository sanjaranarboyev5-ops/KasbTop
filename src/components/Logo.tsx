interface LogoProps {
  showSlogan?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function Logo({ showSlogan = false, size = 'md' }: LogoProps) {
  const iconSize = size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${iconSize} rounded-2xl bg-[#6C4CF1] flex items-center justify-center shadow-[0_8px_20px_-6px_rgba(108,76,241,0.55)] shrink-0`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 64 64" className="h-7 w-7" fill="none">
          <circle cx="32" cy="32" r="21" stroke="#FAF8F5" strokeWidth="3" strokeOpacity="0.35" />
          <path d="M32 13L41 35L32 30.5L23 35L32 13Z" fill="#FAF8F5" />
          <path d="M32 51L25 36.5L32 39.5L39 36.5L32 51Z" fill="#FFD166" />
          <circle cx="32" cy="32" r="3" fill="#6C4CF1" />
        </svg>
      </div>
      <div className="flex flex-col leading-tight">
        <span className={`font-display font-bold tracking-tight text-[#1C1B29] dark:text-[#F7F5FF] ${textSize}`}>
          Kasb<span className="text-[#6C4CF1] dark:text-[#8E75FF]">Top</span>
        </span>
        {showSlogan && (
          <span className="text-xs font-medium text-[#1C1B29]/65 dark:text-[#F7F5FF]/65 mt-0.5">
            Tanlashdan oldin sinab ko&apos;r.
          </span>
        )}
      </div>
    </div>
  );
}
