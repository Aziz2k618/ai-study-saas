import React, { useEffect, useState } from 'react';
import { useStudy } from '../context/StudyContext';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export const ActiveQuizPage: React.FC = () => {
  const { state, navigate, saveQuizDraftAnswer, submitQuizAttempt, resetQuizForRetry } =
    useStudy();

  const quiz = state.quizzes.find((q) => q.id === state.activeQuizId) || state.quizzes[0];

  const [mode, setMode] = useState<'take' | 'results'>(state.quizInitialMode);
  const [currentIndex, setCurrentIndex] = useState<number>(() => {
    if (!quiz) return 0;
    // Start on Q2 when first two are pre-answered, matching Stitch default showcase, else Q1
    return quiz.userAnswers[0] !== null &&
      quiz.userAnswers[1] !== null &&
      quiz.questions.length > 1
      ? 1
      : 0;
  });
  const [localAnswers, setLocalAnswers] = useState<Array<number | null>>(
    () => quiz?.userAnswers || [],
  );
  const [confirmOpen, setConfirmOpen] = useState(false);

  useEffect(() => {
    if (!quiz) return;
    setMode(state.quizInitialMode);
    setLocalAnswers(quiz.userAnswers);
    setCurrentIndex(
      quiz.userAnswers[0] !== null &&
        quiz.userAnswers[1] !== null &&
        quiz.questions.length > 1
        ? 1
        : 0,
    );
    setConfirmOpen(false);
  }, [quiz?.id, state.quizInitialMode]);

  if (!quiz) {
    return (
      <main className="flex-1 p-page-padding max-w-[1400px] w-full mx-auto">
        <button
          type="button"
          onClick={() => navigate('quizzes')}
          className="font-label text-label-md text-light-primary-container"
        >
          ← Back to Quizzes
        </button>
      </main>
    );
  }

  const questions = quiz.questions;
  const total = questions.length;
  const currentQuestion = questions[currentIndex] || questions[0];
  const answeredCount = localAnswers.filter((a) => a !== null).length;
  const progressPct = Math.round(((currentIndex + 1) / Math.max(1, total)) * 100);

  const handleSelectOption = (optIdx: number) => {
    const next = [...localAnswers];
    next[currentIndex] = optIdx;
    setLocalAnswers(next);
    saveQuizDraftAnswer(quiz.id, currentIndex, optIdx);
  };

  const handleConfirmSubmit = () => {
    setConfirmOpen(false);
    submitQuizAttempt(quiz.id, localAnswers);
    setMode('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetry = () => {
    resetQuizForRetry(quiz.id);
    setLocalAnswers(questions.map(() => null));
    setCurrentIndex(0);
    setMode('take');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const firstName = state.user.fullName.split(' ')[0] || 'Maya';
  const correctCount = questions.reduce(
    (acc, q, idx) => (localAnswers[idx] === q.correctIndex ? acc + 1 : acc),
    0,
  );
  const scorePercent =
    mode === 'results'
      ? Math.round((correctCount / Math.max(1, total)) * 100)
      : (quiz.scorePercent ?? 0);
  const circumference = 2 * Math.PI * 38;
  const filledDash = ((scorePercent / 100) * circumference).toFixed(1);

  return (
    <main className="flex-1 p-gutter-lg lg:p-page-padding max-w-[1400px] w-full mx-auto">
      <div className="max-w-4xl mx-auto flex flex-col gap-section-gap">
        {mode === 'take' ? (
          <div className="flex flex-col gap-section-gap">
            {/* Quiz Context & Progress Header Card */}
            <section
              aria-label="Quiz progress and context"
              style={{
                background:
                  'linear-gradient(135deg, #312E81 0%, #4338CA 52%, #6D28D9 100%)',
              }}
              className="rounded-md p-card-padding lg:p-page-padding text-light-on-primary shadow-sm flex flex-col gap-gutter-lg"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <div className="flex flex-wrap items-center gap-gutter-sm">
                    <span className="px-2.5 py-0.5 rounded-full bg-lime-sharp text-on-lime-sharp font-mono text-mono-sm">
                      {quiz.courseCode}
                    </span>
                    <span className="font-label text-label-md text-light-primary-soft">
                      {quiz.courseTitle}
                    </span>
                  </div>
                  <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance">
                    {quiz.title}
                  </h1>
                </div>

                <button
                  type="button"
                  onClick={() => navigate('quizzes')}
                  className="self-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-navy-deep/40 border border-light-on-primary/20 text-light-on-primary font-label text-label-md hover:bg-navy-deep/60 transition-colors duration-state-change ease-state-change shrink-0"
                >
                  <span
                    className="material-symbols-outlined text-[16px]"
                    aria-hidden="true"
                  >
                    arrow_back
                  </span>
                  <span>Exit Quiz</span>
                </button>
              </div>

              {/* Question Counter + Progress Bar + Step Dots */}
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                  <span className="font-headline text-title-md text-light-on-primary tabular-nums">
                    Question {currentIndex + 1} of {total}
                  </span>
                  <span className="font-mono text-mono-sm text-lime-sharp tabular-nums">
                    {answeredCount} of {total} answered
                  </span>
                </div>

                <div
                  role="progressbar"
                  aria-label="Quiz completion progress"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={progressPct}
                  className="w-full h-2.5 rounded-full bg-light-on-primary/20 overflow-hidden"
                >
                  <div
                    className="h-full rounded-full bg-lime-sharp transition-all duration-state-change ease-state-change"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>

                <div
                  className="flex flex-wrap items-center gap-gutter-sm pt-1"
                  role="tablist"
                  aria-label="Jump to question"
                >
                  {questions.map((_, idx) => {
                    const isCurrent = idx === currentIndex;
                    const isAnswered = localAnswers[idx] !== null;
                    return (
                      <button
                        key={idx}
                        type="button"
                        role="tab"
                        aria-selected={isCurrent}
                        aria-label={`Question ${idx + 1}${isAnswered ? ' (answered)' : ''}`}
                        onClick={() => setCurrentIndex(idx)}
                        className={`w-8 h-8 rounded-full font-mono text-mono-sm tabular-nums flex items-center justify-center transition-colors duration-state-change ease-state-change ${
                          isCurrent
                            ? 'bg-lime-sharp text-on-lime-sharp ring-2 ring-light-on-primary shadow-sm'
                            : isAnswered
                              ? 'bg-light-on-primary text-light-primary'
                              : 'bg-light-on-primary/15 text-light-on-primary hover:bg-light-on-primary/25'
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Active Question Card */}
            <section
              aria-labelledby="question-prompt"
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-card-padding lg:p-page-padding shadow-sm flex flex-col gap-section-gap"
            >
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-primary-soft text-light-on-primary-soft font-label text-label-md">
                  <span
                    className="material-symbols-outlined text-[16px]"
                    aria-hidden="true"
                  >
                    menu_book
                  </span>
                  <span>{currentQuestion.topic}</span>
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant">
                  Source: {currentQuestion.source}
                </span>
              </div>

              <h2
                id="question-prompt"
                className="font-headline text-headline-md lg:text-headline-lg text-light-on-surface text-balance"
              >
                {currentQuestion.prompt}
              </h2>

              <div
                role="radiogroup"
                aria-labelledby="question-prompt"
                className="grid grid-cols-1 gap-gutter-md"
              >
                {currentQuestion.options.map((optText, optIdx) => {
                  const isSelected = localAnswers[currentIndex] === optIdx;
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => handleSelectOption(optIdx)}
                      className={`w-full text-left rounded-md p-gutter-lg flex items-center justify-between gap-gutter-md transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                        isSelected
                          ? 'border-2 border-light-primary-container bg-light-primary-soft shadow-sm'
                          : 'border border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary-container hover:bg-light-surface-container-low'
                      }`}
                    >
                      <div className="flex items-center gap-gutter-md min-w-0">
                        <span
                          style={
                            isSelected
                              ? {
                                  background:
                                    'linear-gradient(135deg, #312E81 0%, #6D28D9 100%)',
                                }
                              : undefined
                          }
                          className={`w-9 h-9 rounded font-headline text-label-lg flex items-center justify-center shrink-0 ${
                            isSelected
                              ? 'text-light-on-primary shadow-sm'
                              : 'bg-light-surface-container text-light-on-surface'
                          }`}
                        >
                          {OPTION_LETTERS[optIdx]}
                        </span>
                        <span
                          className={`text-pretty ${
                            isSelected
                              ? 'font-label text-label-lg text-light-on-primary-soft'
                              : 'font-body text-body-lg text-light-on-surface'
                          }`}
                        >
                          {optText}
                        </span>
                      </div>

                      <span
                        className={`material-symbols-outlined text-[22px] shrink-0 ${
                          isSelected
                            ? 'text-light-primary-container'
                            : 'text-light-outline-variant'
                        }`}
                        style={
                          isSelected ? { fontVariationSettings: "'FILL' 1" } : undefined
                        }
                        aria-hidden="true"
                      >
                        {isSelected ? 'check_circle' : 'radio_button_unchecked'}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Footer Navigation */}
              <div className="pt-gutter-lg border-t border-light-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center justify-center gap-gutter-sm px-4 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low disabled:opacity-45 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change"
                >
                  <span
                    className="material-symbols-outlined text-[18px]"
                    aria-hidden="true"
                  >
                    arrow_back
                  </span>
                  <span>Previous</span>
                </button>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-md">
                  <button
                    type="button"
                    disabled={currentIndex >= total - 1}
                    onClick={() => setCurrentIndex((i) => Math.min(total - 1, i + 1))}
                    className="inline-flex items-center justify-center gap-gutter-sm px-5 py-2.5 rounded bg-cobalt text-on-cobalt font-label text-label-lg shadow-sm hover:opacity-95 disabled:opacity-45 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 transition-opacity duration-state-change ease-state-change"
                  >
                    <span>Next Question</span>
                    <span
                      className="material-symbols-outlined text-[18px]"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setConfirmOpen(true)}
                    style={{
                      background: 'linear-gradient(135deg, #312E81 0%, #6D28D9 100%)',
                    }}
                    className="inline-flex items-center justify-center gap-gutter-sm px-5 py-2.5 rounded text-light-on-primary font-label text-label-lg shadow-sm hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-opacity duration-state-change ease-state-change"
                  >
                    <span
                      className="material-symbols-outlined text-[18px] text-lime-sharp"
                      aria-hidden="true"
                    >
                      task_alt
                    </span>
                    <span>Submit Quiz</span>
                  </button>
                </div>
              </div>
            </section>
          </div>
        ) : (
          /* QUIZ COMPLETION RESULTS VIEW */
          <div className="flex flex-col gap-section-gap">
            <section
              aria-labelledby="results-heading"
              style={{
                background:
                  'linear-gradient(135deg, #312E81 0%, #4338CA 52%, #6D28D9 100%)',
              }}
              className="rounded-md p-card-padding lg:p-page-padding text-light-on-primary shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-section-gap"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-lg">
                <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
                  <svg
                    width="96"
                    height="96"
                    viewBox="0 0 96 96"
                    aria-label="Quiz score percentage"
                  >
                    <circle
                      cx="48"
                      cy="48"
                      r="38"
                      fill="none"
                      stroke="rgba(255,255,255,0.2)"
                      strokeWidth="8"
                    />
                    <circle
                      cx="48"
                      cy="48"
                      r="38"
                      fill="none"
                      stroke="#BEF264"
                      strokeWidth="8"
                      strokeDasharray={`${filledDash} ${circumference.toFixed(2)}`}
                      strokeLinecap="round"
                      transform="rotate(-90 48 48)"
                    />
                  </svg>
                  <span className="absolute font-stat text-headline-md text-light-on-primary tabular-nums">
                    {scorePercent}%
                  </span>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <div className="flex flex-wrap items-center gap-gutter-sm">
                    <span className="px-2.5 py-0.5 rounded-full bg-lime-sharp text-on-lime-sharp font-label text-label-sm">
                      Quiz Completed
                    </span>
                    <span className="font-mono text-mono-sm text-light-primary-soft">
                      {quiz.courseCode} · {quiz.title}
                    </span>
                  </div>
                  <h1
                    id="results-heading"
                    className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance"
                  >
                    {scorePercent >= 80
                      ? `Great work, ${firstName}!`
                      : `Good review, ${firstName}!`}
                  </h1>
                  <p className="font-body text-body-md text-light-primary-soft tabular-nums text-pretty">
                    You answered {correctCount} out of {total} questions correctly and
                    updated your {quiz.courseCode} mastery.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row md:flex-col gap-gutter-sm shrink-0">
                <button
                  type="button"
                  onClick={handleRetry}
                  className="inline-flex items-center justify-center gap-gutter-sm px-5 py-2.5 rounded bg-lime-sharp text-on-lime-sharp font-label text-label-lg shadow-sm hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-sharp focus-visible:ring-offset-2 transition-opacity duration-state-change ease-state-change"
                >
                  <span
                    className="material-symbols-outlined text-[18px]"
                    aria-hidden="true"
                  >
                    replay
                  </span>
                  <span>Retry Quiz</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('quizzes')}
                  className="inline-flex items-center justify-center gap-gutter-sm px-5 py-2.5 rounded bg-navy-deep/40 border border-light-on-primary/20 text-light-on-primary font-label text-label-lg hover:bg-navy-deep/60 transition-colors duration-state-change ease-state-change"
                >
                  <span
                    className="material-symbols-outlined text-[18px]"
                    aria-hidden="true"
                  >
                    list_alt
                  </span>
                  <span>All Quizzes</span>
                </button>
              </div>
            </section>

            {/* Answer Breakdown & Explanations */}
            <section
              aria-labelledby="review-heading"
              className="flex flex-col gap-gutter-lg"
            >
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <h2
                  id="review-heading"
                  className="font-headline text-headline-md text-light-on-surface"
                >
                  Answer review & PDF explanations
                </h2>
                <span className="px-3 py-1 rounded-full bg-success-container text-on-success-container font-label text-label-sm tabular-nums shrink-0 whitespace-nowrap">
                  {correctCount} / {total} Correct
                </span>
              </div>

              <div className="flex flex-col gap-gutter-md">
                {questions.map((q, idx) => {
                  const userPick = localAnswers[idx];
                  const isCorrect = userPick === q.correctIndex;

                  return (
                    <article
                      key={q.id}
                      className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-card-padding shadow-sm flex flex-col gap-gutter-md"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                        <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                          Question {idx + 1} · {q.topic}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-label text-label-sm ${
                            isCorrect
                              ? 'bg-success-container text-on-success-container'
                              : 'bg-light-error-container text-light-on-error-container'
                          }`}
                        >
                          {isCorrect
                            ? 'Correct'
                            : userPick === null
                              ? 'Unanswered'
                              : 'Incorrect'}
                        </span>
                      </div>

                      <h3 className="font-headline text-title-md text-light-on-surface text-pretty">
                        {q.prompt}
                      </h3>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                        <div className="rounded bg-light-surface-container-low p-gutter-md flex flex-col gap-gutter-xs">
                          <span className="font-label text-label-sm text-light-on-surface-variant">
                            Your answer
                          </span>
                          <span className="font-body text-body-md text-light-on-surface">
                            {userPick !== null
                              ? `${OPTION_LETTERS[userPick]}. ${q.options[userPick]}`
                              : 'No answer selected'}
                          </span>
                        </div>

                        <div className="rounded bg-success-container/50 border border-success/20 p-gutter-md flex flex-col gap-gutter-xs">
                          <span className="font-label text-label-sm text-on-success-container">
                            Correct answer
                          </span>
                          <span className="font-body text-body-md text-on-success-container">
                            {OPTION_LETTERS[q.correctIndex]}. {q.options[q.correctIndex]}
                          </span>
                        </div>
                      </div>

                      <div className="rounded bg-light-primary-soft/60 border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
                        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                          <span className="font-label text-label-sm text-light-primary">
                            Explanation
                          </span>
                          <span className="font-mono text-mono-sm text-light-on-surface-variant">
                            {q.source}
                          </span>
                        </div>
                        <p className="font-body text-body-sm text-light-on-surface text-pretty">
                          {q.explanation}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          </div>
        )}
      </div>

      {/* Confirmation Modal */}
      {confirmOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-gutter-lg bg-light-scrim/50"
          onClick={() => setConfirmOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{ background: 'linear-gradient(135deg, #312E81 0%, #6D28D9 100%)' }}
              className="p-card-padding text-light-on-primary flex items-start justify-between gap-gutter-md"
            >
              <div className="flex items-center gap-gutter-md">
                <span className="w-10 h-10 rounded bg-lime-sharp text-on-lime-sharp flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-[22px]"
                    aria-hidden="true"
                  >
                    fact_check
                  </span>
                </span>
                <div className="flex flex-col">
                  <h2
                    id="submit-modal-title"
                    className="font-headline text-headline-md text-light-on-primary"
                  >
                    Submit quiz?
                  </h2>
                  <span className="font-body text-body-sm text-light-primary-soft">
                    {quiz.courseCode} · {quiz.title}
                  </span>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close confirmation dialog"
                onClick={() => setConfirmOpen(false)}
                className="w-8 h-8 rounded bg-light-on-primary/15 text-light-on-primary flex items-center justify-center hover:bg-light-on-primary/25 transition-colors duration-state-change ease-state-change"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                >
                  close
                </span>
              </button>
            </div>

            <div className="p-card-padding flex flex-col gap-gutter-lg">
              <div className="rounded bg-light-primary-soft border border-light-outline-variant p-gutter-md flex items-start gap-gutter-md">
                <span
                  className="material-symbols-outlined text-[20px] text-light-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  info
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-light-on-primary-soft tabular-nums">
                    {answeredCount} of {total} questions answered
                  </span>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    {answeredCount < total
                      ? `You have ${total - answeredCount} unanswered question(s). Submitting now will grade your responses and show explanations.`
                      : 'All questions are answered. Ready to grade your quiz and review detailed PDF explanations.'}
                  </p>
                </div>
              </div>

              <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-gutter-md">
                <button
                  type="button"
                  onClick={() => setConfirmOpen(false)}
                  className="px-4 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change"
                >
                  Keep Reviewing
                </button>
                <button
                  type="button"
                  onClick={handleConfirmSubmit}
                  style={{
                    background: 'linear-gradient(135deg, #312E81 0%, #6D28D9 100%)',
                  }}
                  className="inline-flex items-center justify-center gap-gutter-sm px-5 py-2.5 rounded text-light-on-primary font-label text-label-lg shadow-sm hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-opacity duration-state-change ease-state-change"
                >
                  <span
                    className="material-symbols-outlined text-[18px] text-lime-sharp"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span>Confirm & Submit</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
