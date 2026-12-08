import { HelpCircle, Compass, Sparkles } from 'lucide-react';
import { ProfileData } from '../types';
import { aboutProjectionSteps } from '../data/portfolioData';

interface AboutPageProps {
  profile: ProfileData;
  onOpenEditModal: () => void;
}

export default function AboutPage({ profile, onOpenEditModal }: AboutPageProps) {
  return (
    <div className="space-y-14">
      {/* Bloc 1 : Présentation personnelle */}
      <section className="p-6 sm:p-8 rounded-2xl bg-[#08080d] border border-white/10 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            Profil & Positionnement
          </h2>
          <button
            type="button"
            onClick={onOpenEditModal}
            className="text-xs font-mono text-neutral-400 hover:text-violet-300 flex items-center gap-1.5 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-violet-400" />
            <span>Modifier mes infos</span>
          </button>
        </div>

        <p
          id="about-bio-text"
          className="text-base sm:text-lg text-neutral-200 leading-relaxed font-light"
        >
          {profile.aboutText}
        </p>

        <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-mono text-neutral-400">
          <span className="text-white font-medium">{profile.fullName}</span>
          <span aria-hidden="true">·</span>
          <span>{profile.formation}</span>
          <span aria-hidden="true">·</span>
          <span>{profile.email}</span>
        </div>
      </section>

      {/* Bloc 2 : Projection d'études & de début de carrière */}
      <section className="space-y-5">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
            <Compass className="w-5 h-5 text-violet-400" />
            <span>Projection de parcours</span>
          </h2>
          <p className="text-sm text-neutral-400 font-light">
            Étapes envisagées entre le BUT 2 GEII, la spécialisation AII et l’entrée dans la vie active.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {aboutProjectionSteps.map((step, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl bg-[#08080d] border border-white/10 hover:border-violet-500/40 transition-colors flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="text-xs font-mono text-violet-400 uppercase tracking-wider">
                  {step.horizon}
                </div>
                <h3 className="text-lg font-bold text-white">{step.title}</h3>
              </div>

              <ul className="space-y-2.5 text-sm text-neutral-300 font-light">
                {step.points.map((point, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-2 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Bloc 3 : Problématique professionnelle */}
      <section className="p-6 sm:p-8 rounded-2xl bg-[#08080d] border border-violet-500/25 space-y-6">
        <div className="flex items-start gap-3.5">
          <div className="p-2.5 rounded-xl bg-violet-500/10 border border-violet-500/25 text-violet-400 shrink-0">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div className="space-y-1.5">
            <h2 className="text-lg sm:text-xl font-bold text-white">
              Problématique de mon projet professionnel
            </h2>
            <p className="text-base text-neutral-200 font-light">
              Comment valoriser mes compétences en électronique, câblage et programmation pour exercer efficacement dans le domaine de l’automatisme et de l’informatique industrielle ?
            </p>
          </div>
        </div>

        <div className="pt-5 border-t border-white/10 space-y-2">
          <h3 className="text-sm font-mono text-violet-300 uppercase tracking-wider">
            Pour y répondre dans ce portfolio
          </h3>
          <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed">
            Les pages suivantes analysent de façon séparée mon parcours académique, mes expériences pratiques (méthode STAR), mes compétences techniques et projets, mes langues et activités, ainsi que les enseignements tirés de mon réseau professionnel.
          </p>
        </div>
      </section>
    </div>
  );
}
