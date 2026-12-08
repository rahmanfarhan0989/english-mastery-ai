import React from 'react';
import { Link } from 'react-router-dom';
import { SeoHead } from '../../components/SeoHead';
import { useApp } from '../../context/AppContext';

export const BlogPage: React.FC = () => {
  const { profile } = useApp();
  const bn = profile.lang === 'bn';

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 space-y-8">
      <SeoHead
        title={
          bn
            ? 'Tense Shekhar Sohoj Niyom — English Grammar Blog | English Mastery AI'
            : 'Simple Guide to English Tenses — Grammar Blog | English Mastery AI'
        }
        description={
          bn
            ? 'বাংলায় Tense শেখার সবচেয়ে সহজ নিয়ম ও বাস্তব উদাহরণ।'
            : 'The easiest way to understand and use English tenses with real-life examples.'
        }
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: bn
            ? 'Tense শেখার সহজ নিয়ম (Present, Past, Future)'
            : 'Simple Guide to English Tenses (Present, Past, Future)',
          author: { '@type': 'Organization', name: 'English Mastery AI' },
        }}
      />
      <article className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 space-y-5">
        <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-500">
          Grammar Guide • Tenses Made Easy
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          {bn
            ? 'Tense শেখার সহজ নিয়ম (বাংলায় সম্পূর্ণ গাইড)'
            : 'Simple Guide to English Tenses (Complete Overview)'}
        </h1>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
          {bn ? (
            <>
              ইংরেজিতে কথা বলা বা লেখার জন্য Tense মুখস্থ না করে{' '}
              <strong>কখন কোনটি ব্যবহার হয়</strong> তা বোঝা সবচেয়ে জরুরি:
            </>
          ) : (
            <>
              Instead of memorizing dry grammar tables, the fastest way to speak and write
              naturally is understanding <strong>when to use each tense</strong>:
            </>
          )}
        </p>
        <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
          <p>
            <strong>1. Present Simple:</strong>{' '}
            {bn
              ? 'প্রতিদিনের অভ্যাস ও চিরন্তন সত্য। যেমন: '
              : 'Daily habits, routines, and general truths. Example: '}
            <em>I read the newspaper every morning.</em>
          </p>
          <p>
            <strong>2. Present Continuous:</strong>{' '}
            {bn
              ? 'ঠিক এই মুহূর্তে যা চলছে। যেমন: '
              : 'Actions happening right now or temporary projects. Example: '}
            <em>I am practicing English right now.</em>
          </p>
          <p>
            <strong>3. Past Simple:</strong>{' '}
            {bn
              ? 'অতীতে শেষ হওয়া কাজ। যেমন: '
              : 'Completed actions at a specific time in the past. Example: '}
            <em>I visited Sylhet last month.</em>
          </p>
          <p>
            <strong>4. Future (will / going to):</strong>{' '}
            {bn
              ? 'ভবিষ্যতের পরিকল্পনা বা সিদ্ধান্ত। যেমন: '
              : 'Future plans, promises, and decisions. Example: '}
            <em>I will practice 20 minutes daily.</em>
          </p>
        </div>
        <div className="pt-4">
          <Link
            to="/app/lesson/foundation-7"
            className="inline-block rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-emerald-400"
          >
            {bn
              ? 'Present Simple ইন্টারঅ্যাক্টিভ লেসন দেখুন →'
              : 'Open Interactive Present Simple Lesson →'}
          </Link>
        </div>
      </article>
    </div>
  );
};
