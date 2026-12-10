import React from 'react';
import { ShieldAlert, Users, Video } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AppLivePage: React.FC = () => {
  const { profile } = useApp();
  const bn = profile.lang === 'bn';

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        <div className="flex items-center gap-2 text-xs font-bold uppercase text-indigo-600">
          <Video className="h-4 w-4" />
          Phase 4 · LiveKit / Jitsi Integration
        </div>
        <h1 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
          {bn ? 'লাইভ স্পিকিং রুম (1-to-1 ও গ্রুপ)' : 'Live Speaking Rooms (1-to-1 & Group)'}
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          {bn
            ? 'LiveKit বা Jitsi ব্যবহার করে রিয়েল-টাইম ভয়েস/ভিডিও প্র্যাকটিস এবং সেশন শেষে AI সামারি।'
            : 'Real-time voice & video practice powered by LiveKit/Jitsi with post-session AI summaries.'}
        </p>
      </div>

      <div className="rounded-3xl border border-amber-500/30 bg-amber-500/10 p-6 space-y-3">
        <div className="flex items-center gap-2 font-bold text-amber-600">
          <ShieldAlert className="h-5 w-5" />
          {bn ? 'সেফটি ও প্রাইভেসি নীতি' : 'Live Room Safety Guardrails'}
        </div>
        <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
          <li className="flex items-center gap-2">
            <Users className="h-4 w-4 text-amber-600 shrink-0" />
            <span>
              {bn
                ? 'বয়স অনুযায়ী আলাদা রুম: Under-18 শিক্ষার্থীদের কখনো র‍্যান্ডম অ্যাডাল্টের সাথে ম্যাচ করা হবে না।'
                : 'Strict age-group separation: Under-18 learners are never matched with random adults.'}
            </span>
          </li>
          <li>• Report &amp; Block buttons in every room + active moderation &amp; community rules.</li>
        </ul>
      </div>
    </div>
  );
};
