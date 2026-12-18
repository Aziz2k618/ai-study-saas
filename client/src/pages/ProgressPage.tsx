import React, { useMemo, useState } from 'react';
import { useStudy } from '../context/StudyContext';

type TimeRange = '7d' | '30d' | 'sem';

const STUDY_DATASETS: Record<
  TimeRange,
  {
    subtitle: string;
    avgLabel: string;
    bars: Array<{ label: string; hours: number; peak: boolean }>;
  }
> = {
  '7d': {
    subtitle: 'Daily focused hours · Peak: Thu (3.8 hrs)',
    avgLabel: 'Avg 2.6h / day',
    bars: [
      { label: 'Mon', hours: 2.2, peak: false },
      { label: 'Tue', hours: 2.9, peak: false },
      { label: 'Wed', hours: 1.8, peak: false },
      { label: 'Thu', hours: 3.8, peak: true },
      { label: 'Fri', hours: 2.6, peak: false },
      { label: 'Sat', hours: 2.1, peak: false },
      { label: 'Sun', hours: 3.1, peak: false },
    ],
  },
  '30d': {
    subtitle: 'Weekly averages · Peak: Week 4 (21.2 hrs)',
    avgLabel: 'Avg 17.5h / wk',
    bars: [
      { label: 'W1', hours: 14.5, peak: false },
      { label: 'W2', hours: 16.8, peak: false },
      { label: 'W3', hours: 17.4, peak: false },
      { label: 'W4', hours: 21.2, peak: true },
    ],
  },
  sem: {
    subtitle: 'Monthly totals · Peak: Nov (74.0 hrs)',
    avgLabel: 'Avg 61.8h / mo',
    bars: [
      { label: 'Sep', hours: 52.0, peak: false },
      { label: 'Oct', hours: 66.5, peak: false },
      { label: 'Nov', hours: 74.0, peak: true },
      { label: 'Dec', hours: 54.5, peak: false },
    ],
  },
};

export const ProgressPage: React.FC = () => {
  const { state, navigate, openCourse, reviewQuiz } = useStudy();
  const [range, setRange] = useState<TimeRange>('7d');

  const completedQuizzes = useMemo(
    () => state.quizzes.filter((q) => q.status === 'completed'),
    [state.quizzes],
  );

  const avgQuizAccuracy = useMemo(() => {
    if (completedQuizzes.length === 0) return 86;
    const sum = completedQuizzes.reduce((acc, q) => acc + (q.scorePercent || 0), 0);
    return Math.round(sum / completedQuizzes.length);
  }, [completedQuizzes]);

  const overallMastery = useMemo(() => {
    if (state.courses.length === 0) return 78;
    const sum = state.courses.reduce((acc, c) => acc + c.mastery, 0);
    return Math.round(sum / state.courses.length);
  }, [state.courses]);

  const masteryDash = ((overallMastery / 100) * 201.1).toFixed(1);
  const currentDataset = STUDY_DATASETS[range];
  const maxBarVal = Math.max(...currentDataset.bars.map((b) => b.hours));

  return (
    <main className="flex-1 p-gutter-lg lg:p-page-padding max-w-[1400px] w-full mx-auto flex flex-col gap-section-gap">
      {/* Page Title & Timeframe Filter */}
      <section
        aria-labelledby="analytics-heading"
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-lg"
      >
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-mono-sm text-light-primary-container">
            LEARNING ANALYTICS · {state.user.term.toUpperCase()}
          </span>
          <h1
            id="analytics-heading"
            className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance"
          >
            Progress & Analytics
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Track your course mastery, weekly study rhythm, and quiz accuracy trends.
          </p>
        </div>

        <div
          role="group"
          aria-label="Analytics timeframe"
          className="inline-flex items-center p-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant shadow-sm self-start sm:self-auto"
        >
          {(
            [
              { key: '7d', label: '7 Days' },
              { key: '30d', label: '30 Days' },
              { key: 'sem', label: 'Semester' },
            ] as const
          ).map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setRange(item.key)}
              className={`px-3.5 py-1.5 rounded-full font-label text-label-sm transition-colors duration-state-change ease-state-change ${
                range === item.key
                  ? 'bg-navy-deep text-on-navy-deep'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>

      {/* Top KPI Bento Grid */}
      <section
        aria-label="Key learning metrics"
        className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch"
      >
        {/* Overall Learning Progress Hero Card */}
        <div
          style={{
            background: 'linear-gradient(135deg, #312E81 0%, #4338CA 55%, #6D28D9 100%)',
          }}
          className="lg:col-span-5 rounded-md p-card-padding text-light-on-primary shadow-sm flex flex-col justify-between gap-gutter-lg h-full"
        >
          <div className="flex items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-lg">
              <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
                <svg
                  width="80"
                  height="80"
                  viewBox="0 0 80 80"
                  aria-label={`${overallMastery} percent overall learning progress`}
                >
                  <circle
                    cx="40"
                    cy="40"
                    r="32"
                    fill="none"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="7"
                  />
                  <circle
                    cx="40"
                    cy="40"
                    r="32"
                    fill="none"
                    stroke="#BEF264"
                    strokeWidth="7"
                    strokeDasharray={`${masteryDash} 201.1`}
                    strokeLinecap="round"
                    transform="rotate(-90 40 40)"
                  />
                </svg>
                <span className="absolute font-stat text-title-lg text-light-on-primary tabular-nums">
                  {overallMastery}%
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-lime-sharp">
                  Overall Learning Progress
                </span>
                <h2 className="font-headline text-headline-md text-light-on-primary text-balance">
                  On track for Fall finals
                </h2>
                <span className="font-body text-body-sm text-light-primary-soft tabular-nums">
                  +6% mastery gained this week
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-gutter-md pt-gutter-md border-t border-light-on-primary/15">
            <div className="rounded bg-navy-deep/35 px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
              <span className="font-body text-body-sm text-light-primary-soft">
                Total courses
              </span>
              <span className="font-stat text-headline-md text-light-on-primary tabular-nums">
                {state.courses.length}
              </span>
            </div>
            <div className="rounded bg-navy-deep/35 px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
              <span className="font-body text-body-sm text-light-primary-soft">
                Quizzes done
              </span>
              <span className="font-stat text-headline-md text-lime-sharp tabular-nums">
                {completedQuizzes.length}
              </span>
            </div>
          </div>
        </div>

        {/* Right 7 cols: 3 Metric Cards */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-gutter-lg items-stretch">
          {/* Average Quiz Accuracy */}
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-card-padding shadow-sm flex flex-col justify-between gap-gutter-md h-full">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="w-10 h-10 rounded bg-cobalt-soft text-cobalt flex items-center justify-center shrink-0">
                <span
                  className="material-symbols-outlined text-[20px]"
                  aria-hidden="true"
                >
                  target
                </span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm tabular-nums">
                +4%
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-stat text-stat-xl text-light-on-surface tabular-nums">
                {avgQuizAccuracy}%
              </span>
              <span className="font-label text-label-md text-light-on-surface-variant">
                Average quiz accuracy
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-light-surface-container overflow-hidden">
              <div
                className="h-full rounded-full bg-cobalt"
                style={{ width: `${avgQuizAccuracy}%` }}
              />
            </div>
          </article>

          {/* Weekly Study Time */}
          <article
            style={{ background: 'linear-gradient(135deg, #1D4ED8 0%, #312E81 100%)' }}
            className="rounded-md p-card-padding text-on-cobalt shadow-sm flex flex-col justify-between gap-gutter-md h-full"
          >
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="w-10 h-10 rounded bg-light-on-primary/15 text-lime-sharp flex items-center justify-center shrink-0">
                <span
                  className="material-symbols-outlined text-[20px]"
                  aria-hidden="true"
                >
                  schedule
                </span>
              </span>
              <span className="font-mono text-mono-sm text-light-primary-soft tabular-nums">
                {Math.min(
                  100,
                  Math.round(
                    (18.5 / Math.max(1, state.preferences.weeklyGoalHours)) * 100,
                  ),
                )}
                % goal
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-stat text-stat-xl text-on-cobalt tabular-nums">
                18.5h
              </span>
              <span className="font-label text-label-md text-light-primary-soft">
                Weekly study time
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-light-on-primary/20 overflow-hidden">
              <div
                className="h-full rounded-full bg-lime-sharp"
                style={{
                  width: `${Math.min(
                    100,
                    Math.round(
                      (18.5 / Math.max(1, state.preferences.weeklyGoalHours)) * 100,
                    ),
                  )}%`,
                }}
              />
            </div>
          </article>

          {/* Study Streak */}
          <article className="rounded-md bg-navy-deep text-on-navy-deep p-card-padding shadow-sm flex flex-col justify-between gap-gutter-md h-full">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="w-10 h-10 rounded bg-lime-sharp text-on-lime-sharp flex items-center justify-center shrink-0">
                <span
                  className="material-symbols-outlined text-[20px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  local_fire_department
                </span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-lime-sharp/20 text-lime-sharp font-label text-label-sm">
                Active
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-stat text-stat-xl text-on-navy-deep tabular-nums">
                14 days
              </span>
              <span className="font-label text-label-md text-light-inverse-primary">
                Current study streak
              </span>
            </div>
            <span className="font-body text-body-sm text-light-inverse-primary tabular-nums">
              Best streak: 21 days
            </span>
          </article>
        </div>
      </section>

      {/* Charts Row */}
      <section
        aria-label="Study and quiz performance charts"
        className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch"
      >
        {/* Study Activity Bar Chart */}
        <article className="lg:col-span-6 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-card-padding shadow-sm flex flex-col justify-between gap-gutter-lg h-full">
          <div className="flex flex-wrap items-start justify-between gap-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Study activity
              </h2>
              <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                {currentDataset.subtitle}
              </span>
            </div>
            <span className="px-3 py-1 rounded-full bg-light-primary-soft text-light-primary font-label text-label-sm tabular-nums">
              {currentDataset.avgLabel}
            </span>
          </div>

          <div className="flex items-end justify-between gap-gutter-sm sm:gap-gutter-md h-52 pt-gutter-lg border-b border-light-outline-variant px-gutter-xs">
            {currentDataset.bars.map((bar) => {
              const heightPct = Math.max(18, Math.round((bar.hours / maxBarVal) * 100));
              return (
                <div
                  key={bar.label}
                  className="flex-1 flex flex-col items-center justify-end gap-gutter-xs h-full"
                >
                  <span
                    className={`font-mono text-mono-sm tabular-nums ${
                      bar.peak ? 'text-light-primary' : 'text-light-on-surface-variant'
                    }`}
                  >
                    {bar.hours}h
                  </span>
                  <div className="w-full max-w-12 flex-1 flex items-end">
                    <div
                      className="w-full rounded-t transition-all duration-state-change ease-state-change"
                      style={{
                        height: `${heightPct}%`,
                        background: bar.peak
                          ? 'linear-gradient(180deg, #6D28D9 0%, #312E81 100%)'
                          : 'linear-gradient(180deg, #1D4ED8 0%, #4338CA 100%)',
                        opacity: bar.peak ? 1 : 0.82,
                      }}
                    />
                  </div>
                  <span
                    className={`pt-1 ${
                      bar.peak
                        ? 'font-label text-label-sm text-light-on-surface'
                        : 'font-body text-body-sm text-light-on-surface-variant'
                    }`}
                  >
                    {bar.label}
                  </span>
                </div>
              );
            })}
          </div>
        </article>

        {/* Quiz Performance Line Chart */}
        <article className="lg:col-span-6 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-card-padding shadow-sm flex flex-col justify-between gap-gutter-lg h-full">
          <div className="flex flex-wrap items-start justify-between gap-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Quiz performance trend
              </h2>
              <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                Accuracy across your last 7 graded quizzes
              </span>
            </div>
            <span className="px-3 py-1 rounded-full bg-teal-soft text-teal-deep font-label text-label-sm tabular-nums">
              +16% trend
            </span>
          </div>

          <div className="w-full overflow-hidden">
            <svg
              viewBox="0 0 520 210"
              className="w-full h-52"
              role="img"
              aria-label="Quiz accuracy line chart rising from 74 percent to 92 percent"
            >
              <defs>
                <linearGradient id="quizAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6D28D9" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#6D28D9" stopOpacity="0.01" />
                </linearGradient>
                <linearGradient id="quizStrokeGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#1D4ED8" />
                  <stop offset="100%" stopColor="#6D28D9" />
                </linearGradient>
              </defs>

              <line
                x1="44"
                y1="24"
                x2="500"
                y2="24"
                stroke="#E2E8F0"
                strokeDasharray="4 4"
              />
              <line
                x1="44"
                y1="74"
                x2="500"
                y2="74"
                stroke="#E2E8F0"
                strokeDasharray="4 4"
              />
              <line
                x1="44"
                y1="124"
                x2="500"
                y2="124"
                stroke="#E2E8F0"
                strokeDasharray="4 4"
              />
              <line x1="44" y1="174" x2="500" y2="174" stroke="#CBD5E1" />

              <text
                x="6"
                y="28"
                fill="#64748B"
                fontFamily="JetBrains Mono, monospace"
                fontSize="11"
              >
                100%
              </text>
              <text
                x="12"
                y="78"
                fill="#64748B"
                fontFamily="JetBrains Mono, monospace"
                fontSize="11"
              >
                85%
              </text>
              <text
                x="12"
                y="128"
                fill="#64748B"
                fontFamily="JetBrains Mono, monospace"
                fontSize="11"
              >
                70%
              </text>
              <text
                x="12"
                y="178"
                fill="#64748B"
                fontFamily="JetBrains Mono, monospace"
                fontSize="11"
              >
                55%
              </text>

              <path
                d="M 64 114 L 136 98 L 208 106 L 280 78 L 352 62 L 424 72 L 490 48 L 490 174 L 64 174 Z"
                fill="url(#quizAreaGrad)"
              />
              <path
                d="M 64 114 L 136 98 L 208 106 L 280 78 L 352 62 L 424 72 L 490 48"
                fill="none"
                stroke="url(#quizStrokeGrad)"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <circle
                cx="64"
                cy="114"
                r="5"
                fill="#FFFFFF"
                stroke="#1D4ED8"
                strokeWidth="3"
              />
              <circle
                cx="136"
                cy="98"
                r="5"
                fill="#FFFFFF"
                stroke="#1D4ED8"
                strokeWidth="3"
              />
              <circle
                cx="208"
                cy="106"
                r="5"
                fill="#FFFFFF"
                stroke="#4338CA"
                strokeWidth="3"
              />
              <circle
                cx="280"
                cy="78"
                r="5"
                fill="#FFFFFF"
                stroke="#4338CA"
                strokeWidth="3"
              />
              <circle
                cx="352"
                cy="62"
                r="5"
                fill="#FFFFFF"
                stroke="#6D28D9"
                strokeWidth="3"
              />
              <circle
                cx="424"
                cy="72"
                r="5"
                fill="#FFFFFF"
                stroke="#6D28D9"
                strokeWidth="3"
              />
              <circle
                cx="490"
                cy="48"
                r="6.5"
                fill="#BEF264"
                stroke="#312E81"
                strokeWidth="3"
              />

              <text
                x="472"
                y="34"
                fill="#312E81"
                fontFamily="JetBrains Mono, monospace"
                fontSize="11"
                fontWeight="700"
              >
                92%
              </text>

              <text
                x="52"
                y="196"
                fill="#64748B"
                fontFamily="Inter, sans-serif"
                fontSize="11"
              >
                Nov 18
              </text>
              <text
                x="194"
                y="196"
                fill="#64748B"
                fontFamily="Inter, sans-serif"
                fontSize="11"
              >
                Nov 28
              </text>
              <text
                x="338"
                y="196"
                fill="#64748B"
                fontFamily="Inter, sans-serif"
                fontSize="11"
              >
                Dec 6
              </text>
              <text
                x="466"
                y="196"
                fill="#0F172A"
                fontFamily="Inter, sans-serif"
                fontSize="11"
                fontWeight="600"
              >
                Dec 15
              </text>
            </svg>
          </div>
        </article>
      </section>

      {/* Bottom Row: Course-wise Mastery & Recent Quiz Attempts */}
      <section
        aria-label="Course mastery and recent quiz attempts"
        className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start"
      >
        {/* Course-wise Mastery (7 cols) */}
        <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-card-padding shadow-sm flex flex-col gap-gutter-lg">
          <div className="flex items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Course-wise mastery
              </h2>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Mastery combines PDF coverage and quiz accuracy
              </span>
            </div>
            <button
              type="button"
              onClick={() => navigate('courses')}
              className="font-label text-label-md text-light-primary hover:underline shrink-0"
            >
              View courses
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            {state.courses.slice(0, 4).map((course) => {
              const pdfs = state.materials.filter((m) => m.courseId === course.id).length;
              const qCount = state.quizzes.filter((q) => q.courseId === course.id).length;
              const dash = ((course.mastery / 100) * 138.2).toFixed(1);
              const strokeColor =
                course.accent === 'teal'
                  ? '#0F766E'
                  : course.accent === 'violet'
                    ? '#6D28D9'
                    : course.accent === 'navy'
                      ? '#15803D'
                      : '#1D4ED8';
              const textColor =
                course.accent === 'teal'
                  ? 'text-teal-deep'
                  : course.accent === 'violet'
                    ? 'text-violet-electric'
                    : course.accent === 'navy'
                      ? 'text-light-primary'
                      : 'text-cobalt';

              return (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => openCourse(course.id)}
                  className="text-left rounded bg-light-surface-container-low/70 border border-light-outline-variant p-gutter-md flex items-center justify-between gap-gutter-md hover:border-light-primary-container transition-colors"
                >
                  <div className="flex flex-col gap-gutter-xs min-w-0">
                    <span className={`font-mono text-mono-sm ${textColor}`}>
                      {course.code}
                    </span>
                    <span className="font-label text-label-lg text-light-on-surface text-pretty">
                      {course.title}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                      {pdfs} PDFs · {qCount} quizzes
                    </span>
                  </div>
                  <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
                    <svg
                      width="56"
                      height="56"
                      viewBox="0 0 56 56"
                      aria-label={`${course.mastery} percent mastery`}
                    >
                      <circle
                        cx="28"
                        cy="28"
                        r="22"
                        fill="none"
                        stroke="#DCE1EE"
                        strokeWidth="5"
                      />
                      <circle
                        cx="28"
                        cy="28"
                        r="22"
                        fill="none"
                        stroke={strokeColor}
                        strokeWidth="5"
                        strokeDasharray={`${dash} 138.2`}
                        strokeLinecap="round"
                        transform="rotate(-90 28 28)"
                      />
                    </svg>
                    <span className="absolute font-mono text-mono-sm text-light-on-surface tabular-nums">
                      {course.mastery}%
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Recent Quiz Attempts (5 cols) */}
        <div className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-card-padding shadow-sm flex flex-col gap-gutter-lg">
          <div className="flex items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Recent quiz attempts
              </h2>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Latest graded assessments
              </span>
            </div>
            <button
              type="button"
              onClick={() => navigate('quizzes')}
              className="font-label text-label-md text-light-primary hover:underline shrink-0"
            >
              All quizzes
            </button>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            {completedQuizzes.slice(0, 4).map((qz) => {
              const score = qz.scorePercent ?? 0;
              const isHigh = score >= 80;
              return (
                <button
                  key={qz.id}
                  type="button"
                  onClick={() => reviewQuiz(qz.id)}
                  className="w-full text-left rounded bg-light-surface-container-low/60 border border-light-outline-variant p-gutter-md flex items-center justify-between gap-gutter-md hover:border-light-primary-container transition-colors"
                >
                  <div className="flex flex-col gap-gutter-xs min-w-0">
                    <span
                      className={`font-mono text-mono-sm ${
                        qz.courseCode === 'NEUR 204'
                          ? 'text-teal-deep'
                          : qz.courseCode === 'STAT 310'
                            ? 'text-violet-electric'
                            : qz.courseCode === 'CS 301'
                              ? 'text-cobalt'
                              : 'text-light-primary'
                      }`}
                    >
                      {qz.courseCode} · {qz.completedDate || 'Recent'}
                    </span>
                    <span className="font-label text-label-md text-light-on-surface text-pretty">
                      {qz.title}
                    </span>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full font-mono text-mono-sm tabular-nums shrink-0 ${
                      isHigh
                        ? 'bg-success-container text-on-success-container'
                        : 'bg-cobalt-soft text-cobalt'
                    }`}
                  >
                    {score}%
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
};
