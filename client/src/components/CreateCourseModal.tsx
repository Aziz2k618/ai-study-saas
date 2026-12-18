import React, { useState } from 'react';
import { useStudy } from '../context/StudyContext';
import type { CourseAccent } from '../types/study';

export const CreateCourseModal: React.FC = () => {
  const {
    quickCreateCourseOpen,
    setQuickCreateCourseOpen,
    createCourse,
    openCourse,
    navigate,
  } = useStudy();

  const [code, setCode] = useState('');
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('Computer Science');
  const [accent, setAccent] = useState<CourseAccent>('cobalt');
  const [error, setError] = useState('');

  if (!quickCreateCourseOpen) return null;

  const handleClose = () => {
    setError('');
    setQuickCreateCourseOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 3) {
      setError('Please enter a course title (at least 3 characters).');
      return;
    }
    const created = createCourse({
      code: code.trim() || 'NEW 101',
      title: title.trim(),
      subject,
      description: '',
      accent,
    });
    setCode('');
    setTitle('');
    setError('');
    setQuickCreateCourseOpen(false);
    openCourse(created.id);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-lg bg-light-scrim/40"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-create-modal-title"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-md bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-card-padding shadow-lg flex flex-col gap-gutter-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2
            id="quick-create-modal-title"
            className="font-headline text-headline-md text-light-on-surface"
          >
            Create new course
          </h2>
          <button
            type="button"
            aria-label="Close modal"
            onClick={handleClose}
            className="w-8 h-8 rounded flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <form className="flex flex-col gap-gutter-md" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-1">
            <label
              htmlFor="quick-course-code"
              className="font-label text-label-md text-light-on-surface"
            >
              Course code
            </label>
            <input
              id="quick-course-code"
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="e.g. ECON 210"
              className="w-full px-3 py-2 rounded bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface focus:bg-light-surface-container-lowest focus:border-light-primary-container focus:outline-none focus:ring-2 focus:ring-light-primary-soft"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="quick-course-name"
              className="font-label text-label-md text-light-on-surface"
            >
              Course title <span className="text-light-error">*</span>
            </label>
            <input
              id="quick-course-name"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (error) setError('');
              }}
              placeholder="e.g. Econometrics & Data Analysis"
              className="w-full px-3 py-2 rounded bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface focus:bg-light-surface-container-lowest focus:border-light-primary-container focus:outline-none focus:ring-2 focus:ring-light-primary-soft"
            />
          </div>

          <div className="grid grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-1">
              <label
                htmlFor="quick-course-subject"
                className="font-label text-label-md text-light-on-surface"
              >
                Subject
              </label>
              <select
                id="quick-course-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3 py-2 rounded bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface focus:bg-light-surface-container-lowest focus:border-light-primary-container focus:outline-none"
              >
                <option value="Computer Science">Computer Science</option>
                <option value="Neuroscience">Neuroscience</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Economics">Economics</option>
                <option value="Biology">Biology</option>
                <option value="Physics">Physics</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="quick-course-accent"
                className="font-label text-label-md text-light-on-surface"
              >
                Card accent
              </label>
              <select
                id="quick-course-accent"
                value={accent}
                onChange={(e) => setAccent(e.target.value as CourseAccent)}
                className="w-full px-3 py-2 rounded bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface focus:bg-light-surface-container-lowest focus:border-light-primary-container focus:outline-none"
              >
                <option value="cobalt">Cobalt</option>
                <option value="teal">Teal</option>
                <option value="violet">Violet</option>
                <option value="navy">Obsidian</option>
                <option value="light">Minimal</option>
              </select>
            </div>
          </div>

          {error && (
            <p role="alert" className="font-body text-body-sm text-light-error">
              {error}
            </p>
          )}

          <div className="flex items-center justify-between gap-2 pt-2">
            <button
              type="button"
              onClick={() => {
                handleClose();
                navigate('create-course');
              }}
              className="font-label text-label-md text-light-primary-container hover:text-light-primary"
            >
              Open full builder →
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low"
              >
                Cancel
              </button>
              <button
                type="submit"
                style={{
                  background: 'linear-gradient(135deg, #4338CA 0%, #6D28D9 100%)',
                }}
                className="px-4 py-2 rounded text-light-on-primary font-label text-label-lg hover:opacity-95"
              >
                Save course
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
