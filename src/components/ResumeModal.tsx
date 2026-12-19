import { useEffect, useRef } from 'react';
import { X, Download, ExternalLink } from 'lucide-react';

interface ResumeModalProps {
  pdfUrl: string;
  inline: boolean;
  onClose: () => void;
}

/** Accessible fullscreen résumé modal: focus trap, Escape to close, scroll lock. */
export default function ResumeModal({ pdfUrl, inline, onClose }: ResumeModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    restoreRef.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const body = document.body;
    const prevOverflow = body.style.overflow;
    body.style.overflow = 'hidden'; // scroll lock

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== 'Tab') return;
      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusables = dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !dialog.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !dialog.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('keydown', onKey, true);
      body.style.overflow = prevOverflow;
      restoreRef.current?.focus?.();
    };
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="glass modal-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Dharmesh Yadav résumé — fullscreen preview"
      >
        <header className="modal-header">
          <h2 className="text-sm font-bold text-white font-mono">Dharmesh-Yadav-CV.pdf</h2>
          <div className="flex gap-2">
            <a
              className="glass icon-btn-sq"
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open résumé in a new tab"
            >
              <ExternalLink size={15} aria-hidden="true" />
            </a>
            <a className="glass icon-btn-sq" href={pdfUrl} download aria-label="Download résumé PDF">
              <Download size={15} aria-hidden="true" />
            </a>
            <button
              ref={closeRef}
              type="button"
              className="glass icon-btn-sq"
              onClick={onClose}
              aria-label="Close fullscreen preview"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        </header>

        <div className="modal-body">
          {inline ? (
            <iframe
              className="resume-frame"
              src={`${pdfUrl}#toolbar=0&navpanes=0&view=FitH`}
              title="Dharmesh Yadav résumé PDF — fullscreen preview"
            />
          ) : (
            <div className="resume-fallback">
              <img
                src="/resume-preview.png"
                alt="First page preview of Dharmesh Yadav's résumé"
                className="resume-thumb"
                width={900}
                height={1274}
              />
              <p className="dim mt-3">
                Inline PDF preview is not supported on this device — open or download the full résumé.
              </p>
              <div className="flex flex-wrap gap-3 justify-center mt-3 mb-2">
                <a
                  className="glass btn btn-primary btn-sm"
                  href={pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink size={15} aria-hidden="true" /> Open Resume
                </a>
                <a className="glass btn btn-sm" href={pdfUrl} download>
                  <Download size={15} aria-hidden="true" /> Download
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
