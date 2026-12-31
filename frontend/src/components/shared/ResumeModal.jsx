import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, ExternalLink, FileText, X, Eye } from 'lucide-react';

const RESUME_URL = '/Anirudha-Khemriya-Resume.pdf';
const RESUME_FILENAME = 'Anirudha-Khemriya-Resume.pdf';

const ResumeModal = ({ isOpen, onClose }) => {
  const [isMobile, setIsMobile] = useState(false);
  const [forceEmbed, setForceEmbed] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const narrow = window.matchMedia('(max-width: 767px)').matches;
      const coarse = window.matchMedia('(pointer: coarse)').matches;
      setIsMobile(narrow || coarse);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      setForceEmbed(false);
    };
  }, [isOpen, onClose]);

  const showFallback = isMobile && !forceEmbed;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[120] bg-black/85 backdrop-blur-sm p-3 sm:p-6 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label="Resume Preview"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-5xl ${
              showFallback ? 'max-h-[90vh]' : 'h-[90vh]'
            } flex flex-col bg-brand-bg border border-brand-accent/60 shadow-[0_24px_80px_rgba(0,0,0,0.9),0_0_32px_rgba(125,211,252,0.12)] overflow-hidden`}
          >
            {/* Header bar */}
            <div className="bg-brand-elevated px-3.5 py-2.5 border-b border-brand-border-strong flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-mono text-brand-accent tracking-wider min-w-0">
                <FileText size={14} className="shrink-0" />
                <span className="truncate">{RESUME_FILENAME}</span>
                <span className="hidden sm:inline-block px-1.5 py-0.5 border border-brand-ok/40 bg-brand-ok/10 text-[9px] text-brand-ok uppercase tracking-widest">
                  preview
                </span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1.5 border border-brand-border-strong bg-brand-bg hover:border-brand-accent hover:text-brand-accent text-[11px] font-mono uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
                >
                  <ExternalLink size={12} />
                  <span className="hidden sm:inline">Open Tab</span>
                </a>

                <a
                  href={RESUME_URL}
                  download={RESUME_FILENAME}
                  className="px-3 py-1.5 border border-brand-accent bg-brand-accent text-brand-bg hover:bg-[#BAE6FD] text-[11px] font-mono font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
                >
                  <Download size={12} />
                  <span>Download</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  className="w-8 h-8 flex items-center justify-center border border-brand-border-strong text-brand-muted hover:border-brand-err hover:text-brand-err transition-colors cursor-pointer"
                  aria-label="Close resume preview"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* PDF viewer or mobile fallback card */}
            {showFallback ? (
              <div className="p-6 sm:p-10 bg-brand-secondary font-mono space-y-6 text-center">
                <div className="w-14 h-14 mx-auto border border-brand-accent/60 bg-brand-accent/10 flex items-center justify-center text-brand-accent">
                  <FileText size={26} />
                </div>

                <div className="space-y-2 max-w-md mx-auto">
                  <p className="text-[10px] text-brand-ok uppercase tracking-widest">
                    [READY] PDF DOCUMENT
                  </p>
                  <h3 className="text-base font-bold text-white break-all">
                    {RESUME_FILENAME}
                  </h3>
                  <p className="text-xs text-brand-muted leading-relaxed">
                    Mobile browsers handle PDFs best in their native viewer. Open it in a new tab to read cleanly, or download a copy.
                  </p>
                </div>

                <div className="flex flex-col gap-2.5 max-w-xs mx-auto">
                  <a
                    href={RESUME_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full terminal-button terminal-button-primary"
                  >
                    <ExternalLink size={14} /> Open PDF Viewer
                  </a>
                  <a
                    href={RESUME_URL}
                    download={RESUME_FILENAME}
                    className="w-full terminal-button"
                  >
                    <Download size={14} /> Download PDF
                  </a>
                  <button
                    type="button"
                    onClick={() => setForceEmbed(true)}
                    className="mt-1 py-2 text-[11px] text-brand-muted hover:text-brand-accent inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Eye size={12} /> Try inline preview anyway
                  </button>
                </div>
              </div>
            ) : (
              <div className="relative flex-1 bg-brand-secondary overflow-hidden">
                <iframe
                  src={`${RESUME_URL}#view=FitH&toolbar=0`}
                  title="Anirudha Khemriya Resume"
                  className="w-full h-full border-0 bg-[#1a1d22]"
                />
              </div>
            )}

            {/* Footer bar */}
            <div className="bg-brand-secondary px-3.5 py-1.5 border-t border-brand-border flex flex-wrap items-center justify-between gap-2 text-[10px] text-brand-dim font-mono uppercase tracking-widest">
              <span>ESC: close · PDF preview</span>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-accent hover:underline"
              >
                Having trouble viewing? Open directly →
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ResumeModal;
