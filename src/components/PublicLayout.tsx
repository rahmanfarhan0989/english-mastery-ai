import React, { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  BookOpen,
  ChevronDown,
  Flame,
  Globe,
  Home,
  Menu,
  Mic,
  Moon,
  Sparkles,
  Sun,
  Trophy,
  X,
  Zap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const LEARN_SUBMENU = [
  { to: '/my-learning', label: 'My Learning (Library & Word Bank)' },
  { to: '/#dashboard', label: 'Learning Dashboard' },
  { to: '/expert-roadmap', label: 'Expert Roadmap (Basic to C1)' },
  { to: '/basic-training', label: 'Step-by-Step Basic Training (5 Tracks)' },
  { to: '/learn', label: 'Course Roadmap (A0–C1)' },
  { to: '/stories', label: '40 Stories System (7 Sections)' },
  { to: '/read-listen', label: 'Read & Listen Library' },
  { to: '/courses', label: 'Full Syllabus Overview' },
];

const PRACTICE_SUBMENU = [
  { to: '/practice', label: 'AI Chat Coach & Debate Arena' },
  { to: '/skills', label: 'Career, Marketing & Sales' },
  { to: '/live', label: 'Live Speaking Rooms' },
  { to: '/free-test', label: 'Free 15-Min Level Test' },
];

const IELTS_SUBMENU = [
  { to: '/ielts/', label: 'IELTS Overview' },
  { to: '/ielts/listening/', label: 'Listening Guide' },
  { to: '/ielts/reading/', label: 'Reading Guide' },
  { to: '/ielts/writing/', label: 'Writing Hub' },
  { to: '/ielts/writing/task-1/', label: 'Writing Task 1' },
  { to: '/ielts/writing/task-2/', label: 'Writing Task 2' },
  { to: '/ielts/speaking/', label: 'Speaking Guide' },
  { to: '/ielts/test-information/', label: 'Test Info & Results' },
  { to: '/ielts-drills', label: 'Interactive IELTS Drills' },
  { to: '/ielts/faq/', label: 'IELTS FAQ (155+)' },
];

export const PublicLayout: React.FC = () => {
  const { profile, theme, toggleLang, toggleTheme } = useApp();
  const location = useLocation();
  const LEARNING_ROUTE_PREFIXES = [
    '/learn',
    '/lesson/',
    '/practice',
    '/read-listen',
    '/stories',
    '/basic-training',
    '/expert-roadmap',
    '/my-learning',
    '/ielts-drills',
    '/live',
    '/profile',
  ];
  const isLearningRoute = LEARNING_ROUTE_PREFIXES.some(
    (prefix) => location.pathname === prefix || location.pathname.startsWith(prefix.endsWith('/') ? prefix : `${prefix}/`),
  );

  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'learn' | 'practice' | 'ielts' | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<'learn' | 'practice' | 'ielts' | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 pb-16 md:pb-0">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-2 font-extrabold text-lg tracking-tight">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-emerald-500 text-white">
              <Sparkles className="h-5 w-5" />
            </span>
            <span>English Mastery AI</span>
          </Link>

          {/* Unified Desktop Nav (zero duplicates) */}
          <nav className="hidden lg:flex items-center gap-5 text-sm font-medium">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive
                  ? 'text-emerald-500 font-semibold'
                  : 'text-slate-600 dark:text-slate-300 hover:text-emerald-500 transition'
              }
            >
              Home
            </NavLink>

            {/* Learn Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('learn')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                aria-expanded={openMenu === 'learn'}
                onClick={() => setOpenMenu((m) => (m === 'learn' ? null : 'learn'))}
                className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-emerald-500 transition font-medium"
              >
                Learn <ChevronDown className="h-3.5 w-3.5" />
              </button>
              {openMenu === 'learn' && (
                <div className="absolute left-0 top-full pt-2 w-60 z-50">
                  <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2 shadow-xl">
                    {LEARN_SUBMENU.map((sub) => (
                      <NavLink
                        key={sub.to}
                        to={sub.to}
                        onClick={() => setOpenMenu(null)}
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

            {/* Practice Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('practice')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                aria-expanded={openMenu === 'practice'}
                onClick={() => setOpenMenu((m) => (m === 'practice' ? null : 'practice'))}
                className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-emerald-500 transition font-medium"
              >
                Practice <ChevronDown className="h-3.5 w-3.5" />
              </button>
              {openMenu === 'practice' && (
                <div className="absolute left-0 top-full pt-2 w-60 z-50">
                  <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2 shadow-xl">
                    {PRACTICE_SUBMENU.map((sub) => (
                      <NavLink
                        key={sub.to}
                        to={sub.to}
                        onClick={() => setOpenMenu(null)}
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

            {/* IELTS Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('ielts')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                aria-expanded={openMenu === 'ielts'}
                onClick={() => setOpenMenu((m) => (m === 'ielts' ? null : 'ielts'))}
                className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-emerald-500 transition font-medium"
              >
                IELTS <ChevronDown className="h-3.5 w-3.5" />
              </button>
              {openMenu === 'ielts' && (
                <div className="absolute left-0 top-full pt-2 w-56 z-50">
                  <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2 shadow-xl">
                    {IELTS_SUBMENU.map((sub) => (
                      <NavLink
                        key={sub.to}
                        to={sub.to}
                        onClick={() => setOpenMenu(null)}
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

            <NavLink
              to="/pricing"
              className={({ isActive }) =>
                isActive
                  ? 'text-emerald-500 font-semibold'
                  : 'text-slate-600 dark:text-slate-300 hover:text-emerald-500 transition'
              }
            >
              Pricing
            </NavLink>
            <NavLink
              to="/blog"
              className={({ isActive }) =>
                isActive
                  ? 'text-emerald-500 font-semibold'
                  : 'text-slate-600 dark:text-slate-300 hover:text-emerald-500 transition'
              }
            >
              Blog
            </NavLink>
          </nav>

          {/* Right Action Bar */}
          <div className="flex items-center gap-2">
            <Link
              to="/profile"
              title="Streak & Profile"
              className="hidden sm:inline-flex items-center gap-1 rounded-xl bg-amber-500/15 px-2.5 py-1.5 text-xs font-bold text-amber-600 dark:text-amber-300"
            >
              <Flame className="h-3.5 w-3.5" />
              {profile.streak}
            </Link>
            <Link
              to="/"
              title="XP & Dashboard"
              className="hidden sm:inline-flex items-center gap-1 rounded-xl bg-indigo-500/15 px-2.5 py-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-300"
            >
              <Zap className="h-3.5 w-3.5" />
              {profile.xp} XP
            </Link>
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 px-2.5 py-1.5 text-xs font-semibold hover:border-emerald-500"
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
              className="hidden sm:inline-flex rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400 transition"
            >
              Get Started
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
            {(
              [
                { id: 'learn', title: 'Learn (Dashboard, 40 Stories, Library)', items: LEARN_SUBMENU },
                { id: 'practice', title: 'Practice (AI Coach, Skills, Live)', items: PRACTICE_SUBMENU },
                { id: 'ielts', title: 'IELTS Hub & 155+ FAQ', items: IELTS_SUBMENU },
              ] as const
            ).map((group) => (
              <div key={group.id} className="rounded-xl border border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  aria-expanded={mobileAccordion === group.id}
                  onClick={() =>
                    setMobileAccordion((cur) => (cur === group.id ? null : group.id))
                  }
                  className="flex w-full items-center justify-between px-3 py-2.5 text-sm font-bold text-slate-900 dark:text-white"
                >
                  <span>{group.title}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileAccordion === group.id ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileAccordion === group.id && (
                  <div className="border-t border-slate-100 dark:border-slate-800 p-2 space-y-1">
                    {group.items.map((sub) => (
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
            ))}

            <div className="flex gap-2 pt-1">
              <Link
                to="/pricing"
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-xl border border-slate-200 dark:border-slate-800 py-2 text-center text-xs font-semibold"
              >
                Pricing
              </Link>
              <Link
                to="/blog"
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-xl border border-slate-200 dark:border-slate-800 py-2 text-center text-xs font-semibold"
              >
                Blog
              </Link>
            </div>

            <Link
              to="/get-started"
              onClick={() => setMobileOpen(false)}
              className="block rounded-xl bg-emerald-500 px-4 py-2.5 text-center text-sm font-bold text-slate-950"
            >
              60-Second Personalized Setup →
            </Link>
          </div>
        )}
      </header>

      <main className={isLearningRoute ? 'mx-auto w-full max-w-6xl flex-1 px-4 py-6' : 'flex-1'}>
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 py-10">
        <div className="mx-auto max-w-6xl px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-400">
          <p>© 2026 English Mastery AI · Practice material created for learning.</p>
          <div className="flex flex-wrap gap-5">
            <Link to="/my-learning" className="hover:text-emerald-500">My Learning</Link>
            <Link to="/stories" className="hover:text-emerald-500">40 Stories</Link>
            <Link to="/practice" className="hover:text-emerald-500">AI Practice</Link>
            <Link to="/ielts/" className="hover:text-emerald-500">IELTS</Link>
            <Link to="/ielts/faq/" className="hover:text-emerald-500">IELTS FAQ</Link>
            <Link to="/free-test" className="hover:text-emerald-500">Free Level Test</Link>
          </div>
        </div>
      </footer>

      {/* Unified Mobile Bottom Bar */}
      <nav className="fixed bottom-0 inset-x-0 z-40 grid grid-cols-5 border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md md:hidden">
        {[
          { to: '/', label: 'Home', icon: Home, end: true },
          { to: '/my-learning', label: 'My Learning', icon: BookOpen, end: false },
          { to: '/expert-roadmap', label: 'Roadmap', icon: Trophy, end: false },
          { to: '/practice', label: 'Practice', icon: Mic, end: false },
          { to: '/ielts/', label: 'IELTS', icon: Sparkles, end: false },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.end}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center py-2 text-[11px] font-semibold ${
                  isActive ? 'text-emerald-500' : 'text-slate-500 dark:text-slate-400'
                }`
              }
            >
              <Icon className="h-4 w-4 mb-0.5" />
              {tab.label}
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
};
