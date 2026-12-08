import { motion, AnimatePresence } from 'motion/react';
import { X, Target, UserCheck, AlertTriangle, Lightbulb, Wrench } from 'lucide-react';
import { useEffect } from 'react';
import { Project } from '../types';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div
        id="project-modal-backdrop"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md"
        onClick={onClose}
      >
        <motion.div
          id="project-modal-card"
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#08080d] border border-white/15 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.9)] text-white p-6 sm:p-8"
        >
          {/* Close button */}
          <button
            id="close-project-modal-btn"
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white border border-white/10 transition-colors z-20"
            aria-label="Fermer la fiche projet"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="space-y-3 mb-6 pr-10">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-md text-xs font-mono bg-violet-950/60 text-violet-300 border border-violet-500/30">
                {project.category}
              </span>
              {project.statusText && (
                <span className="text-xs font-mono text-neutral-400">
                  • {project.statusText}
                </span>
              )}
            </div>

            <h2 id="modal-project-title" className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {project.title}
            </h2>

            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed font-light">
              {project.shortDescription}
            </p>
          </div>

          {/* Image or Technical Visual */}
          <div className="relative rounded-xl overflow-hidden border border-white/10 mb-7 bg-black h-48 sm:h-56">
            {project.image ? (
              <>
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08080d]/80 via-transparent to-transparent" />
              </>
            ) : (
              <ProjectVisual
                visualType={project.visualType}
                title={project.title}
                heightClass="h-48 sm:h-56"
              />
            )}
          </div>

          {/* 5 Clear & Sober Rubrics */}
          <div className="space-y-4">
            {/* Objectif */}
            <div className="p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-violet-300">
                <Target className="w-3.5 h-3.5 text-violet-400" />
                <span className="font-semibold">Objectif</span>
              </div>
              <p className="text-neutral-200 text-sm leading-relaxed font-light">
                {project.rubrics.objectif}
              </p>
            </div>

            {/* Mon rôle */}
            <div className="p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-violet-300">
                <UserCheck className="w-3.5 h-3.5 text-violet-400" />
                <span className="font-semibold">Mon rôle</span>
              </div>
              <p className="text-neutral-200 text-sm leading-relaxed font-light">
                {project.rubrics.role}
              </p>
            </div>

            {/* Difficultés */}
            <div className="p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-violet-300">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                <span className="font-semibold">Difficultés</span>
              </div>
              <p className="text-neutral-200 text-sm leading-relaxed font-light">
                {project.rubrics.difficultes}
              </p>
            </div>

            {/* Solutions */}
            <div className="p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-violet-300">
                <Lightbulb className="w-3.5 h-3.5 text-emerald-400" />
                <span className="font-semibold">Solutions</span>
              </div>
              <p className="text-neutral-200 text-sm leading-relaxed font-light">
                {project.rubrics.solutions}
              </p>
            </div>

            {/* Outils utilisés (2 ou 3 petits badges discrets) */}
            <div className="p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neutral-400">
                <Wrench className="w-3.5 h-3.5 text-violet-400" />
                <span className="font-semibold">Outils utilisés</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tools.map((tool, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/[0.05] text-neutral-200 border border-white/15"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Footer inside modal */}
          <div className="mt-7 pt-5 border-t border-white/10 flex items-center justify-end">
            <button
              id="close-project-footer-btn"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-medium bg-white/10 hover:bg-white hover:text-black text-white border border-white/15 transition-all"
            >
              Fermer la fiche
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
