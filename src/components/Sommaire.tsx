import { motion } from 'motion/react';
import { ArrowRight, Mail, FileText } from 'lucide-react';
import { PageId, ProfileData } from '../types';
import { sommaireItems } from '../data/portfolioData';

interface SommaireProps {
  profile: ProfileData;
  onNavigate: (page: PageId) => void;
  onOpenCvModal: () => void;
}

export default function Sommaire({ profile, onNavigate, onOpenCvModal }: SommaireProps) {
  return (
    <section id="sommaire" className="relative py-20 sm:py-28 bg-[#030305] overflow-hidden">
      {/* Subtle 2-corner violet glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 w-[45vw] max-w-[500px] h-[45vw] max-h-[500px] pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(circle at 0% 0%, rgba(139, 92, 246, 0.14) 0%, rgba(139, 92, 246, 0.04) 35%, transparent 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 w-[45vw] max-w-[500px] h-[45vw] max-h-[500px] pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(circle at 100% 100%, rgba(139, 92, 246, 0.12) 0%, rgba(139, 92, 246, 0.03) 35%, transparent 72%)',
        }}
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Title */}
        <div className="max-w-3xl mb-12 space-y-3">
          <p className="text-xs font-mono text-violet-400 uppercase tracking-widest">
            Navigation directe par chapitre
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
            Sommaire du Portfolio
          </h2>
          <p className="text-neutral-300 text-base font-light leading-relaxed">
            Chaque thématique dispose de sa propre page dédiée pour une lecture claire et structurée. Cliquez sur un chapitre pour y accéder directement.
          </p>
        </div>

        {/* 7 Numbered Chapters Grid / List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {sommaireItems.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              id={`sommaire-link-${item.id}`}
              onClick={() => onNavigate(item.id)}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="group relative text-left rounded-2xl bg-[#08080d] border border-white/10 hover:border-violet-500/50 p-5 sm:p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_0_32px_rgba(139,92,246,0.2)] flex items-start justify-between gap-4"
            >
              <div className="flex items-start gap-4 min-w-0">
                <span className="font-mono tabular-nums text-lg font-bold text-violet-400 bg-violet-500/10 border border-violet-500/25 rounded-xl w-11 h-11 flex items-center justify-center shrink-0 group-hover:bg-violet-500/20 transition-colors">
                  {item.number}
                </span>

                <div className="min-w-0 space-y-1">
                  <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-violet-200 transition-colors">
                    {item.number}. {item.title}
                  </h3>
                  <p className="text-sm text-neutral-400 font-light leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
              </div>

              <span className="p-2 rounded-lg bg-white/[0.04] border border-white/10 text-neutral-400 group-hover:text-black group-hover:bg-white transition-colors shrink-0 mt-1">
                <ArrowRight className="w-4 h-4" />
              </span>
            </motion.button>
          ))}

          {/* Dedicated Contact & CV Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.32 }}
            className="rounded-2xl bg-[#08080d] border border-violet-500/25 p-5 sm:p-6 flex flex-col justify-between gap-4"
          >
            <div className="space-y-1">
              <p className="text-xs font-mono text-violet-400">Accès rapide</p>
              <h3 className="text-base sm:text-lg font-bold text-white">
                Contact & Curriculum Vitæ
              </h3>
              <p className="text-sm text-neutral-400 font-light">
                Coordonnées directes (e-mail, LinkedIn) et aperçu complet du CV au format PDF.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-black bg-white hover:bg-neutral-200 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Page Contact</span>
              </button>

              <button
                type="button"
                onClick={onOpenCvModal}
                className="px-4 py-2 rounded-xl text-xs font-medium text-white bg-white/5 hover:bg-white/10 border border-white/15 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <FileText className="w-3.5 h-3.5 text-violet-400" />
                <span>Voir le CV (PDF)</span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Clean Home Footer */}
        <footer className="mt-20 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-400">
          <div id="footer-copyright-text" className="text-white font-medium text-sm">
            © 2026 {profile.fullName}
          </div>
          <div>BUT 2 GEII · Parcours AII</div>
        </footer>
      </div>
    </section>
  );
}
