import React from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  BookOpen,
  Flame,
  Globe,
  Home,
  Mic,
  Moon,
  Sparkles,
  Sun,
  User,
  Users,
  Zap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AppShell: React.FC = () => {
  const { profile, theme, toggleLang, toggleTheme, t } = useApp();

  const tabs = [
    { to: '/app', label: t('appHome'), icon: Home, end: true },
    { to: '/app/learn', label: t('appLearn'), icon: BookOpen, end: false },
    { to: '/app/practice', label: t('appPractice'), icon: Mic, end: false },
    { to: '/app/live', label: t('appLive'), icon: Users, end: false },
    { to: '/app/profile', label: t('appProfile'), icon: User, end: false },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 pb-20 md:pb-0">
      <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-2 font-extrabold text-base">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500 text-slate-950">
              <Sparkles className="h-4 w-4" />
            </span>
            <span className="hidden sm:inline">English Mastery AI</span>
          </Link>

          <nav className="hidden md:flex items-center gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <NavLink
                  key={tab.to}
                  to={tab.to}
                  end={tab.end}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
                      isActive
                        ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`
                  }
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-xl bg-amber-500/15 px-2.5 py-1 text-xs font-bold text-amber-600 dark:text-amber-300">
              <Flame className="h-3.5 w-3.5" />
              {profile.streak}
            </span>
            <span className="inline-flex items-center gap-1 rounded-xl bg-indigo-500/15 px-2.5 py-1 text-xs font-bold text-indigo-600 dark:text-indigo-300">
              <Zap className="h-3.5 w-3.5" />
              {profile.xp} XP
            </span>
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-800 px-2.5 py-1 text-xs font-semibold"
            >
              <Globe className="h-3.5 w-3.5 text-emerald-500" />
              {profile.lang.toUpperCase()}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="rounded-xl border border-slate-200 dark:border-slate-800 p-1.5"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
        <Outlet />
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 inset-x-0 z-40 grid grid-cols-5 border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md md:hidden">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.end}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center py-2.5 text-[11px] font-semibold ${
                  isActive ? 'text-emerald-500' : 'text-slate-500 dark:text-slate-400'
                }`
              }
            >
              <Icon className="h-5 w-5 mb-0.5" />
              {tab.label}
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
};
