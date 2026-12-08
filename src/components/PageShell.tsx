import { ReactNode } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, LayoutGrid } from 'lucide-react';
import { PageId, ProfileData } from '../types';
import { sommaireItems } from '../data/portfolioData';

interface PageShellProps {
  pageId: PageId;
  chapterNumber: string;
  title: string;
  subtitle: string;
  profile: ProfileData;
  onNavigate: (page: PageId, scrollToSommaire?: boolean) => void;
  children: ReactNode;
}

const orderedPages: { id: PageId; label: string }[] = [
  ...sommaireItems.map((item) => ({ id: item.id, label: `${item.number}. ${item.title}` })),
  { id: 'contact', label: 'Contact & CV' },
];

export default function PageShell({
  pageId,
  chapterNumber,
  title,
  subtitle,
  profile,
  onNavigate,
  children,
}: PageShellProps) {
  const currentIndex = orderedPages.findIndex((p) => p.id === pageId);
  const prevPage = currentIndex > 0 ? orderedPages[currentIndex - 1] : null;
  const nextPage =
    currentIndex >= 0 && currentIndex < orderedPages.length - 1
      ? orderedPages[currentIndex + 1]
      : null;

  return (
    <div className="relative min-h-screen pt-28 pb-20 bg-[#030305] overflow-hidden">
      {/* 2 Corners Violet Light Gradients */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 w-[50vw] max-w-[550px] h-[50vw] max-h-[550px] pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(circle at 0% 0%, rgba(139, 92, 246, 0.16) 0%, rgba(139, 92, 246, 0.04) 32%, transparent 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 w-[45vw] max-w-[500px] h-[45vw] max-h-[500px] pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(circle at 100% 100%, rgba(139, 92, 246, 0.13) 0%, rgba(139, 92, 246, 0.03) 32%, transparent 72%)',
        }}
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Top Breadcrumb + Direct Chapter Switcher */}
        <div className="mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-white/10">
          <button
            type="button"
            id="back-to-sommaire-btn"
            onClick={() => onNavigate('sommaire', true)}
            className="inline-flex items-center gap-2 text-xs font-mono text-neutral-300 hover:text-white bg-white/[0.04] hover:bg-white/10 border border-white/10 px-3.5 py-2 rounded-xl transition-colors self-start whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-violet-400" />
            <span>Retour au Sommaire</span>
          </button>

          <nav
            aria-label="Accès direct aux pages du portfolio"
            className="flex flex-wrap items-center gap-1.5"
          >
            {sommaireItems.map((item) => {
              const active = item.id === pageId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  title={`${item.number}. ${item.title}`}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono tabular-nums transition-all whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-violet-600/25 text-violet-200 border border-violet-400/50 font-semibold'
                      : 'bg-white/[0.03] text-neutral-400 hover:text-white border border-white/10 hover:border-white/25'
                  }`}
                >
                  {item.number}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all whitespace-nowrap shrink-0 ${
                pageId === 'contact'
                  ? 'bg-violet-600/25 text-violet-200 border border-violet-400/50 font-semibold'
                  : 'bg-white/[0.03] text-neutral-400 hover:text-white border border-white/10 hover:border-white/25'
              }`}
            >
              Contact
            </button>
          </nav>
        </div>

        {/* Dedicated Page Header */}
        <motion.div
          key={pageId}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-12"
        >
          <header className="max-w-3xl space-y-3">
            <p className="text-xs font-mono text-violet-400 uppercase tracking-widest">
              {chapterNumber}
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight text-balance">
              {title}
            </h1>
            <p className="text-neutral-300 text-base sm:text-lg font-light leading-relaxed">
              {subtitle}
            </p>
          </header>

          {/* Isolated Page Content */}
          <div>{children}</div>

          {/* Bottom Prev / Sommaire / Next Page Controls */}
          <div className="pt-10 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="flex-1">
              {prevPage && (
                <button
                  type="button"
                  onClick={() => onNavigate(prevPage.id)}
                  className="w-full sm:w-auto px-4 py-3 rounded-xl bg-[#08080d] hover:bg-white/[0.06] border border-white/10 hover:border-violet-500/40 text-left transition-all flex items-center gap-3"
                >
                  <ArrowLeft className="w-4 h-4 text-violet-400 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-neutral-500">Page précédente</div>
                    <div className="text-xs sm:text-sm font-medium text-white truncate">
                      {prevPage.label}
                    </div>
                  </div>
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => onNavigate('sommaire', true)}
              className="px-4 py-3 rounded-xl bg-white/[0.04] hover:bg-white/10 border border-white/10 text-xs font-mono text-neutral-300 hover:text-white transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
            >
              <LayoutGrid className="w-3.5 h-3.5 text-violet-400" />
              <span>Sommaire</span>
            </button>

            <div className="flex-1 flex justify-end">
              {nextPage && (
                <button
                  type="button"
                  onClick={() => onNavigate(nextPage.id)}
                  className="w-full sm:w-auto px-4 py-3 rounded-xl bg-[#08080d] hover:bg-white/[0.06] border border-white/10 hover:border-violet-500/40 text-right transition-all flex items-center justify-end gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-neutral-500">Page suivante</div>
                    <div className="text-xs sm:text-sm font-medium text-white truncate">
                      {nextPage.label}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-violet-400 shrink-0" />
                </button>
              )}
            </div>
          </div>

          {/* Footer */}
          <footer className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-500">
            <div className="text-neutral-300 font-medium">© 2026 {profile.fullName}</div>
            <div>{profile.formation}</div>
          </footer>
        </motion.div>
      </div>
    </div>
  );
}
