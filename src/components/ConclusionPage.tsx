import { GraduationCap, Cpu, TrendingUp, FileText, Mail } from 'lucide-react';
import { PageId, ProjectionStep } from '../types';

interface ConclusionPageProps {
  roadmap: ProjectionStep[];
  onNavigate: (page: PageId) => void;
  onOpenCvModal: () => void;
}

export default function ConclusionPage({
  roadmap,
  onNavigate,
  onOpenCvModal,
}: ConclusionPageProps) {
  const icons = [GraduationCap, Cpu, TrendingUp];

  return (
    <div className="space-y-12">
      {/* 3-Column Future Projection Roadmap */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {roadmap.map((step, index) => {
          const Icon = icons[index % icons.length];
          return (
            <article
              key={index}
              className="p-6 sm:p-7 rounded-2xl bg-[#08080d] border border-white/10 hover:border-violet-500/45 transition-colors flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/25 flex items-center justify-center text-violet-300">
                  <Icon className="w-6 h-6" />
                </div>

                <div className="space-y-1.5">
                  <div className="text-xs font-mono text-violet-400 uppercase tracking-wider">
                    {step.horizon}
                  </div>
                  <h2 className="text-xl font-bold text-white">{step.title}</h2>
                </div>
              </div>

              <ul className="space-y-3 text-sm text-neutral-300 font-light leading-relaxed pt-4 border-t border-white/5">
                {step.points.map((point, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-2 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      {/* Closing Call-to-Action */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[#08080d] border border-violet-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <h2 className="text-lg sm:text-xl font-bold text-white">
            Poursuivre l’échange ou consulter mon CV complet
          </h2>
          <p className="text-sm text-neutral-300 font-light">
            Disponible pour échanger autour d’un stage, d’une alternance ou d’un projet technique en GEII.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCvModal}
            className="px-5 py-2.5 rounded-xl font-semibold text-sm text-black bg-white hover:bg-neutral-200 transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <FileText className="w-4 h-4 text-black" />
            <span>Aperçu CV (PDF)</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="px-5 py-2.5 rounded-xl font-medium text-sm text-white bg-white/5 hover:bg-white/10 border border-white/15 transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <Mail className="w-4 h-4 text-violet-400" />
            <span>Page Contact</span>
          </button>
        </div>
      </div>
    </div>
  );
}
