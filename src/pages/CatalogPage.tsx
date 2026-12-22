import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Bookmark, Play, Search, Sparkles } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { EmptyState } from '../components/States';
import { CATEGORY_THEMES } from '../constants/categories';
import { useAuth } from '../context/AuthContext';
import { PROFESSIONS } from '../data/professions';
import { getSavedProfessionSlugs, toggleSavedProfession } from '../lib/storageService';

export function CatalogPage() {
  const { user } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = searchParams.get('toifa') ?? 'all';
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [query, setQuery] = useState('');
  const [onlySaved, setOnlySaved] = useState(false);
  const [onlyDeep, setOnlyDeep] = useState(false);
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);

  useEffect(() => {
    const paramCat = searchParams.get('toifa') ?? 'all';
    setSelectedCategory(paramCat);
  }, [searchParams]);

  useEffect(() => {
    if (!user) return;
    getSavedProfessionSlugs(user.id).then(setSavedSlugs);
  }, [user]);

  const handleCategoryChange = (slug: string) => {
    setSelectedCategory(slug);
    if (slug === 'all') {
      searchParams.delete('toifa');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ toifa: slug });
    }
  };

  const handleToggleSave = async (slug: string) => {
    if (!user) return;
    const next = await toggleSavedProfession(user.id, slug);
    setSavedSlugs(next);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROFESSIONS.filter((p) => {
      if (selectedCategory !== 'all' && p.categorySlug !== selectedCategory) return false;
      if (onlySaved && !savedSlugs.includes(p.slug)) return false;
      if (onlyDeep && !p.is_deep_simulation) return false;
      if (!q) return true;
      return (
        p.title_uz.toLowerCase().includes(q) ||
        p.short_desc_uz.toLowerCase().includes(q) ||
        p.school_subjects.some((s) => s.toLowerCase().includes(q)) ||
        p.skills.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory, onlySaved, onlyDeep, savedSlugs]);

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="kasb-card p-5 sm:p-7 bg-gradient-to-br from-white to-[#6C4CF1]/8 dark:from-[#1B1928] dark:to-[#6C4CF1]/20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6C4CF1]/10 dark:bg-[#6C4CF1]/25 text-[#6C4CF1] dark:text-[#A594FF] text-xs font-bold mb-2">
              <Sparkles className="h-3.5 w-3.5" />
              {PROFESSIONS.length} ta kasb • 8 ta yo&apos;nalish
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-bold">Kasblar katalogi</h1>
            <p className="text-sm text-[#1C1B29]/70 dark:text-white/70 mt-1">
              O&apos;zingizga qiziq kasbni toping, saqlang va amalda sinab ko&apos;ring.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setOnlyDeep((v) => !v)}
              className={`min-h-[44px] px-3.5 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                onlyDeep
                  ? 'bg-[#6C4CF1] text-white border-[#6C4CF1]'
                  : 'bg-white dark:bg-[#242136] border-[#1C1B29]/12 dark:border-white/15'
              }`}
            >
              Chuqur sinovlar (4)
            </button>
            <button
              type="button"
              onClick={() => setOnlySaved((v) => !v)}
              className={`min-h-[44px] px-3.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                onlySaved
                  ? 'bg-[#6C4CF1] text-white border-[#6C4CF1]'
                  : 'bg-white dark:bg-[#242136] border-[#1C1B29]/12 dark:border-white/15'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" />
              Saqlanganlar ({savedSlugs.length})
            </button>
          </div>
        </div>

        {/* Qidiruv */}
        <div className="relative mt-4">
          <Search className="h-4 w-4 text-[#1C1B29]/45 dark:text-white/45 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Kasb nomi, fan (masalan: Biologiya) yoki ko'nikma bo'yicha qidiring..."
            className="kasb-input w-full pl-11"
          />
        </div>

        {/* Toifa filtrlari */}
        <div className="flex items-center gap-2 overflow-x-auto pt-4 pb-1">
          <button
            type="button"
            onClick={() => handleCategoryChange('all')}
            className={`min-h-[42px] px-4 rounded-full text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
              selectedCategory === 'all'
                ? 'bg-[#1C1B29] dark:bg-white text-white dark:text-[#1C1B29]'
                : 'bg-white dark:bg-[#242136] border border-[#1C1B29]/12 dark:border-white/15'
            }`}
          >
            Barchasi ({PROFESSIONS.length})
          </button>
          {CATEGORY_THEMES.map((cat) => {
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => handleCategoryChange(cat.slug)}
                className="min-h-[42px] px-4 rounded-full text-xs font-bold whitespace-nowrap cursor-pointer transition-all border"
                style={
                  active
                    ? { backgroundColor: cat.color_hex, color: '#FFFFFF', borderColor: cat.color_hex }
                    : { borderColor: 'var(--border-subtle)' }
                }
              >
                {cat.name_uz}
              </button>
            );
          })}
        </div>
      </div>

      {/* Kasblar ro'yxati */}
      {filtered.length === 0 ? (
        <EmptyState
          title="Mos kasb topilmadi"
          description="Qidiruv so'zini o'zgartirib ko'ring yoki barcha toifalarni tanlang."
          action={
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setOnlySaved(false);
                setOnlyDeep(false);
                handleCategoryChange('all');
              }}
              className="kasb-btn px-5 bg-[#6C4CF1] text-white"
            >
              Filtrni tozalash
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((prof) => {
            const cat = CATEGORY_THEMES.find((c) => c.slug === prof.categorySlug);
            const isSaved = savedSlugs.includes(prof.slug);

            return (
              <div
                key={prof.slug}
                className="kasb-card kasb-card-interactive p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold"
                      style={{
                        backgroundColor: `${cat?.color_hex ?? '#6C4CF1'}18`,
                        color: cat?.color_hex ?? '#6C4CF1',
                      }}
                    >
                      {cat?.name_uz}
                    </span>

                    <div className="flex items-center gap-1.5">
                      {prof.is_deep_simulation && (
                        <span className="px-2.5 py-1 rounded-full bg-[#6C4CF1] text-white text-[10px] font-bold">
                          10:00 Chuqur sinov
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => handleToggleSave(prof.slug)}
                        aria-label={isSaved ? 'Saqlangandan olib tashlash' : 'Kasbni saqlash'}
                        className={`h-10 w-10 rounded-xl border flex items-center justify-center cursor-pointer transition-colors ${
                          isSaved
                            ? 'bg-[#6C4CF1]/12 border-[#6C4CF1] text-[#6C4CF1] dark:text-[#A594FF]'
                            : 'border-[#1C1B29]/12 dark:border-white/15 text-[#1C1B29]/55 dark:text-white/55 hover:text-[#6C4CF1]'
                        }`}
                      >
                        <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  </div>

                  <Link to={`/kasblar/${prof.slug}`} className="block mt-3 group">
                    <h2 className="font-display text-lg font-bold group-hover:text-[#6C4CF1] dark:group-hover:text-[#A594FF] transition-colors">
                      {prof.title_uz}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#1C1B29]/70 dark:text-white/70 mt-1.5 line-clamp-2">
                      {prof.short_desc_uz}
                    </p>
                  </Link>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {prof.school_subjects.slice(0, 3).map((subj) => (
                      <span
                        key={subj}
                        className="px-2 py-0.5 rounded-lg bg-[#FAF8F5] dark:bg-[#242136] text-[11px] font-semibold text-[#1C1B29]/75 dark:text-white/75"
                      >
                        {subj}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-[#1C1B29]/8 dark:border-white/10">
                  <Link
                    to={`/kasblar/${prof.slug}`}
                    className="kasb-btn flex-1 bg-[#FAF8F5] dark:bg-[#242136] border border-[#1C1B29]/10 dark:border-white/12 text-xs hover:border-[#6C4CF1]/40"
                  >
                    Batafsil
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to={`/sinov/${prof.slug}`}
                    className="kasb-btn flex-1 bg-[#6C4CF1] hover:bg-[#5939DF] text-white text-xs"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    Sinab ko&apos;rish
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
