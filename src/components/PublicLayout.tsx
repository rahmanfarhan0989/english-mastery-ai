import React, { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { ChevronDown, Globe, Menu, Moon, Sparkles, Sun, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

const IELTS_SUBMENU = [
  { to: '/ielts/', label: 'IELTS Overview' },
  { to: '/ielts/listening/', label: 'Listening' },
  { to: '/ielts/reading/', label: 'Reading' },
  { to: '/ielts/writing/', label: 'Writing Hub' },
  { to: '/ielts/writing/task-1/', label: 'Writing Task 1' },
  { to: '/ielts/writing/task-2/', label: 'Writing Task 2' },
  { to: '/ielts/speaking/', label: 'Speaking' },
  { to: '/ielts/test-information/', label: 'Test Info & Results' },
  { to: '/ielts/faq/', label: 'IELTS FAQ (155+)' },
];

export const PublicLayout: React.FC = () => {
  const { profile, theme, toggleLang, toggleTheme, t } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileIeltsOpen, setMobileIeltsOpen] = useState(false);
  const [desktopIeltsOpen, setDesktopIeltsOpen] = useState(false);

  const navItems = [
    { to: '/', label: t('navHome') },
    { to: '/courses', label: t('navCourses') },
    { to: '/skills', label: t('navSkills') },
    { to: '/pricing', label: t('navPricing') },
    { to: '/blog', label: t('navBlog') },
    { to: '/free-test', label: t('navFreeTest') },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
          <Link to="/" className="flex items-center gap-2 font-extrabold text-lg tracking-tight">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-emerald-500 text-white">
              <Sparkles className="h-5 w-5" />
            </span>
            <span>English Mastery AI</span>
          </Link>

          {/* Desktop Nav (zero duplicates; IELTS grouped in dropdown) */}
          <nav className="hidden lg:flex items-center gap-5 text-sm font-medium">
            {navItems.slice(0, 2).map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  isActive
                    ? 'text-emerald-500 font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-emerald-500 transition'
                }
              >
                {item.label}
              </NavLink>
            ))}

            {/* IELTS Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setDesktopIeltsOpen(true)}
              onMouseLeave={() => setDesktopIeltsOpen(false)}
            >
              <button
                type="button"
                aria-expanded={desktopIeltsOpen}
                onClick={() => setDesktopIeltsOpen((v) => !v)}
                className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-emerald-500 transition font-medium"
              >
                IELTS <ChevronDown className="h-3.5 w-3.5" />
              </button>
              {desktopIeltsOpen && (
                <div className="absolute left-0 top-full pt-2 w-56 z-50">
                  <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2 shadow-xl">
                    {IELTS_SUBMENU.map((sub) => (
                      <NavLink
                        key={sub.to}
                        to={sub.to}
                        onClick={() => setDesktopIeltsOpen(false)}
                        className={({ isActive }) =>
                          `block rounded-xl px-3 py-2 text-xs font-semibold transition ${
                            isActive
                              ? 'bg-emerald-500/15 text-emerald-500'
                              : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                          }`
                        }
                      >
                        {sub.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {navItems.slice(2).map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  isActive
                    ? 'text-emerald-500 font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-emerald-500 transition'
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 px-3 py-1.5 text-xs font-semibold hover:border-emerald-500"
            >
              <Globe className="h-3.5 w-3.5 text-emerald-500" />
              {profile.lang.toUpperCase()}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="rounded-xl border border-slate-200 dark:border-slate-800 p-2 hover:border-emerald-500"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <Link
              to="/get-started"
              className="hidden sm:inline-flex rounded-xl border border-indigo-500/40 bg-indigo-500/10 px-3.5 py-2 text-xs font-bold text-indigo-600 dark:text-indigo-300 hover:bg-indigo-500/20 transition"
            >
              Get Started
            </Link>
            <Link
              to="/app"
              className="rounded-xl bg-emerald-500 px-3.5 py-2 text-xs sm:text-sm font-bold text-slate-950 hover:bg-emerald-400 transition"
            >
              {t('openApp')}
            </Link>
            <button
              type="button"
              aria-label="Toggle mobile menu"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden rounded-xl border border-slate-200 dark:border-slate-800 p-2"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Collapsible Accordion Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block rounded-xl px-3 py-2.5 text-sm font-semibold ${
                    isActive
                      ? 'bg-emerald-500/15 text-emerald-500'
                      : 'text-slate-700 dark:text-slate-200'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            {/* Mobile IELTS Accordion */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800">
              <button
                type="button"
                aria-expanded={mobileIeltsOpen}
                onClick={() => setMobileIeltsOpen((v) => !v)}
                className="flex w-full items-center justify-between px-3 py-2.5 text-sm font-bold text-slate-900 dark:text-white"
              >
                <span>IELTS Hub &amp; FAQ</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${mobileIeltsOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {mobileIeltsOpen && (
                <div className="border-t border-slate-100 dark:border-slate-800 p-2 space-y-1">
                  {IELTS_SUBMENU.map((sub) => (
                    <NavLink
                      key={sub.to}
                      to={sub.to}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-lg px-3 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      {sub.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/get-started"
              onClick={() => setMobileOpen(false)}
              className="block rounded-xl bg-indigo-600 px-4 py-2.5 text-center text-sm font-bold text-white"
            >
              60-Second Personalized Setup →
            </Link>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 py-10">
        <div className="mx-auto max-w-6xl px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-400">
          <p>© 2026 English Mastery AI · Practice material created for learning.</p>
          <div className="flex flex-wrap gap-5">
            <Link to="/courses" className="hover:text-emerald-500">Courses</Link>
            <Link to="/ielts/" className="hover:text-emerald-500">IELTS</Link>
            <Link to="/ielts/faq/" className="hover:text-emerald-500">IELTS FAQ</Link>
            <Link to="/get-started" className="hover:text-emerald-500">Get Started</Link>
            <Link to="/free-test" className="hover:text-emerald-500">Free Level Test</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
