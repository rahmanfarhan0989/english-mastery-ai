import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronDown, ChevronRight, Copy, Search } from 'lucide-react';
import { SeoHead } from '../../../components/SeoHead';
import {
  IELTS_FAQ_CATEGORIES,
  IELTS_FAQS,
  type IeltsFaqCategory,
} from '../../../data/ieltsFaq';

export const IeltsMasterFaqPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | IeltsFaqCategory>('All');
  const [query, setQuery] = useState('');
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return IELTS_FAQS.filter((item) => {
      const catMatch = selectedCategory === 'All' || item.category === selectedCategory;
      const textMatch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [selectedCategory, query]);

  const expandAll = () => {
    const next: Record<string, boolean> = {};
    filteredFaqs.forEach((f) => {
      next[f.id] = true;
    });
    setOpenIds(next);
  };

  const collapseAll = () => {
    setOpenIds({});
  };

  const copyAnchor = (id: string) => {
    const url = `${window.location.origin}/ielts/faq/#${id}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1500);
  };

  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://englishmastery.ai/' },
            { '@type': 'ListItem', position: 2, name: 'IELTS', item: 'https://englishmastery.ai/ielts/' },
            { '@type': 'ListItem', position: 3, name: 'IELTS FAQ', item: 'https://englishmastery.ai/ielts/faq/' },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: IELTS_FAQS.slice(0, 60).map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
          })),
        },
      ],
    }),
    []
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 space-y-6 pb-24">
      <SeoHead
        title="IELTS FAQ 2026: 150+ Questions & Answers | English Mastery AI"
        description="Search 155+ verified answers on IELTS Listening, Reading, Writing Task 1 & 2, Speaking, scoring, and 2026 exam rules."
        jsonLd={jsonLd}
      />

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500">
        <Link to="/" className="hover:text-emerald-500">Home</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link to="/ielts/" className="hover:text-emerald-500">IELTS</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-slate-900 dark:text-white">Master FAQ</span>
      </nav>

      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
          <span className="rounded-full bg-emerald-500/15 px-3 py-1 font-bold text-emerald-500">
            {IELTS_FAQS.length} Verified Questions
          </span>
          <span>Last updated: December 8, 2026 • Reviewed by IELTS Curriculum Team</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          IELTS FAQ 2026: 150+ Questions &amp; Answers on Listening, Reading, Writing, Speaking
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Practice material created for learning (not official IELTS content). Filter by module or search any rule, word-limit, or scoring question below.
        </p>
      </header>

      {/* Search & Controls */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search any question (e.g., pencil, transfer time, TRUE/FALSE, cue card)..."
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 pl-10 pr-4 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
            />
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={expandAll}
              className="rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              Expand All
            </button>
            <button
              type="button"
              onClick={collapseAll}
              className="rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              Collapse All
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {(['All', ...IELTS_FAQ_CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                selectedCategory === cat
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs font-semibold text-slate-500">
        Showing {filteredFaqs.length} of {IELTS_FAQS.length} questions
      </p>

      {/* Accordion List (answers rendered in DOM for SEO & instant toggle) */}
      <div className="space-y-2.5">
        {filteredFaqs.map((faq) => {
          const isOpen = !!openIds[faq.id];
          return (
            <article
              key={faq.id}
              id={faq.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
            >
              <div className="flex items-center justify-between gap-2 p-4">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIds((p) => ({ ...p, [faq.id]: !p[faq.id] }))}
                  className="flex flex-1 items-center justify-between gap-3 text-left"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase text-indigo-500">
                      {faq.category}
                    </span>
                    <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                      {faq.question}
                    </h2>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <button
                  type="button"
                  onClick={() => copyAnchor(faq.id)}
                  aria-label="Copy question link"
                  className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-emerald-500"
                >
                  {copiedId === faq.id ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
              <div
                className={`border-t border-slate-100 dark:border-slate-800 px-4 py-3 text-sm text-slate-600 dark:text-slate-300 ${
                  isOpen ? 'block' : 'hidden'
                }`}
              >
                {faq.answer}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
