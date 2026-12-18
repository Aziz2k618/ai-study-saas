import React, { useState } from 'react';
import { useStudy } from '../context/StudyContext';
import type { CourseAccent } from '../types/study';
import { COURSE_ACCENT_THEMES } from '../utils/courseThemes';

const SWATCH_OPTIONS: Array<{
  key: CourseAccent;
  label: string;
  swatchStyle?: React.CSSProperties;
  swatchClass?: string;
}> = [
  {
    key: 'cobalt',
    label: 'Cobalt',
    swatchStyle: { background: 'linear-gradient(135deg, #1D4ED8 0%, #312E81 100%)' },
  },
  {
    key: 'teal',
    label: 'Teal',
    swatchStyle: { background: 'linear-gradient(135deg, #0F766E 0%, #0369A1 100%)' },
  },
  {
    key: 'violet',
    label: 'Violet',
    swatchStyle: { background: 'linear-gradient(135deg, #312E81 0%, #6D28D9 100%)' },
  },
  {
    key: 'navy',
    label: 'Obsidian',
    swatchClass: 'bg-navy-deep',
  },
  {
    key: 'light',
    label: 'Minimal',
    swatchClass: 'bg-light-surface-container-lowest border border-light-outline-variant',
  },
];

export const CreateCoursePage: React.FC = () => {
  const { navigate, createCourse, openCourse } = useStudy();

  const [title, setTitle] = useState('Linear Algebra & Matrix Theory');
  const [code, setCode] = useState('MATH 240');
  const [subject, setSubject] = useState('Mathematics');
  const [description, setDescription] = useState(
    'Vector spaces, eigenvalues, SVD, and applications to machine learning.',
  );
  const [accent, setAccent] = useState<CourseAccent>('cobalt');

  const [titleError, setTitleError] = useState(false);
  const [subjectError, setSubjectError] = useState(false);
  const [createdCourseId, setCreatedCourseId] = useState<string | null>(null);

  const previewTheme = COURSE_ACCENT_THEMES[accent];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let valid = true;

    if (title.trim().length < 3) {
      setTitleError(true);
      valid = false;
    } else {
      setTitleError(false);
    }

    if (!subject) {
      setSubjectError(true);
      valid = false;
    } else {
      setSubjectError(false);
    }

    if (!valid) return;

    const created = createCourse({
      code: code.trim() || 'COURSE 101',
      title: title.trim(),
      subject,
      description: description.trim(),
      accent,
    });
    setCreatedCourseId(created.id);
  };

  return (
    <main className="flex-1 p-gutter-lg lg:p-page-padding max-w-[1280px] w-full mx-auto flex flex-col gap-section-gap">
      {/* Back Link */}
      <div className="flex flex-col gap-gutter-sm">
        <button
          type="button"
          onClick={() => navigate('courses')}
          className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary-container hover:text-light-primary self-start transition-colors"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            arrow_back
          </span>
          <span>Back to My Courses</span>
        </button>
      </div>

      {/* 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-section-gap items-start">
        {/* Left (7 cols): Form */}
        <section aria-labelledby="create-course-heading" className="lg:col-span-7">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden shadow-md">
            <div
              style={{ background: 'linear-gradient(135deg, #312E81 0%, #6D28D9 100%)' }}
              className="p-card-padding sm:p-page-padding text-light-on-primary flex items-start justify-between gap-gutter-lg"
            >
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-sm text-lime-sharp">
                  NEW COURSE WORKSPACE
                </span>
                <h1
                  id="create-course-heading"
                  className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance"
                >
                  Create Course
                </h1>
                <p className="font-body text-body-md text-light-primary-soft text-pretty">
                  Set up your course space to upload lecture PDFs, ask the AI Tutor, and
                  generate practice quizzes.
                </p>
              </div>
              <span className="w-11 h-11 rounded bg-light-surface-container-lowest/15 flex items-center justify-center shrink-0">
                <span
                  className="material-symbols-outlined text-[24px] text-lime-sharp"
                  aria-hidden="true"
                >
                  auto_awesome
                </span>
              </span>
            </div>

            <form
              className="p-card-padding sm:p-page-padding flex flex-col gap-section-gap"
              onSubmit={handleSubmit}
              noValidate
            >
              {/* Title & Code */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-lg">
                <div className="sm:col-span-2 flex flex-col gap-1.5">
                  <label
                    htmlFor="course-title-input"
                    className="font-label text-label-md text-light-on-surface"
                  >
                    Course title <span className="text-light-error">*</span>
                  </label>
                  <input
                    id="course-title-input"
                    type="text"
                    required
                    value={title}
                    onChange={(e) => {
                      setTitle(e.target.value);
                      if (e.target.value.trim().length >= 3) setTitleError(false);
                    }}
                    placeholder="e.g. Linear Algebra & Matrix Theory"
                    className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:bg-light-surface-container-lowest focus:border-light-primary-container focus:outline-none focus:ring-2 focus:ring-light-primary-soft transition-colors"
                  />
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Use the official syllabus title so PDFs stay organized.
                  </span>
                  {titleError && (
                    <span
                      role="alert"
                      className="font-body text-body-sm text-light-error"
                    >
                      Please enter a course title (at least 3 characters).
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="course-code-input"
                    className="font-label text-label-md text-light-on-surface"
                  >
                    Course code
                  </label>
                  <input
                    id="course-code-input"
                    type="text"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="e.g. MATH 240"
                    className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:bg-light-surface-container-lowest focus:border-light-primary-container focus:outline-none focus:ring-2 focus:ring-light-primary-soft transition-colors"
                  />
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Optional
                  </span>
                </div>
              </div>

              {/* Subject */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="course-subject-select"
                  className="font-label text-label-md text-light-on-surface"
                >
                  Subject / category <span className="text-light-error">*</span>
                </label>
                <select
                  id="course-subject-select"
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    if (e.target.value) setSubjectError(false);
                  }}
                  className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface focus:bg-light-surface-container-lowest focus:border-light-primary-container focus:outline-none focus:ring-2 focus:ring-light-primary-soft transition-colors"
                >
                  <option value="">Select a subject...</option>
                  <option value="Mathematics">Mathematics</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="Neuroscience">Neuroscience</option>
                  <option value="Economics">Economics</option>
                  <option value="Biology">Biology</option>
                  <option value="Physics">Physics</option>
                </select>
                {subjectError && (
                  <span role="alert" className="font-body text-body-sm text-light-error">
                    Please choose a subject category for this course.
                  </span>
                )}
              </div>

              {/* Description */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="course-desc-input"
                    className="font-label text-label-md text-light-on-surface"
                  >
                    Course description{' '}
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      (optional)
                    </span>
                  </label>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                    {description.length} / 240
                  </span>
                </div>
                <textarea
                  id="course-desc-input"
                  rows={3}
                  maxLength={240}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Add textbook, professor, or key exam topics to guide your AI Tutor..."
                  className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:bg-light-surface-container-lowest focus:border-light-primary-container focus:outline-none focus:ring-2 focus:ring-light-primary-soft transition-colors"
                />
              </div>

              {/* Accent Selection */}
              <div className="flex flex-col gap-gutter-md">
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-label-md text-light-on-surface">
                    Course card accent{' '}
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      (optional)
                    </span>
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Choose how this course appears in your dashboard and library.
                  </span>
                </div>

                <div
                  className="grid grid-cols-2 sm:grid-cols-5 gap-gutter-md"
                  role="radiogroup"
                  aria-label="Course card color accent"
                >
                  {SWATCH_OPTIONS.map((sw) => {
                    const selected = accent === sw.key;
                    return (
                      <button
                        key={sw.key}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => setAccent(sw.key)}
                        className={`flex flex-col items-center gap-1.5 p-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                          selected
                            ? 'border-2 border-light-primary-container bg-light-primary-soft'
                            : 'border border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low'
                        }`}
                      >
                        <span
                          style={sw.swatchStyle}
                          className={`w-full h-8 rounded-sm ${sw.swatchClass || ''}`}
                        />
                        <span className="font-label text-label-sm text-light-on-surface">
                          {sw.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Success Toast Banner */}
              {createdCourseId && (
                <div
                  role="status"
                  className="rounded bg-success-container text-on-success-container p-gutter-md flex flex-wrap items-center justify-between gap-gutter-sm"
                >
                  <div className="flex items-center gap-gutter-sm">
                    <span
                      className="material-symbols-outlined text-[20px]"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <span className="font-label text-label-md">
                      Course created! Ready to upload your first PDF.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => openCourse(createdCourseId)}
                    className="px-3 py-1 rounded bg-navy-deep text-on-navy-deep font-label text-label-sm hover:opacity-90"
                  >
                    Open Workspace →
                  </button>
                </div>
              )}

              {/* Actions Footer */}
              <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
                <button
                  type="button"
                  onClick={() => navigate('courses')}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low transition-colors"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  style={{
                    background: 'linear-gradient(135deg, #4338CA 0%, #6D28D9 100%)',
                  }}
                  className="inline-flex items-center justify-center gap-gutter-sm px-6 py-2.5 rounded text-light-on-primary font-label text-label-lg shadow-sm hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-opacity"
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
            </form>
          </div>
        </section>

        {/* Right (5 cols): Live Course Card Preview */}
        <aside
          aria-label="Live course preview"
          className="lg:col-span-5 flex flex-col gap-section-gap"
        >
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-card-padding flex flex-col gap-gutter-lg shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Live card preview
              </h2>
              <span className="font-mono text-mono-sm text-light-primary-container">
                MY COURSES
              </span>
            </div>

            <article
              style={previewTheme.style}
              className={`rounded-md ${previewTheme.cardClass} p-card-padding flex flex-col justify-between gap-6 shadow-sm transition-all duration-state-change`}
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full ${previewTheme.badgeClass} font-mono text-mono-sm`}
                  >
                    {code.trim() || 'COURSE'}
                  </span>
                  <span
                    className={`font-label text-label-sm ${previewTheme.subTextClass}`}
                  >
                    {subject || 'Subject'}
                  </span>
                </div>
                <h3
                  className={`font-headline text-title-lg ${previewTheme.titleClass} text-balance`}
                >
                  {title.trim() || 'Untitled Course'}
                </h3>
                <p
                  className={`font-body text-body-sm ${previewTheme.subTextClass} text-pretty`}
                >
                  {description.trim() || '0 PDFs uploaded · Ready for materials'}
                </p>
              </div>

              <div className="flex flex-col gap-gutter-md">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-label text-label-md ${previewTheme.subTextClass}`}
                    >
                      Course mastery
                    </span>
                    <span className="font-label text-label-md tabular-nums">0%</span>
                  </div>
                  <div
                    className={`w-full h-2 rounded-full ${previewTheme.progressTrackClass} overflow-hidden`}
                  >
                    <div
                      className={`h-full w-0 rounded-full ${previewTheme.progressFillClass}`}
                    />
                  </div>
                </div>

                <div
                  className={`flex items-center justify-between gap-2 pt-gutter-sm border-t ${previewTheme.dividerClass}`}
                >
                  <span className="inline-flex items-center gap-1.5 font-label text-label-md">
                    <span
                      className="material-symbols-outlined text-[16px]"
                      aria-hidden="true"
                    >
                      smart_toy
                    </span>
                    Ask AI Tutor
                  </span>
                  <span
                    style={previewTheme.primaryBtnStyle}
                    className={`px-4 py-1.5 rounded-full font-label text-label-md ${previewTheme.primaryBtnClass}`}
                  >
                    Open Course
                  </span>
                </div>
              </div>
            </article>
          </div>

          <div className="rounded-md bg-light-primary-soft p-card-padding flex flex-col gap-gutter-md">
            <h2 className="font-headline text-title-md text-light-on-primary-soft">
              What happens next?
            </h2>
            <ul className="flex flex-col gap-gutter-sm font-body text-body-sm text-light-on-surface-variant">
              <li className="flex items-start gap-2">
                <span
                  className="material-symbols-outlined text-[18px] text-light-primary-container shrink-0"
                  aria-hidden="true"
                >
                  upload_file
                </span>
                <span>
                  Upload lecture slides or textbook PDFs to index them for your AI Tutor.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span
                  className="material-symbols-outlined text-[18px] text-light-primary-container shrink-0"
                  aria-hidden="true"
                >
                  quiz
                </span>
                <span>
                  Generate chapter-specific practice quizzes with page-level citations.
                </span>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
};
