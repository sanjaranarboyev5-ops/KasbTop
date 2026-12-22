import { useState, type FormEvent } from 'react';
import { CheckCircle2, Eye, EyeOff, Info, Lock, Phone, User, UserPlus } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthShell } from '../components/AuthShell';
import { useAuth } from '../context/AuthContext';
import { isValidUzPhone } from '../lib/phoneAuth';

export function RegisterPage() {
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phoneDigits, setPhoneDigits] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [parentConsent, setParentConsent] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handlePhoneChange = (value: string) => {
    setPhoneDigits(value.replace(/\D/g, '').slice(0, 9));
  };

  const phoneReady = phoneDigits.length === 9;
  const passwordReady = password.length >= 8;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (firstName.trim().length < 2) {
      setError('Ismingizni kiriting (kamida 2 ta harf)');
      return;
    }

    if (lastName.trim().length < 2) {
      setError('Familiyangizni kiriting (kamida 2 ta harf)');
      return;
    }

    const fullPhone = `+998${phoneDigits}`;
    if (!isValidUzPhone(fullPhone)) {
      setError("Telefon raqami +998 va 9 ta raqamdan iborat bo'lishi kerak");
      return;
    }

    if (password.length < 8) {
      setError("Parol kamida 8 ta belgidan iborat bo'lishi kerak");
      return;
    }

    if (!parentConsent) {
      setError("Davom etish uchun 'Ota-onam ruxsat bergan' belgisini qo'ying");
      return;
    }

    setSubmitting(true);
    const result = await signUp({
      firstName,
      lastName,
      phone: fullPhone,
      password,
      parentConsent,
    });
    setSubmitting(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    navigate('/');
  };

  return (
    <AuthShell
      activeTab="register"
      title="Ro'yxatdan o'tish"
      subtitle="Kasblarni bepul sinab ko'rish uchun 1 daqiqada hisob yarating"
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="min-w-0">
            <label htmlFor="firstName" className="block text-sm font-bold mb-1.5">
              Ism
            </label>
            <div className="relative">
              <User className="h-4 w-4 text-[#1C1B29]/45 dark:text-white/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="firstName"
                type="text"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Aziz"
                className="kasb-input w-full pl-10 pr-4"
              />
            </div>
          </div>

          <div className="min-w-0">
            <label htmlFor="lastName" className="block text-sm font-bold mb-1.5">
              Familiya
            </label>
            <div className="relative">
              <User className="h-4 w-4 text-[#1C1B29]/45 dark:text-white/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="lastName"
                type="text"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Karimov"
                className="kasb-input w-full pl-10 pr-4"
              />
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="phone" className="text-sm font-bold">
              Telefon raqami
            </label>
            <span
              className={`text-[11px] font-bold inline-flex items-center gap-1 ${
                phoneReady
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-[#1C1B29]/50 dark:text-white/50'
              }`}
            >
              {phoneReady && <CheckCircle2 className="h-3.5 w-3.5" />}
              {phoneDigits.length} / 9 raqam
            </span>
          </div>
          <div className="flex items-stretch">
            <div className="min-h-[48px] px-3.5 rounded-l-2xl border-[1.5px] border-r-0 border-[#1C1B29]/12 dark:border-white/15 bg-[#FAF8F5] dark:bg-[#242136] flex items-center gap-1.5 font-bold text-sm shrink-0">
              <Phone className="h-4 w-4 text-[#6C4CF1] dark:text-[#A594FF]" />
              <span>+998</span>
            </div>
            <input
              id="phone"
              type="tel"
              inputMode="numeric"
              required
              value={phoneDigits}
              onChange={(e) => handlePhoneChange(e.target.value)}
              placeholder="901234567"
              className="kasb-input w-full rounded-l-none rounded-r-2xl font-semibold tracking-wide"
            />
          </div>
          <p className="text-xs text-[#1C1B29]/55 dark:text-white/55 mt-1">
            SMS kod kelmaydi — raqam faqat kirish uchun ishlaydi.
          </p>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="password" className="text-sm font-bold">
              Parol
            </label>
            <span
              className={`text-[11px] font-bold inline-flex items-center gap-1 ${
                passwordReady
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-[#1C1B29]/50 dark:text-white/50'
              }`}
            >
              {passwordReady && <CheckCircle2 className="h-3.5 w-3.5" />}
              Kamida 8 belgi
            </span>
          </div>
          <div className="relative">
            <Lock className="h-4 w-4 text-[#1C1B29]/45 dark:text-white/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Kamida 8 ta belgi"
              className="kasb-input w-full pl-11 pr-12"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 h-10 w-10 rounded-xl flex items-center justify-center text-[#1C1B29]/60 dark:text-white/60 hover:bg-[#1C1B29]/5 dark:hover:bg-white/10 cursor-pointer"
              aria-label={showPassword ? "Parolni yashirish" : "Parolni ko'rsatish"}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {/* Parol uzunligi indikatori */}
          <div className="h-1.5 rounded-full bg-[#1C1B29]/10 dark:bg-white/10 overflow-hidden mt-2">
            <div
              className={`h-full transition-all duration-300 ${
                passwordReady ? 'bg-emerald-500' : 'bg-[#6C4CF1]'
              }`}
              style={{ width: `${Math.min(100, (password.length / 8) * 100)}%` }}
            />
          </div>
        </div>

        {/* Ma'lumot nima uchun olinishi */}
        <div className="rounded-2xl bg-[#6C4CF1]/6 dark:bg-[#6C4CF1]/15 border border-[#6C4CF1]/18 dark:border-[#8E75FF]/30 p-3.5 text-xs text-[#1C1B29]/80 dark:text-white/80 leading-relaxed">
          <p className="font-bold text-[#1C1B29] dark:text-[#F7F5FF] flex items-center gap-1.5 mb-1">
            <Info className="h-4 w-4 text-[#6C4CF1] dark:text-[#A594FF] shrink-0" />
            Bu ma&apos;lumotlar nima uchun olinadi?
          </p>
          <p>
            Ismingiz sizga murojaat qilish uchun, telefon raqamingiz esa hisobingizga kirish va
            natijalarni saqlash uchun kerak. Telefon va familiyangiz hech kimga ko&apos;rsatilmaydi
            va AI ga yuborilmaydi.{' '}
            <Link to="/maxfiylik" className="font-bold text-[#6C4CF1] dark:text-[#A594FF] underline">
              Batafsil
            </Link>
          </p>
        </div>

        {/* Ota-ona ruxsati */}
        <label
          className={`flex items-start gap-3 p-3.5 rounded-2xl border cursor-pointer transition-all ${
            parentConsent
              ? 'border-[#6C4CF1] bg-[#6C4CF1]/6 dark:bg-[#6C4CF1]/20'
              : 'border-[#1C1B29]/12 dark:border-white/12 bg-white dark:bg-[#242136] hover:border-[#6C4CF1]/40'
          }`}
        >
          <input
            type="checkbox"
            checked={parentConsent}
            onChange={(e) => setParentConsent(e.target.checked)}
            className="mt-0.5 h-5 w-5 rounded accent-[#6C4CF1] shrink-0 cursor-pointer"
          />
          <span className="text-sm font-semibold leading-snug">
            Ota-onam yoki qonuniy vakilim KasbTop platformasidan foydalanishimga ruxsat bergan
          </span>
        </label>

        {error && (
          <div
            role="alert"
            className="rounded-2xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-500/35 px-4 py-3 text-sm font-semibold text-rose-700 dark:text-rose-300"
          >
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="kasb-btn w-full bg-[#6C4CF1] hover:bg-[#5939DF] text-white shadow-[0_12px_28px_-8px_rgba(108,76,241,0.68)]"
        >
          <UserPlus className="h-5 w-5" />
          {submitting ? "Hisob yaratilmoqda..." : "Ro'yxatdan o'tish"}
        </button>
      </form>
    </AuthShell>
  );
}
