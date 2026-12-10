import React from 'react';
import { Link } from 'react-router-dom';
import { SeoHead } from '../../components/SeoHead';

const SKILL_COURSES = [
  { title: 'Job Ready', modules: 'CV, Cover Letter, Mock Interview' },
  { title: 'Freelancing', modules: 'Profile Setup, Proposals, Client Communication' },
  { title: 'Digital Marketing', modules: 'SEO, Social Media, Content Strategy' },
  { title: 'Computer Skills', modules: 'MS Word, Excel, Professional Email' },
  { title: 'Soft Skills', modules: 'Presentation, Time Management' },
  { title: 'AI Tools', modules: 'Prompt Writing, Daily Productivity' },
];

export const SkillsPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 space-y-8">
      <SeoHead
        title="Job & Freelancing Skills — English Mastery AI"
        description="Self-paced career courses with real projects and certificates: Job Ready, Freelancing, Digital Marketing, Computer, Soft Skills, AI Tools."
      />
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          Career &amp; Freelancing Skill Tracks
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Self-paced modules ending with a real portfolio project and verifiable certificate.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_COURSES.map((c) => (
          <div
            key={c.title}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5"
          >
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">{c.title}</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{c.modules}</p>
            <span className="mt-4 inline-block rounded-lg bg-rose-500/15 px-2.5 py-1 text-xs font-semibold text-rose-500">
              Project + Certificate
            </span>
          </div>
        ))}
      </div>
      <div>
        <Link
          to="/skills#career-hub"
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-400"
        >
          Open Interactive Marketing &amp; Career Hub →
        </Link>
      </div>
    </div>
  );
};
