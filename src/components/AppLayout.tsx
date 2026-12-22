import {
  BookOpen,
  ClipboardCheck,
  Compass,
  Home,
  LayoutGrid,
  LogOut,
  Shield,
  Sparkles,
  User,
} from 'lucide-react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';
import { useAuth } from '../context/AuthContext';

export function AppLayout() {
  const { profile, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/kirish');
  };

  const desktopNav = [
    { to: '/', label: 'Bosh sahifa', icon: Home, end: true },
    { to: '/kasblar', label: 'Kasblar', icon: LayoutGrid },
    { to: '/testlar', label: 'Testlar', icon: ClipboardCheck },
    { to: '/ai', label: 'AI maslahatchi', icon: Sparkles },
    { to: '/kurslar', label: 'Kurslar', icon: BookOpen },
    { to: '/profil', label: 'Mening sahifam', icon: User },
  ];

  const mobileNav = [
    { to: '/', label: 'Bosh sahifa', icon: Home, end: true },
    { to: '/kasblar', label: 'Kasblar', icon: Compass },
    { to: '/ai', label: 'AI', icon: Sparkles },
    { to: '/profil', label: 'Profil', icon: User },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#11101A] text-[#1C1B29] dark:text-[#F7F5FF] flex flex-col transition-colors">
      {/* Kompyuter va planshet uchun tepa menyu */}
      <header className="sticky top-0 z-30 bg-[#FAF8F5]/90 dark:bg-[#11101A]/90 backdrop-blur-md border-b border-[#1C1B29]/8 dark:border-white/10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-2 sm:gap-3">
          <NavLink to="/" className="shrink-0">
            <Logo size="sm" />
          </NavLink>

          <nav className="hidden md:flex items-center gap-1">
            {desktopNav.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `min-h-[42px] px-3.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 transition-colors ${
                      isActive
                        ? 'bg-[#6C4CF1] text-white shadow-sm'
                        : 'text-[#1C1B29]/75 dark:text-white/75 hover:bg-[#1C1B29]/5 dark:hover:bg-white/8 hover:text-[#1C1B29] dark:hover:text-white'
                    }`
                  }
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}

            {profile?.role === 'admin' && (
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  `min-h-[42px] px-3.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 transition-colors ${
                    isActive
                      ? 'bg-[#1C1B29] dark:bg-white text-white dark:text-[#1C1B29]'
                      : 'text-[#1C1B29]/75 dark:text-white/75 hover:bg-[#1C1B29]/5 dark:hover:bg-white/8'
                  }`
                }
              >
                <Shield className="h-4 w-4" />
                <span>Admin</span>
              </NavLink>
            )}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle compact />
            {profile && (
              <span className="hidden lg:inline-flex items-center px-3 py-1.5 rounded-full bg-white dark:bg-[#1B1928] border border-[#1C1B29]/10 dark:border-white/12 text-xs font-bold text-[#1C1B29] dark:text-[#F7F5FF]">
                {profile.first_name}
              </span>
            )}
            <button
              type="button"
              onClick={handleSignOut}
              className="min-h-[44px] px-3 rounded-xl text-sm font-semibold text-[#1C1B29]/75 dark:text-white/75 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/15 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Hisobdan chiqish"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Chiqish</span>
            </button>
          </div>
        </div>
      </header>

      {/* Asosiy kontent */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 pt-5 pb-28 md:pb-12">
        <Outlet />
      </main>

      {/* Telefon uchun pastki menyu (360px+) */}
      <nav
        aria-label="Mobil menyu"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-[#1B1928]/95 backdrop-blur-md border-t border-[#1C1B29]/10 dark:border-white/10 shadow-[0_-8px_24px_-12px_rgba(28,27,41,0.12)]"
      >
        <div className="grid grid-cols-4 px-2 py-1.5 gap-1">
          {mobileNav.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `min-h-[52px] rounded-2xl flex flex-col items-center justify-center gap-0.5 text-[11px] font-bold transition-colors ${
                    isActive
                      ? 'text-[#6C4CF1] dark:text-[#A594FF] bg-[#6C4CF1]/10 dark:bg-[#6C4CF1]/20'
                      : 'text-[#1C1B29]/65 dark:text-white/65 hover:text-[#1C1B29] dark:hover:text-white'
                  }`
                }
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
