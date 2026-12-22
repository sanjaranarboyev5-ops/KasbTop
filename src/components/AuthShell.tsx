import { useState, type ReactNode } from 'react';
import { CheckCircle2, Code2, HeartPulse, Palette, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { SupabaseConfigNotice } from './States';
import { ThemeToggle } from './ThemeToggle';
import { isSupabaseConfigured } from '../lib/supabase';

const SHOWCASE_CARDS = [
  {
    id: 'design',
    label: 'Dizayner',
    icon: Palette,
    color: '#F59E0B',
    title: '"Kitob yarmarkasi" afisasi',
    desc: 'Rang, shrift va joylashuvni jonli o‘zgartirib ko‘rasiz.',
    badge: '10:00 • Amaliy studio',
  },
  {
    id: 'dev',
    label: 'Dasturchi',
    icon: Code2,
    color: '#2563EB',
    title: '"Salom!" tugmasini kodlash',
    desc: 'Kod bloklarini tartiblab, xatolarni topib ishga tushirasiz.',
    badge: '10:00 • Kod laboratoriya',
  },
  {
    id: 'med',
    label: 'Shifokor',
    icon: HeartPulse,
    color: '#E11D48',
    title: '16 yoshli bemor qabuli',
    desc: '10 ta savoldan eng muhim 5 tasini tanlab suhbat qurasiz.',
    badge: '10:00 • Klinika simulyatori',
  },
] as const;

export function AuthShell({
  activeTab,
  title,
  subtitle,
  children,
}: {
  activeTab: 'login' | 'register';
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  const [previewIdx, setPreviewIdx] = useState(0);
  const current = SHOWCASE_CARDS[previewIdx];
  const PreviewIcon = current.icon;

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#FAF8F5] dark:bg-[#11101A] px-4 py-6 sm:py-10 flex items-center justify-center transition-colors">
      {/* Yumshoq orqa fon nurlari */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 h-80 w-80 rounded-full bg-[#6C4CF1]/18 dark:bg-[#6C4CF1]/28 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -right-24 h-80 w-80 rounded-full bg-[#FFD166]/28 dark:bg-[#6C4CF1]/18 blur-3xl"
      />

      <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center animate-fade-in-up">
        {/* Chap taraf: Interaktiv KasbTop vitrinasi (kompyuterda) */}
        <div className="hidden lg:flex lg:col-span-6 flex-col justify-between p-8 rounded-[2rem] bg-gradient-to-br from-[#6C4CF1] via-[#5939DF] to-[#341DA6] text-white shadow-[0_24px_60px_-15px_rgba(108,76,241,0.55)] min-h-[600px] relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-white/10 blur-xl"
          />
          <div
            aria-hidden="true"
            className="absolute left-10 -bottom-14 h-36 w-36 rounded-full bg-[#FFD166]/25 blur-xl"
          />

          <div className="relative z-10">
            <div className="inline-flex bg-white/95 rounded-2xl px-4 py-2 shadow-md mb-6">
              <Logo size="sm" />
            </div>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-xs font-bold mb-4">
              <Sparkles className="h-3.5 w-3.5 text-[#FFD166]" />
              Tanlashdan oldin sinab ko&apos;r
            </span>

            <h2 className="font-display text-3xl font-bold leading-tight">
              Kelajak kasbingizni o&apos;zingiz bajarib ko&apos;rib tanlang!
            </h2>
            <p className="text-sm text-white/80 mt-3 leading-relaxed">
              50 ta kasb, 10 daqiqalik jonli amaliy sinovlar, qiziqish testlari va xavfsiz AI
              maslahatchi — hammasi 13–18 yoshli o&apos;quvchilar uchun sodda o&apos;zbek tilida.
            </p>
          </div>

          {/* Bosib ko'rish mumkin bo'lgan mini-preview karta */}
          <div className="relative z-10 mt-6 space-y-3">
            <div className="flex gap-2">
              {SHOWCASE_CARDS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPreviewIdx(idx)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    idx === previewIdx
                      ? 'bg-white text-[#1C1B29] shadow-sm'
                      : 'bg-white/15 text-white/85 hover:bg-white/25'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="rounded-3xl bg-white/12 backdrop-blur-md border border-white/20 p-5 transition-all">
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="inline-flex items-center gap-2">
                  <div
                    className="h-9 w-9 rounded-xl flex items-center justify-center text-white"
                    style={{ backgroundColor: current.color }}
                  >
                    <PreviewIcon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-bold text-[#FFD166]">{current.badge}</span>
                </div>
              </div>
              <p className="font-display text-base font-bold">{current.title}</p>
              <p className="text-xs text-white/80 mt-1">{current.desc}</p>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-white/85 pt-1">
              <CheckCircle2 className="h-4 w-4 text-[#FFD166] shrink-0" />
              <span>SMS kod kerak emas — telefon raqamingiz xavfsiz saqlanadi</span>
            </div>
          </div>
        </div>

        {/* O'ng taraf: Forma kartasi */}
        <div className="lg:col-span-6 w-full max-w-md mx-auto">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="lg:hidden">
              <Logo size="md" showSlogan />
            </div>
            <div className="hidden lg:flex items-center gap-2 text-xs font-bold text-[#6C4CF1] dark:text-[#A594FF] bg-[#6C4CF1]/10 dark:bg-[#6C4CF1]/20 px-3 py-1.5 rounded-full">
              <Sparkles className="h-3.5 w-3.5" />
              KasbTop • O&apos;quvchi kabineti
            </div>
            <ThemeToggle />
          </div>

          {!isSupabaseConfigured && <SupabaseConfigNotice />}

          <div className="kasb-card p-5 sm:p-7 shadow-[0_20px_50px_-15px_rgba(28,27,41,0.12)] dark:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.6)]">
            {/* Kirish / Ro'yxatdan o'tish almashtirgichi */}
            <div className="grid grid-cols-2 gap-1.5 p-1.5 rounded-2xl bg-[#FAF8F5] dark:bg-[#242136] border border-[#1C1B29]/8 dark:border-white/10 mb-5">
              <Link
                to="/kirish"
                className={`min-h-[44px] rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center transition-all ${
                  activeTab === 'login'
                    ? 'bg-[#6C4CF1] text-white shadow-sm'
                    : 'text-[#1C1B29]/70 dark:text-white/70 hover:text-[#1C1B29] dark:hover:text-white'
                }`}
              >
                Kirish
              </Link>
              <Link
                to="/royxatdan-otish"
                className={`min-h-[44px] rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center transition-all ${
                  activeTab === 'register'
                    ? 'bg-[#6C4CF1] text-white shadow-sm'
                    : 'text-[#1C1B29]/70 dark:text-white/70 hover:text-[#1C1B29] dark:hover:text-white'
                }`}
              >
                Ro&apos;yxatdan o&apos;tish
              </Link>
            </div>

            <div className="mb-5">
              <h1 className="font-display text-xl sm:text-2xl font-bold">{title}</h1>
              <p className="text-sm text-[#1C1B29]/70 dark:text-white/70 mt-1">{subtitle}</p>
            </div>

            {children}
          </div>

          <p className="mt-4 text-center text-xs text-[#1C1B29]/60 dark:text-white/60 flex items-center justify-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-[#6C4CF1] dark:text-[#A594FF]" />
            <Link to="/maxfiylik" className="hover:underline font-semibold">
              Maxfiylik va ma&apos;lumotlar xavfsizligi haqida
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
