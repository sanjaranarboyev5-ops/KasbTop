import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATEGORY_THEMES } from '../constants/categories';
import { useAuth } from '../context/AuthContext';
import { PROFESSIONS } from '../data/professions';
import {
  calculateTopCategories,
  CATEGORY_MINI_QUIZZES,
  INTEREST_QUESTIONS,
} from '../data/quizzes';
import {
  awardBadge,
  getUserQuizAttempts,
  saveQuizAttempt,
  type LocalQuizAttempt,
} from '../lib/storageService';

type ActiveMode = 'hub' | 'interest' | 'mini';

export function TestsPage() {
  const { user } = useAuth();
  const [mode, setMode] = useState<ActiveMode>('hub');

  // 15 savollik qiziqish testi holati
  const [qIndex, setQIndex] = useState(0);
  const [interestAnswers, setInterestAnswers] = useState<Record<string, string[]>>({});
  const [interestResult, setInterestResult] = useState<{ categorySlug: string; count: number }[] | null>(null);

  // 5 savollik toifa mini-testi holati
  const [miniCategorySlug, setMiniCategorySlug] = useState<string>('it');
  const [miniIndex, setMiniIndex] = useState(0);
  const [miniPoints, setMiniPoints] = useState<number[]>([]);
  const [miniScorePercent, setMiniScorePercent] = useState<number | null>(null);

  const [history, setHistory] = useState<LocalQuizAttempt[]>([]);

  useEffect(() => {
    if (!user) return;
    setHistory(getUserQuizAttempts(user.id));
  }, [user]);

  const startInterestQuiz = () => {
    setMode('interest');
    setQIndex(0);
    setInterestAnswers({});
    setInterestResult(null);
  };

  const handleInterestAnswer = async (questionId: string, categorySlugs: string[]) => {
    const updated = { ...interestAnswers, [questionId]: categorySlugs };
    setInterestAnswers(updated);

    if (qIndex + 1 < INTEREST_QUESTIONS.length) {
      setQIndex((prev) => prev + 1);
      return;
    }

    const top3 = calculateTopCategories(updated);
    setInterestResult(top3);
    try {
      confetti({ particleCount: 65, spread: 60, origin: { y: 0.65 } });
    } catch {
      // ignore
    }

    if (user) {
      await saveQuizAttempt({
        userId: user.id,
        quizType: 'interest',
        topCategorySlugs: top3.map((t) => t.categorySlug),
      });
      await awardBadge(user.id, {
        code: 'interest-explorer',
        title_uz: 'Qiziqish kashfiyotchisi',
        description_uz: '15 savollik qiziqish testini muvaffaqiyatli yakunladingiz',
      });
      setHistory(getUserQuizAttempts(user.id));
    }
  };

  const startMiniQuiz = (slug: string) => {
    setMiniCategorySlug(slug);
    setMiniIndex(0);
    setMiniPoints([]);
    setMiniScorePercent(null);
    setMode('mini');
  };

  const handleMiniAnswer = async (points: number) => {
    const questions = CATEGORY_MINI_QUIZZES[miniCategorySlug] ?? [];
    const nextPoints = [...miniPoints, points];
    setMiniPoints(nextPoints);

    if (miniIndex + 1 < questions.length) {
      setMiniIndex((prev) => prev + 1);
      return;
    }

    const total = nextPoints.reduce((acc, v) => acc + v, 0);
    const maxTotal = questions.length * 2;
    const percent = Math.round((total / maxTotal) * 100);
    setMiniScorePercent(percent);

    if (user) {
      await saveQuizAttempt({
        userId: user.id,
        quizType: 'category_mini',
        categorySlug: miniCategorySlug,
        topCategorySlugs: [miniCategorySlug],
        scorePercent: percent,
      });
      setHistory(getUserQuizAttempts(user.id));
    }
  };

  // === 1. HUB ===
  if (mode === 'hub') {
    return (
      <div className="space-y-8 animate-fade-in-up">
        {/* Katta Qiziqish Testi banneri */}
        <section className="kasb-card p-6 sm:p-8 bg-gradient-to-br from-white via-white to-[#6C4CF1]/12 dark:from-[#1B1928] dark:via-[#1B1928] dark:to-[#6C4CF1]/25">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6C4CF1]/12 dark:bg-[#6C4CF1]/25 text-[#6C4CF1] dark:text-[#A594FF] text-xs font-bold mb-3">
                <Sparkles className="h-3.5 w-3.5" />
                15 savol • 3 daqiqa
              </span>
              <h1 className="font-display text-2xl sm:text-3xl font-bold">
                Qiziqish testi: sizga eng mos 3 ta sohani toping
              </h1>
              <p className="text-sm sm:text-base text-[#1C1B29]/75 dark:text-white/75 mt-2 leading-relaxed">
                Bu test imtihon emas! Shunchaki kundalik odatlaringiz va qiziqishlaringizga qarab
                sizga yaqin 3 ta yo&apos;nalishni aniqlab beradi.
              </p>
            </div>
            <button
              type="button"
              onClick={startInterestQuiz}
              className="kasb-btn px-7 bg-[#6C4CF1] hover:bg-[#5939DF] text-white shrink-0 shadow-[0_12px_28px_-8px_rgba(108,76,241,0.65)]"
            >
              <ClipboardCheck className="h-5 w-5" />
              Testni boshlash
            </button>
          </div>
        </section>

        {/* 8 ta toifa uchun 5 savollik mini-testlar */}
        <section>
          <div className="mb-4">
            <h2 className="font-display text-xl font-bold">
              Har bir soha uchun 5 savollik mini-testlar
            </h2>
            <p className="text-sm text-[#1C1B29]/65 dark:text-white/65">
              Aniq bir yo&apos;nalish o&apos;zingizga qanchalik to&apos;g'ri kelishini tekshiring
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {CATEGORY_THEMES.map((cat) => (
              <div
                key={cat.slug}
                className="kasb-card kasb-card-interactive p-4 flex flex-col justify-between gap-4"
              >
                <div>
                  <span
                    className="inline-block px-2.5 py-1 rounded-full text-[11px] font-bold mb-2"
                    style={{
                      backgroundColor: `${cat.color_hex}18`,
                      color: cat.color_hex,
                    }}
                  >
                    5 ta savol
                  </span>
                  <h3 className="font-display text-base font-bold">{cat.name_uz}</h3>
                  <p className="text-xs text-[#1C1B29]/65 dark:text-white/65 mt-1">
                    {cat.description_uz}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => startMiniQuiz(cat.slug)}
                  className="kasb-btn w-full bg-[#FAF8F5] dark:bg-[#242136] border border-[#1C1B29]/12 dark:border-white/15 hover:border-[#6C4CF1] text-xs"
                >
                  Mini-testni boshlash
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Oxirgi natijalar */}
        {history.length > 0 && (
          <section className="kasb-card p-5 space-y-3">
            <h2 className="font-display text-base font-bold">Oxirgi test natijalaringiz</h2>
            <div className="space-y-2">
              {history.slice(0, 4).map((item) => {
                const names = item.topCategorySlugs
                  .map((s) => CATEGORY_THEMES.find((c) => c.slug === s)?.name_uz)
                  .filter(Boolean)
                  .join(', ');
                return (
                  <div
                    key={item.id}
                    className="p-3 rounded-2xl bg-[#FAF8F5] dark:bg-[#242136] flex items-center justify-between gap-3 text-sm"
                  >
                    <div>
                      <p className="font-bold">
                        {item.quizType === 'interest'
                          ? '15 savollik qiziqish testi'
                          : '5 savollik mini-test'}
                      </p>
                      <p className="text-xs text-[#1C1B29]/65 dark:text-white/65">{names}</p>
                    </div>
                    {item.scorePercent !== undefined && (
                      <span className="font-display font-bold text-[#6C4CF1] dark:text-[#A594FF]">
                        {item.scorePercent}%
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    );
  }

  // === 2. 15 SAVOLLIK QIZIQISH TESTI ===
  if (mode === 'interest') {
    const currentQ = INTEREST_QUESTIONS[qIndex];
    const progress = Math.round(((interestResult ? 15 : qIndex + 1) / INTEREST_QUESTIONS.length) * 100);

    return (
      <div className="max-w-2xl mx-auto space-y-5 animate-fade-in-up">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setMode('hub')}
            className="kasb-btn px-4 bg-white dark:bg-[#1B1928] border border-[#1C1B29]/12 dark:border-white/15 text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Testlarga qaytish
          </button>
          <span className="text-xs font-bold text-[#6C4CF1] dark:text-[#A594FF]">
            {interestResult ? 'Yakunlandi' : `${qIndex + 1} / ${INTEREST_QUESTIONS.length}`}
          </span>
        </div>

        <div className="h-2.5 rounded-full bg-[#1C1B29]/10 dark:bg-white/10 overflow-hidden">
          <div
            className="h-full bg-[#6C4CF1] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {!interestResult ? (
          <div className="kasb-card p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-lg sm:text-2xl font-bold">{currentQ.question_uz}</h2>
            <div className="space-y-3">
              {currentQ.options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleInterestAnswer(currentQ.id, opt.categorySlugs)}
                  className="w-full text-left p-4 rounded-2xl border border-[#1C1B29]/12 dark:border-white/15 bg-[#FAF8F5] dark:bg-[#242136] hover:border-[#6C4CF1] hover:bg-[#6C4CF1]/8 transition-all text-sm sm:text-base font-semibold cursor-pointer"
                >
                  {opt.label_uz}
                </button>
              ))}
            </div>
            {qIndex > 0 && (
              <button
                type="button"
                onClick={() => setQIndex((i) => Math.max(0, i - 1))}
                className="text-xs font-bold text-[#1C1B29]/60 dark:text-white/60 hover:text-[#6C4CF1] cursor-pointer"
              >
                ← Oldingi savolga qaytish
              </button>
            )}
          </div>
        ) : (
          <div className="kasb-card p-6 sm:p-8 space-y-6">
            <div className="text-center">
              <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto mb-2" />
              <h2 className="font-display text-2xl font-bold">Sizga eng mos 3 ta yo&apos;nalish</h2>
              <p className="text-sm text-[#1C1B29]/70 dark:text-white/70 mt-1">
                Qiziqishlaringizga qarab ushbu sohalardan birida sinov boshlab ko&apos;ring!
              </p>
            </div>

            <div className="space-y-3">
              {interestResult.map((res, idx) => {
                const cat = CATEGORY_THEMES.find((c) => c.slug === res.categorySlug);
                if (!cat) return null;
                const sampleProf = PROFESSIONS.find((p) => p.categorySlug === cat.slug);
                return (
                  <div
                    key={cat.slug}
                    className="p-4 rounded-2xl border border-[#1C1B29]/10 dark:border-white/12 bg-[#FAF8F5] dark:bg-[#242136] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <span
                        className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold mb-1"
                        style={{ backgroundColor: `${cat.color_hex}20`, color: cat.color_hex }}
                      >
                        #{idx + 1} Yo&apos;nalish • {res.count} mos javob
                      </span>
                      <h3 className="font-display text-base font-bold">{cat.name_uz}</h3>
                      <p className="text-xs text-[#1C1B29]/65 dark:text-white/65">
                        {cat.description_uz}
                      </p>
                    </div>
                    <Link
                      to={
                        sampleProf?.is_deep_simulation
                          ? `/sinov/${sampleProf.slug}`
                          : `/kasblar?toifa=${cat.slug}`
                      }
                      className="kasb-btn px-4 bg-[#6C4CF1] text-white text-xs shrink-0"
                    >
                      Sinab ko&apos;rish
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={startInterestQuiz}
              className="kasb-btn w-full bg-[#FAF8F5] dark:bg-[#242136] border border-[#1C1B29]/12 dark:border-white/15 text-sm"
            >
              <RotateCcw className="h-4 w-4" />
              Testni qayta topshirish
            </button>
          </div>
        )}
      </div>
    );
  }

  // === 3. 5 SAVOLLIK MINI-TEST ===
  const miniCat = CATEGORY_THEMES.find((c) => c.slug === miniCategorySlug)!;
  const miniQuestions = CATEGORY_MINI_QUIZZES[miniCategorySlug] ?? [];
  const currentMini = miniQuestions[miniIndex];
  const recommended = PROFESSIONS.filter((p) => p.categorySlug === miniCategorySlug).slice(0, 3);

  return (
    <div className="max-w-2xl mx-auto space-y-5 animate-fade-in-up">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setMode('hub')}
          className="kasb-btn px-4 bg-white dark:bg-[#1B1928] border border-[#1C1B29]/12 dark:border-white/15 text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          Orqaga
        </button>
        <span className="text-xs font-bold" style={{ color: miniCat.color_hex }}>
          {miniCat.name_uz} • {miniScorePercent !== null ? 'Natija' : `${miniIndex + 1} / 5`}
        </span>
      </div>

      {miniScorePercent === null ? (
        <div className="kasb-card p-6 sm:p-8 space-y-5">
          <h2 className="font-display text-lg sm:text-xl font-bold">{currentMini.question_uz}</h2>
          <div className="space-y-3">
            {currentMini.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleMiniAnswer(opt.points)}
                className="w-full text-left p-4 rounded-2xl border border-[#1C1B29]/12 dark:border-white/15 bg-[#FAF8F5] dark:bg-[#242136] hover:border-[#6C4CF1] text-sm font-semibold cursor-pointer"
              >
                {opt.label_uz}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="kasb-card p-6 sm:p-8 space-y-5">
          <div className="text-center">
            <p className="font-display text-4xl font-bold text-[#6C4CF1] dark:text-[#A594FF]">
              {miniScorePercent}%
            </p>
            <h2 className="font-display text-xl font-bold mt-2">{miniCat.name_uz} mini-testi</h2>
            <p className="text-sm text-[#1C1B29]/75 dark:text-white/75 mt-1">
              {miniScorePercent >= 70
                ? "Bu soha sizning xarakteringizga juda yaqin ko'rinyapti!"
                : miniScorePercent >= 40
                  ? "Qiziqarli natija — amaliy sinov orqali yanada aniqroq bilib olasiz."
                  : "Boshqa yo'nalishlarni ham sinab ko'rish sizga yanada ko'proq yoqishi mumkin."}
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1C1B29]/60 dark:text-white/60">
              Ushbu sohadagi kasblar:
            </p>
            {recommended.map((prof) => (
              <Link
                key={prof.slug}
                to={`/kasblar/${prof.slug}`}
                className="p-3.5 rounded-2xl bg-[#FAF8F5] dark:bg-[#242136] flex items-center justify-between hover:border hover:border-[#6C4CF1]"
              >
                <span className="font-bold text-sm">{prof.title_uz}</span>
                <ArrowRight className="h-4 w-4 text-[#6C4CF1]" />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
