import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  Bookmark,
  CheckCircle2,
  GitCompare,
  LogOut,
  Phone,
  Shield,
  Trash2,
  User,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { ThemeToggle } from '../components/ThemeToggle';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { getProfessionBySlug, PROFESSIONS } from '../data/professions';
import { formatUzPhoneDisplay } from '../lib/phoneAuth';
import {
  getSavedProfessionSlugs,
  getUserAttempts,
  getUserBadges,
  type LocalBadge,
  type LocalSimulationAttempt,
} from '../lib/storageService';

export function ProfilePage() {
  const { user, profile, isDemoMode, signOut, deleteAccount } = useAuth();
  const { isDark } = useTheme();
  const navigate = useNavigate();

  const [attempts, setAttempts] = useState<LocalSimulationAttempt[]>([]);
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);
  const [badges, setBadges] = useState<LocalBadge[]>([]);

  const [compareLeftSlug, setCompareLeftSlug] = useState('dasturchi');
  const [compareRightSlug, setCompareRightSlug] = useState('grafik-dizayner');

  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    Promise.all([getUserAttempts(user.id), getSavedProfessionSlugs(user.id)]).then(
      ([atts, saved]) => {
        setAttempts(atts.filter((a) => a.status === 'completed'));
        setSavedSlugs(saved);
      },
    );
    setBadges(getUserBadges(user.id));
  }, [user]);

  const handleSignOut = async () => {
    await signOut();
    navigate('/kirish');
  };

  const handleDeleteAccount = async () => {
    setDeleteError(null);
    setDeleting(true);
    const res = await deleteAccount();
    setDeleting(false);

    if (res.error) {
      setDeleteError(res.error);
      return;
    }

    navigate('/royxatdan-otish');
  };

  const leftProf = getProfessionBySlug(compareLeftSlug);
  const rightProf = getProfessionBySlug(compareRightSlug);

  return (
    <div className="space-y-6 animate-fade-in-up max-w-4xl mx-auto">
      <div className="kasb-card p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-2xl bg-[#6C4CF1]/12 dark:bg-[#6C4CF1]/25 text-[#6C4CF1] dark:text-[#A594FF] flex items-center justify-center shrink-0">
              <User className="h-8 w-8" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="font-display text-xl sm:text-2xl font-bold">
                  {profile ? `${profile.first_name} ${profile.last_name}` : 'Profil'}
                </h1>
                {profile?.role === 'admin' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#1C1B29] dark:bg-white text-white dark:text-[#1C1B29] text-xs font-bold">
                    <Shield className="h-3 w-3" />
                    Admin
                  </span>
                )}
                {isDemoMode && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#6C4CF1]/12 dark:bg-[#6C4CF1]/25 text-[#6C4CF1] dark:text-[#A594FF] text-xs font-bold">
                    Lokal rejim
                  </span>
                )}
              </div>
              {profile?.phone && (
                <p className="text-sm text-[#1C1B29]/70 dark:text-white/70 mt-1 flex items-center gap-1.5">
                  <Phone className="h-4 w-4 text-[#6C4CF1] dark:text-[#A594FF]" />
                  {formatUzPhoneDisplay(profile.phone)}
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            className="kasb-btn px-5 bg-[#FAF8F5] dark:bg-[#242136] border border-[#1C1B29]/12 dark:border-white/15 hover:bg-rose-50 dark:hover:bg-rose-500/15 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-200 text-sm"
          >
            <LogOut className="h-4 w-4" />
            Chiqish
          </button>
        </div>
      </div>

      {/* Nishonlar (Badges) */}
      <div className="kasb-card p-6 space-y-3">
        <h2 className="font-display text-base font-bold flex items-center gap-2">
          <Award className="h-5 w-5 text-amber-500" />
          Yutuq nishonlaringiz ({badges.length})
        </h2>
        {badges.length === 0 ? (
          <p className="text-xs sm:text-sm text-[#1C1B29]/65 dark:text-white/65">
            Birinchi sinovni yakunlang yoki 15 savollik qiziqish testini topshiring — ilk
            nishoningiz shu yerda paydo bo&apos;ladi!
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {badges.map((b) => (
              <div
                key={b.code}
                className="p-4 rounded-2xl bg-gradient-to-br from-amber-50 to-white dark:from-amber-500/15 dark:to-[#242136] border border-amber-200 dark:border-amber-500/30"
              >
                <p className="font-display text-sm font-bold text-amber-800 dark:text-amber-300">
                  🏅 {b.title_uz}
                </p>
                <p className="text-xs text-[#1C1B29]/70 dark:text-white/70 mt-1">
                  {b.description_uz}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* O'tilgan sinovlar va Saqlangan kasblar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="kasb-card p-5 space-y-3">
          <h2 className="font-display text-base font-bold flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
            O&apos;tilgan sinovlar ({attempts.length})
          </h2>
          {attempts.length === 0 ? (
            <p className="text-xs text-[#1C1B29]/65 dark:text-white/65">
              Hali birorta sinovni yakunlamadingiz.{' '}
              <Link to="/sinov/grafik-dizayner" className="font-bold text-[#6C4CF1] underline">
                Birinchisini boshlash
              </Link>
            </p>
          ) : (
            <div className="space-y-2">
              {attempts.map((att) => {
                const prof = getProfessionBySlug(att.professionSlug);
                return (
                  <Link
                    key={att.id}
                    to={`/natija/${att.id}`}
                    className="p-3 rounded-2xl bg-[#FAF8F5] dark:bg-[#242136] flex items-center justify-between gap-2 hover:border hover:border-[#6C4CF1]"
                  >
                    <div>
                      <p className="text-sm font-bold">{prof?.title_uz ?? att.professionSlug}</p>
                      <p className="text-xs text-[#1C1B29]/65 dark:text-white/65">
                        Natija: {att.score ?? '—'}%
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#6C4CF1]" />
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        <div className="kasb-card p-5 space-y-3">
          <h2 className="font-display text-base font-bold flex items-center gap-2">
            <Bookmark className="h-5 w-5 text-[#6C4CF1] dark:text-[#A594FF]" />
            Saqlangan kasblar ({savedSlugs.length})
          </h2>
          {savedSlugs.length === 0 ? (
            <p className="text-xs text-[#1C1B29]/65 dark:text-white/65">
              Katalogda yoqqan kasblaringizni belgilab saqlang.{' '}
              <Link to="/kasblar" className="font-bold text-[#6C4CF1] underline">
                Katalogga o&apos;tish
              </Link>
            </p>
          ) : (
            <div className="space-y-2">
              {savedSlugs.map((slug) => {
                const prof = getProfessionBySlug(slug);
                if (!prof) return null;
                return (
                  <Link
                    key={slug}
                    to={`/kasblar/${slug}`}
                    className="p-3 rounded-2xl bg-[#FAF8F5] dark:bg-[#242136] flex items-center justify-between gap-2 hover:border hover:border-[#6C4CF1]"
                  >
                    <span className="text-sm font-bold">{prof.title_uz}</span>
                    <ArrowRight className="h-4 w-4 text-[#6C4CF1]" />
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Ikki kasbni taqqoslash */}
      <div className="kasb-card p-6 space-y-4">
        <h2 className="font-display text-base sm:text-lg font-bold flex items-center gap-2">
          <GitCompare className="h-5 w-5 text-[#6C4CF1] dark:text-[#A594FF]" />
          Ikki kasbni taqqoslash
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <select
            value={compareLeftSlug}
            onChange={(e) => setCompareLeftSlug(e.target.value)}
            className="kasb-input w-full text-sm font-bold"
            aria-label="Birinchi kasb"
          >
            {PROFESSIONS.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.title_uz}
              </option>
            ))}
          </select>

          <select
            value={compareRightSlug}
            onChange={(e) => setCompareRightSlug(e.target.value)}
            className="kasb-input w-full text-sm font-bold"
            aria-label="Ikkinchi kasb"
          >
            {PROFESSIONS.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.title_uz}
              </option>
            ))}
          </select>
        </div>

        {leftProf && rightProf && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[leftProf, rightProf].map((item) => (
              <div
                key={item.slug}
                className="p-4 rounded-2xl bg-[#FAF8F5] dark:bg-[#242136] border border-[#1C1B29]/8 dark:border-white/10 space-y-2.5 text-xs sm:text-sm"
              >
                <h3 className="font-display text-base font-bold text-[#6C4CF1] dark:text-[#A594FF]">
                  {item.title_uz}
                </h3>
                <p>
                  <strong>Nima qiladi:</strong> {item.short_desc_uz}
                </p>
                <p>
                  <strong>Maktab fanlari:</strong> {item.school_subjects.join(', ')}
                </p>
                <p>
                  <strong>O&apos;qish muddati:</strong> {item.education_duration_uz}
                </p>
                <p>
                  <strong>Qiyinchilik:</strong> {item.challenges[0]}
                </p>
                <Link
                  to={`/sinov/${item.slug}`}
                  className="kasb-btn w-full bg-[#6C4CF1] text-white text-xs mt-2"
                >
                  Sinab ko&apos;rish
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Hisob va ko'rinish sozlamalari */}
      <div className="kasb-card p-6 space-y-4">
        <h2 className="font-display text-lg font-bold">Hisob va ko&apos;rinish sozlamalari</h2>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-[#FAF8F5] dark:bg-[#242136] border border-[#1C1B29]/8 dark:border-white/10">
          <div>
            <p className="text-sm font-bold">Mavzu ({isDark ? 'Tungi rejim' : 'Kunduzgi rejim'})</p>
            <p className="text-xs text-[#1C1B29]/65 dark:text-white/65 mt-0.5">
              Ko&apos;zingizga qulay yorug&apos; yoki qorong&apos;i ko&apos;rinishni tanlang
            </p>
          </div>
          <ThemeToggle />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-[#FAF8F5] dark:bg-[#242136] border border-[#1C1B29]/8 dark:border-white/10">
          <div>
            <p className="text-sm font-bold">Maxfiylik siyosati</p>
            <p className="text-xs text-[#1C1B29]/65 dark:text-white/65 mt-0.5">
              Shaxsiy ma&apos;lumotlaringiz qanday saqlanishini ko&apos;ring
            </p>
          </div>
          <Link
            to="/maxfiylik"
            className="kasb-btn px-4 bg-white dark:bg-[#1B1928] border border-[#1C1B29]/12 dark:border-white/15 text-sm"
          >
            O&apos;qish
          </Link>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-rose-50/60 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-500/30">
          <div>
            <p className="text-sm font-bold text-rose-900 dark:text-rose-200">
              Hisobni o&apos;chirish
            </p>
            <p className="text-xs text-rose-800/80 dark:text-rose-300/80 mt-0.5">
              Barcha sinov natijalaringiz va profilingiz butunlay o&apos;chiriladi
            </p>
          </div>
          <button
            type="button"
            onClick={() => setConfirmDeleteOpen(true)}
            className="kasb-btn px-4 bg-rose-600 hover:bg-rose-700 text-white text-sm"
          >
            <Trash2 className="h-4 w-4" />
            Hisobni o&apos;chirish
          </button>
        </div>
      </div>

      {/* Hisobni o'chirish tasdiq oynasi */}
      {confirmDeleteOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#1C1B29]/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="kasb-card max-w-md w-full p-6 animate-fade-in-up">
            <div className="h-12 w-12 rounded-2xl bg-rose-100 dark:bg-rose-500/20 text-rose-600 dark:text-rose-400 flex items-center justify-center mb-4">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h3 className="font-display text-lg font-bold">
              Hisobingizni o&apos;chirishni tasdiqlaysizmi?
            </h3>
            <p className="text-sm text-[#1C1B29]/75 dark:text-white/75 mt-2">
              Bu amalni ortga qaytarib bo&apos;lmaydi. Saqlangan kasblar, sinov natijalari va
              profilingiz butunlay o&apos;chiriladi.
            </p>

            {deleteError && (
              <div className="mt-4 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-500/35 p-3 text-xs font-semibold text-rose-700 dark:text-rose-300">
                {deleteError}
              </div>
            )}

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                disabled={deleting}
                onClick={() => {
                  setConfirmDeleteOpen(false);
                  setDeleteError(null);
                }}
                className="kasb-btn flex-1 bg-[#FAF8F5] dark:bg-[#242136] border border-[#1C1B29]/14 dark:border-white/15"
              >
                Bekor qilish
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleDeleteAccount}
                className="kasb-btn flex-1 bg-rose-600 hover:bg-rose-700 text-white"
              >
                {deleting ? "O'chirilmoqda..." : "Ha, o'chirish"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
