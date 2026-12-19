import { useEffect, useRef, useState } from 'react';
import {
  Download,
  ExternalLink,
  Maximize2,
  RefreshCw,
  FileText,
  AlertTriangle,
} from 'lucide-react';
import { Section, SectionHeading } from './Section';
import Reveal from './Reveal';
import ResumeModal from './ResumeModal';
import type { Profile } from '../lib/types';

/** Desktop browsers with a built-in PDF viewer can embed the résumé inline. */
function supportsInlinePdf(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return false;
  const mobileUa = /Android|iPhone|iPad|iPod|webOS|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );
  const smallScreen = window.matchMedia('(max-width: 767px)').matches;
  if (mobileUa || smallScreen) return false;
  const nav = navigator as Navigator & { pdfViewerEnabled?: boolean };
  if (typeof nav.pdfViewerEnabled === 'boolean' && nav.pdfViewerEnabled === false) return false;
  return true;
}

type LoadStatus = 'loading' | 'ready' | 'error';

function Skeleton() {
  return (
    <div className="resume-skeleton" role="status" aria-label="Loading résumé preview">
      <div className="skeleton-line sk-w-40" />
      <div className="skeleton-line sk-w-60" />
      <div className="skeleton-line sk-w-90" />
      <div className="skeleton-line sk-w-90" />
      <div className="skeleton-line sk-w-70" />
      <div className="skeleton-block" />
      <div className="skeleton-line sk-w-50" />
      <div className="skeleton-line sk-w-90" />
      <div className="skeleton-line sk-w-70" />
    </div>
  );
}

export default function Resume({ profile }: { profile: Profile }) {
  const pdfUrl = profile.cv || '/Dharmesh-Yadav-CV.pdf';
  const embedSrc = `${pdfUrl}#toolbar=0&navpanes=0&view=FitH`;

  const cardRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  // null = support not determined yet. Prevents the iframe from mounting for a
  // single render (firing an aborted PDF request) before the check runs.
  const [inline, setInline] = useState<boolean | null>(null);
  const [status, setStatus] = useState<LoadStatus>('loading');
  const [attempt, setAttempt] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);

  // Lazy-load the viewer only when the card approaches the viewport.
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '240px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Verify the PDF exists before embedding; drives skeleton / error states.
  useEffect(() => {
    if (!inView) return;
    const inlineOk = supportsInlinePdf();
    setInline(inlineOk);

    let cancelled = false;
    setStatus('loading');

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15_000);

    (async () => {
      try {
        const res = await fetch(pdfUrl, { method: 'HEAD', signal: controller.signal });
        if (!res.ok) throw new Error(`HEAD ${res.status}`);
        if (cancelled) return;
        if (!inlineOk) setStatus('ready'); // fallback view needs no iframe
      } catch {
        if (!cancelled) setStatus('error');
      } finally {
        window.clearTimeout(timeout);
      }
    })();

    return () => {
      cancelled = true;
      controller.abort();
      window.clearTimeout(timeout);
    };
  }, [inView, attempt, pdfUrl]);

  const retry = () => setAttempt((a) => a + 1);

  return (
    <Section id="resume">
      <SectionHeading
        eyebrow="06 · Resume"
        title="Resume"
        lead="A quick look at my experience, skills and projects."
      />

      <Reveal>
        <div ref={cardRef} className="glass glass-pad-lg resume-card">
          <div className="resume-toolbar" role="toolbar" aria-label="Résumé actions">
            <span className="resume-file">
              <FileText size={16} aria-hidden="true" />
              <span className="resume-file-name">Dharmesh-Yadav-CV.pdf</span>
            </span>
            <div className="flex gap-2">
              <a className="glass icon-btn-sq" href={pdfUrl} download aria-label="Download résumé PDF">
                <Download size={16} aria-hidden="true" />
              </a>
              <a
                className="glass icon-btn-sq"
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open résumé in a new tab"
              >
                <ExternalLink size={16} aria-hidden="true" />
              </a>
              <button
                type="button"
                className="glass icon-btn-sq"
                onClick={() => setModalOpen(true)}
                aria-haspopup="dialog"
                aria-label="View résumé in fullscreen"
              >
                <Maximize2 size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="resume-preview">
            {status === 'error' ? (
              <div className="resume-fallback resume-error">
                <AlertTriangle size={26} className="text-amber-300" aria-hidden="true" />
                <p className="text-white font-semibold mt-2">The résumé preview could not be loaded.</p>
                <p className="dim">You can still retry, or download / open the PDF directly.</p>
                <div className="flex flex-wrap gap-3 justify-center mt-3">
                  <button type="button" className="glass btn btn-sm" onClick={retry}>
                    <RefreshCw size={15} aria-hidden="true" /> Retry
                  </button>
                  <a className="glass btn btn-primary btn-sm" href={pdfUrl} download>
                    <Download size={15} aria-hidden="true" /> Download
                  </a>
                </div>
              </div>
            ) : inline === true ? (
              <>
                {inView ? (
                  <iframe
                    className="resume-frame"
                    src={embedSrc}
                    title="Preview of Dharmesh Yadav's résumé PDF"
                    onLoad={() => setStatus('ready')}
                    onError={() => setStatus('error')}
                  />
                ) : null}
                {status === 'loading' ? <Skeleton /> : null}
              </>
            ) : inline === false && status === 'ready' ? (
              <div className="resume-fallback">
                <img
                  src="/resume-preview.png"
                  alt="First page preview of Dharmesh Yadav's résumé"
                  className="resume-thumb"
                  width={900}
                  height={1274}
                />
                <p className="dim mt-3">
                  Inline PDF preview is not supported on this device — open or download the full
                  résumé.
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
            ) : (
              <Skeleton />
            )}
          </div>
        </div>
      </Reveal>

      {modalOpen ? (
        <ResumeModal
          pdfUrl={pdfUrl}
          inline={inline === true && status !== 'error'}
          onClose={() => setModalOpen(false)}
        />
      ) : null}
    </Section>
  );
}
