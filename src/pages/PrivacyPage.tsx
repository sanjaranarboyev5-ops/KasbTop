import { ArrowLeft, Lock, ShieldCheck, Trash2, UserCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Logo } from '../components/Logo';
import { ThemeToggle } from '../components/ThemeToggle';

export function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#11101A] px-4 py-8 transition-colors">
      <div className="max-w-2xl mx-auto animate-fade-in-up">
        <div className="flex items-center justify-between gap-3 mb-6">
          <Logo size="sm" />
          <div className="flex items-center gap-2">
            <ThemeToggle compact />
            <Link
              to="/royxatdan-otish"
              className="kasb-btn px-4 bg-white dark:bg-[#1B1928] border border-[#1C1B29]/12 dark:border-white/15 text-sm text-[#1C1B29] dark:text-[#F7F5FF] hover:border-[#6C4CF1]/40"
            >
              <ArrowLeft className="h-4 w-4" />
              Orqaga
            </Link>
          </div>
        </div>

        <div className="kasb-card p-6 sm:p-8 space-y-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6C4CF1]/10 dark:bg-[#6C4CF1]/20 text-[#6C4CF1] dark:text-[#A594FF] text-xs font-bold mb-3">
              <ShieldCheck className="h-4 w-4" />
              Maxfiylik siyosati
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1C1B29] dark:text-[#F7F5FF]">
              Ma&apos;lumotlaringiz qanday himoyalanadi?
            </h1>
            <p className="text-sm text-[#1C1B29]/75 dark:text-white/75 mt-2 leading-relaxed">
              KasbTop 13–18 yoshli o&apos;quvchilar uchun yaratilgan. Shaxsiy ma&apos;lumotlaringizni
              asrash biz uchun eng birinchi o&apos;rinda turadi.
            </p>
          </div>

          <div className="grid gap-4">
            <div className="rounded-2xl bg-[#FAF8F5] dark:bg-[#242136] p-4 border border-[#1C1B29]/8 dark:border-white/10">
              <h2 className="font-display text-base font-bold flex items-center gap-2">
                <UserCheck className="h-5 w-5 text-[#6C4CF1] dark:text-[#A594FF]" />
                1. Qaysi ma&apos;lumotlar olinadi va nima uchun?
              </h2>
              <ul className="mt-2 text-sm text-[#1C1B29]/80 dark:text-white/80 space-y-1.5 list-disc pl-5">
                <li>
                  <strong>Ism va familiya:</strong> sizga samimiy murojaat qilish va profilingizni
                  ko&apos;rsatish uchun.
                </li>
                <li>
                  <strong>Telefon raqami:</strong> platformaga kirish (login) va sinov
                  natijalaringizni yo&apos;qotmaslik uchun.
                </li>
                <li>
                  <strong>Ota-ona ruxsati:</strong> voyaga yetmagan foydalanuvchilar xavfsizligi
                  uchun tasdiq sifatida saqlanadi.
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-[#FAF8F5] dark:bg-[#242136] p-4 border border-[#1C1B29]/8 dark:border-white/10">
              <h2 className="font-display text-base font-bold flex items-center gap-2">
                <Lock className="h-5 w-5 text-[#6C4CF1] dark:text-[#A594FF]" />
                2. Maxfiylik kafolatlari
              </h2>
              <ul className="mt-2 text-sm text-[#1C1B29]/80 dark:text-white/80 space-y-1.5 list-disc pl-5">
                <li>
                  <strong>Boshqa o&apos;quvchilar ko&apos;rmaydi:</strong> Row Level Security (RLS)
                  orqali har bir o&apos;quvchi faqat o&apos;z natijalarini ko&apos;ra oladi.
                </li>
                <li>
                  <strong>Ulashish kartasi xavfsiz:</strong> natijangizni do&apos;stlaringizga
                  ulashganda familiyangiz va telefon raqamingiz yashiriladi.
                </li>
                <li>
                  <strong>AI maslahatchi:</strong> sun&apos;iy intellektga hech qachon telefon
                  raqamingiz yoki familiyangiz yuborilmaydi.
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-[#FAF8F5] dark:bg-[#242136] p-4 border border-[#1C1B29]/8 dark:border-white/10">
              <h2 className="font-display text-base font-bold flex items-center gap-2">
                <Trash2 className="h-5 w-5 text-rose-600 dark:text-rose-400" />
                3. Hisobni o&apos;chirish huquqi
              </h2>
              <p className="mt-2 text-sm text-[#1C1B29]/80 dark:text-white/80 leading-relaxed">
                Istalgan vaqtda <strong>Mening sahifam</strong> bo&apos;limidan hisobingizni
                butunlay o&apos;chirib yuborishingiz mumkin. Bunda barcha shaxsiy ma&apos;lumotlar
                va natijalaringiz bazadan o&apos;chiriladi.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
