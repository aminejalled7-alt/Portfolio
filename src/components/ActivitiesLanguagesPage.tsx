import { Globe, Activity } from 'lucide-react';
import { InterestActivity, LanguageItem } from '../types';
import { mobilityReflection } from '../data/portfolioData';

interface ActivitiesLanguagesPageProps {
  languages: LanguageItem[];
  interests: InterestActivity[];
}

export default function ActivitiesLanguagesPage({
  languages,
  interests,
}: ActivitiesLanguagesPageProps) {
  return (
    <div className="space-y-16">
      {/* Sous-partie 1 : Les langues que je parle */}
      <section aria-labelledby="languages-heading" className="space-y-6">
        <div className="space-y-1">
          <h2 id="languages-heading" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
            <Globe className="w-5 h-5 text-violet-400" />
            <span>Les langues que je parle</span>
          </h2>
          <p className="text-sm text-neutral-400 font-light">
            Compétences linguistiques mobilisées dans le cadre technique et personnel.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {languages.map((lang) => (
            <div
              key={lang.id}
              className="p-6 rounded-2xl bg-[#08080d] border border-white/10 hover:border-violet-500/40 transition-colors space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="w-11 h-11 rounded-xl bg-violet-500/15 border border-violet-500/30 text-violet-200 font-mono text-sm font-bold flex items-center justify-center">
                  {lang.code}
                </span>
                <span className="text-xs font-mono text-violet-300">
                  {lang.level}
                </span>
              </div>

              <h3 className="text-lg font-bold text-white">{lang.name}</h3>
              <p className="text-sm text-neutral-300 font-light leading-relaxed">
                {lang.details}
              </p>
            </div>
          ))}
        </div>

        {/* Mobilité internationale */}
        <div className="p-6 rounded-2xl bg-[#08080d] border border-white/10 space-y-4">
          <h3 className="text-base font-bold text-white">
            Réflexion sur la mobilité internationale : {mobilityReflection.intro}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="space-y-2">
              <div className="text-xs font-mono text-violet-300 uppercase tracking-wider">
                Points positifs
              </div>
              <ul className="space-y-2 text-sm text-neutral-300 font-light">
                {mobilityReflection.positives.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-2 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-mono text-neutral-400 uppercase tracking-wider">
                Points de vigilance
              </div>
              <ul className="space-y-2 text-sm text-neutral-300 font-light">
                {mobilityReflection.considerations.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-500 mt-2 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Sous-partie 2 : Activités sportives & centres d'intérêts */}
      <section aria-labelledby="sports-heading" className="pt-10 border-t border-white/10 space-y-6">
        <div className="space-y-1">
          <h2 id="sports-heading" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
            <Activity className="w-5 h-5 text-violet-400" />
            <span>Activités sportives & Centres d’intérêts</span>
          </h2>
          <p className="text-sm text-neutral-400 font-light">
            Des pratiques régulières qui renforcent la discipline, l’endurance et la maîtrise de soi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {interests.map((item) => (
            <article
              key={item.id}
              className="p-6 rounded-2xl bg-[#08080d] border border-white/10 hover:border-violet-500/40 transition-colors flex flex-col justify-between space-y-5"
            >
              <div className="space-y-2.5">
                <div className="text-xs font-mono text-violet-400">
                  {item.category}
                </div>
                <h3 className="text-xl font-bold text-white">{item.title}</h3>
                <p className="text-sm text-neutral-300 font-light leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 flex flex-wrap gap-1.5">
                {item.qualities.map((q, qIdx) => (
                  <span
                    key={qIdx}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/[0.03] text-neutral-300 border border-white/10"
                  >
                    {q}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
