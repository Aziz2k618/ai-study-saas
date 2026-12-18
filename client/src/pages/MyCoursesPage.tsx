import React, { useMemo, useState } from 'react';
import { useStudy } from '../context/StudyContext';
import { COURSE_ACCENT_THEMES } from '../utils/courseThemes';

export const MyCoursesPage: React.FC = () => {
  const { state, navigate, openCourse, openTutor } = useStudy();

  const [activeSubject, setActiveSubject] = useState<string>('all');
  const [filterText, setFilterText] = useState<string>('');

  const subjects = useMemo(() => {
    const unique = Array.from(new Set(state.courses.map((c) => c.subject)));
    return unique;
  }, [state.courses]);

  const filteredCourses = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    return state.courses.filter((c) => {
      const matchSubject = activeSubject === 'all' || c.subject === activeSubject;
      const matchQuery =
        !q ||
        c.code.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.subject.toLowerCase().includes(q);
      return matchSubject && matchQuery;
    });
  }, [state.courses, activeSubject, filterText]);

  const resetFilters = () => {
    setActiveSubject('all');
    setFilterText('');
  };

  return (
    <main className="flex-1 p-gutter-lg lg:p-page-padding max-w-[1400px] w-full mx-auto flex flex-col gap-section-gap">
      {/* Page Title + Create Course CTA */}
      <section
        aria-labelledby="courses-heading"
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-lg"
      >
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-mono-sm text-light-primary-container">
            {state.user.term.toUpperCase()} · {state.courses.length} ACTIVE{' '}
            {state.courses.length === 1 ? 'COURSE' : 'COURSES'}
          </span>
          <h1
            id="courses-heading"
            className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance"
          >
            My Courses
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Organize your semester coursework, uploaded PDF materials, and AI-grounded
            mastery progress.
          </p>
        </div>

        <div className="shrink-0">
          <button
            type="button"
            onClick={() => navigate('create-course')}
            style={{ background: 'linear-gradient(135deg, #4338CA 0%, #6D28D9 100%)' }}
            className="inline-flex items-center justify-center gap-gutter-sm px-5 py-2.5 rounded text-light-on-primary font-label text-label-lg shadow-sm hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-opacity duration-state-change ease-state-change"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              add
            </span>
            <span>Create Course</span>
          </button>
        </div>
      </section>

      {/* Search & Category Filter Bar */}
      <section
        aria-label="Filter courses"
        className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg"
      >
        <div
          className="flex flex-wrap items-center gap-gutter-sm"
          role="tablist"
          aria-label="Course subjects"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeSubject === 'all'}
            onClick={() => setActiveSubject('all')}
            className={`px-gutter-lg py-2 rounded-full font-label text-label-md transition-colors duration-state-change ease-state-change ${
              activeSubject === 'all'
                ? 'bg-navy-deep text-on-navy-deep'
                : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            All courses ({state.courses.length})
          </button>
          {subjects.map((subject) => (
            <button
              key={subject}
              type="button"
              role="tab"
              aria-selected={activeSubject === subject}
              onClick={() => setActiveSubject(subject)}
              className={`px-gutter-lg py-2 rounded-full font-label text-label-md transition-colors duration-state-change ease-state-change ${
                activeSubject === subject
                  ? 'bg-navy-deep text-on-navy-deep'
                  : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              {subject}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72 shrink-0">
          <span
            className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          >
            filter_list
          </span>
          <input
            type="search"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            aria-label="Filter courses by title or code"
            placeholder="Filter by course or code..."
            className="w-full pl-10 pr-4 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary-container focus:outline-none focus:ring-2 focus:ring-light-primary-soft transition-colors duration-state-change ease-state-change"
          />
        </div>
      </section>

      {/* Responsive Course Cards Grid or Empty State */}
      {filteredCourses.length > 0 ? (
        <section
          aria-label="Course library"
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-lg items-stretch"
        >
          {filteredCourses.map((course) => {
            const theme = COURSE_ACCENT_THEMES[course.accent];
            const pdfCount = state.materials.filter(
              (m) => m.courseId === course.id,
            ).length;
            const completedQuizCount = state.quizzes.filter(
              (q) => q.courseId === course.id && q.status === 'completed',
            ).length;

            return (
              <article
                key={course.id}
                style={theme.style}
                className={`h-full rounded-md ${theme.cardClass} p-card-padding flex flex-col justify-between gap-6 shadow-sm`}
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full ${theme.badgeClass} font-mono text-mono-sm`}
                    >
                      {course.code}
                    </span>
                    <span className={`font-label text-label-sm ${theme.subTextClass}`}>
                      {course.subject}
                    </span>
                  </div>
                  <h2
                    className={`font-headline text-title-lg ${theme.titleClass} text-balance`}
                  >
                    {course.title}
                  </h2>
                  <p
                    className={`font-body text-body-sm ${theme.subTextClass} tabular-nums`}
                  >
                    {pdfCount} {pdfCount === 1 ? 'PDF' : 'PDFs'} uploaded ·{' '}
                    {completedQuizCount} {completedQuizCount === 1 ? 'quiz' : 'quizzes'}{' '}
                    completed
                  </p>
                </div>

                <div className="flex flex-col gap-gutter-md">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <span className={`font-label text-label-md ${theme.subTextClass}`}>
                        Course mastery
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

                  <div
                    className={`flex items-center justify-between gap-2 pt-gutter-sm border-t ${theme.dividerClass}`}
                  >
                    <button
                      type="button"
                      onClick={() => openTutor(course.id)}
                      className={`inline-flex items-center gap-1.5 font-label text-label-md ${theme.secondaryBtnClass} transition-colors`}
                    >
                      <span
                        className="material-symbols-outlined text-[16px]"
                        aria-hidden="true"
                      >
                        smart_toy
                      </span>
                      <span>Ask AI Tutor</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openCourse(course.id)}
                      style={theme.primaryBtnStyle}
                      className={`px-4 py-1.5 rounded-full font-label text-label-md transition-opacity ${theme.primaryBtnClass}`}
                    >
                      Open Course
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      ) : (
        <section aria-label="No courses found">
          <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-8 flex flex-col items-center text-center gap-gutter-md shadow-sm">
            <span className="w-12 h-12 rounded-full bg-light-primary-soft text-light-on-primary-soft flex items-center justify-center">
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                menu_book
              </span>
            </span>
            <div className="flex flex-col gap-gutter-xs max-w-md">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                No courses match your selection
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Create a new course to upload PDF lecture notes, generate grounded
                quizzes, and ask the AI Tutor.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-xs">
              <button
                type="button"
                onClick={resetFilters}
                className="px-gutter-lg py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low"
              >
                Reset filters
              </button>
              <button
                type="button"
                onClick={() => navigate('create-course')}
                style={{
                  background: 'linear-gradient(135deg, #4338CA 0%, #6D28D9 100%)',
                }}
                className="inline-flex items-center gap-gutter-sm px-5 py-2 rounded text-light-on-primary font-label text-label-lg hover:opacity-95"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                >
                  add
                </span>
                <span>Create Course</span>
              </button>
            </div>
          </div>
        </section>
      )}
    </main>
  );
};
