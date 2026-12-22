import { useState, type FormEvent } from 'react';
import { CheckCircle2, Eye, EyeOff, HelpCircle, Lock, LogIn, Phone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AuthShell } from '../components/AuthShell';
import { useAuth } from '../context/AuthContext';
import { isValidUzPhone } from '../lib/phoneAuth';

export function LoginPage() {
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const [phoneDigits, setPhoneDigits] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handlePhoneChange = (value: string) => {
    setPhoneDigits(value.replace(/\D/g, '').slice(0, 9));
  };

  const phoneReady = phoneDigits.length === 9;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const fullPhone = `+998${phoneDigits}`;
    if (!isValidUzPhone(fullPhone)) {
      setError("Telefon raqami +998 va 9 ta raqamdan iborat bo'lishi kerak");
      return;
    }

    if (password.length < 8) {
      setError("Parol kamida 8 ta belgidan iborat bo'lishi kerak");
      return;
    }

    setSubmitting(true);
    const result = await signIn(fullPhone, password);
    setSubmitting(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    navigate('/');
  };

  return (
    <AuthShell
      activeTab="login"
      title="Xush kelibsiz!"
      subtitle="KasbTop hisobingizga telefon raqamingiz bilan kiring"
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="login-phone" className="text-sm font-bold">
              Telefon raqami
            </label>
            {phoneReady && (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                To&apos;liq raqam
              </span>
            )}
          </div>
          <div className="flex items-stretch">
            <div className="min-h-[48px] px-3.5 rounded-l-2xl border-[1.5px] border-r-0 border-[#1C1B29]/12 dark:border-white/15 bg-[#FAF8F5] dark:bg-[#242136] flex items-center gap-1.5 font-bold text-sm shrink-0">
              <Phone className="h-4 w-4 text-[#6C4CF1] dark:text-[#A594FF]" />
              <span>+998</span>
            </div>
            <input
              id="login-phone"
              type="tel"
              inputMode="numeric"
              required
              value={phoneDigits}
              onChange={(e) => handlePhoneChange(e.target.value)}
              placeholder="901234567"
              className="kasb-input w-full rounded-l-none rounded-r-2xl font-semibold tracking-wide"
            />
          </div>
        </div>

        <div>
          <label htmlFor="login-password" className="block text-sm font-bold mb-1.5">
            Parol
          </label>
          <div className="relative">
            <Lock className="h-4 w-4 text-[#1C1B29]/45 dark:text-white/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Parolingizni kiriting"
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
        </div>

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
          <LogIn className="h-5 w-5" />
          {submitting ? 'Kirilmoqda...' : 'Kirish'}
        </button>
      </form>

      <div className="mt-5 rounded-2xl bg-[#FAF8F5] dark:bg-[#242136] border border-[#1C1B29]/10 dark:border-white/10 p-3.5 text-xs text-[#1C1B29]/75 dark:text-white/75 flex items-start gap-2">
        <HelpCircle className="h-4 w-4 text-[#6C4CF1] dark:text-[#A594FF] shrink-0 mt-0.5" />
        <span>
          <strong>Parolni unutdingizmi?</strong> Platforma adminiga telefon raqamingizni aytsangiz,
          yangi parol tiklab beradi.
        </span>
      </div>
    </AuthShell>
  );
}
