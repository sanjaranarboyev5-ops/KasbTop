import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Clock,
  GraduationCap,
  Play,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { EmptyState } from '../components/States';
import { CATEGORY_THEMES } from '../constants/categories';
import { useAuth } from '../context/AuthContext';
import { getProfessionBySlug } from '../data/professions';
import { getSavedProfessionSlugs, toggleSavedProfession } from '../lib/storageService';

export function ProfessionDetailPage() {
  const { slug = '' } = useParams();
  const { user } = useAuth();
  const profession = getProfessionBySlug(slug);
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);

  useEffect(() => {
    if (!user) return;
    getSavedProfessionSlugs(user.id).then(setSavedSlugs);
  }, [user]);

  if (!profession) {
    return (
      <EmptyState
        title="Kasb topilmadi"
        description="Ushbu kasb sahifasi mavjud emas."
        action={
          <Link to="/kasblar" className="kasb-btn px-5 bg-[#6C4CF1] text-white">
            Katalogga qaytish
          </Link>
        }
      />
    );
  }

  const category = CATEGORY_THEMES.find((c) => c.slug === profession.categorySlug);
  const isSaved = savedSlugs.includes(profession.slug);
  const similar = profession.similar_profession_slugs
    .map((s) => getProfessionBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const handleToggleSave = async () => {
    if (!user) return;
    const next = await toggleSavedProfession(user.id, profession.slug);
    setSavedSlugs(next);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in-up">
      <div className="flex items-center justify-between gap-3">
        <Link
          to="/kasblar"
          className="kasb-btn px-4 bg-white dark:bg-[#1B1928] border border-[#1C1B29]/12 dark:border-white/15 text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          Katalogga qaytish
        </Link>

        <button
          type="button"
          onClick={handleToggleSave}
          className={`kasb-btn px-4 border text-sm ${
            isSaved
              ? 'bg-[#6C4CF1]/12 border-[#6C4CF1] text-[#6C4CF1] dark:text-[#A594FF]'
              : 'bg-white dark:bg-[#1B1928] border-[#1C1B29]/12 dark:border-white/15'
          }`}
        >
          <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
          {isSaved ? 'Saqlangan' : 'Saqlash'}
        </button>
      </div>

      {/* Asosiy sarlavha */}
      <section className="kasb-card p-6 sm:p-8 bg-gradient-to-br from-white to-[#6C4CF1]/10 dark:from-[#1B1928] dark:to-[#6C4CF1]/20">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span
            className="px-3 py-1 rounded-full text-xs font-bold"
            style={{
              backgroundColor: `${category?.color_hex ?? '#6C4CF1'}18`,
              color: category?.color_hex ?? '#6C4CF1',
            }}
          >
            {category?.name_uz}
          </span>
          {profession.is_deep_simulation && (
            <span className="px-3 py-1 rounded-full bg-[#6C4CF1] text-white text-xs font-bold inline-flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5" />
              10 daqiqalik chuqur sinov mavjud
            </span>
          )}
        </div>

        <h1 className="font-display text-2xl sm:text-4xl font-bold">{profession.title_uz}</h1>
        <p className="text-sm sm:text-base text-[#1C1B29]/80 dark:text-white/80 mt-2 leading-relaxed">
          {profession.what_they_do_uz}
        </p>

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <Link
            to={`/sinov/${profession.slug}`}
            className="kasb-btn px-7 bg-[#6C4CF1] hover:bg-[#5939DF] text-white shadow-[0_12px_28px_-8px_rgba(108,76,241,0.65)]"
          >
            <Play className="h-5 w-5 fill-current" />
            Sinab ko&apos;rish
          </Link>
        </div>
      </section>

      {/* Bir ish kuni */}
      <section className="kasb-card p-6 space-y-4">
        <h2 className="font-display text-lg font-bold flex items-center gap-2">
          <Clock className="h-5 w-5 text-[#6C4CF1] dark:text-[#A594FF]" />
          Bir ish kuni qanday o&apos;tadi?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {profession.workday_timeline.map((item) => (
            <div
              key={item.time}
              className="p-4 rounded-2xl bg-[#FAF8F5] dark:bg-[#242136] border border-[#1C1B29]/8 dark:border-white/10"
            >
              <span className="text-xs font-extrabold text-[#6C4CF1] dark:text-[#A594FF]">
                {item.time}
              </span>
              <p className="text-sm font-semibold mt-1">{item.activity}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Ko'nikmalar va Maktab fanlari */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <section className="kasb-card p-6 space-y-3">
          <h2 className="font-display text-base font-bold flex items-center gap-2">
            <Wrench className="h-5 w-5 text-[#6C4CF1] dark:text-[#A594FF]" />
            Kerakli ko&apos;nikmalar
          </h2>
          <div className="flex flex-wrap gap-2">
            {profession.skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 rounded-xl bg-[#FAF8F5] dark:bg-[#242136] text-xs font-bold"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section className="kasb-card p-6 space-y-3">
          <h2 className="font-display text-base font-bold flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-[#6C4CF1] dark:text-[#A594FF]" />
            Muhim maktab fanlari
          </h2>
          <div className="flex flex-wrap gap-2">
            {profession.school_subjects.map((subj) => (
              <span
                key={subj}
                className="px-3 py-1.5 rounded-xl bg-[#6C4CF1]/10 dark:bg-[#6C4CF1]/25 text-[#6C4CF1] dark:text-[#A594FF] text-xs font-bold"
              >
                {subj}
              </span>
            ))}
          </div>
        </section>
      </div>

      {/* O'qish yo'li va Qiyinchiliklar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <section className="kasb-card p-6 space-y-2">
          <h2 className="font-display text-base font-bold flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-[#6C4CF1] dark:text-[#A594FF]" />
            O&apos;qish yo&apos;li va muddati
          </h2>
          <p className="text-sm font-semibold">{profession.education_path_uz}</p>
          <p className="text-xs font-bold text-[#6C4CF1] dark:text-[#A594FF]">
            Odatiy muddat: {profession.education_duration_uz}
          </p>
        </section>

        <section className="kasb-card p-6 space-y-2.5">
          <h2 className="font-display text-base font-bold flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-amber-500" />
            Real qiyinchiliklar
          </h2>
          <ul className="space-y-1.5 text-sm text-[#1C1B29]/80 dark:text-white/80">
            {profession.challenges.map((ch) => (
              <li key={ch} className="flex items-start gap-2">
                <span className="text-amber-500 mt-0.5">•</span>
                <span>{ch}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* O'xshash kasblar */}
      {similar.length > 0 && (
        <section className="kasb-card p-6 space-y-3">
          <h2 className="font-display text-base font-bold">O&apos;xshash kasblar</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {similar.map((sp) => (
              <Link
                key={sp.slug}
                to={`/kasblar/${sp.slug}`}
                className="p-4 rounded-2xl bg-[#FAF8F5] dark:bg-[#242136] border border-[#1C1B29]/8 dark:border-white/10 hover:border-[#6C4CF1] flex items-center justify-between gap-2 transition-colors"
              >
                <span className="font-display text-sm font-bold">{sp.title_uz}</span>
                <ArrowRight className="h-4 w-4 text-[#6C4CF1] shrink-0" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
