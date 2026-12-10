import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, ChevronDown, ChevronRight } from 'lucide-react';
import { SeoHead } from '../../../components/SeoHead';
import { IELTS_FAQS } from '../../../data/ieltsFaq';
import { IELTS_SKILL_PAGES, type IeltsPageKey } from '../../../data/ieltsSkillPages';

const ALL_SKILL_LINKS: Array<{ key: IeltsPageKey; label: string; to: string }> = [
  { key: 'overview', label: 'IELTS Overview', to: '/ielts/' },
  { key: 'listening', label: 'IELTS Listening Guide', to: '/ielts/listening/' },
  { key: 'reading', label: 'IELTS Reading Guide', to: '/ielts/reading/' },
  { key: 'writing', label: 'IELTS Writing Hub', to: '/ielts/writing/' },
  { key: 'task-1', label: 'Writing Task 1 Guide', to: '/ielts/writing/task-1/' },
  { key: 'task-2', label: 'Writing Task 2 Guide', to: '/ielts/writing/task-2/' },
  { key: 'speaking', label: 'IELTS Speaking Guide', to: '/ielts/speaking/' },
  { key: 'test-info', label: 'Test Info & Results', to: '/ielts/test-information/' },
];

export const IeltsSkillTemplatePage: React.FC<{ pageKey: IeltsPageKey }> = ({ pageKey }) => {
  const page = IELTS_SKILL_PAGES[pageKey];
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  const pageFaqs = IELTS_FAQS.filter((f) => page.faqCategories.includes(f.category)).slice(0, 8);

  const breadcrumbs = [
    { name: 'Home', item: 'https://englishmastery.ai/' },
    ...(page.key !== 'overview'
      ? [{ name: 'IELTS', item: 'https://englishmastery.ai/ielts/' }]
      : []),
    ...(page.parentBreadcrumb
      ? [
          {
            name: page.parentBreadcrumb.label,
            item: `https://englishmastery.ai${page.parentBreadcrumb.to}`,
          },
        ]
      : []),
    { name: page.breadcrumbLabel, item: `https://englishmastery.ai${page.slug}` },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((b, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: b.name,
          item: b.item,
        })),
      },
      {
        '@type': 'Article',
        headline: page.h1,
        description: page.metaDescription,
        dateModified: '2026-12-08',
        author: { '@type': 'Organization', name: 'English Mastery AI' },
      },
    ],
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 space-y-8 pb-24">
      <SeoHead title={page.titleTag} description={page.metaDescription} jsonLd={jsonLd} />

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
        <Link to="/" className="hover:text-emerald-600">Home</Link>
        {page.key !== 'overview' && (
          <>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to="/ielts/" className="hover:text-emerald-600">IELTS</Link>
          </>
        )}
        {page.parentBreadcrumb && (
          <>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to={page.parentBreadcrumb.to} className="hover:text-emerald-600">
              {page.parentBreadcrumb.label}
            </Link>
          </>
        )}
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-slate-900 dark:text-white">{page.breadcrumbLabel}</span>
      </nav>

      {/* Hero H1 + Answer-first Intro */}
      <header className="space-y-4">
        <span className="inline-block rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-600">
          Updated for 2026 • Practice Material Created for Learning (Not Official IELTS)
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {page.h1}
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">{page.intro}</p>

        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            to={page.practiceTo}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-400"
          >
            {page.practiceLabel}
          </Link>
          <Link
            to="/ielts/faq/"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-5 py-3 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            See all 150+ IELTS FAQs
          </Link>
        </div>
      </header>

      {/* Table of Contents */}
      <nav
        aria-label="Table of Contents"
        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4"
      >
        <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
          On this page
        </div>
        <div className="flex flex-wrap gap-3 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
          <a href="#format" className="hover:underline">Test Format</a>
          <a href="#scoring" className="hover:underline">Scoring</a>
          <a href="#rules" className="hover:underline">Official Rules</a>
          <a href="#types" className="hover:underline">Question Types</a>
          <a href="#tips" className="hover:underline">Improvement Tips</a>
          <a href="#mistakes" className="hover:underline">Common Mistakes</a>
          <a href="#faqs" className="hover:underline">Quick FAQs</a>
        </div>
      </nav>

      {/* Format */}
      <section id="format" className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Test Format &amp; Timing</h2>
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {page.formatRows.map((row) => (
            <div key={row.item} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <span className="font-bold text-sm text-slate-900 dark:text-white">{row.item}</span>
              <span className="text-sm text-slate-600 dark:text-slate-300">{row.detail}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Scoring & Rules */}
      <div className="grid gap-6 md:grid-cols-2">
        <section id="scoring" className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">How Scoring Works</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {page.scoringSummary}
          </p>
        </section>

        <section id="rules" className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Key Exam Rules</h2>
          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
            {page.rules.map((r) => (
              <li key={r} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Question Types, Tips, Common Mistakes */}
      <section id="types" className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Question Types Covered</h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {page.questionTypes.map((qt) => (
            <div key={qt} className="rounded-xl bg-slate-50 dark:bg-slate-950/60 px-4 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-200">
              {qt}
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section id="tips" className="rounded-3xl border border-emerald-500/30 bg-emerald-500/5 p-6 space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Band 7–8 Improvement Tips</h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700 dark:text-slate-300">
            {page.tips.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </section>

        <section id="mistakes" className="rounded-3xl border border-rose-500/30 bg-rose-500/5 p-6 space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Common Mistakes to Avoid</h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700 dark:text-slate-300">
            {page.commonMistakes.map((m) => <li key={m}>{m}</li>)}
          </ul>
        </section>
      </div>

      {/* Quick FAQs */}
      <section id="faqs" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Top {page.breadcrumbLabel} FAQs
          </h2>
          <Link to="/ielts/faq/" className="inline-flex items-center gap-1 text-sm font-bold text-emerald-600 hover:underline">
            See all IELTS FAQs <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="space-y-2.5">
          {pageFaqs.map((faq) => {
            const isOpen = openFaq === faq.id;
            return (
              <div key={faq.id} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                  className="flex w-full items-center justify-between gap-4 p-4 text-left font-bold text-sm text-slate-900 dark:text-white"
                >
                  <span>{faq.question}</span>
                  <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="border-t border-slate-100 dark:border-slate-800 px-4 py-3 text-sm text-slate-600 dark:text-slate-300">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Internal Cross-Links */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
          <BookOpen className="h-4 w-4 text-emerald-600" />
          Explore Other IELTS Modules
        </div>
        <div className="flex flex-wrap gap-2">
          {ALL_SKILL_LINKS.filter((l) => l.key !== page.key).map((l) => (
            <Link
              key={l.key}
              to={l.to}
              className="rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-emerald-500"
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/ielts/faq/"
            className="rounded-xl bg-indigo-500/15 px-3 py-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-300"
          >
            Master IELTS FAQ Hub (155 Q&amp;As)
          </Link>
        </div>
      </section>
    </div>
  );
};
