import React, { useMemo, useState } from 'react';
import { useStudy } from '../context/StudyContext';
import { COURSE_ACCENT_THEMES } from '../utils/courseThemes';

type WorkspaceTab = 'overview' | 'materials' | 'ai-tutor' | 'quizzes';

export const CourseWorkspacePage: React.FC = () => {
  const {
    state,
    navigate,
    openTutor,
    uploadPdfs,
    deleteMaterial,
    openPdfReader,
    generateQuiz,
    startQuiz,
    reviewQuiz,
  } = useStudy();

  const course =
    state.courses.find((c) => c.id === state.selectedCourseId) || state.courses[0];

  const [activeTab, setActiveTab] = useState<WorkspaceTab>('materials');
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [inlinePrompt, setInlinePrompt] = useState('');
  const [quizSourceId, setQuizSourceId] = useState<string>('all');
  const [quizCount, setQuizCount] = useState<number>(5);

  const courseMaterials = useMemo(
    () => (course ? state.materials.filter((m) => m.courseId === course.id) : []),
    [state.materials, course],
  );

  const indexedMaterials = useMemo(
    () => courseMaterials.filter((m) => m.status === 'indexed'),
    [courseMaterials],
  );

  const courseQuizzes = useMemo(
    () => (course ? state.quizzes.filter((q) => q.courseId === course.id) : []),
    [state.quizzes, course],
  );

  if (!course) {
    return (
      <main className="flex-1 p-page-padding max-w-[1400px] w-full mx-auto">
        <button
          type="button"
          onClick={() => navigate('courses')}
          className="font-label text-label-md text-light-primary-container"
        >
          ← Back to My Courses
        </button>
      </main>
    );
  }

  const theme = COURSE_ACCENT_THEMES[course.accent];
  const totalMb = courseMaterials.reduce((s, m) => s + m.sizeMb, 0).toFixed(1);
  const masteryDash = ((course.mastery / 100) * 138.2).toFixed(1);

  const handleFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;

    const files = Array.from(fileList);
    const invalidType = files.find((file) => !/\\.(pdf|txt|md)$/i.test(file.name));
    if (invalidType) {
      setUploadError(`“${invalidType.name}” is not a supported file. Upload PDF, TXT, or MD files.`);
      return;
    }

    const oversized = files.find((file) => file.size > 50 * 1024 * 1024);
    if (oversized) {
      setUploadError(`“${oversized.name}” exceeds the 50 MB file limit.`);
      return;
    }

    setUploadError('');
    await uploadPdfs(course.id, files);
  };

  const handleInlineAsk = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inlinePrompt.trim()) return;
    const prompt = inlinePrompt.trim();
    setInlinePrompt('');
    openTutor(course.id, prompt);
  };

  const handleGenerateQuiz = () => {
    if (indexedMaterials.length === 0) return;
    const qz = generateQuiz(course.id, quizSourceId, quizCount);
    startQuiz(qz.id);
  };

  const tabClass = (tab: WorkspaceTab) =>
    activeTab === tab
      ? 'px-gutter-lg py-2 rounded-full bg-navy-deep text-on-navy-deep font-label text-label-md transition-colors'
      : 'px-gutter-lg py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:text-light-on-surface font-label text-label-md transition-colors';

  const completedQuizzes = courseQuizzes.filter((q) => q.status === 'completed');
  const avgQuizScore =
    completedQuizzes.length > 0
      ? Math.round(
          completedQuizzes.reduce((s, q) => s + (q.scorePercent || 0), 0) /
            completedQuizzes.length,
        )
      : course.mastery;

  return (
    <main className="flex-1 p-gutter-lg lg:p-page-padding max-w-[1400px] w-full mx-auto flex flex-col gap-section-gap">
      {/* Back Breadcrumb */}
      <div>
        <button
          type="button"
          onClick={() => navigate('courses')}
          className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary-container hover:text-light-primary transition-colors"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            arrow_back
          </span>
          <span>Back to My Courses</span>
        </button>
      </div>

      {/* Course Hero Banner */}
      <section
        aria-labelledby="course-title-heading"
        style={
          course.accent === 'light'
            ? { background: 'linear-gradient(135deg, #312E81 0%, #6D28D9 100%)' }
            : theme.style
        }
        className="rounded-md text-on-cobalt p-card-padding sm:p-page-padding shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-section-gap"
      >
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="px-2.5 py-0.5 rounded-full bg-navy-deep text-on-navy-deep font-mono text-mono-sm">
              {course.code}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-light-surface-container-lowest/15 text-light-on-primary font-label text-label-sm">
              {course.subject}
            </span>
            <span className="font-body text-body-sm text-light-primary-soft tabular-nums">
              {courseMaterials.length} {courseMaterials.length === 1 ? 'PDF' : 'PDFs'} ·{' '}
              {courseQuizzes.length} {courseQuizzes.length === 1 ? 'quiz' : 'quizzes'} ·{' '}
              {course.hoursStudied} hrs studied
            </span>
          </div>
          <h1
            id="course-title-heading"
            className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance"
          >
            {course.title}
          </h1>
          <p className="font-body text-body-md text-light-primary-soft text-pretty">
            {course.description}
          </p>
        </div>

        {/* Mastery Ring & Quick Actions */}
        <div className="flex flex-wrap items-center gap-gutter-lg shrink-0">
          <div className="flex items-center gap-gutter-md bg-navy-deep/40 rounded-md px-gutter-lg py-gutter-md">
            <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
              <svg
                width="56"
                height="56"
                viewBox="0 0 56 56"
                aria-label={`${course.mastery} percent course mastery`}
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
                  strokeDasharray={`${masteryDash} 138.2`}
                  strokeLinecap="round"
                  transform="rotate(-90 28 28)"
                />
              </svg>
              <span className="absolute font-mono text-mono-sm text-light-on-primary tabular-nums">
                {course.mastery}%
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-label text-label-md text-light-on-primary">
                Course mastery
              </span>
              <span className="font-body text-body-sm text-light-primary-soft">
                {course.mastery >= 85
                  ? 'Exam-ready pace'
                  : course.mastery >= 65
                    ? 'On track for A-'
                    : 'Building foundation'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => openTutor(course.id)}
              className="inline-flex items-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-navy-deep text-on-navy-deep font-label text-label-lg hover:opacity-90 transition-opacity"
            >
              <span
                className="material-symbols-outlined text-[18px] text-lime-sharp"
                aria-hidden="true"
              >
                smart_toy
              </span>
              <span>Ask AI Tutor</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('quizzes')}
              className="inline-flex items-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-lime-sharp text-on-lime-sharp font-label text-label-lg hover:opacity-90 transition-opacity"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                bolt
              </span>
              <span>Generate Quiz</span>
            </button>
          </div>
        </div>
      </section>

      {/* Workspace Tabs */}
      <nav
        aria-label="Course sections"
        className="flex flex-wrap items-center gap-gutter-sm border-b border-light-outline-variant pb-gutter-md"
        role="tablist"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'overview'}
          onClick={() => setActiveTab('overview')}
          className={tabClass('overview')}
        >
          Overview
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'materials'}
          onClick={() => setActiveTab('materials')}
          className={tabClass('materials')}
        >
          Materials ({courseMaterials.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'ai-tutor'}
          onClick={() => setActiveTab('ai-tutor')}
          className={tabClass('ai-tutor')}
        >
          AI Tutor
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'quizzes'}
          onClick={() => setActiveTab('quizzes')}
          className={tabClass('quizzes')}
        >
          Quizzes ({courseQuizzes.length})
        </button>
      </nav>

      {/* Tab Panel: Materials */}
      {activeTab === 'materials' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-section-gap items-start">
          {/* Left (8 cols) */}
          <div className="lg:col-span-8 flex flex-col gap-section-gap">
            {uploadError && (
              <p role="alert" className="font-body text-body-sm text-light-error">
                {uploadError}
              </p>
            )}
            {/* Drag-and-Drop PDF Upload Zone */}
            <section aria-label="Upload course PDFs">
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  void handleFiles(e.dataTransfer.files);
                }}
                className={`rounded-md border-2 border-dashed p-card-padding sm:p-page-padding flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-lg transition-colors duration-state-change ${
                  isDragging
                    ? 'border-violet-electric bg-violet-soft/60'
                    : 'border-light-primary-container bg-light-primary-soft/60'
                }`}
              >
                <div className="flex items-start sm:items-center gap-gutter-lg">
                  <span
                    style={{
                      background: 'linear-gradient(135deg, #4338CA 0%, #6D28D9 100%)',
                    }}
                    className="w-12 h-12 rounded-md text-light-on-primary flex items-center justify-center shrink-0 shadow-sm"
                  >
                    <span
                      className="material-symbols-outlined text-[24px]"
                      aria-hidden="true"
                    >
                      cloud_upload
                    </span>
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <h2 className="font-headline text-title-lg text-light-on-surface">
                      Upload PDF lecture materials
                    </h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                      Drag and drop syllabus, slides, or textbook PDFs (up to 50 MB).
                      Automatically indexed for AI Tutor & Quizzes.
                    </p>
                  </div>
                </div>

                <label className="shrink-0 cursor-pointer">
                  <input
                    type="file"
                    accept=".pdf,.txt,.md"
                    multiple
                    className="sr-only"
                    onChange={(e) => {
                      void handleFiles(e.target.files);
                      e.target.value = '';
                    }}
                  />
                  <span
                    style={{
                      background: 'linear-gradient(135deg, #4338CA 0%, #6D28D9 100%)',
                    }}
                    className="inline-flex items-center gap-gutter-sm px-5 py-2.5 rounded text-light-on-primary font-label text-label-lg shadow-sm hover:opacity-95 transition-opacity disabled:opacity-45 disabled:cursor-not-allowed"
                  >
                    <span
                      className="material-symbols-outlined text-[18px]"
                      aria-hidden="true"
                    >
                      upload_file
                    </span>
                    Browse PDFs
                  </span>
                </label>
              </div>
            </section>

            {/* Uploaded PDFs List */}
            <section
              aria-labelledby="uploaded-pdfs-heading"
              className="flex flex-col gap-gutter-md"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2
                  id="uploaded-pdfs-heading"
                  className="font-headline text-headline-md text-light-on-surface"
                >
                  Uploaded materials
                </h2>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                  {courseMaterials.length}{' '}
                  {courseMaterials.length === 1 ? 'DOCUMENT' : 'DOCUMENTS'} · {totalMb} MB
                </span>
              </div>

              {courseMaterials.length > 0 ? (
                <div className="flex flex-col gap-gutter-md">
                  {courseMaterials.map((mat) => {
                    const isIndexing = mat.status === 'indexing';
                    const iconColors =
                      mat.ringColor === 'teal'
                        ? 'bg-teal-soft text-teal-deep'
                        : mat.ringColor === 'violet'
                          ? 'bg-violet-soft text-violet-electric'
                          : 'bg-cobalt-soft text-cobalt';

                    return (
                      <article
                        key={mat.id}
                        className={`bg-light-surface-container-lowest rounded-md p-card-padding shadow-sm flex flex-col gap-gutter-md border ${
                          isIndexing
                            ? 'border-light-primary-container'
                            : 'border-light-outline-variant'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
                          <button
                            type="button"
                            onClick={() => openPdfReader(mat.id)}
                            className="flex items-start gap-gutter-md min-w-0 text-left group"
                          >
                            <span
                              className={`w-10 h-10 rounded flex items-center justify-center shrink-0 ${
                                isIndexing
                                  ? 'bg-violet-soft text-violet-electric'
                                  : iconColors
                              }`}
                            >
                              <span
                                className="material-symbols-outlined text-[20px]"
                                aria-hidden="true"
                              >
                                {isIndexing ? 'hourglass_top' : 'picture_as_pdf'}
                              </span>
                            </span>
                            <div className="flex flex-col gap-0.5 min-w-0">
                              <h3 className="font-title text-title-md text-light-on-surface group-hover:text-light-primary-container transition-colors truncate">
                                {mat.fileName}
                              </h3>
                              <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                                {mat.sizeLabel} · Uploaded {mat.uploadedAt} ·{' '}
                                {mat.totalPages} pages
                              </p>
                            </div>
                          </button>

                          <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
                            {isIndexing ? (
                              <span className="px-2.5 py-0.5 rounded-full bg-violet-soft text-violet-electric font-label text-label-sm tabular-nums">
                                Indexing {mat.indexProgress}%
                              </span>
                            ) : (
                              <>
                                <span className="px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                                  Indexed
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    openTutor(
                                      course.id,
                                      `Summarize key points from ${mat.shortLabel}`,
                                    )
                                  }
                                  className="px-3 py-1.5 rounded bg-light-primary-soft text-light-on-primary-soft font-label text-label-md hover:opacity-90"
                                >
                                  Ask AI
                                </button>
                              </>
                            )}
                            <button
                              type="button"
                              aria-label={`Delete ${mat.fileName}`}
                              onClick={() => deleteMaterial(mat.id)}
                              className="inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline-variant text-light-on-surface-variant hover:bg-light-error-container hover:text-light-on-error-container hover:border-light-error transition-colors"
                            >
                              <span
                                className="material-symbols-outlined text-[18px]"
                                aria-hidden="true"
                              >
                                delete
                              </span>
                            </button>
                          </div>
                        </div>

                        {isIndexing && (
                          <div className="flex flex-col gap-1.5">
                            <div className="flex items-center justify-between">
                              <span className="font-body text-body-sm text-light-on-surface-variant">
                                Extracting theorems, pseudocode, and page citations...
                              </span>
                              <span className="font-mono text-mono-sm text-violet-electric tabular-nums">
                                {mat.indexProgress}%
                              </span>
                            </div>
                            <div
                              className="w-full h-2 rounded-full bg-violet-soft overflow-hidden"
                              role="progressbar"
                              aria-valuenow={mat.indexProgress}
                              aria-valuemin={0}
                              aria-valuemax={100}
                              aria-label={`Indexing progress ${mat.indexProgress} percent`}
                            >
                              <div
                                style={{
                                  background:
                                    'linear-gradient(90deg, #4338CA 0%, #6D28D9 100%)',
                                  width: `${mat.indexProgress}%`,
                                }}
                                className="h-full rounded-full transition-all duration-300"
                              />
                            </div>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-8 flex flex-col items-center text-center gap-gutter-md shadow-sm">
                  <span className="w-12 h-12 rounded-full bg-light-primary-soft text-light-on-primary-soft flex items-center justify-center">
                    <span
                      className="material-symbols-outlined text-[24px]"
                      aria-hidden="true"
                    >
                      upload_file
                    </span>
                  </span>
                  <div className="flex flex-col gap-1 max-w-md">
                    <h3 className="font-headline text-headline-md text-light-on-surface">
                      No materials uploaded yet
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      Upload your first lecture PDF or syllabus to unlock grounded AI
                      Tutor answers and automatic quiz generation.
                    </p>
                  </div>
                  <label className="cursor-pointer">
                    <input
                      type="file"
                      accept=".pdf,.txt,.md"
                      multiple
                      className="sr-only"
                      onChange={(e) => {
                        void handleFiles(e.target.files);
                        e.target.value = '';
                      }}
                    />
                    <span
                      style={{
                        background: 'linear-gradient(135deg, #4338CA 0%, #6D28D9 100%)',
                      }}
                      className="inline-flex items-center gap-gutter-sm px-5 py-2.5 rounded text-light-on-primary font-label text-label-lg shadow-sm"
                    >
                      <span
                        className="material-symbols-outlined text-[18px]"
                        aria-hidden="true"
                      >
                        add
                      </span>
                      Upload your first PDF
                    </span>
                  </label>
                </div>
              )}
            </section>
          </div>

          {/* Right (4 cols): Course AI Tutor & Quick Quiz Generator */}
          <aside
            aria-label="Course AI tools"
            className="lg:col-span-4 flex flex-col gap-section-gap"
          >
            <div className="rounded-md bg-navy-deep text-on-navy-deep overflow-hidden shadow-md">
              <div
                style={{ background: 'linear-gradient(90deg, #6D28D9 0%, #DB2777 100%)' }}
                className="h-1.5 w-full"
              />
              <div className="p-card-padding flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-2">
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
                    <h2 className="font-headline text-headline-md text-on-navy-deep">
                      {course.code} AI Tutor
                    </h2>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-violet-soft text-violet-electric font-label text-label-sm">
                    {indexedMaterials.length} PDFs ready
                  </span>
                </div>

                <p className="font-body text-body-sm text-light-primary-soft text-pretty">
                  Every answer cites exact pages from your uploaded {course.code}{' '}
                  materials.
                </p>

                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      openTutor(
                        course.id,
                        indexedMaterials[0]
                          ? `Summarize the main concepts in ${indexedMaterials[0].shortLabel}`
                          : `What topics should I focus on first in ${course.code}?`,
                      )
                    }
                    className="text-left px-3 py-2 rounded bg-light-surface-container-lowest/10 hover:bg-light-surface-container-lowest/15 text-on-navy-deep font-body text-body-sm transition-colors"
                  >
                    "Summarize key concepts from{' '}
                    {indexedMaterials[0]?.shortLabel || course.code}"
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openTutor(
                        course.id,
                        `Explain common exam pitfalls in ${course.code}`,
                      )
                    }
                    className="text-left px-3 py-2 rounded bg-light-surface-container-lowest/10 hover:bg-light-surface-container-lowest/15 text-on-navy-deep font-body text-body-sm transition-colors"
                  >
                    "Explain key theorems and page citations"
                  </button>
                </div>

                <form className="flex items-center gap-2 pt-1" onSubmit={handleInlineAsk}>
                  <input
                    type="text"
                    value={inlinePrompt}
                    onChange={(e) => setInlinePrompt(e.target.value)}
                    aria-label={`Ask ${course.code} AI Tutor`}
                    placeholder={`Ask about ${course.code} PDFs...`}
                    className="flex-1 min-w-0 px-3 py-2 rounded bg-light-surface-container-lowest text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:ring-2 focus:ring-lime-sharp"
                  />
                  <button
                    type="submit"
                    style={{
                      background: 'linear-gradient(135deg, #6D28D9 0%, #4338CA 100%)',
                    }}
                    className="px-4 py-2 rounded text-on-violet-electric font-label text-label-lg hover:opacity-95 shrink-0"
                  >
                    Ask
                  </button>
                </form>
              </div>
            </div>

            {/* Quick Quiz Generator */}
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-card-padding flex flex-col gap-gutter-md shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Quick quiz generator
                </h2>
                <span className="w-8 h-8 rounded bg-lime-sharp text-on-lime-sharp flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-[18px]"
                    aria-hidden="true"
                  >
                    bolt
                  </span>
                </span>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <label
                  htmlFor="quiz-source"
                  className="font-label text-label-md text-light-on-surface"
                >
                  Source material
                </label>
                <select
                  id="quiz-source"
                  value={quizSourceId}
                  onChange={(e) => setQuizSourceId(e.target.value)}
                  className="w-full px-3 py-2 rounded bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface focus:border-light-primary-container focus:outline-none focus:ring-2 focus:ring-light-primary-soft"
                >
                  <option value="all">
                    All indexed {course.code} PDFs ({indexedMaterials.length})
                  </option>
                  {indexedMaterials.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.fileName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="quiz-count-select"
                  className="font-label text-label-md text-light-on-surface-variant"
                >
                  Length
                </label>
                <select
                  id="quiz-count-select"
                  value={quizCount}
                  onChange={(e) => setQuizCount(Number(e.target.value))}
                  className="px-2.5 py-1 rounded bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-sm text-light-on-surface tabular-nums"
                >
                  <option value={3}>3 QUESTIONS · ~5 MIN</option>
                  <option value={5}>5 QUESTIONS · ~8 MIN</option>
                  <option value={8}>8 QUESTIONS · ~12 MIN</option>
                </select>
              </div>

              {indexedMaterials.length === 0 && (
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Index at least one PDF before generating a grounded quiz.
                </p>
              )}
              <button
                type="button"
                onClick={handleGenerateQuiz}
              disabled={indexedMaterials.length === 0}
                style={{
                  background: 'linear-gradient(135deg, #4338CA 0%, #6D28D9 100%)',
                }}
                className="w-full py-2.5 rounded text-light-on-primary font-label text-label-lg hover:opacity-95 transition-opacity disabled:opacity-45 disabled:cursor-not-allowed"
              >
                Generate Quiz
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Tab Panel: Overview */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-section-gap">
          <div className="lg:col-span-8 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-card-padding shadow-sm flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Course overview
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              You have completed {course.completedModules} of {course.totalModules}{' '}
              modules in {course.code} with {course.mastery}% overall mastery. Next
              milestone: {course.nextMilestone}.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-2">
              <div className="rounded bg-light-surface-container-low p-gutter-md">
                <span className="font-mono text-mono-sm text-light-on-surface-variant">
                  INDEXED PDFS
                </span>
                <div className="font-stat text-headline-lg text-light-on-surface tabular-nums mt-1">
                  {indexedMaterials.length}
                </div>
              </div>
              <div className="rounded bg-light-surface-container-low p-gutter-md">
                <span className="font-mono text-mono-sm text-light-on-surface-variant">
                  STUDY TIME
                </span>
                <div className="font-stat text-headline-lg text-light-on-surface tabular-nums mt-1">
                  {course.hoursStudied}h
                </div>
              </div>
              <div className="rounded bg-light-surface-container-low p-gutter-md">
                <span className="font-mono text-mono-sm text-light-on-surface-variant">
                  AVG QUIZ SCORE
                </span>
                <div className="font-stat text-headline-lg text-success tabular-nums mt-1">
                  {avgQuizScore}%
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-4 rounded-md bg-light-primary-soft p-card-padding flex flex-col gap-gutter-md">
            <h3 className="font-headline text-title-lg text-light-on-primary-soft">
              Next milestone
            </h3>
            <p className="font-body text-body-md text-light-on-surface">
              {course.nextMilestone}
            </p>
            <button
              type="button"
              onClick={() => setActiveTab('materials')}
              className="self-start px-4 py-2 rounded bg-navy-deep text-on-navy-deep font-label text-label-md hover:opacity-90"
            >
              Manage PDF Materials →
            </button>
          </div>
        </div>
      )}

      {/* Tab Panel: AI Tutor */}
      {activeTab === 'ai-tutor' && (
        <div className="bg-navy-deep text-on-navy-deep rounded-md p-card-padding sm:p-page-padding shadow-md flex flex-col gap-gutter-lg">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <div>
              <span className="font-mono text-mono-sm text-lime-sharp">
                GROUNDED IN {indexedMaterials.length} {course.code} PDFS
              </span>
              <h2 className="font-headline text-headline-md text-on-navy-deep mt-1">
                Full {course.code} AI Tutor Workspace
              </h2>
              <p className="font-body text-body-md text-light-primary-soft mt-1">
                Ask multi-step questions across{' '}
                {courseMaterials.map((m) => m.shortLabel).join(', ') ||
                  'your uploaded PDFs'}{' '}
                with clickable page-level citations.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openTutor(course.id)}
              style={{ background: 'linear-gradient(135deg, #6D28D9 0%, #4338CA 100%)' }}
              className="px-5 py-2.5 rounded text-on-violet-electric font-label text-label-lg hover:opacity-95 shrink-0"
            >
              Open Full Tutor Thread →
            </button>
          </div>
        </div>
      )}

      {/* Tab Panel: Quizzes */}
      {activeTab === 'quizzes' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-section-gap items-start">
          <div className="lg:col-span-8 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              {course.code} Quizzes ({courseQuizzes.length})
            </h2>
            {courseQuizzes.length > 0 ? (
              <div className="flex flex-col gap-gutter-md">
                {courseQuizzes.map((qz) => (
                  <article
                    key={qz.id}
                    className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-card-padding flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md shadow-sm"
                  >
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-mono-sm text-light-primary-container">
                          {qz.courseCode}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full font-label text-label-sm ${
                            qz.status === 'upcoming'
                              ? 'bg-warning-container text-on-warning-container'
                              : 'bg-success-container text-on-success-container'
                          }`}
                        >
                          {qz.status === 'upcoming'
                            ? qz.dueLabel || 'Upcoming'
                            : `${qz.scorePercent}% · ${qz.completedDate}`}
                        </span>
                      </div>
                      <h3 className="font-title text-title-lg text-light-on-surface">
                        {qz.title}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {qz.questions.length} questions · {qz.sourceLabel}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        qz.status === 'upcoming' ? startQuiz(qz.id) : reviewQuiz(qz.id)
                      }
                      style={
                        qz.status === 'upcoming'
                          ? {
                              background:
                                'linear-gradient(135deg, #4338CA 0%, #6D28D9 100%)',
                            }
                          : undefined
                      }
                      className={`px-4 py-2 rounded font-label text-label-md shrink-0 ${
                        qz.status === 'upcoming'
                          ? 'text-light-on-primary hover:opacity-95'
                          : 'bg-light-primary-soft text-light-on-primary-soft hover:opacity-90'
                      }`}
                    >
                      {qz.status === 'upcoming' ? 'Start Quiz' : 'Review Answers'}
                    </button>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-card-padding text-light-on-surface-variant">
                No quizzes generated for {course.code} yet. Use the Quick Quiz Generator
                on the right to create one from your materials!
              </div>
            )}
          </div>

          <div className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-card-padding flex flex-col gap-gutter-md shadow-sm">
            <h3 className="font-headline text-headline-md text-light-on-surface">
              Generate {course.code} Quiz
            </h3>
            <select
              value={quizSourceId}
              onChange={(e) => setQuizSourceId(e.target.value)}
              className="w-full px-3 py-2 rounded bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface"
            >
              <option value="all">
                All indexed {course.code} PDFs ({indexedMaterials.length})
              </option>
              {indexedMaterials.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.fileName}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleGenerateQuiz}
              disabled={indexedMaterials.length === 0}
              style={{ background: 'linear-gradient(135deg, #4338CA 0%, #6D28D9 100%)' }}
              className="w-full py-2.5 rounded text-light-on-primary font-label text-label-lg hover:opacity-95"
            >
              Generate & Start Quiz
            </button>
          </div>
        </div>
      )}
    </main>
  );
};
