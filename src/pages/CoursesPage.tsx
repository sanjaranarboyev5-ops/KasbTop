import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Clock, Info, MapPin, Search, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATEGORY_THEMES } from '../constants/categories';
import { DEMO_COURSES, type CourseItem } from '../data/courses';
import { getProfessionBySlug } from '../data/professions';

export function CoursesPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [activeCourse, setActiveCourse] = useState<CourseItem | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DEMO_COURSES.filter((c) => {
      if (selectedCategory !== 'all' && c.categorySlug !== selectedCategory) return false;
      if (!q) return true;
      return (
        c.title_uz.toLowerCase().includes(q) ||
        c.provider_name.toLowerCase().includes(q) ||
        c.description_uz.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, query]);

  return (
    <div className="space-y-6 animate-fade-in-up">
      <section className="kasb-card p-6 sm:p-8 bg-gradient-to-br from-white to-[#6C4CF1]/8 dark:from-[#1B1928] dark:to-[#6C4CF1]/20 space-y-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6C4CF1]/10 dark:bg-[#6C4CF1]/25 text-[#6C4CF1] dark:text-[#A594FF] text-xs font-bold mb-2">
            <BookOpen className="h-3.5 w-3.5" />
            O&apos;quv markazlari katalogi
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">Tavsiya etilgan kurslar</h1>
          <p className="text-sm text-[#1C1B29]/75 dark:text-white/75 mt-1">
            Kasbni sinab ko&apos;rib yoqtirgan bo&apos;lsangiz, keyingi qadam uchun kurslar bilan
            tanishing.
          </p>
        </div>

        {/* Shaffoflik qoidasi (Section 12) */}
        <div className="rounded-2xl bg-[#6C4CF1]/8 dark:bg-[#6C4CF1]/18 border border-[#6C4CF1]/20 p-3.5 text-xs sm:text-sm flex items-start gap-2.5">
          <Info className="h-4 w-4 text-[#6C4CF1] dark:text-[#A594FF] shrink-0 mt-0.5" />
          <span>
            <strong>Shaffof qoida:</strong> O&apos;quv markazlari bu yerda tavsiya joylash uchun
            to&apos;laydi. Lekin to&apos;lov sizning <strong>sinov natijalaringizga hech qachon
            ta&apos;sir qilmaydi</strong>. Quyidagi barcha namunalar <strong>Hamkor</strong> va{' '}
            <strong>Demo</strong> belgilari bilan ko&apos;rsatilgan.
          </span>
        </div>

        <div className="relative">
          <Search className="h-4 w-4 text-[#1C1B29]/45 dark:text-white/45 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Kurs nomi yoki o'quv markazini qidiring..."
            className="kasb-input w-full pl-11"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`min-h-[40px] px-4 rounded-full text-xs font-bold whitespace-nowrap cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#1C1B29] dark:bg-white text-white dark:text-[#1C1B29]'
                : 'bg-white dark:bg-[#242136] border border-[#1C1B29]/12 dark:border-white/15'
            }`}
          >
            Barchasi
          </button>
          {CATEGORY_THEMES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              className="min-h-[40px] px-4 rounded-full text-xs font-bold whitespace-nowrap cursor-pointer border"
              style={
                selectedCategory === cat.slug
                  ? { backgroundColor: cat.color_hex, color: '#fff', borderColor: cat.color_hex }
                  : { borderColor: 'var(--border-subtle)' }
              }
            >
              {cat.name_uz}
            </button>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((course) => {
          const cat = CATEGORY_THEMES.find((c) => c.slug === course.categorySlug);
          const prof = getProfessionBySlug(course.professionSlug);

          return (
            <div
              key={course.id}
              className="kasb-card kasb-card-interactive p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 flex-wrap mb-3">
                  <span
                    className="px-2.5 py-1 rounded-full text-[11px] font-bold"
                    style={{
                      backgroundColor: `${cat?.color_hex ?? '#6C4CF1'}18`,
                      color: cat?.color_hex ?? '#6C4CF1',
                    }}
                  >
                    {cat?.name_uz}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {course.is_partner && (
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold">
                        Hamkor
                      </span>
                    )}
                    {course.is_demo && (
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[11px] font-bold">
                        Demo
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-xs font-bold text-[#6C4CF1] dark:text-[#A594FF]">
                  {course.provider_name}
                </p>
                <h2 className="font-display text-base font-bold mt-1">{course.title_uz}</h2>
                <p className="text-xs sm:text-sm text-[#1C1B29]/70 dark:text-white/70 mt-1.5">
                  {course.description_uz}
                </p>

                <div className="flex flex-wrap gap-2 mt-3 text-[11px] font-semibold text-[#1C1B29]/75 dark:text-white/75">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAF8F5] dark:bg-[#242136]">
                    <Clock className="h-3.5 w-3.5 text-[#6C4CF1]" />
                    {course.duration_uz}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAF8F5] dark:bg-[#242136]">
                    <MapPin className="h-3.5 w-3.5 text-[#6C4CF1]" />
                    {course.format_uz}
                  </span>
                </div>
              </div>

              <div className="flex gap-2 pt-2 border-t border-[#1C1B29]/8 dark:border-white/10">
                {prof && (
                  <Link
                    to={`/sinov/${prof.slug}`}
                    className="kasb-btn flex-1 bg-[#FAF8F5] dark:bg-[#242136] border border-[#1C1B29]/12 dark:border-white/15 text-xs"
                  >
                    Avval sinab ko&apos;r
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => setActiveCourse(course)}
                  className="kasb-btn flex-1 bg-[#6C4CF1] hover:bg-[#5939DF] text-white text-xs"
                >
                  Batafsil
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Demo kurs tafsilotlari oynasi */}
      {activeCourse && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#1C1B29]/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="kasb-card max-w-md w-full p-6 space-y-4 animate-fade-in-up">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
                  Hamkor
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 text-xs font-bold">
                  Demo
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveCourse(null)}
                className="h-9 w-9 rounded-xl bg-[#FAF8F5] dark:bg-[#242136] flex items-center justify-center cursor-pointer"
                aria-label="Yopish"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div>
              <p className="text-xs font-bold text-[#6C4CF1] dark:text-[#A594FF]">
                {activeCourse.provider_name}
              </p>
              <h3 className="font-display text-lg font-bold mt-1">{activeCourse.title_uz}</h3>
              <p className="text-sm text-[#1C1B29]/75 dark:text-white/75 mt-2">
                {activeCourse.description_uz}
              </p>
            </div>

            <div className="rounded-2xl bg-[#FAF8F5] dark:bg-[#242136] p-3.5 text-xs space-y-1.5">
              <p>
                <strong>Yosh guruhi:</strong> {activeCourse.age_group_uz}
              </p>
              <p>
                <strong>Davomiyligi:</strong> {activeCourse.duration_uz}
              </p>
              <p>
                <strong>Format:</strong> {activeCourse.format_uz}
              </p>
            </div>

            <p className="text-xs text-[#1C1B29]/65 dark:text-white/65">
              Bu namuna (Demo) kurs kartasi. Haqiqiy hamkor o&apos;quv markazlari Admin panel
              orqali qo&apos;shiladi.
            </p>

            <button
              type="button"
              onClick={() => setActiveCourse(null)}
              className="kasb-btn w-full bg-[#6C4CF1] text-white text-sm"
            >
              Tushunarli
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
