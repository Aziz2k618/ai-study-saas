import React, { useMemo, useState } from 'react';
import { useStudy } from '../context/StudyContext';
import { COURSE_ACCENT_THEMES } from '../utils/courseThemes';

export const DashboardPage: React.FC = () => {
  const {
    state,
    navigate,
    openCourse,
    openTutor,
    openPdfReader,
    startQuiz,
    reviewQuiz,
    setQuickCreateCourseOpen,
  } = useStudy();

  const [quickPrompt, setQuickPrompt] = useState('');

  const overviewDate = new Date()
    .toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
    })
    .toUpperCase();

  const firstName = state.user.fullName.split(' ')[0] || 'Maya';
  const indexedCount = useMemo(
    () => state.materials.filter((m) => m.status === 'indexed').length,
    [state.materials],
  );

  const completedQuizzes = useMemo(
    () => state.quizzes.filter((q) => q.status === 'completed'),
    [state.quizzes],
  );

  const upcomingQuizzes = useMemo(
    () => state.quizzes.filter((q) => q.status === 'upcoming'),
    [state.quizzes],
  );

  const quizAccuracy = useMemo(() => {
    if (completedQuizzes.length === 0) return 86;
    const avg =
      completedQuizzes.reduce((sum, q) => sum + (q.scorePercent || 0), 0) /
      completedQuizzes.length;
    return Math.round(avg);
  }, [completedQuizzes]);

  const totalWeeklyHours = useMemo(() => {
    // Seeded total is 14.5h; dynamically reflects updates
    const base = 14.5;
    const delta = state.courses.length > 5 ? (state.courses.length - 5) * 0.5 : 0;
    return (base + delta).toFixed(1);
  }, [state.courses.length]);

  const recentCourses = state.courses.slice(0, 3);
  const continueMaterials = useMemo(() => {
    const preferred = state.materials.filter((m) => m.status === 'indexed').slice(0, 3);
    return preferred.length > 0 ? preferred : state.materials.slice(0, 3);
  }, [state.materials]);

  const featuredUpcoming = upcomingQuizzes[0];
  const recentCompleted = completedQuizzes.slice(0, 2);

  const handleQuickAsk = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickPrompt.trim()) return;
    const q = quickPrompt.trim();
    setQuickPrompt('');
    openTutor(state.courses[0]?.id || 'cs301', q);
  };

  return (
    <main className="flex-1 p-gutter-lg lg:p-page-padding max-w-[1400px] w-full mx-auto flex flex-col gap-section-gap">
      {/* Welcome Header & Gradient Primary CTA */}
      <section
        aria-labelledby="welcome-heading"
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-lg"
      >
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-mono-sm text-light-primary-container">
            {overviewDate} · STUDY OVERVIEW
          </span>
          <h1
            id="welcome-heading"
            className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance"
          >
            Welcome back, {firstName}
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            {upcomingQuizzes.length} {upcomingQuizzes.length === 1 ? 'quiz' : 'quizzes'}{' '}
            due this week and{' '}
            {Math.max(
              0,
              (state.materials.find((m) => m.id === 'mat-cs301-lec07')?.totalPages ||
                32) -
                (state.materials.find((m) => m.id === 'mat-cs301-lec07')?.currentPage ||
                  14),
            )}{' '}
            pages left in Algorithms Lecture 07.
          </p>
        </div>

        <div className="shrink-0">
          <button
            type="button"
            onClick={() => setQuickCreateCourseOpen(true)}
            style={{ background: 'linear-gradient(135deg, #4338CA 0%, #6D28D9 100%)' }}
            className="inline-flex items-center justify-center gap-gutter-sm px-5 py-2.5 rounded text-light-on-primary font-label text-label-lg shadow-sm hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-opacity duration-state-change ease-state-change"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              add
            </span>
            <span>Create course</span>
          </button>
        </div>
      </section>

      {/* Bold Top Summary Cards */}
      <section
        aria-label="Study progress summary"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-lg items-stretch"
      >
        {/* Card 1 */}
        <article
          style={{ background: 'linear-gradient(135deg, #312E81 0%, #6D28D9 100%)' }}
          className="h-full rounded-md text-light-on-primary p-card-padding flex flex-col justify-between gap-gutter-lg shadow-sm"
        >
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-md text-light-primary-soft">
              Active courses
            </span>
            <span className="w-8 h-8 rounded bg-light-surface-container-lowest/15 flex items-center justify-center">
              <span
                className="material-symbols-outlined text-[18px] text-lime-sharp"
                aria-hidden="true"
              >
                library_books
              </span>
            </span>
          </div>
          <div className="flex items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-0.5">
              <span className="font-stat text-stat-xl text-light-on-primary tabular-nums">
                {state.courses.length}
              </span>
              <span className="font-body text-body-sm text-light-primary-soft tabular-nums">
                {indexedCount} PDFs indexed
              </span>
            </div>
            <svg
              width="84"
              height="40"
              viewBox="0 0 84 40"
              fill="none"
              aria-label="Weekly course activity chart"
              className="shrink-0"
            >
              <rect x="0" y="22" width="8" height="18" rx="3" fill="#A5B4FC" />
              <rect x="12" y="14" width="8" height="26" rx="3" fill="#A5B4FC" />
              <rect x="24" y="18" width="8" height="22" rx="3" fill="#A5B4FC" />
              <rect x="36" y="8" width="8" height="32" rx="3" fill="#BEF264" />
              <rect x="48" y="12" width="8" height="28" rx="3" fill="#A5B4FC" />
              <rect x="60" y="4" width="8" height="36" rx="3" fill="#BEF264" />
              <rect x="72" y="16" width="8" height="24" rx="3" fill="#C4B5FD" />
            </svg>
          </div>
        </article>

        {/* Card 2 */}
        <article
          style={{ background: 'linear-gradient(135deg, #0F766E 0%, #1D4ED8 100%)' }}
          className="h-full rounded-md text-on-teal-deep p-card-padding flex flex-col justify-between gap-gutter-lg shadow-sm"
        >
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-md text-teal-soft">
              Weekly study time
            </span>
            <span className="px-2 py-0.5 rounded-full bg-navy-deep text-lime-sharp font-label text-label-sm tabular-nums shrink-0">
              +2.4 hrs
            </span>
          </div>
          <div className="flex items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-0.5">
              <span className="font-stat text-stat-xl text-on-teal-deep tabular-nums">
                {totalWeeklyHours}h
              </span>
              <span className="font-body text-body-sm text-teal-soft tabular-nums">
                Goal: {state.preferences.weeklyGoalHours.toFixed(1)}h / week
              </span>
            </div>
            <svg
              width="86"
              height="40"
              viewBox="0 0 86 40"
              fill="none"
              aria-label="Weekly study time trend"
              className="shrink-0"
            >
              <path
                d="M2 32 L16 26 L30 29 L44 16 L58 20 L72 8 L84 11"
                stroke="#BEF264"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="72" cy="8" r="3.5" fill="#BEF264" />
            </svg>
          </div>
        </article>

        {/* Card 3 */}
        <article className="h-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-card-padding flex flex-col justify-between gap-gutter-lg shadow-sm">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-md text-light-on-surface-variant">
              Quiz accuracy
            </span>
            <span className="px-2 py-0.5 rounded-full bg-cobalt-soft text-cobalt font-label text-label-sm tabular-nums">
              +4% this wk
            </span>
          </div>
          <div className="flex items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-0.5">
              <span className="font-stat text-stat-xl text-light-on-surface tabular-nums">
                {quizAccuracy}%
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                {completedQuizzes.length} quizzes completed
              </span>
            </div>
            <svg
              width="56"
              height="56"
              viewBox="0 0 56 56"
              aria-label={`${quizAccuracy} percent quiz accuracy`}
              className="shrink-0"
            >
              <circle
                cx="28"
                cy="28"
                r="22"
                fill="none"
                stroke="#DBEAFE"
                strokeWidth="6"
              />
              <circle
                cx="28"
                cy="28"
                r="22"
                fill="none"
                stroke="#1D4ED8"
                strokeWidth="6"
                strokeDasharray={`${((quizAccuracy / 100) * 138.2).toFixed(1)} 138.2`}
                strokeLinecap="round"
                transform="rotate(-90 28 28)"
              />
            </svg>
          </div>
        </article>

        {/* Card 4 */}
        <article className="h-full rounded-md bg-lime-sharp text-on-lime-sharp p-card-padding flex flex-col justify-between gap-gutter-lg shadow-sm">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-md text-on-lime-sharp">
              Study streak
            </span>
            <span className="w-8 h-8 rounded bg-navy-deep text-lime-sharp flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                local_fire_department
              </span>
            </span>
          </div>
          <div className="flex items-end justify-between gap-gutter-sm">
            <div className="flex flex-col gap-0.5">
              <span className="font-stat text-stat-xl text-on-lime-sharp tabular-nums">
                12 days
              </span>
              <span className="font-body text-body-sm text-on-lime-sharp tabular-nums">
                Daily goal: 90 min
              </span>
            </div>
            <div
              className="flex items-center gap-1 pb-1"
              aria-label="6 of 7 days completed this week"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-navy-deep" />
              <span className="w-2.5 h-2.5 rounded-full bg-navy-deep" />
              <span className="w-2.5 h-2.5 rounded-full bg-navy-deep" />
              <span className="w-2.5 h-2.5 rounded-full bg-navy-deep" />
              <span className="w-2.5 h-2.5 rounded-full bg-navy-deep" />
              <span className="w-2.5 h-2.5 rounded-full bg-navy-deep" />
              <span className="w-2.5 h-2.5 rounded-full border-2 border-navy-deep" />
            </div>
          </div>
        </article>
      </section>

      {/* Asymmetric 12-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-section-gap items-start">
        {/* Left Column (8 cols) */}
        <div className="lg:col-span-8 flex flex-col gap-section-gap">
          {/* Recent Courses */}
          <section
            aria-labelledby="recent-courses-heading"
            className="flex flex-col gap-gutter-lg"
          >
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <h2
                id="recent-courses-heading"
                className="font-headline text-headline-md text-light-on-surface"
              >
                Recent courses
              </h2>
              <button
                type="button"
                onClick={() => navigate('courses')}
                className="font-label text-label-md text-light-primary-container hover:text-light-primary transition-colors duration-state-change ease-state-change shrink-0"
              >
                View all {state.courses.length} courses →
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              {recentCourses.map((course) => {
                const theme = COURSE_ACCENT_THEMES[course.accent];
                const coursePdfs = state.materials.filter(
                  (m) => m.courseId === course.id,
                ).length;
                const courseQuizzes = state.quizzes.filter(
                  (q) => q.courseId === course.id,
                ).length;

                return (
                  <article
                    key={course.id}
                    style={theme.style}
                    className={`h-full rounded-md ${theme.cardClass} p-card-padding flex flex-col justify-between gap-5 shadow-sm`}
                  >
                    <div className="flex flex-col gap-gutter-sm">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-full ${theme.badgeClass} font-mono text-mono-sm`}
                        >
                          {course.code}
                        </span>
                        <span
                          className={`material-symbols-outlined text-[18px] ${theme.subTextClass}`}
                          aria-hidden="true"
                        >
                          bookmark
                        </span>
                      </div>
                      <h3
                        className={`font-headline text-title-lg ${theme.titleClass} text-balance`}
                      >
                        {course.title}
                      </h3>
                      <p
                        className={`font-body text-body-sm ${theme.subTextClass} tabular-nums`}
                      >
                        {coursePdfs} {coursePdfs === 1 ? 'PDF' : 'PDFs'} · {courseQuizzes}{' '}
                        {courseQuizzes === 1 ? 'quiz' : 'quizzes'}
                      </p>
                    </div>

                    <div className="flex flex-col gap-gutter-md">
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center justify-between">
                          <span
                            className={`font-label text-label-md ${theme.subTextClass}`}
                          >
                            Mastery
                          </span>
                          <span
                            className={`font-label text-label-md ${theme.titleClass} tabular-nums`}
                          >
                            {course.mastery}%
                          </span>
                        </div>
                        <div
                          className={`w-full h-2 rounded-full ${theme.progressTrackClass} overflow-hidden`}
                          role="progressbar"
                          aria-valuenow={course.mastery}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={`${course.code} mastery ${course.mastery} percent`}
                        >
                          <div
                            className={`h-full rounded-full ${theme.progressFillClass}`}
                            style={{ width: `${course.mastery}%` }}
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => openTutor(course.id)}
                          className={`inline-flex items-center gap-1 font-label text-label-md ${theme.secondaryBtnClass} transition-colors`}
                        >
                          <span
                            className="material-symbols-outlined text-[16px]"
                            aria-hidden="true"
                          >
                            smart_toy
                          </span>
                          <span>Tutor</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => openCourse(course.id)}
                          style={theme.primaryBtnStyle}
                          className={`px-3.5 py-1.5 rounded-full font-label text-label-md transition-opacity ${theme.primaryBtnClass}`}
                        >
                          Continue
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Continue Studying */}
          <section
            aria-labelledby="continue-studying-heading"
            className="flex flex-col gap-gutter-lg"
          >
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <h2
                id="continue-studying-heading"
                className="font-headline text-headline-md text-light-on-surface"
              >
                Continue studying
              </h2>
              <button
                type="button"
                onClick={() => openCourse(state.courses[0]?.id || 'cs301')}
                className="font-label text-label-md text-light-primary-container hover:text-light-primary transition-colors duration-state-change ease-state-change shrink-0"
              >
                All {state.materials.length} PDFs →
              </button>
            </div>

            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md divide-y divide-light-outline-variant shadow-sm">
              {continueMaterials.map((mat, idx) => {
                const course = state.courses.find((c) => c.id === mat.courseId);
                const percent = Math.round(
                  (mat.currentPage / Math.max(1, mat.totalPages)) * 100,
                );
                const dash = ((percent / 100) * 125.7).toFixed(1);
                const ringColors =
                  mat.ringColor === 'teal'
                    ? { track: '#CCFBF1', stroke: '#0F766E', label: 'text-teal-deep' }
                    : mat.ringColor === 'violet'
                      ? {
                          track: '#EDE9FE',
                          stroke: '#6D28D9',
                          label: 'text-violet-electric',
                        }
                      : { track: '#DBEAFE', stroke: '#1D4ED8', label: 'text-cobalt' };

                const roundedEdge =
                  idx === 0
                    ? 'rounded-t-md'
                    : idx === continueMaterials.length - 1
                      ? 'rounded-b-md'
                      : '';

                return (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => openPdfReader(mat.id)}
                    className={`w-full text-left p-gutter-lg sm:p-card-padding flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-lg hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change ${roundedEdge}`}
                  >
                    <div className="flex items-center gap-gutter-lg min-w-0">
                      <div className="relative w-12 h-12 shrink-0 flex items-center justify-center">
                        <svg
                          width="48"
                          height="48"
                          viewBox="0 0 48 48"
                          aria-hidden="true"
                        >
                          <circle
                            cx="24"
                            cy="24"
                            r="20"
                            fill="none"
                            stroke={ringColors.track}
                            strokeWidth="4"
                          />
                          <circle
                            cx="24"
                            cy="24"
                            r="20"
                            fill="none"
                            stroke={ringColors.stroke}
                            strokeWidth="4"
                            strokeDasharray={`${dash} 125.7`}
                            strokeLinecap="round"
                            transform="rotate(-90 24 24)"
                          />
                        </svg>
                        <span className="absolute font-mono text-mono-sm text-light-on-surface tabular-nums">
                          {percent}%
                        </span>
                      </div>
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <span className={`font-mono text-mono-sm ${ringColors.label}`}>
                            {course?.code || 'COURSE'}
                          </span>
                          <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                            Page {mat.currentPage} of {mat.totalPages} ·{' '}
                            {mat.lastStudiedLabel}
                          </span>
                        </div>
                        <h3 className="font-title text-title-md text-light-on-surface truncate">
                          {mat.fileName}
                        </h3>
                      </div>
                    </div>
                    <span className="inline-flex items-center px-gutter-lg py-1.5 rounded bg-light-primary-soft text-light-on-primary-soft font-label text-label-md shrink-0 self-start sm:self-center">
                      Resume PDF
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right Column (4 cols): AI Tutor Spotlight + Quiz Activity */}
        <div className="lg:col-span-4 flex flex-col gap-section-gap">
          {/* AI Tutor Spotlight Card */}
          <section aria-labelledby="ai-tutor-heading">
            <div className="rounded-md bg-navy-deep text-on-navy-deep overflow-hidden shadow-md">
              <div
                style={{ background: 'linear-gradient(90deg, #6D28D9 0%, #DB2777 100%)' }}
                className="h-1.5 w-full"
              />

              <div className="p-card-padding flex flex-col gap-gutter-lg">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <div className="flex items-center gap-2.5">
                    <span
                      style={{
                        background: 'linear-gradient(135deg, #6D28D9 0%, #4338CA 100%)',
                      }}
                      className="w-8 h-8 rounded text-on-violet-electric flex items-center justify-center shrink-0"
                    >
                      <span
                        className="material-symbols-outlined text-[18px]"
                        aria-hidden="true"
                      >
                        smart_toy
                      </span>
                    </span>
                    <h2
                      id="ai-tutor-heading"
                      className="font-headline text-headline-md text-on-navy-deep"
                    >
                      AI Tutor
                    </h2>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-violet-soft text-violet-electric font-label text-label-sm">
                    {indexedCount} PDFs grounded
                  </span>
                </div>

                <div className="rounded bg-light-surface-container-lowest/10 p-3.5 flex flex-col gap-1.5">
                  <span className="font-mono text-mono-sm text-lime-sharp">
                    CS 301 · LECTURE 07, P. 14
                  </span>
                  <p className="font-body text-body-sm text-light-primary-soft text-pretty">
                    Memoization caches overlapping subproblems top-down, while tabulation
                    fills the DP table iteratively.
                  </p>
                </div>

                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => openTutor('cs301', 'Quiz me on optimal substructure')}
                    className="text-left px-3 py-2 rounded bg-light-surface-container-lowest/10 hover:bg-light-surface-container-lowest/15 text-on-navy-deep font-body text-body-sm transition-colors"
                  >
                    "Quiz me on optimal substructure"
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openTutor('neur204', 'Compare LTP and LTD in Chapter 5')
                    }
                    className="text-left px-3 py-2 rounded bg-light-surface-container-lowest/10 hover:bg-light-surface-container-lowest/15 text-on-navy-deep font-body text-body-sm transition-colors"
                  >
                    "Compare LTP and LTD in Chapter 5"
                  </button>
                </div>

                <form className="flex items-center gap-2 pt-1" onSubmit={handleQuickAsk}>
                  <input
                    type="text"
                    value={quickPrompt}
                    onChange={(e) => setQuickPrompt(e.target.value)}
                    aria-label="Ask AI Tutor a question"
                    placeholder="Ask across your PDFs..."
                    className="flex-1 min-w-0 px-3 py-2 rounded bg-light-surface-container-lowest text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:ring-2 focus:ring-lime-sharp"
                  />
                  <button
                    type="submit"
                    style={{
                      background: 'linear-gradient(135deg, #6D28D9 0%, #4338CA 100%)',
                    }}
                    className="px-4 py-2 rounded text-on-violet-electric font-label text-label-lg hover:opacity-95 transition-opacity shrink-0"
                  >
                    Ask
                  </button>
                </form>
              </div>
            </div>
          </section>

          {/* Quiz Activity */}
          <section
            aria-labelledby="quiz-activity-heading"
            className="flex flex-col gap-gutter-lg"
          >
            <div className="flex items-center justify-between gap-gutter-sm">
              <h2
                id="quiz-activity-heading"
                className="font-headline text-headline-md text-light-on-surface"
              >
                Quiz activity
              </h2>
              <button
                type="button"
                onClick={() => navigate('quizzes')}
                className="font-label text-label-md text-light-primary-container hover:text-light-primary transition-colors"
              >
                All quizzes →
              </button>
            </div>

            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-card-padding flex flex-col gap-gutter-lg shadow-sm">
              {featuredUpcoming ? (
                <div className="rounded bg-light-primary-soft p-gutter-lg flex flex-col gap-gutter-md">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-mono text-mono-sm text-light-on-primary-soft">
                        {featuredUpcoming.courseCode} · UPCOMING
                      </span>
                      <h3 className="font-headline text-title-md text-light-on-surface">
                        {featuredUpcoming.title}
                      </h3>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm shrink-0">
                      {featuredUpcoming.dueLabel || 'Upcoming'}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums text-balance">
                    {featuredUpcoming.questions.length} questions · From{' '}
                    {featuredUpcoming.sourceLabel}
                  </p>
                  <button
                    type="button"
                    onClick={() => startQuiz(featuredUpcoming.id)}
                    style={{
                      background: 'linear-gradient(135deg, #4338CA 0%, #6D28D9 100%)',
                    }}
                    className="w-full py-2 rounded text-light-on-primary font-label text-label-lg hover:opacity-95 transition-opacity"
                  >
                    Start quiz
                  </button>
                </div>
              ) : (
                <div className="rounded bg-light-primary-soft p-gutter-lg flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-md text-light-on-primary-soft">
                    All caught up!
                  </span>
                  <button
                    type="button"
                    onClick={() => navigate('quizzes')}
                    style={{
                      background: 'linear-gradient(135deg, #4338CA 0%, #6D28D9 100%)',
                    }}
                    className="w-full py-2 rounded text-light-on-primary font-label text-label-md hover:opacity-95"
                  >
                    Generate new practice quiz
                  </button>
                </div>
              )}

              {recentCompleted.map((qz) => {
                const pct = qz.scorePercent ?? 0;
                const dash = ((pct / 100) * 125.7).toFixed(1);
                return (
                  <button
                    key={qz.id}
                    type="button"
                    onClick={() => reviewQuiz(qz.id)}
                    className="w-full text-left flex items-center justify-between gap-gutter-md pt-gutter-md border-t border-light-outline-variant hover:bg-light-surface-container-low/50 rounded px-1 py-1 transition-colors"
                  >
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <span className="font-mono text-mono-sm text-light-on-surface-variant">
                        {qz.courseCode} · {(qz.completedDate || 'RECENT').toUpperCase()}
                      </span>
                      <h3 className="font-title text-title-md text-light-on-surface text-balance">
                        {qz.title}
                      </h3>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        {qz.reviewNote || 'View PDF explanations'}
                      </span>
                    </div>
                    <div className="relative w-12 h-12 shrink-0 flex items-center justify-center">
                      <svg
                        width="48"
                        height="48"
                        viewBox="0 0 48 48"
                        aria-label={`${pct} percent score`}
                      >
                        <circle
                          cx="24"
                          cy="24"
                          r="20"
                          fill="none"
                          stroke="#DCFCE7"
                          strokeWidth="4"
                        />
                        <circle
                          cx="24"
                          cy="24"
                          r="20"
                          fill="none"
                          stroke="#15803D"
                          strokeWidth="4"
                          strokeDasharray={`${dash} 125.7`}
                          strokeLinecap="round"
                          transform="rotate(-90 24 24)"
                        />
                      </svg>
                      <span className="absolute font-mono text-mono-sm text-success tabular-nums">
                        {pct}%
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};
