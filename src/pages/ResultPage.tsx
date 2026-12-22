import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  Heart,
  HelpCircle,
  Sparkles,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Logo } from '../components/Logo';
import { EmptyState, LoadingState } from '../components/States';
import { CATEGORY_THEMES } from '../constants/categories';
import { useAuth } from '../context/AuthContext';
import { getProfessionBySlug, PROFESSIONS } from '../data/professions';
import { getAttemptById, saveAttempt, type LocalSimulationAttempt } from '../lib/storageService';

const ENJOYMENT_OPTIONS = [
  { id: 'juda_yoqdi', label: 'Juda yoqdi', emoji: '🤩' },
  { id: 'ortacha', label: "O'rtacha", emoji: '🙂' },
  { id: 'yoqmadi', label: 'Yoqmadi', emoji: '🤔' },
] as const;

const ASPECT_OPTIONS = [
  { id: 'ijod', label: 'Ijod' },
  { id: 'mantiq', label: 'Mantiq' },
  { id: 'odamlar', label: 'Odamlar' },
  { id: 'aniqlik', label: 'Aniqlik' },
] as const;

export function ResultPage() {
  const { attemptId = '' } = useParams();
  const { user, profile } = useAuth();

  const [attempt, setAttempt] = useState<LocalSimulationAttempt | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!user || !attemptId) return;
    let active = true;
    getAttemptById(user.id, attemptId).then((res) => {
      if (!active) return;
      setAttempt(res);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [user, attemptId]);

  useEffect(() => {
    if (!attempt) return;
    try {
      confetti({
        particleCount: 70,
        spread: 68,
        origin: { y: 0.65 },
        colors: ['#6C4CF1', '#FFD166', '#2563EB', '#10B981'],
      });
    } catch {
      // ignore if canvas-confetti is unavailable
    }
  }, [attempt?.id]);

  if (loading) {
    return <LoadingState message="Natijangiz tayyorlanmoqda..." />;
  }

  if (!attempt) {
    return (
      <EmptyState
        title="Natija topilmadi"
        description="Balki bu sinov o'chirilgan yoki hali yakunlanmagan."
        action={
          <Link to="/kasblar" className="kasb-btn px-5 bg-[#6C4CF1] text-white">
            Kasblarga o&apos;tish
          </Link>
        }
      />
    );
  }

  const profession = getProfessionBySlug(attempt.professionSlug);
  const firstName = profile?.first_name ?? "O'quvchi";

  const updateReflection = async (
    patch: Partial<Pick<LocalSimulationAttempt, 'enjoyment' | 'likedAspects'>>,
  ) => {
    const updated = await saveAttempt({ ...attempt, ...patch });
    setAttempt(updated);
  };

  const toggleAspect = (aspectId: string) => {
    const current = attempt.likedAspects ?? [];
    const next = current.includes(aspectId)
      ? current.filter((a) => a !== aspectId)
      : [...current, aspectId];
    updateReflection({ likedAspects: next });
  };

  const similarProfs = (profession?.similar_profession_slugs ?? [])
    .map((s) => getProfessionBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const otherCategories = CATEGORY_THEMES.filter((c) => c.slug !== profession?.categorySlug).slice(
    0,
    3,
  );

  const handleCopyShare = async () => {
    const likedText = attempt.likedAspects.length
      ? `Yoqqan jihati: ${attempt.likedAspects.join(', ')}. `
      : '';
    const shareText = `KasbTop — "${profession?.title_uz ?? 'Kasb'}" sinovini bajardim! ${likedText}Tanlashdan oldin sinab ko'r!`;
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in-up">
      {/* Bosh tabrik */}
      <div className="kasb-card p-6 sm:p-8 text-center bg-gradient-to-br from-white via-white to-[#6C4CF1]/10 dark:from-[#1B1928] dark:via-[#1B1928] dark:to-[#6C4CF1]/25">
        <div className="h-14 w-14 rounded-2xl bg-[#6C4CF1] text-white flex items-center justify-center mx-auto mb-3 shadow-lg">
          <Award className="h-7 w-7" />
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6C4CF1]/10 dark:bg-[#6C4CF1]/25 text-[#6C4CF1] dark:text-[#A594FF] text-xs font-bold">
          <Sparkles className="h-3.5 w-3.5" />
          Sinov yakunlandi!
        </span>
        <h1 className="font-display text-2xl sm:text-3xl font-bold mt-2">
          Barakalla, {firstName}!
        </h1>
        <p className="text-sm text-[#1C1B29]/75 dark:text-white/75 mt-1">
          Siz <strong>{profession?.title_uz}</strong> kasbining amaliy vazifasini sinab ko&apos;rdingiz.
          {attempt.score !== null && (
            <>
              {' '}
              Natija: <strong className="text-[#6C4CF1] dark:text-[#A594FF]">{attempt.score}%</strong>
            </>
          )}
        </p>
      </div>

      {/* Yaxshi chiqdi / Qiyin bo'ldi */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="kasb-card p-5 border-emerald-200 dark:border-emerald-500/30">
          <h2 className="font-display text-base font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5" />
            Yaxshi chiqdi
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-[#1C1B29]/85 dark:text-white/85">
            {(attempt.wentWell.length > 0
              ? attempt.wentWell
              : ['Sinovni oxirigacha sabr bilan yakunladingiz']
            ).map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-emerald-600 mt-1">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="kasb-card p-5 border-amber-200 dark:border-amber-500/30">
          <h2 className="font-display text-base font-bold text-amber-700 dark:text-amber-300 flex items-center gap-2">
            <HelpCircle className="h-5 w-5" />
            Qiyin bo&apos;ldi
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-[#1C1B29]/85 dark:text-white/85">
            {(attempt.wasHard.length > 0
              ? attempt.wasHard
              : ['Hamma asosiy bosqichlardan muammosiz o‘tdingiz!']
            ).map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-amber-600 mt-1">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Yoqdimi va qaysi qismi yoqdi */}
      <div className="kasb-card p-6 space-y-5">
        <div>
          <h2 className="font-display text-base sm:text-lg font-bold flex items-center gap-2">
            <Heart className="h-5 w-5 text-rose-500" />
            Bu ish sizga yoqdimi?
          </h2>
          <div className="grid grid-cols-3 gap-2.5 mt-3">
            {ENJOYMENT_OPTIONS.map((opt) => {
              const selected = attempt.enjoyment === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => updateReflection({ enjoyment: opt.id })}
                  className={`min-h-[54px] p-3 rounded-2xl border text-xs sm:text-sm font-bold flex flex-col sm:flex-row items-center justify-center gap-1.5 cursor-pointer transition-all ${
                    selected
                      ? 'bg-[#6C4CF1] text-white border-[#6C4CF1] shadow-md'
                      : 'border-[#1C1B29]/12 dark:border-white/15 hover:border-[#6C4CF1]/50'
                  }`}
                >
                  <span>{opt.emoji}</span>
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold">Aynan qaysi qismi yoqdi?</h3>
          <div className="flex flex-wrap gap-2 mt-2.5">
            {ASPECT_OPTIONS.map((asp) => {
              const active = attempt.likedAspects.includes(asp.id);
              return (
                <button
                  key={asp.id}
                  type="button"
                  onClick={() => toggleAspect(asp.id)}
                  className={`min-h-[44px] px-4 rounded-full border text-xs sm:text-sm font-bold cursor-pointer transition-all ${
                    active
                      ? 'bg-[#6C4CF1]/15 dark:bg-[#6C4CF1]/30 border-[#6C4CF1] text-[#6C4CF1] dark:text-[#A594FF]'
                      : 'border-[#1C1B29]/12 dark:border-white/15'
                  }`}
                >
                  {asp.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mos tavsiyalar (hech qachon "sen mos emassan" demaydi!) */}
      {attempt.enjoyment && (
        <div className="kasb-card p-6 space-y-4 animate-fade-in-up">
          {attempt.enjoyment === 'yoqmadi' ? (
            <>
              <h2 className="font-display text-lg font-bold flex items-center gap-2">
                <Compass className="h-5 w-5 text-[#6C4CF1]" />
                Bu zo&apos;r tajriba — endi boshqa yo&apos;nalishlarni sinab ko&apos;ramiz!
              </h2>
              <p className="text-sm text-[#1C1B29]/75 dark:text-white/75">
                O&apos;zingizga yoqmagan ishni erta bilib olish — katta yutuq. Quyidagi boshqa
                sohalardan birini sinab ko&apos;ring:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {otherCategories.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/kasblar?toifa=${cat.slug}`}
                    className="p-4 rounded-2xl border border-[#1C1B29]/10 dark:border-white/12 hover:border-[#6C4CF1] transition-colors"
                  >
                    <p className="font-display text-sm font-bold" style={{ color: cat.color_hex }}>
                      {cat.name_uz}
                    </p>
                    <p className="text-xs text-[#1C1B29]/65 dark:text-white/65 mt-1">
                      {cat.description_uz}
                    </p>
                  </Link>
                ))}
              </div>
            </>
          ) : (
            <>
              <h2 className="font-display text-lg font-bold">
                Sizga yoqqan ekan! Yaqin kasblarni ham ko&apos;ring:
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(similarProfs.length > 0 ? similarProfs : PROFESSIONS.slice(0, 3)).map((sp) => (
                  <Link
                    key={sp.slug}
                    to={`/kasblar/${sp.slug}`}
                    className="p-4 rounded-2xl border border-[#1C1B29]/10 dark:border-white/12 hover:border-[#6C4CF1] flex items-center justify-between gap-2 transition-colors"
                  >
                    <span className="font-display text-sm font-bold">{sp.title_uz}</span>
                    <ArrowRight className="h-4 w-4 text-[#6C4CF1] shrink-0" />
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* Maxfiy va xavfsiz Ulashish kartasi (telefon va familiya ko'rinmaydi!) */}
      <div className="kasb-card p-6 bg-gradient-to-br from-[#6C4CF1] to-[#4B2ED5] text-white border-0 shadow-xl">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="bg-white/95 rounded-2xl px-3 py-1.5">
            <Logo size="sm" />
          </div>
          <span className="text-xs font-bold bg-white/20 px-3 py-1 rounded-full">
            Ulashish kartasi
          </span>
        </div>

        <p className="text-sm text-white/80">Sinovchi: <strong>{firstName}</strong></p>
        <h3 className="font-display text-xl sm:text-2xl font-bold mt-1">
          &ldquo;{profession?.title_uz}&rdquo; kasbini amalda sinab ko&apos;rdi!
        </h3>
        {attempt.likedAspects.length > 0 && (
          <p className="text-xs sm:text-sm text-white/90 mt-2">
            Eng yoqqan jihatlari: {attempt.likedAspects.join(' • ')}
          </p>
        )}
        <p className="text-xs text-white/70 mt-3">Tanlashdan oldin sinab ko&apos;r — KasbTop</p>

        <div className="mt-5 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={handleCopyShare}
            className="kasb-btn px-5 bg-white text-[#1C1B29] hover:bg-[#FAF8F5] text-sm"
          >
            {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
            {copied ? 'Matn nusxalandi!' : 'Natijani nusxalash'}
          </button>
          <Link
            to="/kasblar"
            className="kasb-btn px-5 bg-white/15 hover:bg-white/25 text-white text-sm"
          >
            Yana kasb sinash
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
