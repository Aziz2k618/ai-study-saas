import React, { useEffect, useRef } from 'react';
import { useStudy } from '../context/StudyContext';

export const PdfViewerModal: React.FC = () => {
  const {
    state,
    pdfReader,
    closePdfReader,
    openPdfReader,
    advancePdfPage,
    openTutor,
    activeCitation,
    setActiveCitation,
  } = useStudy();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closePdfReaderRef = useRef(closePdfReader);
  const setActiveCitationRef = useRef(setActiveCitation);
  closePdfReaderRef.current = closePdfReader;
  setActiveCitationRef.current = setActiveCitation;

  // Keep keyboard users inside the active dialog and restore focus on close.
  useEffect(() => {
    if (!activeCitation && !pdfReader) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    const focusableSelector =
      'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

    dialog?.querySelector<HTMLElement>(focusableSelector)?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        if (activeCitation) {
          setActiveCitationRef.current(null);
        } else {
          closePdfReaderRef.current();
        }
        return;
      }

      if (event.key !== 'Tab' || !dialog) return;
      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(focusableSelector),
      );
      if (focusable.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!dialog.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [Boolean(activeCitation), Boolean(pdfReader)]);

  if (activeCitation) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-gutter-lg bg-light-scrim/40"
        role="dialog"
        aria-modal="true"
        aria-labelledby="citation-modal-title"
        onClick={() => setActiveCitation(null)}
      >
        <div
          ref={dialogRef}
          tabIndex={-1}
          className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-card-padding shadow-lg flex flex-col gap-gutter-lg"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-gutter-md">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-mono-sm text-light-primary-container">
                GROUNDED SOURCE EXCERPT · PAGE {activeCitation.page}
              </span>
              <h2
                id="citation-modal-title"
                className="font-headline text-headline-md text-light-on-surface"
              >
                {activeCitation.label}
              </h2>
            </div>
            <button
              type="button"
              aria-label="Close excerpt modal"
              onClick={() => setActiveCitation(null)}
              className="w-8 h-8 rounded flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>

          <div className="rounded bg-light-primary-soft/50 border border-light-outline-variant p-gutter-lg">
            <p className="font-body text-body-md text-light-on-surface leading-relaxed">
              “{activeCitation.excerpt}”
            </p>
          </div>

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                const { materialId, page } = activeCitation;
                const material = state.materials.find((m) => m.id === materialId);
                setActiveCitation(null);
                if (material) {
                  // Open the reader at the cited page; advancing alone does not open it.
                  openPdfReader(
                    material.id,
                    Math.max(1, Math.min(material.totalPages, page)),
                  );
                }
              }}
              className="px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low"
            >
              Open PDF at p. {activeCitation.page}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!pdfReader) return null;

  const material = state.materials.find((m) => m.id === pdfReader.materialId);
  if (!material) return null;

  const course = state.courses.find((c) => c.id === material.courseId);
  const currentPage = Math.max(1, Math.min(material.totalPages, pdfReader.page));
  const percent = Math.round((currentPage / Math.max(1, material.totalPages)) * 100);

  // Find closest excerpt to current page
  const matchedExcerpt =
    material.excerpts.find((ex) => ex.page === currentPage) ||
    material.excerpts.reduce(
      (best, ex) =>
        !best || Math.abs(ex.page - currentPage) < Math.abs(best.page - currentPage)
          ? ex
          : best,
      material.excerpts[0],
    );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-lg bg-light-scrim/40"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-viewer-title"
      onClick={closePdfReader}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="w-full max-w-2xl bg-light-surface-container-lowest border border-light-outline-variant rounded-md shadow-lg overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{ background: 'linear-gradient(135deg, #312E81 0%, #6D28D9 100%)' }}
          className="p-card-padding text-light-on-primary flex items-start justify-between gap-gutter-md"
        >
          <div className="flex flex-col gap-1 min-w-0">
            <span className="font-mono text-mono-sm text-lime-sharp">
              {course?.code || 'COURSE'} · PAGE {currentPage} OF {material.totalPages} (
              {percent}%)
            </span>
            <h2
              id="pdf-viewer-title"
              className="font-headline text-title-lg text-light-on-primary truncate"
            >
              {material.fileName}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close PDF reader"
            onClick={closePdfReader}
            className="w-8 h-8 rounded bg-light-surface-container-lowest/15 text-light-on-primary flex items-center justify-center hover:bg-light-surface-container-lowest/25 shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="p-card-padding flex flex-col gap-gutter-lg overflow-y-auto">
          {/* Progress bar */}
          <div
            className="w-full h-2 rounded-full bg-light-surface-container overflow-hidden"
            role="progressbar"
            aria-label="PDF reading progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
          >
            <div
              className="h-full rounded-full bg-cobalt transition-all duration-state-change"
              style={{ width: `${percent}%` }}
            />
          </div>

          {/* Grounded Page Content */}
          <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-card-padding flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-cobalt-soft text-cobalt font-mono text-mono-sm">
                Indexed Passage · p. {matchedExcerpt?.page || currentPage}
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                {material.sizeLabel} ·{' '}
                {material.status === 'indexed' ? 'Indexed' : 'Indexing...'}
              </span>
            </div>

            <h3 className="font-headline text-headline-md text-light-on-surface">
              {matchedExcerpt
                ? matchedExcerpt.heading
                : `${material.shortLabel} — Page ${currentPage}`}
            </h3>

            <p className="font-body text-body-md text-light-on-surface leading-relaxed">
              {matchedExcerpt
                ? matchedExcerpt.text
                : `Reading ${material.fileName} (page ${currentPage} of ${material.totalPages}). Advance pages below to update your reading progress.`}
            </p>

            {material.excerpts.length > 1 && (
              <div className="pt-2 border-t border-light-outline-variant flex flex-wrap items-center gap-2">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Jump to indexed page:
                </span>
                {material.excerpts.map((ex) => (
                  <button
                    key={ex.page}
                    type="button"
                    onClick={() => advancePdfPage(material.id, ex.page)}
                    className={`px-2.5 py-1 rounded font-mono text-mono-sm transition-colors ${
                      currentPage === ex.page
                        ? 'bg-navy-deep text-on-navy-deep'
                        : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-primary-soft'
                    }`}
                  >
                    p. {ex.page}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Footer controls */}
          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => advancePdfPage(material.id, currentPage - 1)}
                className="px-3.5 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low disabled:opacity-40"
              >
                ← Prev page
              </button>
              <button
                type="button"
                disabled={currentPage >= material.totalPages}
                onClick={() => advancePdfPage(material.id, currentPage + 1)}
                className="px-3.5 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low disabled:opacity-40"
              >
                Next page →
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                const topic = matchedExcerpt?.heading || material.shortLabel;
                closePdfReader();
                openTutor(
                  material.courseId,
                  `Explain ${topic} from ${material.shortLabel} (p. ${currentPage})`,
                );
              }}
              style={{ background: 'linear-gradient(135deg, #4338CA 0%, #6D28D9 100%)' }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded text-light-on-primary font-label text-label-md hover:opacity-95"
            >
              <span className="material-symbols-outlined text-[18px]">smart_toy</span>
              <span>Ask AI Tutor about this page</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
