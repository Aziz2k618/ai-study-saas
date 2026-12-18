/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React from 'react';
import { AppShell } from './components/AppShell';
import { CreateCourseModal } from './components/CreateCourseModal';
import { PdfViewerModal } from './components/PdfViewerModal';
import { StudyProvider, useStudy } from './context/StudyContext';
import { ActiveQuizPage } from './pages/ActiveQuizPage';
import { AiTutorPage } from './pages/AiTutorPage';
import { LoginPage, RegistrationPage } from './pages/AuthPages';
import { CourseWorkspacePage } from './pages/CourseWorkspacePage';
import { CreateCoursePage } from './pages/CreateCoursePage';
import { DashboardPage } from './pages/DashboardPage';
import { MyCoursesPage } from './pages/MyCoursesPage';
import { ProgressPage } from './pages/ProgressPage';
import { QuizzesPage } from './pages/QuizzesPage';
import { SettingsPage } from './pages/SettingsPage';

const AppRouter: React.FC = () => {
  const { state } = useStudy();

  if (
    state.route === 'login' ||
    (!state.isAuthenticated && state.route !== 'registration')
  ) {
    return <LoginPage />;
  }

  if (state.route === 'registration') {
    return <RegistrationPage />;
  }

  const renderPage = () => {
    switch (state.route) {
      case 'dashboard':
        return <DashboardPage />;
      case 'courses':
        return <MyCoursesPage />;
      case 'create-course':
        return <CreateCoursePage />;
      case 'course-workspace':
        return <CourseWorkspacePage />;
      case 'ai-tutor':
        return <AiTutorPage />;
      case 'quizzes':
        return <QuizzesPage />;
      case 'active-quiz':
        return <ActiveQuizPage />;
      case 'progress':
        return <ProgressPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <AppShell>
      {renderPage()}
      <CreateCourseModal />
      <PdfViewerModal />
    </AppShell>
  );
};

export default function App() {
  return (
    <StudyProvider>
      <AppRouter />
    </StudyProvider>
  );
}
