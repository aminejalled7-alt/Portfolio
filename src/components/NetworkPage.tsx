import { Users, Building2 } from 'lucide-react';
import { NetworkInterview, SectorComparison } from '../types';

interface NetworkPageProps {
  interviews: NetworkInterview[];
  comparisons: SectorComparison[];
}

export default function NetworkPage({ interviews, comparisons }: NetworkPageProps) {
  return (
    <div className="space-y-14">
      {/* Bloc 1 : Entretiens professionnels (My Job Glasses) */}
      <section aria-labelledby="interviews-heading" className="space-y-6">
        <div className="space-y-1">
          <h2 id="interviews-heading" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
            <Users className="w-5 h-5 text-violet-400" />
            <span>Bilan des entretiens professionnels</span>
          </h2>
          <p className="text-sm text-neutral-400 font-light">
            Retours d’expérience recueillis auprès de professionnels de l’automatisme, de l’électronique et de la maintenance industrielle.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {interviews.map((interview, idx) => (
            <article
              key={interview.id}
              className="p-6 sm:p-7 rounded-2xl bg-[#08080d] border border-white/10 hover:border-violet-500/40 transition-colors space-y-5"
            >
              <div className="flex items-start gap-4 pb-4 border-b border-white/10">
                <div className="w-12 h-12 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-200 font-mono text-sm font-bold flex items-center justify-center shrink-0">
                  {idx === 0 ? 'E1' : 'E2'}
                </div>

                <div className="space-y-1 min-w-0">
                  <div className="text-xs font-mono text-violet-400">
                    {interview.sector}
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    {interview.personName}
                  </h3>
                  <p className="text-xs font-mono text-neutral-400">
                    {interview.role} · {interview.company}
                  </p>
                </div>
              </div>

              <ul className="space-y-2.5 text-sm text-neutral-300 font-light leading-relaxed">
                {interview.takeaways.map((point, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-2 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Bloc 2 : Analyse comparative des environnements de travail */}
      <section aria-labelledby="sectors-heading" className="pt-10 border-t border-white/10 space-y-6">
        <div className="space-y-1">
          <h2 id="sectors-heading" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
            <Building2 className="w-5 h-5 text-violet-400" />
            <span>Enseignements sur les secteurs visés</span>
          </h2>
          <p className="text-sm text-neutral-400 font-light">
            Comparaison des cadres d’exercice pour orienter mes futurs stages et mon premier emploi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {comparisons.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#08080d] border border-white/10 space-y-4"
            >
              <h3 className="text-lg font-bold text-white">{item.title}</h3>
              <ul className="space-y-2.5 text-sm text-neutral-300 font-light leading-relaxed">
                {item.points.map((pt, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-2 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
