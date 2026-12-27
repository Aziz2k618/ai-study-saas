import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useStudy } from '../context/StudyContext';

export const AiTutorPage: React.FC = () => {
  const {
    state,
    isTutorLoading,
    navigate,
    selectConversation,
    startNewConversation,
    setConversationMaterialFilter,
    sendTutorMessage,
    setActiveCitation,
    openPdfReader,
    openCourse,
  } = useStudy();

  const [draft, setDraft] = useState('');
  const threadEndRef = useRef<HTMLDivElement>(null);

  const activeConv =
    state.conversations.find((c) => c.id === state.activeConversationId) ||
    state.conversations[0];

  const activeCourse =
    state.courses.find(
      (c) => c.id === (activeConv?.courseId || state.selectedCourseId),
    ) || state.courses[0];

  const courseMaterials = useMemo(
    () =>
      activeCourse
        ? state.materials.filter(
            (m) => m.courseId === activeCourse.id && m.status === 'indexed',
          )
        : [],
    [state.materials, activeCourse],
  );

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [activeConv?.messages.length, isTutorLoading]);

  const suggestedPrompts = useMemo(() => {
    if (!activeCourse) return [];
    if (activeCourse.id === 'cs301') {
      return [
        'Derive the 0/1 knapsack recurrence',
        'When does greedy fail vs. DP?',
        'Why do negative weights break Dijkstra?',
      ];
    }
    if (activeCourse.id === 'neur204') {
      return [
        'Compare LTP and LTD in Chapter 5',
        'How do NMDA receptors detect coincidence?',
        'Explain sleep sharp-wave ripples',
      ];
    }
    if (activeCourse.id === 'stat310') {
      return [
        'Walk through Beta-Binomial conjugate priors',
        'Compare MAP vs. posterior mean estimation',
      ];
    }
    return [
      `Summarize key concepts in ${activeCourse.code}`,
      `What exam pitfalls should I review in ${activeCourse.code}?`,
    ];
  }, [activeCourse]);

  const handleCourseChange = (courseId: string) => {
    const existing = state.conversations.find((c) => c.courseId === courseId);
    if (existing) {
      selectConversation(existing.id);
    } else {
      startNewConversation(courseId);
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim() || isTutorLoading) return;
    const text = draft.trim();
    setDraft('');
    sendTutorMessage(text, activeCourse?.id);
  };

  return (
    <main className="flex-1 p-gutter-lg lg:p-page-padding max-w-[1400px] w-full mx-auto flex flex-col gap-section-gap">
      {/* AI Tutor Gradient Banner + Course/Material Selector */}
      <section
        aria-labelledby="tutor-heading"
        style={{
          background: 'linear-gradient(135deg, #0F172A 0%, #312E81 55%, #6D28D9 100%)',
        }}
        className="rounded-md text-on-navy-deep p-card-padding shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg"
      >
        <div className="flex items-start sm:items-center gap-gutter-lg">
          <span
            style={{ background: 'linear-gradient(135deg, #6D28D9 0%, #DB2777 100%)' }}
            className="w-11 h-11 rounded-md text-on-violet-electric flex items-center justify-center shrink-0 shadow-sm"
          >
            <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
              smart_toy
            </span>
          </span>
          <div className="flex flex-col gap-0.5">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <h1
                id="tutor-heading"
                className="font-display text-headline-lg text-on-navy-deep"
              >
                AI Tutor
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-lime-sharp text-on-lime-sharp font-label text-label-sm">
                PDF-Grounded
              </span>
            </div>
            <p className="font-body text-body-sm text-light-primary-soft">
              Answers strictly from your uploaded course PDFs with page-level citations.
            </p>
          </div>
        </div>

        {/* Course / Material Selector & New Conversation */}
        <div className="flex flex-wrap items-center gap-gutter-md w-full lg:w-auto shrink-0">
          {state.courses.length === 0 && (
            <p role="status" className="font-body text-body-sm text-light-primary-soft">
              Create a course before starting an AI Tutor conversation.
              <button
                type="button"
                onClick={() => navigate('create-course')}
                className="ml-2 font-label text-label-md text-lime-sharp underline"
              >
                Create course
              </button>
            </p>
          )}
          <div className="flex flex-wrap items-center gap-gutter-sm w-full sm:w-auto">
            <label htmlFor="tutor-course-select" className="sr-only">
              Select course
            </label>
            <select
              id="tutor-course-select"
              value={activeCourse?.id || ''}
              onChange={(e) => handleCourseChange(e.target.value)}
              className="w-full sm:w-auto min-w-0 px-3 py-2 rounded bg-light-surface-container-lowest/15 border border-light-surface-container-lowest/25 font-label text-label-md text-on-navy-deep focus:outline-none focus:ring-2 focus:ring-lime-sharp"
            >
              {state.courses.map((c) => {
                const count = state.materials.filter(
                  (m) => m.courseId === c.id && m.status === 'indexed',
                ).length;
                return (
                  <option key={c.id} value={c.id} className="text-light-on-surface">
                    {c.code} · {c.title.split(' ')[0]} ({count} PDFs)
                  </option>
                );
              })}
            </select>

            <label htmlFor="tutor-material-select" className="sr-only">
              Select material
            </label>
            <select
              id="tutor-material-select"
              value={activeConv?.materialFilter || 'all'}
              onChange={(e) => setConversationMaterialFilter(e.target.value)}
              className="w-full sm:w-auto min-w-0 px-3 py-2 rounded bg-light-surface-container-lowest/15 border border-light-surface-container-lowest/25 font-label text-label-md text-on-navy-deep focus:outline-none focus:ring-2 focus:ring-lime-sharp"
            >
              <option value="all" className="text-light-on-surface">
                All indexed PDFs ({courseMaterials.length})
              </option>
              {courseMaterials.map((m) => (
                <option key={m.id} value={m.id} className="text-light-on-surface">
                  {m.shortLabel}: {m.fileName.slice(0, 28)}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => startNewConversation(activeCourse?.id)}
            disabled={!activeCourse}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-lime-sharp text-on-lime-sharp font-label text-label-md hover:opacity-90 transition-opacity disabled:opacity-45 disabled:cursor-not-allowed"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              add
            </span>
            <span>New conversation</span>
          </button>
        </div>
      </section>

      {/* 2-Column Chat Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-section-gap items-start">
        {/* Left (4 cols): Chat History & Grounded PDF Sources */}
        <aside
          aria-label="Chat history and sources"
          className="lg:col-span-4 flex flex-col gap-section-gap"
        >
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-card-padding flex flex-col gap-gutter-md shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Recent conversations
              </h2>
              <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                {state.conversations.length} SAVED
              </span>
            </div>

            <div className="flex flex-col gap-gutter-sm max-h-80 overflow-y-auto">
              {state.conversations.map((conv) => {
                const isSelected = conv.id === activeConv?.id;
                const codeColor =
                  conv.courseColor === 'teal'
                    ? 'text-teal-deep'
                    : conv.courseColor === 'violet'
                      ? 'text-violet-electric'
                      : 'text-light-on-primary-soft';

                return (
                  <button
                    key={conv.id}
                    type="button"
                    onClick={() => selectConversation(conv.id)}
                    className={`text-left p-gutter-md rounded flex flex-col gap-1 transition-colors ${
                      isSelected
                        ? 'bg-light-primary-soft border border-light-primary-container'
                        : 'bg-light-surface-container-low hover:bg-light-surface-container border border-transparent'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`font-mono text-mono-sm ${codeColor}`}>
                        {conv.courseCode}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        {conv.dateLabel}
                      </span>
                    </div>
                    <span className="font-label text-label-md text-light-on-surface truncate">
                      {conv.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-card-padding flex flex-col gap-gutter-md shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Grounded sources
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                {courseMaterials.length > 0 ? 'Active' : 'Empty'}
              </span>
            </div>

            {courseMaterials.length > 0 ? (
              <ul className="flex flex-col gap-gutter-sm font-body text-body-sm text-light-on-surface-variant">
                {courseMaterials.map((mat) => (
                  <li key={mat.id}>
                    <button
                      type="button"
                      onClick={() => openPdfReader(mat.id)}
                      className="w-full flex items-center gap-2 text-left hover:text-light-primary-container transition-colors"
                    >
                      <span
                        className={`material-symbols-outlined text-[18px] shrink-0 ${
                          mat.ringColor === 'teal'
                            ? 'text-teal-deep'
                            : mat.ringColor === 'violet'
                              ? 'text-violet-electric'
                              : 'text-cobalt'
                        }`}
                        aria-hidden="true"
                      >
                        picture_as_pdf
                      </span>
                      <span className="truncate">{mat.fileName}</span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex flex-col gap-2">
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  No indexed PDFs for {activeCourse?.code} yet.
                </p>
                {activeCourse && (
                  <button
                    type="button"
                    onClick={() => openCourse(activeCourse.id)}
                    className="self-start font-label text-label-md text-light-primary-container hover:underline"
                  >
                    Upload PDFs in Course Workspace →
                  </button>
                )}
              </div>
            )}
          </section>
        </aside>

        {/* Right (8 cols): Main Conversation Area */}
        <section
          aria-label="AI Tutor conversation"
          className="lg:col-span-8 bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden shadow-sm flex flex-col"
        >
          <div
            style={{
              background: 'linear-gradient(90deg, #4338CA 0%, #6D28D9 50%, #DB2777 100%)',
            }}
            className="h-1 w-full"
          />

          {/* Conversation Thread */}
          <div className="p-card-padding sm:p-page-padding flex flex-col gap-section-gap min-h-[420px]">
            {(!activeConv || activeConv.messages.length === 0) && !isTutorLoading && (
              <div className="my-auto py-8 flex flex-col items-center text-center gap-gutter-md">
                <span className="w-12 h-12 rounded-full bg-violet-soft text-violet-electric flex items-center justify-center">
                  <span
                    className="material-symbols-outlined text-[24px]"
                    aria-hidden="true"
                  >
                    smart_toy
                  </span>
                </span>
                <div className="flex flex-col gap-1 max-w-md">
                  <h3 className="font-headline text-headline-md text-light-on-surface">
                    Ask {activeCourse?.code} AI Tutor
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Every answer is grounded in your uploaded {activeCourse?.code} PDFs
                    with clickable page citations. Pick a prompt below or type your own
                    question.
                  </p>
                </div>
              </div>
            )}

            {activeConv?.messages.map((msg) => {
              if (msg.role === 'user') {
                return (
                  <div key={msg.id} className="flex justify-end">
                    <div
                      style={{
                        background: 'linear-gradient(135deg, #312E81 0%, #6D28D9 100%)',
                      }}
                      className="max-w-xl rounded-md px-gutter-lg py-gutter-md text-light-on-primary shadow-sm"
                    >
                      <p className="font-body text-body-md text-pretty">{msg.text}</p>
                    </div>
                  </div>
                );
              }

              if (msg.unsupported) {
                return (
                  <article key={msg.id} className="flex items-start gap-gutter-md">
                    <span className="w-8 h-8 rounded bg-warning-container text-on-warning-container flex items-center justify-center shrink-0 mt-0.5">
                      <span
                        className="material-symbols-outlined text-[18px]"
                        aria-hidden="true"
                      >
                        info
                      </span>
                    </span>
                    <div className="flex-1 min-w-0 rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
                      <div className="flex flex-wrap items-center gap-gutter-sm">
                        <span className="px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm">
                          Not in uploaded materials
                        </span>
                        {msg.checkedSummary && (
                          <span className="font-mono text-mono-sm text-light-on-surface-variant">
                            {msg.checkedSummary}
                          </span>
                        )}
                      </div>
                      <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                        {msg.text}
                      </p>
                    </div>
                  </article>
                );
              }

              return (
                <article key={msg.id} className="flex items-start gap-gutter-md">
                  <span className="w-8 h-8 rounded bg-violet-soft text-violet-electric flex items-center justify-center shrink-0 mt-0.5">
                    <span
                      className="material-symbols-outlined text-[18px]"
                      aria-hidden="true"
                    >
                      smart_toy
                    </span>
                  </span>
                  <div className="flex-1 min-w-0 flex flex-col gap-gutter-md">
                    <div className="flex flex-col gap-gutter-sm">
                      {msg.title && (
                        <h3 className="font-headline text-title-lg text-light-on-surface">
                          {msg.title}
                        </h3>
                      )}
                      <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                        {msg.text}
                      </p>
                      {msg.bullets && msg.bullets.length > 0 && (
                        <ul className="flex flex-col gap-gutter-xs pl-4 list-disc font-body text-body-md text-light-on-surface-variant">
                          {msg.bullets.map((b, bIdx) => (
                            <li key={bIdx}>
                              <strong className="text-light-on-surface">
                                {b.label}:
                              </strong>{' '}
                              {b.detail}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {msg.citations && msg.citations.length > 0 && (
                      <div className="pt-gutter-sm border-t border-light-outline-variant flex flex-wrap items-center gap-gutter-sm">
                        <span className="font-label text-label-sm text-light-on-surface-variant">
                          Sources:
                        </span>
                        {msg.citations.map((cit, cIdx) => {
                          const chipStyle =
                            cit.color === 'teal'
                              ? 'bg-teal-soft text-teal-deep'
                              : cit.color === 'violet'
                                ? 'bg-violet-soft text-violet-electric'
                                : 'bg-cobalt-soft text-cobalt';

                          return (
                            <button
                              key={`${cit.materialId}-${cit.page}-${cIdx}`}
                              type="button"
                              onClick={() => setActiveCitation(cit)}
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full ${chipStyle} font-mono text-mono-sm hover:opacity-90 transition-opacity`}
                            >
                              <span
                                className="material-symbols-outlined text-[14px]"
                                aria-hidden="true"
                              >
                                picture_as_pdf
                              </span>
                              <span>{cit.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}

            {isTutorLoading && (
              <div className="flex items-center gap-gutter-md rounded bg-light-primary-soft/60 px-gutter-lg py-gutter-md">
                <span
                  className="w-6 h-6 rounded-full border-2 border-light-primary-container border-t-transparent animate-spin shrink-0"
                  aria-hidden="true"
                />
                <span className="font-label text-label-md text-light-on-primary-soft">
                  Searching {activeCourse?.code} PDFs and verifying page citations...
                </span>
              </div>
            )}

            <div ref={threadEndRef} />
          </div>

          {/* Suggested Questions + Chat Composer */}
          <div className="border-t border-light-outline-variant bg-light-surface-container-low p-card-padding flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Suggested:
              </span>
              {suggestedPrompts.map((sp) => (
                <button
                  key={sp}
                  type="button"
                  onClick={() => {
                    setDraft(sp);
                  }}
                  className="px-3 py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary-container font-body text-body-sm text-light-on-surface transition-colors"
                >
                  {sp}
                </button>
              ))}
            </div>

            <form className="flex items-center gap-gutter-md" onSubmit={handleSend}>
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                aria-label="Ask a question grounded in your course PDFs"
                placeholder={`Ask a question grounded in ${activeCourse?.code || 'your course'} PDFs...`}
                className="flex-1 min-w-0 px-4 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary-container focus:outline-none focus:ring-2 focus:ring-light-primary-soft"
              />
              <button
                type="submit"
                disabled={isTutorLoading || !draft.trim()}
                style={{
                  background: 'linear-gradient(135deg, #4338CA 0%, #6D28D9 100%)',
                }}
                className="inline-flex items-center gap-gutter-sm px-5 py-2.5 rounded text-light-on-primary font-label text-label-lg shadow-sm hover:opacity-95 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary shrink-0"
              >
                <span>Send</span>
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                >
                  send
                </span>
              </button>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
};
