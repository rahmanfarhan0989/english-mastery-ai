import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { PublicLayout } from './components/PublicLayout';
import { HomePage } from './pages/public/HomePage';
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
import { AppIeltsPage } from './pages/app/AppIeltsPage';
import { AppSkillsPage } from './pages/app/AppSkillsPage';
import { AppReadListenPage } from './pages/app/AppReadListenPage';
import { AppStoriesPage } from './pages/app/AppStoriesPage';
import { AppBasicTrainingPage } from './pages/app/AppBasicTrainingPage';
import { AppExpertRoadmapPage } from './pages/app/AppExpertRoadmapPage';
import { LessonPlayer } from './features/learn/LessonPlayer';
import { StoryLessonPlayer } from './features/stories/StoryLessonPlayer';

export const App: React.FC = () => {
  return (
    <AppProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          {/* Unified Website + Learning App Shell */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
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
            <Route path="/skills" element={<SkillsPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/tense-shekhar-sohoj-niyom" element={<BlogPage />} />
            <Route path="/free-test" element={<FreeTestPage />} />

            {/* Learning App Views inside the same unified site */}
            <Route path="/app" element={<AppHomePage />} />
            <Route path="/app/learn" element={<AppLearnPage />} />
            <Route path="/app/lesson/:lessonId" element={<LessonPlayer />} />
            <Route path="/app/practice" element={<AppPracticePage />} />
            <Route path="/app/read-listen" element={<AppReadListenPage />} />
            <Route path="/app/stories" element={<AppStoriesPage />} />
            <Route path="/app/stories/:storyId" element={<StoryLessonPlayer />} />
            <Route path="/app/basic-training" element={<AppBasicTrainingPage />} />
            <Route path="/app/expert-roadmap" element={<AppExpertRoadmapPage />} />
            <Route path="/app/ielts" element={<AppIeltsPage />} />
            <Route path="/app/skills" element={<AppSkillsPage />} />
            <Route path="/app/live" element={<AppLivePage />} />
            <Route path="/app/profile" element={<AppProfilePage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;
