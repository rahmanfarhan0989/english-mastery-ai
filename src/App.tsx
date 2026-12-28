import React from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { PublicLayout } from './components/PublicLayout';
import { SeoHead } from './components/SeoHead';
import { CoursesPage } from './pages/public/CoursesPage';
import { SkillsPage } from './pages/public/SkillsPage';
import { PricingPage } from './pages/public/PricingPage';
import { BlogPage } from './pages/public/BlogPage';
import { FreeTestPage } from './pages/public/FreeTestPage';
import { GetStartedPage } from './pages/public/GetStartedPage';
import { IeltsSkillTemplatePage } from './pages/public/ielts/IeltsSkillTemplatePage';
import { IeltsMasterFaqPage } from './pages/public/ielts/IeltsMasterFaqPage';
import { AppHomePage } from './pages/app/AppHomePage';
import { AppLearnPage } from './pages/app/AppLearnPage';
import { AppPracticePage } from './pages/app/AppPracticePage';
import { AppLivePage } from './pages/app/AppLivePage';
import { AppProfilePage } from './pages/app/AppProfilePage';
import { AppAccountPage } from './pages/app/AppAccountPage';
import { AppIeltsPage } from './pages/app/AppIeltsPage';
import { AppSkillsPage } from './pages/app/AppSkillsPage';
import { AppReadListenPage } from './pages/app/AppReadListenPage';
import { AppStoriesPage } from './pages/app/AppStoriesPage';
import { AppBasicTrainingPage } from './pages/app/AppBasicTrainingPage';
import { AppExpertRoadmapPage } from './pages/app/AppExpertRoadmapPage';
import { AppMyLearningPage } from './pages/app/AppMyLearningPage';
import { LessonPlayer } from './features/learn/LessonPlayer';
import { StoryLessonPlayer } from './features/stories/StoryLessonPlayer';
import { legacyAppRedirectTarget } from './utils/legacyAppRedirect';

/**
 * Root page: Tasfiqur's personal English + IELTS learning and practice
 * platform. No public course marketing on the homepage; all lesson,
 * IELTS, pricing and blog routes stay reachable as before.
 */
const CombinedHomePage: React.FC = () => (
  <>
    <SeoHead
      title="Tasfiqur's Personal English + IELTS Practice Platform"
      description="Personal English and IELTS learning and practice platform: daily 30-minute plan, IELTS Listening, Reading, Writing and Speaking, baseline test, 7-day challenge and mistake notebook. No band guarantee; results come from daily practice."
    />
    <section id="dashboard" className="mx-auto w-full max-w-6xl px-4 py-6 sm:py-8">
      <AppHomePage />
    </section>
  </>
);

/** Skills page: public career tracks plus the interactive career hub. */
const CombinedSkillsPage: React.FC = () => (
  <>
    <SkillsPage />
    <section id="career-hub" className="mx-auto w-full max-w-6xl px-4 pb-16">
      <AppSkillsPage />
    </section>
  </>
);

/** Silent redirect so old bookmarks land on the equivalent root path. */
const LegacyAppRedirect: React.FC = () => {
  const params = useParams();
  const location = useLocation();
  const target = legacyAppRedirectTarget(params['*'] ?? '');
  return <Navigate to={`${target ?? '/'}${location.search}${location.hash}`} replace />;
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          {/* One combined website at the root — no separate app section */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<CombinedHomePage />} />
            <Route path="/get-started" element={<GetStartedPage />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/ielts" element={<IeltsSkillTemplatePage pageKey="overview" />} />
            <Route path="/ielts/" element={<IeltsSkillTemplatePage pageKey="overview" />} />
            <Route path="/ielts/listening" element={<IeltsSkillTemplatePage pageKey="listening" />} />
            <Route path="/ielts/listening/" element={<IeltsSkillTemplatePage pageKey="listening" />} />
            <Route path="/ielts/reading" element={<IeltsSkillTemplatePage pageKey="reading" />} />
            <Route path="/ielts/reading/" element={<IeltsSkillTemplatePage pageKey="reading" />} />
            <Route path="/ielts/writing" element={<IeltsSkillTemplatePage pageKey="writing" />} />
            <Route path="/ielts/writing/" element={<IeltsSkillTemplatePage pageKey="writing" />} />
            <Route path="/ielts/writing/task-1" element={<IeltsSkillTemplatePage pageKey="task-1" />} />
            <Route path="/ielts/writing/task-1/" element={<IeltsSkillTemplatePage pageKey="task-1" />} />
            <Route path="/ielts/writing/task-2" element={<IeltsSkillTemplatePage pageKey="task-2" />} />
            <Route path="/ielts/writing/task-2/" element={<IeltsSkillTemplatePage pageKey="task-2" />} />
            <Route path="/ielts/speaking" element={<IeltsSkillTemplatePage pageKey="speaking" />} />
            <Route path="/ielts/speaking/" element={<IeltsSkillTemplatePage pageKey="speaking" />} />
            <Route path="/ielts/test-information" element={<IeltsSkillTemplatePage pageKey="test-info" />} />
            <Route path="/ielts/test-information/" element={<IeltsSkillTemplatePage pageKey="test-info" />} />
            <Route path="/ielts/faq" element={<IeltsMasterFaqPage />} />
            <Route path="/ielts/faq/" element={<IeltsMasterFaqPage />} />
            <Route path="/ielts-drills" element={<AppIeltsPage />} />
            <Route path="/skills" element={<CombinedSkillsPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/tense-shekhar-sohoj-niyom" element={<BlogPage />} />
            <Route path="/free-test" element={<FreeTestPage />} />

            {/* Learning pages, now at root-level paths */}
            <Route path="/learn" element={<AppLearnPage />} />
            <Route path="/lesson/:lessonId" element={<LessonPlayer />} />
            <Route path="/practice" element={<AppPracticePage />} />
            <Route path="/read-listen" element={<AppReadListenPage />} />
            <Route path="/stories" element={<AppStoriesPage />} />
            <Route path="/stories/:storyId" element={<StoryLessonPlayer />} />
            <Route path="/basic-training" element={<AppBasicTrainingPage />} />
            <Route path="/expert-roadmap" element={<AppExpertRoadmapPage />} />
            <Route path="/my-learning" element={<AppMyLearningPage />} />
            <Route path="/live" element={<AppLivePage />} />
            <Route path="/profile" element={<AppProfilePage />} />
            <Route path="/account" element={<AppAccountPage />} />

            {/* Old bookmarks only: silently redirect to the root equivalent */}
            <Route path="/app" element={<LegacyAppRedirect />} />
            <Route path="/app/*" element={<LegacyAppRedirect />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;
