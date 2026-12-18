import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useStudy } from '../context/StudyContext';
import type { AppRoute } from '../types/study';

interface AppShellProps {
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  const {
    state,
    navigate,
    openCourse,
    openPdfReader,
    startQuiz,
    reviewQuiz,
    markNotificationRead,
    markAllNotificationsRead,
    logout,
  } = useStudy();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const upcomingQuizCount = useMemo(
    () => state.quizzes.filter((q) => q.status === 'upcoming').length,
    [state.quizzes],
  );

  const unreadCount = useMemo(
    () => state.notifications.filter((n) => !n.read).length,
    [state.notifications],
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
        setSearchFocused(true);
      } else if (e.key === 'Escape') {
        setSearchFocused(false);
        setNotifOpen(false);
        setProfileOpen(false);
        setSidebarOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (searchBoxRef.current && !searchBoxRef.current.contains(target)) {
        setSearchFocused(false);
      }
      if (notifRef.current && !notifRef.current.contains(target)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { courses: [], materials: [], quizzes: [] };
    return {
      courses: state.courses
        .filter(
          (c) =>
            c.code.toLowerCase().includes(q) ||
            c.title.toLowerCase().includes(q) ||
            c.subject.toLowerCase().includes(q),
        )
        .slice(0, 4),
      materials: state.materials
        .filter(
          (m) =>
            m.fileName.toLowerCase().includes(q) ||
            m.shortLabel.toLowerCase().includes(q),
        )
        .slice(0, 4),
      quizzes: state.quizzes
        .filter(
          (qz) =>
            qz.title.toLowerCase().includes(q) || qz.courseCode.toLowerCase().includes(q),
        )
        .slice(0, 4),
    };
  }, [searchQuery, state.courses, state.materials, state.quizzes]);

  const hasSearchResults =
    searchResults.courses.length > 0 ||
    searchResults.materials.length > 0 ||
    searchResults.quizzes.length > 0;

  const isRouteActive = (target: AppRoute) => {
    if (target === 'courses') {
      return (
        state.route === 'courses' ||
        state.route === 'create-course' ||
        state.route === 'course-workspace'
      );
    }
    if (target === 'quizzes') {
      return state.route === 'quizzes' || state.route === 'active-quiz';
    }
    return state.route === target;
  };

  const navLinkClass = (active: boolean) =>
    active
      ? 'flex items-center justify-between gap-gutter-md px-gutter-lg py-2.5 rounded-full text-light-on-primary font-label text-label-lg shadow-sm transition-opacity duration-state-change ease-state-change'
      : 'flex items-center justify-between gap-gutter-md px-gutter-lg py-2.5 rounded-full text-light-on-surface-variant hover:bg-light-surface-container-lowest/80 hover:text-light-on-surface font-label text-label-lg transition-colors duration-state-change ease-state-change';

  const handleNavClick = (route: AppRoute) => {
    navigate(route);
    setSidebarOpen(false);
  };

  const majorShort = state.user.major.includes('Computer')
    ? 'CS'
    : state.user.major.split(' ')[0];

  return (
    <div className="min-h-screen flex bg-light-surface">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-light-scrim/40 lg:hidden"
          aria-hidden="true"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Floating Rounded Gradient Sidebar Shell */}
      <div className="lg:p-gutter-lg lg:pr-0 lg:sticky lg:top-0 lg:self-start z-40">
        <aside
          aria-label="Primary navigation"
          style={{
            background: 'linear-gradient(180deg, #FFFFFF 0%, #F5F3FF 58%, #EEF2FF 100%)',
          }}
          className={`fixed inset-y-0 left-0 w-64 min-h-screen lg:min-h-[calc(100vh-32px)] lg:rounded-xl border-r lg:border border-light-outline-variant shadow-lg flex flex-col justify-between transform lg:translate-x-0 lg:static lg:shrink-0 transition-transform duration-surface-enter ease-surface-enter ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex flex-col gap-section-gap p-card-padding">
            {/* Brand Header */}
            <div className="flex items-center justify-between px-1">
              <button
                type="button"
                onClick={() => handleNavClick('dashboard')}
                className="flex items-center gap-gutter-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded text-left"
              >
                <span
                  style={{
                    background: 'linear-gradient(135deg, #312E81 0%, #6D28D9 100%)',
                  }}
                  className="w-9 h-9 rounded text-light-on-primary flex items-center justify-center shrink-0 shadow-sm"
                >
                  <span
                    className="material-symbols-outlined text-[20px]"
                    aria-hidden="true"
                  >
                    school
                  </span>
                </span>
                <span className="font-headline text-title-lg text-light-on-surface">
                  AI Study
                </span>
              </button>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded text-light-on-surface-variant hover:bg-light-surface-container"
              >
                <span
                  className="material-symbols-outlined text-[20px]"
                  aria-hidden="true"
                >
                  close
                </span>
              </button>
            </div>

            {/* Navigation Links */}
            <nav className="flex flex-col gap-1.5" aria-label="Workspace sections">
              <button
                type="button"
                onClick={() => handleNavClick('dashboard')}
                aria-current={isRouteActive('dashboard') ? 'page' : undefined}
                style={
                  isRouteActive('dashboard')
                    ? { background: 'linear-gradient(135deg, #312E81 0%, #6D28D9 100%)' }
                    : undefined
                }
                className={navLinkClass(isRouteActive('dashboard'))}
              >
                <span className="flex items-center gap-gutter-md">
                  <span
                    className={`material-symbols-outlined text-[20px] ${
                      isRouteActive('dashboard') ? 'text-lime-sharp' : ''
                    }`}
                    style={
                      isRouteActive('dashboard')
                        ? { fontVariationSettings: "'FILL' 1" }
                        : undefined
                    }
                    aria-hidden="true"
                  >
                    dashboard
                  </span>
                  <span>Dashboard</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleNavClick('courses')}
                aria-current={isRouteActive('courses') ? 'page' : undefined}
                style={
                  isRouteActive('courses')
                    ? { background: 'linear-gradient(135deg, #312E81 0%, #6D28D9 100%)' }
                    : undefined
                }
                className={navLinkClass(isRouteActive('courses'))}
              >
                <span className="flex items-center gap-gutter-md">
                  <span
                    className={`material-symbols-outlined text-[20px] ${
                      isRouteActive('courses') ? 'text-lime-sharp' : ''
                    }`}
                    style={
                      isRouteActive('courses')
                        ? { fontVariationSettings: "'FILL' 1" }
                        : undefined
                    }
                    aria-hidden="true"
                  >
                    menu_book
                  </span>
                  <span>My Courses</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleNavClick('ai-tutor')}
                aria-current={isRouteActive('ai-tutor') ? 'page' : undefined}
                style={
                  isRouteActive('ai-tutor')
                    ? { background: 'linear-gradient(135deg, #312E81 0%, #6D28D9 100%)' }
                    : undefined
                }
                className={navLinkClass(isRouteActive('ai-tutor'))}
              >
                <span className="flex items-center gap-gutter-md">
                  <span
                    className={`material-symbols-outlined text-[20px] ${
                      isRouteActive('ai-tutor')
                        ? 'text-lime-sharp'
                        : 'text-violet-electric'
                    }`}
                    style={
                      isRouteActive('ai-tutor')
                        ? { fontVariationSettings: "'FILL' 1" }
                        : undefined
                    }
                    aria-hidden="true"
                  >
                    smart_toy
                  </span>
                  <span>AI Tutor</span>
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full font-label text-label-sm ${
                    isRouteActive('ai-tutor')
                      ? 'bg-lime-sharp text-on-lime-sharp'
                      : 'bg-violet-soft text-violet-electric'
                  }`}
                >
                  Live
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleNavClick('quizzes')}
                aria-current={isRouteActive('quizzes') ? 'page' : undefined}
                style={
                  isRouteActive('quizzes')
                    ? { background: 'linear-gradient(135deg, #312E81 0%, #6D28D9 100%)' }
                    : undefined
                }
                className={navLinkClass(isRouteActive('quizzes'))}
              >
                <span className="flex items-center gap-gutter-md">
                  <span
                    className={`material-symbols-outlined text-[20px] ${
                      isRouteActive('quizzes') ? 'text-lime-sharp' : ''
                    }`}
                    style={
                      isRouteActive('quizzes')
                        ? { fontVariationSettings: "'FILL' 1" }
                        : undefined
                    }
                    aria-hidden="true"
                  >
                    quiz
                  </span>
                  <span>Quizzes</span>
                </span>
                <span
                  className={`inline-flex items-center justify-center min-w-6 h-5 px-1.5 rounded-full font-label text-label-sm tabular-nums ${
                    isRouteActive('quizzes')
                      ? 'bg-lime-sharp text-on-lime-sharp'
                      : 'bg-light-primary-soft text-light-on-primary-soft'
                  }`}
                >
                  {upcomingQuizCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleNavClick('progress')}
                aria-current={isRouteActive('progress') ? 'page' : undefined}
                style={
                  isRouteActive('progress')
                    ? { background: 'linear-gradient(135deg, #312E81 0%, #6D28D9 100%)' }
                    : undefined
                }
                className={navLinkClass(isRouteActive('progress'))}
              >
                <span className="flex items-center gap-gutter-md">
                  <span
                    className={`material-symbols-outlined text-[20px] ${
                      isRouteActive('progress') ? 'text-lime-sharp' : ''
                    }`}
                    style={
                      isRouteActive('progress')
                        ? { fontVariationSettings: "'FILL' 1" }
                        : undefined
                    }
                    aria-hidden="true"
                  >
                    insights
                  </span>
                  <span>Progress</span>
                </span>
              </button>
            </nav>
          </div>

          {/* Bottom: Settings & Student Profile */}
          <div className="p-card-padding pt-0 flex flex-col gap-gutter-md">
            <button
              type="button"
              onClick={() => handleNavClick('settings')}
              aria-current={isRouteActive('settings') ? 'page' : undefined}
              style={
                isRouteActive('settings')
                  ? { background: 'linear-gradient(135deg, #312E81 0%, #6D28D9 100%)' }
                  : undefined
              }
              className={navLinkClass(isRouteActive('settings'))}
            >
              <span className="flex items-center gap-gutter-md">
                <span
                  className={`material-symbols-outlined text-[20px] ${
                    isRouteActive('settings') ? 'text-lime-sharp' : ''
                  }`}
                  style={
                    isRouteActive('settings')
                      ? { fontVariationSettings: "'FILL' 1" }
                      : undefined
                  }
                  aria-hidden="true"
                >
                  settings
                </span>
                <span>Settings</span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('settings')}
              className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex items-center gap-gutter-md shadow-sm hover:bg-light-surface-container-low transition-colors text-left"
            >
              <span className="w-9 h-9 rounded-full bg-navy-deep text-on-navy-deep flex items-center justify-center font-label text-label-md shrink-0">
                {state.user.initials}
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-label text-label-lg text-light-on-surface leading-tight truncate">
                  {state.user.fullName}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant leading-tight truncate">
                  {state.user.term} · {majorShort}
                </span>
              </div>
            </button>
          </div>
        </aside>
      </div>

      {/* Main Content Shell */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Navigation Bar */}
        <header className="sticky top-0 z-20 h-16 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant px-3 sm:px-gutter-lg lg:px-page-padding flex items-center justify-between gap-2 sm:gap-gutter-lg">
          <div className="flex items-center gap-2 sm:gap-gutter-md flex-1 min-w-0">
            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:bg-light-surface-container-low shrink-0"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                menu
              </span>
            </button>

            {/* Searchbar Standard + Live Dropdown */}
            <div ref={searchBoxRef} className="relative flex-1 min-w-0 max-w-md">
              <form
                role="search"
                className="relative flex items-center w-full"
                onSubmit={(e) => e.preventDefault()}
              >
                <span
                  className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3 sm:left-3.5 pointer-events-none"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchFocused(true);
                  }}
                  aria-label="Search courses, PDFs, or quizzes"
                  placeholder="Search courses, PDFs..."
                  className="w-full pl-9 pr-3 sm:pl-10 sm:pr-12 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary-container focus:outline-none focus:ring-2 focus:ring-light-primary-soft transition-colors duration-state-change ease-state-change"
                />
                <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-sm text-light-on-surface-variant absolute right-2.5 pointer-events-none">
                  ⌘K
                </span>
              </form>

              {searchFocused && searchQuery.trim().length > 0 && (
                <div className="fixed left-3 right-3 top-[68px] sm:absolute sm:inset-x-0 sm:top-auto sm:mt-2 rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-lg p-2 z-50 max-h-80 overflow-y-auto">
                  {!hasSearchResults ? (
                    <div className="p-3 text-center font-body text-body-sm text-light-on-surface-variant">
                      No courses, PDFs, or quizzes matched "{searchQuery}".
                    </div>
                  ) : (
                    <div className="flex flex-col gap-2">
                      {searchResults.courses.length > 0 && (
                        <div>
                          <div className="px-2 py-1 font-mono text-mono-sm text-light-on-surface-variant uppercase">
                            Courses
                          </div>
                          {searchResults.courses.map((course) => (
                            <button
                              key={course.id}
                              type="button"
                              onClick={() => {
                                openCourse(course.id);
                                setSearchFocused(false);
                                setSearchQuery('');
                              }}
                              className="w-full flex items-center justify-between px-2.5 py-2 rounded hover:bg-light-surface-container-low text-left transition-colors"
                            >
                              <span className="font-title text-title-md text-light-on-surface truncate">
                                {course.code} — {course.title}
                              </span>
                              <span className="font-mono text-mono-sm text-light-primary-container shrink-0 ml-2">
                                {course.mastery}%
                              </span>
                            </button>
                          ))}
                        </div>
                      )}

                      {searchResults.materials.length > 0 && (
                        <div>
                          <div className="px-2 py-1 font-mono text-mono-sm text-light-on-surface-variant uppercase">
                            PDF Materials
                          </div>
                          {searchResults.materials.map((mat) => (
                            <button
                              key={mat.id}
                              type="button"
                              onClick={() => {
                                openPdfReader(mat.id);
                                setSearchFocused(false);
                                setSearchQuery('');
                              }}
                              className="w-full flex items-center justify-between px-2.5 py-2 rounded hover:bg-light-surface-container-low text-left transition-colors"
                            >
                              <span className="font-body text-body-sm text-light-on-surface truncate">
                                {mat.fileName}
                              </span>
                              <span className="font-mono text-mono-sm text-light-on-surface-variant shrink-0 ml-2">
                                p. {mat.currentPage}/{mat.totalPages}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}

                      {searchResults.quizzes.length > 0 && (
                        <div>
                          <div className="px-2 py-1 font-mono text-mono-sm text-light-on-surface-variant uppercase">
                            Quizzes
                          </div>
                          {searchResults.quizzes.map((qz) => (
                            <button
                              key={qz.id}
                              type="button"
                              onClick={() => {
                                if (qz.status === 'upcoming') startQuiz(qz.id);
                                else reviewQuiz(qz.id);
                                setSearchFocused(false);
                                setSearchQuery('');
                              }}
                              className="w-full flex items-center justify-between px-2.5 py-2 rounded hover:bg-light-surface-container-low text-left transition-colors"
                            >
                              <span className="font-body text-body-sm text-light-on-surface truncate">
                                {qz.courseCode} · {qz.title}
                              </span>
                              <span className="font-label text-label-sm text-light-primary-container shrink-0 ml-2">
                                {qz.status === 'upcoming'
                                  ? 'Start'
                                  : `${qz.scorePercent}%`}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-gutter-md shrink-0">
            {/* Notifications Popover */}
            <div ref={notifRef} className="relative">
              <button
                type="button"
                aria-label={`Notifications (${unreadCount} unread)`}
                onClick={() => {
                  setNotifOpen((prev) => !prev);
                  setProfileOpen(false);
                }}
                className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:bg-light-surface-container-low hover:text-light-on-surface transition-colors duration-state-change ease-state-change"
              >
                <span
                  className="material-symbols-outlined text-[20px]"
                  aria-hidden="true"
                >
                  notifications
                </span>
              </button>
              {unreadCount > 0 && (
                <span
                  className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-cobalt pointer-events-none"
                  aria-hidden="true"
                />
              )}

              {notifOpen && (
                <div className="fixed left-3 right-3 top-[68px] sm:left-auto sm:top-auto sm:absolute sm:right-0 sm:mt-2 sm:w-96 rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-lg overflow-hidden z-50">
                  <div className="px-4 py-3 border-b border-light-outline-variant flex items-center justify-between">
                    <span className="font-headline text-title-md text-light-on-surface">
                      Notifications
                    </span>
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={markAllNotificationsRead}
                        className="font-label text-label-sm text-light-primary-container hover:text-light-primary"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>
                  <div className="divide-y divide-light-outline-variant max-h-80 overflow-y-auto">
                    {state.notifications.map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => {
                          markNotificationRead(n.id);
                          setNotifOpen(false);
                          if (n.quizId) startQuiz(n.quizId);
                          else if (n.courseId) openCourse(n.courseId);
                          else navigate(n.route);
                        }}
                        className={`w-full text-left px-4 py-3 hover:bg-light-surface-container-low transition-colors flex items-start gap-3 ${
                          !n.read ? 'bg-light-primary-soft/35' : ''
                        }`}
                      >
                        <span
                          className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${
                            !n.read ? 'bg-cobalt' : 'bg-light-outline-variant'
                          }`}
                        />
                        <div className="flex flex-col gap-0.5 min-w-0">
                          <span className="font-label text-label-md text-light-on-surface">
                            {n.title}
                          </span>
                          <span className="font-body text-body-sm text-light-on-surface-variant">
                            {n.detail}
                          </span>
                          <span className="font-mono text-mono-sm text-light-outline">
                            {n.timeLabel}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Pill & Menu */}
            <div ref={profileRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((prev) => !prev);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-gutter-sm p-1 sm:pl-1.5 sm:pr-gutter-md sm:py-1 rounded-full border border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change"
                aria-label={`Student profile: ${state.user.fullName}`}
              >
                <span className="w-8 h-8 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center font-label text-label-md shrink-0">
                  {state.user.initials}
                </span>
                <span className="hidden sm:flex flex-col items-start text-left">
                  <span className="font-label text-label-md text-light-on-surface leading-tight">
                    {state.user.fullName}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant leading-tight">
                    {state.user.yearLabel} · {majorShort}
                  </span>
                </span>
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-56 max-w-[calc(100vw-24px)] rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-lg p-1.5 z-50">
                  <div className="px-3 py-2 border-b border-light-outline-variant mb-1">
                    <div className="font-label text-label-md text-light-on-surface truncate">
                      {state.user.fullName}
                    </div>
                    <div className="font-body text-body-sm text-light-on-surface-variant truncate">
                      {state.user.email}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      navigate('progress');
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low text-left"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      insights
                    </span>
                    <span>Progress & Analytics</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      navigate('settings');
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low text-left"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      settings
                    </span>
                    <span>Account & Preferences</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      logout();
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded font-label text-label-md text-light-error hover:bg-light-error-container/40 text-left mt-1"
                  >
                    <span className="material-symbols-outlined text-[18px]">logout</span>
                    <span>Sign out</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main View Content */}
        {children}
      </div>
    </div>
  );
};
