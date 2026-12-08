import { Briefcase, Wrench } from 'lucide-react';
import { StarExperience } from '../types';

interface ExperiencesPageProps {
  experiences: StarExperience[];
}

export default function ExperiencesPage({ experiences }: ExperiencesPageProps) {
  return (
    <div className="space-y-10">
      {experiences.map((exp, idx) => {
        const starColumns = [
          { letter: 'S', label: 'Situation', text: exp.situation },
          { letter: 'T', label: 'Tâche', text: exp.tache },
          { letter: 'A', label: 'Action', text: exp.action },
          { letter: 'R', label: 'Résultat', text: exp.resultat },
        ];

        return (
          <article
            key={exp.id}
            id={`experience-card-${exp.id}`}
            className="p-6 sm:p-8 rounded-2xl bg-[#08080d] border border-white/10 hover:border-violet-500/40 transition-colors space-y-7"
          >
            {/* Experience Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-violet-500/10 border border-violet-500/25 flex items-center justify-center text-violet-300 shrink-0">
                  {idx === 0 ? (
                    <Briefcase className="w-5 h-5" />
                  ) : (
                    <Wrench className="w-5 h-5" />
                  )}
                </div>

                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-neutral-400">
                    <span className="text-violet-300 tabular-nums">{exp.period}</span>
                    <span aria-hidden="true">·</span>
                    <span>{exp.organization}</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white">
                    {exp.title}
                  </h2>
                  <p className="text-xs font-mono text-neutral-400">
                    {exp.contextLabel}
                  </p>
                </div>
              </div>

              <span className="text-xs font-mono text-violet-300 px-3 py-1 rounded-lg bg-violet-500/10 border border-violet-500/25 self-start whitespace-nowrap shrink-0">
                Analyse STAR
              </span>
            </div>

            {/* 4-column STAR breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {starColumns.map((col) => (
                <div
                  key={col.letter}
                  className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-2.5"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-violet-500/15 border border-violet-500/30 text-violet-300 font-mono text-xs font-bold flex items-center justify-center shrink-0">
                      {col.letter}
                    </span>
                    <h3 className="text-sm font-bold text-white tracking-tight">
                      {col.label}
                    </h3>
                  </div>
                  <p className="text-sm text-neutral-300 font-light leading-relaxed">
                    {col.text}
                  </p>
                </div>
              ))}
            </div>
          </article>
        );
      })}
    </div>
  );
}
