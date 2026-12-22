import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Briefcase,
  CheckCircle2,
  Code2,
  Compass,
  GraduationCap,
  HeartPulse,
  Leaf,
  Palette,
  Play,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATEGORY_THEMES } from '../constants/categories';
import { useAuth } from '../context/AuthContext';
import { getProfessionBySlug, PROFESSIONS } from '../data/professions';
import {
  getSavedProfessionSlugs,
  getUserAttempts,
  type LocalSimulationAttempt,
} from '../lib/storageService';

const CATEGORY_ICON_MAP = {
  Code2,
  HeartPulse,
  Palette,
  Wrench,
  GraduationCap,
  Briefcase,
  ShieldCheck,
  Leaf,
} as const;

export function HomePage() {
  const { profile, user } = useAuth();
  const [attempts, setAttempts] = useState<LocalSimulationAttempt[]>([]);
  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    if (!user) return;
    let active = true;
    Promise.all([getUserAttempts(user.id), getSavedProfessionSlugs(user.id)]).then(
      ([userAttempts, savedSlugs]) => {
        if (!active) return;
        setAttempts(userAttempts);
        setSavedCount(savedSlugs.length);
      },
    );
    return () => {
      active = false;
    };
  }, [user]);

  const firstName = profile?.first_name ?? "Do'stim";
  const inProgressAttempt = attempts.find((a) => a.status === 'in_progress');
  const inProgressProfession = inProgressAttempt
    ? getProfessionBySlug(inProgressAttempt.professionSlug)
    : undefined;
  const completedCount = attempts.filter((a) => a.status === 'completed').length;
  const deepProfessions = PROFESSIONS.filter((p) => p.is_deep_simulation);

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Vau Hero Bo'limi */}
      <section className="kasb-card p-6 sm:p-9 relative overflow-hidden bg-gradient-to-br from-white via-[#FAF8F5] to-[#6C4CF1]/12 dark:from-[#1B1928] dark:via-[#1B1928] dark:to-[#6C4CF1]/28">
        <div
          aria-hidden="true"
          className="absolute -right-14 -top-14 h-52 w-52 rounded-full bg-[#6C4CF1]/15 blur-2xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute right-12 -bottom-16 h-40 w-40 rounded-full bg-[#FFD166]/25 blur-2xl pointer-events-none"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6C4CF1]/12 dark:bg-[#6C4CF1]/30 text-[#6C4CF1] dark:text-[#A594FF] text-xs font-bold mb-3">
              <Sparkles className="h-3.5 w-3.5" />
              Tanlashdan oldin sinab ko&apos;r
            </span>
            <h1 className="font-display text-2xl sm:text-4xl font-bold leading-tight">
              Salom, {firstName}! Bugun qaysi kasbni sinab ko&apos;ramiz?
            </h1>
            <p className="text-sm sm:text-base text-[#1C1B29]/75 dark:text-white/75 mt-3 max-w-2xl leading-relaxed">
              Do&apos;stlar yoki boshqalar aytganiga qarab emas — haqiqiy ishini 10 daqiqada
              o&apos;zing bajarib ko&apos;r va senga mos yo&apos;nalishni top.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Link
                to="/sinov/grafik-dizayner"
                className="kasb-btn px-7 bg-[#6C4CF1] hover:bg-[#5939DF] text-white text-base shadow-[0_14px_30px_-10px_rgba(108,76,241,0.7)]"
              >
                <Play className="h-5 w-5 fill-current" />
                Sinab ko&apos;rish
              </Link>
              <Link
                to="/kasblar"
                className="kasb-btn px-6 bg-white dark:bg-[#242136] border border-[#1C1B29]/12 dark:border-white/15 hover:border-[#6C4CF1]/50"
              >
                50 ta kasb katalogi
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Foydalanuvchining haqiqiy shaxsiy ko'rsatkichlari */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white/90 dark:bg-[#242136]/90 border border-[#1C1B29]/8 dark:border-white/10 p-4">
              <CheckCircle2 className="h-5 w-5 text-emerald-500 mb-2" />
              <p className="font-display text-2xl font-bold">{completedCount}</p>
              <p className="text-xs font-semibold text-[#1C1B29]/65 dark:text-white/65">
                O&apos;tilgan sinov
              </p>
            </div>
            <div className="rounded-2xl bg-white/90 dark:bg-[#242136]/90 border border-[#1C1B29]/8 dark:border-white/10 p-4">
              <Bookmark className="h-5 w-5 text-[#6C4CF1] dark:text-[#A594FF] mb-2" />
              <p className="font-display text-2xl font-bold">{savedCount}</p>
              <p className="text-xs font-semibold text-[#1C1B29]/65 dark:text-white/65">
                Saqlangan kasb
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Boshlangan sinovni davom ettirish */}
      {inProgressAttempt && inProgressProfession && (
        <section className="kasb-card p-5 border-[#6C4CF1]/35 bg-[#6C4CF1]/8 dark:bg-[#6C4CF1]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#6C4CF1] dark:text-[#A594FF]">
              Boshlangan sinovingiz bor
            </p>
            <h2 className="font-display text-lg font-bold mt-0.5">
              {inProgressProfession.title_uz}
            </h2>
            <p className="text-sm text-[#1C1B29]/70 dark:text-white/70">
              Qolgan vaqt: {Math.floor(inProgressAttempt.timeRemainingSeconds / 60)} daqiqa.
              To&apos;xtagan joyingizdan davom eting!
            </p>
          </div>
          <Link
            to={`/sinov/${inProgressProfession.slug}`}
            className="kasb-btn px-5 bg-[#6C4CF1] text-white hover:bg-[#5939DF] shrink-0"
          >
            Davom ettirish
            <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      )}

      {/* Mashhur 4 ta chuqur sinov */}
      <section>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="font-display text-xl font-bold">Mashhur chuqur sinovlar</h2>
            <p className="text-sm text-[#1C1B29]/65 dark:text-white/65">
              10 daqiqalik jonli amaliy topshiriqlar — hoziroq sinab ko&apos;ring
            </p>
          </div>
          <Link
            to="/kasblar"
            className="min-h-[44px] inline-flex items-center text-sm font-bold text-[#6C4CF1] dark:text-[#A594FF] hover:underline"
          >
            Barchasi
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {deepProfessions.map((prof) => {
            const cat = CATEGORY_THEMES.find((c) => c.slug === prof.categorySlug);
            return (
              <div
                key={prof.slug}
                className="kasb-card kasb-card-interactive p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-bold"
                      style={{
                        backgroundColor: `${cat?.color_hex ?? '#6C4CF1'}18`,
                        color: cat?.color_hex ?? '#6C4CF1',
                      }}
                    >
                      {cat?.name_uz}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#6C4CF1]/10 dark:bg-[#6C4CF1]/25 text-[#6C4CF1] dark:text-[#A594FF] text-[11px] font-bold">
                      10:00 • Chuqur sinov
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold">{prof.title_uz}</h3>
                  <p className="text-xs sm:text-sm text-[#1C1B29]/70 dark:text-white/70 mt-1">
                    {prof.short_desc_uz}
                  </p>
                </div>

                <div className="flex gap-2">
                  <Link
                    to={`/kasblar/${prof.slug}`}
                    className="kasb-btn flex-1 bg-[#FAF8F5] dark:bg-[#242136] border border-[#1C1B29]/10 dark:border-white/12 text-xs"
                  >
                    Kasb haqida
                  </Link>
                  <Link
                    to={`/sinov/${prof.slug}`}
                    className="kasb-btn flex-1 bg-[#6C4CF1] hover:bg-[#5939DF] text-white text-xs"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    Boshlash
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 8 ta toifa */}
      <section>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="font-display text-xl font-bold">8 ta yo&apos;nalish</h2>
            <p className="text-sm text-[#1C1B29]/65 dark:text-white/65">
              Har bir sohada o&apos;zingizga mos kasblarni kashf eting
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {CATEGORY_THEMES.map((cat) => {
            const Icon =
              CATEGORY_ICON_MAP[cat.icon_name as keyof typeof CATEGORY_ICON_MAP] ?? Compass;
            const count = PROFESSIONS.filter((p) => p.categorySlug === cat.slug).length;

            return (
              <Link
                key={cat.slug}
                to={`/kasblar?toifa=${cat.slug}`}
                className="kasb-card kasb-card-interactive p-4 flex items-start gap-3.5"
              >
                <div
                  className="h-12 w-12 rounded-2xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: cat.soft_bg, color: cat.color_hex }}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-sm font-bold">{cat.name_uz}</h3>
                  </div>
                  <p className="text-[11px] font-bold mt-0.5" style={{ color: cat.color_hex }}>
                    {count} ta kasb
                  </p>
                  <p className="text-xs text-[#1C1B29]/65 dark:text-white/65 mt-1 line-clamp-2">
                    {cat.description_uz}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
