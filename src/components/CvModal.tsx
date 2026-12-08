import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Download,
  FileText,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ExternalLink,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { ProfileData } from '../types';
import { CV_PDF_URL } from '../data/portfolioData';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: ProfileData;
}

export default function CvModal({ isOpen, onClose, profile }: CvModalProps) {
  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [scale, setScale] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [containerWidth, setContainerWidth] = useState(0);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const canvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);

  const downloadFileName = profile.cvFileName || 'CV_Amine_Jalled.pdf';

  // Close on Escape and lock background scroll while open
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Observe preview container width for responsive PDF fit-to-width
  useEffect(() => {
    if (!isOpen || !viewportRef.current) return;

    const element = viewportRef.current;
    const updateWidth = () => {
      const nextWidth = Math.max(260, element.clientWidth - 32);
      setContainerWidth(nextWidth);
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(element);

    return () => observer.disconnect();
  }, [isOpen]);

  // Load PDF document when modal opens
  useEffect(() => {
    if (!isOpen) {
      setScale(1);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(false);

    const loadingTask = pdfjsLib.getDocument({ url: CV_PDF_URL });

    loadingTask.promise
      .then((doc) => {
        if (cancelled) {
          doc.cleanup();
          return;
        }
        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) {
          setError(true);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
      loadingTask.destroy();
      setPdfDoc((prev) => {
        prev?.cleanup();
        return null;
      });
    };
  }, [isOpen]);

  // Render PDF pages onto high-DPI canvases
  useEffect(() => {
    if (!isOpen || !pdfDoc || numPages === 0 || containerWidth === 0) return;

    let cancelled = false;
    const activeTasks: pdfjsLib.RenderTask[] = [];

    const renderPages = async () => {
      for (let pageNumber = 1; pageNumber <= numPages; pageNumber += 1) {
        if (cancelled) break;

        const canvas = canvasRefs.current[pageNumber - 1];
        if (!canvas) continue;

        try {
          const page = await pdfDoc.getPage(pageNumber);
          if (cancelled) break;

          const baseViewport = page.getViewport({ scale: 1 });
          const targetDisplayWidth = Math.min(containerWidth, 760) * scale;
          const renderScale = targetDisplayWidth / baseViewport.width;
          const viewport = page.getViewport({ scale: renderScale });

          const outputScale = Math.min(window.devicePixelRatio || 1, 2.5);
          canvas.width = Math.floor(viewport.width * outputScale);
          canvas.height = Math.floor(viewport.height * outputScale);
          canvas.style.width = `${Math.floor(viewport.width)}px`;
          canvas.style.height = `${Math.floor(viewport.height)}px`;

          const context = canvas.getContext('2d');
          if (!context) continue;

          context.setTransform(outputScale, 0, 0, outputScale, 0, 0);

          const renderTask = page.render({
            canvasContext: context,
            viewport,
            canvas,
          });
          activeTasks.push(renderTask);
          await renderTask.promise;
        } catch (err) {
          if (
            err instanceof Error &&
            err.name === 'RenderingCancelledException'
          ) {
            continue;
          }
          if (!cancelled) {
            setError(true);
          }
        }
      }
    };

    renderPages();

    return () => {
      cancelled = true;
      activeTasks.forEach((task) => task.cancel());
    };
  }, [isOpen, pdfDoc, numPages, containerWidth, scale]);

  const handleZoomOut = () => setScale((s) => Math.max(0.7, Number((s - 0.15).toFixed(2))));
  const handleZoomIn = () => setScale((s) => Math.min(1.75, Number((s + 0.15).toFixed(2))));
  const handleResetZoom = () => setScale(1);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-[#08080d] border border-white/15 rounded-2xl shadow-2xl text-white flex flex-col max-h-[92vh] overflow-hidden"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-white/10 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2.5 rounded-xl bg-white/[0.04] text-violet-400 border border-white/10 shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h2 id="cv-modal-title" className="text-lg sm:text-xl font-bold text-white truncate">
                    Aperçu du Curriculum Vitæ
                  </h2>
                  <div className="flex items-center gap-2 text-xs text-neutral-400">
                    <span className="truncate">{downloadFileName}</span>
                    <span aria-hidden="true">·</span>
                    <span className="whitespace-nowrap">Format PDF</span>
                    {numPages > 0 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="whitespace-nowrap tabular-nums">
                          {numPages} {numPages > 1 ? 'pages' : 'page'}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {/* Zoom Controls */}
                {!error && (
                  <div className="flex items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/10">
                    <button
                      type="button"
                      onClick={handleZoomOut}
                      disabled={scale <= 0.7 || loading}
                      aria-label="Réduire le zoom"
                      className="p-1.5 rounded-lg text-neutral-300 hover:text-white hover:bg-white/10 disabled:opacity-40 disabled:pointer-events-none transition-colors"
                    >
                      <ZoomOut className="w-4 h-4" />
                    </button>
                    <span className="px-2 text-xs font-mono tabular-nums text-neutral-300 min-w-[48px] text-center">
                      {Math.round(scale * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={handleZoomIn}
                      disabled={scale >= 1.75 || loading}
                      aria-label="Augmenter le zoom"
                      className="p-1.5 rounded-lg text-neutral-300 hover:text-white hover:bg-white/10 disabled:opacity-40 disabled:pointer-events-none transition-colors"
                    >
                      <ZoomIn className="w-4 h-4" />
                    </button>
                    {scale !== 1 && (
                      <button
                        type="button"
                        onClick={handleResetZoom}
                        aria-label="Réinitialiser le zoom"
                        className="p-1.5 rounded-lg text-neutral-300 hover:text-white hover:bg-white/10 transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fermer l'aperçu du CV"
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* PDF Preview Viewport */}
            <div
              ref={viewportRef}
              className="flex-1 overflow-auto bg-[#030305] p-4 sm:p-6 flex flex-col items-center justify-start gap-5 min-h-[380px]"
            >
              {loading && (
                <div className="flex flex-col items-center justify-center py-24 text-neutral-400 gap-3">
                  <Loader2 className="w-6 h-6 text-violet-400 animate-spin" />
                  <span className="text-sm">Chargement de l’aperçu PDF…</span>
                </div>
              )}

              {error && !loading && (
                <div className="w-full flex flex-col items-center gap-4 py-6">
                  <div className="flex items-center gap-2 text-sm text-neutral-300">
                    <AlertCircle className="w-4 h-4 text-violet-400 shrink-0" />
                    <span>Affichage de secours du document PDF :</span>
                  </div>
                  <iframe
                    src={`${CV_PDF_URL}#view=FitH`}
                    title="Aperçu du CV au format PDF"
                    className="w-full h-[60vh] rounded-xl border border-white/10 bg-white"
                  />
                </div>
              )}

              {!loading && !error && (
                <div className="flex flex-col items-center gap-5 w-full">
                  {Array.from({ length: numPages }, (_, index) => (
                    <div
                      key={index}
                      className="rounded-lg overflow-hidden bg-white shadow-[0_14px_45px_rgba(0,0,0,0.7)] ring-1 ring-white/10"
                    >
                      <canvas
                        ref={(el) => {
                          canvasRefs.current[index] = el;
                        }}
                        className="block"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Actions */}
            <div className="px-5 sm:px-6 py-4 border-t border-white/10 bg-[#08080d] flex flex-wrap items-center justify-between gap-3 shrink-0">
              <span className="text-xs text-neutral-400">
                Document officiel au format PDF
              </span>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={CV_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl text-sm font-medium text-neutral-200 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <ExternalLink className="w-4 h-4 text-violet-400" />
                  <span>Ouvrir dans un onglet</span>
                </a>

                <a
                  id="cv-modal-download-btn"
                  href={CV_PDF_URL}
                  download={downloadFileName}
                  className="px-5 py-2.5 rounded-xl font-semibold text-sm text-black bg-white hover:bg-neutral-200 transition-colors flex items-center gap-2 shadow-sm whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4 text-black" />
                  <span>Télécharger le CV (PDF)</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
