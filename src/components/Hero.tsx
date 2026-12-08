import { motion } from 'motion/react';
import { ArrowDown, Linkedin, FileText } from 'lucide-react';
import { PageId, ProfileData } from '../types';
import robotAbstractIllustration from '../assets/images/robot_abstract_art_1788959248742.jpg';

interface HeroProps {
  profile: ProfileData;
  onNavigate: (page: PageId) => void;
  onOpenCvModal: () => void;
}

export default function Hero({ profile, onNavigate, onOpenCvModal }: HeroProps) {
  const scrollToSommaire = () => {
    const el = document.getElementById('sommaire');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="accueil"
      className="relative pt-32 pb-20 sm:pb-24 flex items-center justify-center overflow-hidden bg-[#030305]"
    >
      {/* 2 Corners Violet Light Gradients */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 w-[55vw] max-w-[650px] h-[55vw] max-h-[650px] pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(circle at 0% 0%, rgba(139, 92, 246, 0.22) 0%, rgba(139, 92, 246, 0.08) 32%, rgba(139, 92, 246, 0.02) 55%, transparent 75%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 w-[50vw] max-w-[600px] h-[50vw] max-h-[600px] pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(circle at 100% 100%, rgba(139, 92, 246, 0.18) 0%, rgba(139, 92, 246, 0.06) 30%, rgba(139, 92, 246, 0.015) 55%, transparent 75%)',
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Text Block */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6"
          >
            <p
              id="hero-formation-badge"
              className="text-xs sm:text-sm font-mono text-violet-300 tracking-wide"
            >
              Portfolio Professionnel · {profile.formation}
            </p>

            <div className="space-y-3">
              <h1
                id="hero-name"
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08] text-balance"
              >
                {profile.fullName}
              </h1>
              <p className="text-base sm:text-lg text-neutral-400 font-light">
                Automatisme · Informatique Industrielle · Électronique
              </p>
            </div>

            <p
              id="hero-tagline-text"
              className="text-base sm:text-lg text-neutral-200 font-light leading-relaxed max-w-2xl p-4 rounded-xl bg-[#08080d] border border-white/10 text-left"
            >
              {profile.heroTagline}
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3.5 w-full sm:w-auto">
              <button
                type="button"
                id="hero-discover-sommaire-btn"
                onClick={scrollToSommaire}
                className="px-7 py-3.5 rounded-xl font-semibold text-sm text-black bg-white hover:bg-neutral-200 shadow-[0_0_25px_rgba(139,92,246,0.28)] transition-all duration-200 flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0"
              >
                <span>Explorer le Sommaire</span>
                <ArrowDown className="w-4 h-4 text-black" />
              </button>

              <button
                type="button"
                id="hero-cv-btn"
                onClick={onOpenCvModal}
                className="px-6 py-3.5 rounded-xl font-medium text-sm text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-violet-500/40 transition-all flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <FileText className="w-4 h-4 text-violet-400" />
                <span>Aperçu du CV (PDF)</span>
              </button>

              <button
                type="button"
                id="hero-contact-btn"
                onClick={() => onNavigate('contact')}
                className="px-5 py-3.5 rounded-xl font-medium text-sm text-neutral-300 hover:text-white bg-transparent hover:bg-white/5 border border-white/10 transition-all whitespace-nowrap shrink-0"
              >
                Contact
              </button>
            </div>

            {/* Social Link (LinkedIn only) */}
            <div
              id="hero-social-networks"
              className="w-full flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-4 text-xs font-mono text-neutral-400"
            >
              <a
                id="hero-social-linkedin"
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] text-neutral-300 hover:text-white border border-white/10 hover:border-violet-500/40 transition-all whitespace-nowrap shrink-0"
              >
                <Linkedin className="w-4 h-4 text-violet-400" />
                <span>LinkedIn</span>
              </a>
              <span aria-hidden="true" className="text-neutral-600">·</span>
              <span className="text-neutral-400">{profile.email}</span>
            </div>
          </motion.div>

          {/* Right Illustration Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5 flex flex-col items-center justify-center"
          >
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80">
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-2xl opacity-40 blur-xl pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(139, 92, 246, 0.4) 0%, transparent 70%)',
                }}
              />

              <div
                id="hero-profile-container"
                className="relative w-full h-full rounded-2xl bg-[#08080c] p-1.5 border border-violet-500/25 overflow-hidden shadow-[0_0_40px_rgba(139,92,246,0.15)]"
              >
                <img
                  id="hero-profile-avatar"
                  src={profile.avatarUrl || robotAbstractIllustration}
                  alt="Illustration technologique : robotique, circuits et ondes"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-xl"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = robotAbstractIllustration;
                  }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
}
