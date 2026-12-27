import React, { useMemo, useState } from 'react';
import { useStudy } from '../context/StudyContext';

export const QuizzesPage: React.FC = () => {
  const { state, startQuiz, reviewQuiz, resetQuizForRetry, generateQuiz } = useStudy();

  const [courseFilter, setCourseFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'upcoming' | 'completed'>(
    'all',
  );

  const [genModalOpen, setGenModalOpen] = useState(false);
  const [genCourseId, setGenCourseId] = useState<string>(state.courses[0]?.id || 'cs301');
  const [genSourceMatId, setGenSourceMatId] = useState<string>('all');
  const [genCount, setGenCount] = useState<number>(
    state.preferences.defaultQuizLength || 5,
  );

  const completedAll = useMemo(
    () => state.quizzes.filter((q) => q.status === 'completed'),
    [state.quizzes],
  );

  const avgScore = useMemo(() => {
    if (completedAll.length === 0) return 86;
    const sum = completedAll.reduce((acc, q) => acc + (q.scorePercent || 0), 0);
    return Math.round(sum / completedAll.length);
  }, [completedAll]);

  const filteredUpcoming = useMemo(
    () =>
      state.quizzes.filter(
        (q) =>
          q.status === 'upcoming' &&
          (courseFilter === 'all' || q.courseCode === courseFilter) &&
          (statusFilter === 'all' || statusFilter === 'upcoming'),
      ),
    [state.quizzes, courseFilter, statusFilter],
  );

  const filteredCompleted = useMemo(
    () =>
      state.quizzes.filter(
        (q) =>
          q.status === 'completed' &&
          (courseFilter === 'all' || q.courseCode === courseFilter) &&
          (statusFilter === 'all' || statusFilter === 'completed'),
      ),
    [state.quizzes, courseFilter, statusFilter],
  );

  const genCourseMaterials = useMemo(
    () =>
      state.materials.filter((m) => m.courseId === genCourseId && m.status === 'indexed'),
    [state.materials, genCourseId],
  );

  const avgDash = ((avgScore / 100) * 138.2).toFixed(1);

  const handleGenerateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (genCourseMaterials.length === 0) return;
    const qz = generateQuiz(genCourseId, genSourceMatId, genCount);
    setGenModalOpen(false);
    startQuiz(qz.id);
  };

  return (
    <main className="flex-1 p-gutter-lg lg:p-page-padding max-w-[1400px] w-full mx-auto flex flex-col gap-section-gap">
      {/* Page Title, Subtitle & Generate Quiz CTA */}
      <section
        aria-labelledby="quizzes-heading"
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-lg"
      >
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-mono-sm text-light-primary-container">
            PRACTICE & ASSESSMENT · {completedAll.length} COMPLETED
          </span>
          <h1
            id="quizzes-heading"
            className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance"
          >
            Quizzes
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Practice with AI-generated quizzes grounded in your uploaded PDFs and review
            missed concepts.
          </p>
        </div>

        <div className="shrink-0">
          <button
            type="button"
            onClick={() => setGenModalOpen(true)}
            style={{ background: 'linear-gradient(135deg, #4338CA 0%, #6D28D9 100%)' }}
            className="inline-flex items-center justify-center gap-gutter-sm px-5 py-2.5 rounded text-light-on-primary font-label text-label-lg shadow-sm hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-opacity duration-state-change ease-state-change"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              bolt
            </span>
            <span>Generate Quiz</span>
          </button>
        </div>
      </section>

      {/* Quiz History Summary Strip + Course Selector */}
      <section
        aria-label="Quiz performance and filters"
        className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center"
      >
        <div
          style={{ background: 'linear-gradient(135deg, #312E81 0%, #6D28D9 100%)' }}
          className="lg:col-span-5 rounded-md p-gutter-lg text-light-on-primary flex items-center justify-between gap-gutter-md shadow-sm"
        >
          <div className="flex items-center gap-gutter-lg">
            <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
              <svg
                width="56"
                height="56"
                viewBox="0 0 56 56"
                aria-label={`${avgScore} percent average quiz score`}
              >
                <circle
                  cx="28"
                  cy="28"
                  r="22"
                  fill="none"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="5"
                />
                <circle
                  cx="28"
                  cy="28"
                  r="22"
                  fill="none"
                  stroke="#BEF264"
                  strokeWidth="5"
                  strokeDasharray={`${avgDash} 138.2`}
                  strokeLinecap="round"
                  transform="rotate(-90 28 28)"
                />
              </svg>
              <span className="absolute font-mono text-mono-sm text-light-on-primary tabular-nums">
                {avgScore}%
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-title-md text-light-on-primary">
                Quiz history average
              </span>
              <span className="font-body text-body-sm text-light-primary-soft tabular-nums">
                {completedAll.length} completed · +4% vs. last month
              </span>
            </div>
          </div>
          <span className="hidden sm:inline-flex px-2.5 py-1 rounded-full bg-lime-sharp text-on-lime-sharp font-label text-label-sm shrink-0">
            Top 15%
          </span>
        </div>

        <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md shadow-sm">
          <div className="flex items-center gap-gutter-sm flex-1 min-w-0">
            <label
              htmlFor="quiz-course-filter"
              className="font-label text-label-md text-light-on-surface-variant shrink-0"
            >
              Course:
            </label>
            <select
              id="quiz-course-filter"
              value={courseFilter}
              onChange={(e) => setCourseFilter(e.target.value)}
              className="w-full sm:w-auto min-w-0 flex-1 px-3 py-2 rounded bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface focus:border-light-primary-container focus:outline-none focus:ring-2 focus:ring-light-primary-soft"
            >
              <option value="all">All Courses ({state.quizzes.length})</option>
              {state.courses.map((c) => {
                const count = state.quizzes.filter((q) => q.courseCode === c.code).length;
                return (
                  <option key={c.id} value={c.code}>
                    {c.code} · {c.title} ({count})
                  </option>
                );
              })}
            </select>
          </div>

          <div
            className="flex flex-wrap items-center gap-gutter-xs shrink-0"
            role="tablist"
            aria-label="Quiz status"
          >
            {(['all', 'upcoming', 'completed'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={statusFilter === tab}
                onClick={() => setStatusFilter(tab)}
                className={`px-3 py-1.5 rounded-full font-label text-label-sm capitalize transition-colors ${
                  statusFilter === tab
                    ? 'bg-navy-deep text-on-navy-deep'
                    : 'bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Quizzes Section */}
      {filteredUpcoming.length > 0 && (
        <section
          aria-labelledby="upcoming-heading"
          className="flex flex-col gap-gutter-lg"
        >
          <div className="flex items-center justify-between gap-2">
            <h2
              id="upcoming-heading"
              className="font-headline text-headline-md text-light-on-surface"
            >
              Upcoming quizzes
            </h2>
            <span className="font-mono text-mono-sm text-light-primary-container tabular-nums">
              {filteredUpcoming.length} DUE THIS WEEK
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {filteredUpcoming.map((qz, idx) => {
              const isHighlight = idx === 0;
              return isHighlight ? (
                <article
                  key={qz.id}
                  style={{
                    background: 'linear-gradient(135deg, #1D4ED8 0%, #312E81 100%)',
                  }}
                  className="h-full rounded-md text-on-cobalt p-card-padding flex flex-col justify-between gap-gutter-lg shadow-sm"
                >
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-navy-deep text-on-navy-deep font-mono text-mono-sm">
                        {qz.courseCode}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm">
                        {qz.dueLabel || 'Upcoming'}
                      </span>
                    </div>
                    <h3 className="font-headline text-title-lg text-on-cobalt text-balance">
                      {qz.title}
                    </h3>
                    <p className="font-body text-body-sm text-cobalt-soft tabular-nums">
                      {qz.courseTitle} · {qz.questions.length} questions · ~
                      {qz.durationMinutes} min
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-surface-container-lowest/15">
                    <span className="font-body text-body-sm text-cobalt-soft">
                      Source: {qz.sourceLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => startQuiz(qz.id)}
                      className="px-4 py-2 rounded-full bg-lime-sharp text-on-lime-sharp font-label text-label-md hover:opacity-90 transition-opacity shrink-0"
                    >
                      Start Quiz
                    </button>
                  </div>
                </article>
              ) : (
                <article
                  key={qz.id}
                  className="h-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-card-padding flex flex-col justify-between gap-gutter-lg shadow-sm"
                >
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-teal-soft text-teal-deep font-mono text-mono-sm">
                        {qz.courseCode}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-light-primary-soft text-light-on-primary-soft font-label text-label-sm">
                        {qz.dueLabel || 'Upcoming'}
                      </span>
                    </div>
                    <h3 className="font-headline text-title-lg text-light-on-surface text-balance">
                      {qz.title}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                      {qz.courseTitle} · {qz.questions.length} questions · ~
                      {qz.durationMinutes} min
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      Source: {qz.sourceLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => startQuiz(qz.id)}
                      style={{
                        background: 'linear-gradient(135deg, #4338CA 0%, #6D28D9 100%)',
                      }}
                      className="px-4 py-2 rounded-full text-light-on-primary font-label text-label-md hover:opacity-95 transition-opacity shrink-0"
                    >
                      Start Quiz
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Completed Quizzes Section */}
      {filteredCompleted.length > 0 && (
        <section
          aria-labelledby="completed-heading"
          className="flex flex-col gap-gutter-lg"
        >
          <div className="flex items-center justify-between gap-2">
            <h2
              id="completed-heading"
              className="font-headline text-headline-md text-light-on-surface"
            >
              Completed quiz history
            </h2>
            <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
              {filteredCompleted.length} RECENT
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {filteredCompleted.map((qz) => {
              const score = qz.scorePercent ?? 0;
              const isHigh = score >= 80;
              const dash = ((score / 100) * 138.2).toFixed(1);
              const correct =
                qz.correctCount ??
                qz.questions.filter((q, idx) => qz.userAnswers[idx] === q.correctIndex)
                  .length;

              return (
                <article
                  key={qz.id}
                  className="h-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-card-padding flex flex-col justify-between gap-gutter-lg shadow-sm"
                >
                  <div className="flex items-start justify-between gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs min-w-0">
                      <div className="flex flex-wrap items-center gap-gutter-sm">
                        <span
                          className={`font-mono text-mono-sm ${
                            qz.courseCode === 'NEUR 204'
                              ? 'text-teal-deep'
                              : qz.courseCode === 'STAT 310'
                                ? 'text-violet-electric'
                                : qz.courseCode === 'CS 301'
                                  ? 'text-cobalt'
                                  : 'text-light-primary-container'
                          }`}
                        >
                          {qz.courseCode}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full font-label text-label-sm ${
                            isHigh
                              ? 'bg-success-container text-on-success-container'
                              : 'bg-cobalt-soft text-cobalt'
                          }`}
                        >
                          Completed · {qz.completedDate || 'Recent'}
                        </span>
                      </div>
                      <h3 className="font-headline text-title-lg text-light-on-surface text-balance">
                        {qz.title}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                        {qz.courseTitle} · {qz.questions.length} questions · {correct}/
                        {qz.questions.length} correct
                      </p>
                    </div>

                    <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
                      <svg
                        width="56"
                        height="56"
                        viewBox="0 0 56 56"
                        aria-label={`${score} percent score`}
                      >
                        <circle
                          cx="28"
                          cy="28"
                          r="22"
                          fill="none"
                          stroke={isHigh ? '#DCFCE7' : '#DBEAFE'}
                          strokeWidth="5"
                        />
                        <circle
                          cx="28"
                          cy="28"
                          r="22"
                          fill="none"
                          stroke={isHigh ? '#15803D' : '#1D4ED8'}
                          strokeWidth="5"
                          strokeDasharray={`${dash} 138.2`}
                          strokeLinecap="round"
                          transform="rotate(-90 28 28)"
                        />
                      </svg>
                      <span
                        className={`absolute font-mono text-mono-sm tabular-nums ${
                          isHigh ? 'text-success' : 'text-cobalt'
                        }`}
                      >
                        {score}%
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-end gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
                    <button
                      type="button"
                      onClick={() => resetQuizForRetry(qz.id)}
                      className="px-3.5 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low"
                    >
                      Retry quiz
                    </button>
                    <button
                      type="button"
                      onClick={() => reviewQuiz(qz.id)}
                      className="px-3.5 py-1.5 rounded bg-light-primary-soft text-light-on-primary-soft font-label text-label-md hover:opacity-90"
                    >
                      Review Answers
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Empty State */}
      {filteredUpcoming.length === 0 && filteredCompleted.length === 0 && (
        <section aria-label="No quizzes found">
          <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-8 flex flex-col items-center text-center gap-gutter-md shadow-sm">
            <span className="w-12 h-12 rounded-full bg-light-primary-soft text-light-on-primary-soft flex items-center justify-center">
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                quiz
              </span>
            </span>
            <div className="flex flex-col gap-1 max-w-md">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                No quizzes for this selection
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Generate a custom practice quiz from your uploaded PDFs to test your
                understanding and track mastery.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-xs">
              <button
                type="button"
                onClick={() => {
                  setCourseFilter('all');
                  setStatusFilter('all');
                }}
                className="px-gutter-lg py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low"
              >
                Reset filters
              </button>
              <button
                type="button"
                onClick={() => setGenModalOpen(true)}
                style={{
                  background: 'linear-gradient(135deg, #4338CA 0%, #6D28D9 100%)',
                }}
                className="inline-flex items-center gap-gutter-sm px-5 py-2 rounded text-light-on-primary font-label text-label-lg hover:opacity-95"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                >
                  bolt
                </span>
                <span>Generate Quiz</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Generate Quiz Modal */}
      {genModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-gutter-lg bg-light-scrim/40"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quiz-modal-title"
          onClick={() => setGenModalOpen(false)}
        >
          <div
            className="w-full max-w-md bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-card-padding shadow-lg flex flex-col gap-gutter-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2
                id="quiz-modal-title"
                className="font-headline text-headline-md text-light-on-surface"
              >
                Generate AI Quiz
              </h2>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setGenModalOpen(false)}
                className="w-8 h-8 rounded flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low"
              >
                <span
                  className="material-symbols-outlined text-[20px]"
                  aria-hidden="true"
                >
                  close
                </span>
              </button>
            </div>

            <form className="flex flex-col gap-gutter-md" onSubmit={handleGenerateSubmit}>
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="modal-quiz-course"
                  className="font-label text-label-md text-light-on-surface"
                >
                  Course
                </label>
                <select
                  id="modal-quiz-course"
                  value={genCourseId}
                  onChange={(e) => {
                    setGenCourseId(e.target.value);
                    setGenSourceMatId('all');
                  }}
                  className="w-full px-3 py-2 rounded bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface focus:border-light-primary-container focus:outline-none focus:ring-2 focus:ring-light-primary-soft"
                >
                  {state.courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.code} · {c.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="modal-quiz-material"
                  className="font-label text-label-md text-light-on-surface"
                >
                  Source material
                </label>
                <select
                  id="modal-quiz-material"
                  value={genSourceMatId}
                  onChange={(e) => setGenSourceMatId(e.target.value)}
                  className="w-full px-3 py-2 rounded bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface focus:border-light-primary-container focus:outline-none focus:ring-2 focus:ring-light-primary-soft"
                >
                  <option value="all">
                    All indexed PDFs ({genCourseMaterials.length})
                  </option>
                  {genCourseMaterials.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.fileName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="modal-quiz-count"
                  className="font-label text-label-md text-light-on-surface"
                >
                  Question count
                </label>
                <select
                  id="modal-quiz-count"
                  value={genCount}
                  onChange={(e) => setGenCount(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface focus:border-light-primary-container focus:outline-none focus:ring-2 focus:ring-light-primary-soft"
                >
                  <option value={3}>3 questions (~4 min)</option>
                  <option value={5}>5 questions (~7 min)</option>
                  <option value={8}>8 questions (~11 min)</option>
                </select>
              </div>

              {genCourseMaterials.length === 0 && (
                <p role="status" className="font-body text-body-sm text-light-on-surface-variant">
                  This course has no indexed PDFs yet. Index a PDF in its Course Workspace to generate a grounded quiz.
                </p>
              )}

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setGenModalOpen(false)}
                  className="px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={genCourseMaterials.length === 0}
                  style={{
                    background: 'linear-gradient(135deg, #4338CA 0%, #6D28D9 100%)',
                  }}
                  className="px-4 py-2 rounded text-light-on-primary font-label text-label-lg hover:opacity-95 disabled:opacity-45 disabled:cursor-not-allowed"
                >
                  Start Quiz
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
};
