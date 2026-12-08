import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  Mail,
  Copy,
  Check,
  Download,
  Linkedin,
  ArrowUpRight,
  MessageSquare,
  Send,
} from 'lucide-react';
import { ProfileData } from '../types';
import { CV_PDF_URL } from '../data/portfolioData';

interface ContactProps {
  profile: ProfileData;
  onOpenCvModal?: () => void;
}

export default function Contact({ profile, onOpenCvModal }: ContactProps) {
  const [copied, setCopied] = useState(false);
  const [showDirectMessage, setShowDirectMessage] = useState(false);
  const [messageSent, setMessageSent] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadCv = () => {
    if (onOpenCvModal) {
      onOpenCvModal();
    } else {
      const a = document.createElement('a');
      a.href = CV_PDF_URL;
      a.download = profile.cvFileName || 'CV_Amine_Jalled.pdf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  const handleSendMessage = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setMessageSent(true);
  };

  return (
    <div id="contact" className="relative group/block">
      <div
        aria-hidden="true"
        className="absolute -inset-[2px] rounded-2xl bg-gradient-to-r from-violet-600/30 via-purple-600/20 to-indigo-600/30 group-hover/block:from-violet-500/50 group-hover/block:via-purple-500/35 group-hover/block:to-indigo-500/45 opacity-35 group-hover/block:opacity-80 blur-xl transition-all duration-500 ease-out pointer-events-none"
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative rounded-2xl bg-[#08080d] border border-white/10 group-hover/block:border-violet-500/35 p-6 sm:p-8 lg:p-10 shadow-2xl space-y-8 transition-all duration-300"
      >
        {/* Top Bar inside the Grand Bloc */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/5">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Canaux de communication directs
            </h2>
            <p className="text-xs sm:text-sm font-mono text-neutral-400 mt-1">
              Choisissez votre canal de prédilection ou consultez mon CV complet en PDF.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              id="contact-download-cv-btn"
              onClick={handleDownloadCv}
              className="px-5 py-2.5 rounded-xl font-medium text-sm text-black bg-white hover:bg-neutral-200 transition-all flex items-center gap-2 shadow-sm whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4 text-black" />
              <span>Télécharger mon CV</span>
            </button>

            <button
              type="button"
              onClick={() => setShowDirectMessage(!showDirectMessage)}
              className="px-4 py-2.5 rounded-xl font-mono text-xs text-neutral-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <MessageSquare className="w-3.5 h-3.5 text-violet-400" />
              <span>{showDirectMessage ? 'Fermer formulaire' : 'Formulaire rapide'}</span>
            </button>
          </div>
        </div>

        {/* 2 Contact Cards: E-mail & LinkedIn */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {/* 1. Carte E-mail */}
          <div className="group relative">
            <div
              aria-hidden="true"
              className="absolute -inset-[1.5px] rounded-xl bg-gradient-to-br from-violet-600/40 via-purple-600/30 to-indigo-600/35 group-hover:from-violet-500/85 group-hover:via-purple-500/65 group-hover:to-indigo-500/75 opacity-25 group-hover:opacity-95 blur-[8px] group-hover:blur-[12px] transition-all duration-300 ease-out pointer-events-none"
            />

            <div
              id="contact-card-email"
              className="relative h-full p-5 rounded-xl bg-[#08080d] border border-white/10 group-hover:border-violet-400/60 transition-all duration-300 ease-out transform group-hover:-translate-y-1 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-lg bg-white/5 group-hover:bg-violet-500/15 border border-white/15 group-hover:border-violet-400/50 flex items-center justify-center text-white transition-colors">
                  <Mail className="w-5 h-5 text-white" />
                </div>

                <div>
                  <h3 className="text-base font-bold text-white group-hover:text-violet-200 transition-colors">
                    E-mail
                  </h3>
                  <p
                    id="contact-email-address"
                    className="text-xs font-mono text-neutral-400 break-all select-all mt-0.5"
                    title={profile.email}
                  >
                    {profile.email}
                  </p>
                </div>
              </div>

              <div className="pt-2 space-y-2">
                <button
                  type="button"
                  id="copy-email-btn"
                  onClick={handleCopyEmail}
                  className={`w-full py-2 px-3 rounded-lg text-xs font-mono font-medium flex items-center justify-center gap-2 border transition-all ${
                    copied
                      ? 'bg-violet-600 text-white border-violet-400 shadow-[0_0_15px_rgba(139,92,246,0.5)]'
                      : 'bg-white/5 hover:bg-white/10 text-white border-white/15 hover:border-violet-500/40'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-white" />
                      <span>E-mail copié !</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-violet-400" />
                      <span>Copier mon e-mail</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${profile.email}`}
                  className="block text-center text-[11px] font-mono text-neutral-400 hover:text-white transition-colors"
                >
                  Ouvrir messagerie →
                </a>
              </div>
            </div>
          </div>

          {/* 2. Carte LinkedIn */}
          <div className="group relative">
            <div
              aria-hidden="true"
              className="absolute -inset-[1.5px] rounded-xl bg-gradient-to-br from-indigo-600/40 via-violet-600/30 to-purple-600/35 group-hover:from-indigo-500/85 group-hover:via-violet-500/65 group-hover:to-purple-500/75 opacity-25 group-hover:opacity-95 blur-[8px] group-hover:blur-[12px] transition-all duration-300 ease-out pointer-events-none"
            />

            <div
              id="contact-card-linkedin"
              className="relative h-full p-5 rounded-xl bg-[#08080d] border border-white/10 group-hover:border-violet-400/60 transition-all duration-300 ease-out transform group-hover:-translate-y-1 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-lg bg-white/5 group-hover:bg-violet-500/15 border border-white/15 group-hover:border-violet-400/50 flex items-center justify-center text-white transition-colors">
                  <Linkedin className="w-5 h-5 text-white" />
                </div>

                <div>
                  <h3 className="text-base font-bold text-white group-hover:text-violet-200 transition-colors">
                    LinkedIn
                  </h3>
                  <p className="text-xs font-mono text-neutral-400 mt-0.5">
                    Réseau professionnel
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  id="contact-link-linkedin"
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 px-3 rounded-lg text-xs font-mono font-medium bg-white/5 hover:bg-white hover:text-black text-white border border-white/15 transition-all flex items-center justify-center gap-1.5"
                >
                  <span>Voir le profil</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Optional Direct Message Form */}
        {showDirectMessage && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="pt-6 border-t border-white/10"
          >
            {messageSent ? (
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-center space-y-2">
                <Check className="w-5 h-5 text-violet-400 mx-auto" />
                <p className="text-sm text-white font-medium">Message préparé avec succès !</p>
                <button
                  type="button"
                  onClick={() => {
                    setMessageSent(false);
                    setFormData({ name: '', email: '', message: '' });
                  }}
                  className="text-xs font-mono text-violet-400 underline"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSendMessage} className="space-y-4 max-w-2xl mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Votre nom"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="px-3.5 py-2 rounded-xl bg-black border border-white/10 text-white text-sm focus:border-violet-500 focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Votre e-mail"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="px-3.5 py-2 rounded-xl bg-black border border-white/10 text-white text-sm focus:border-violet-500 focus:outline-none"
                  />
                </div>
                <textarea
                  required
                  rows={3}
                  placeholder="Votre message..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-black border border-white/10 text-white text-sm focus:border-violet-500 focus:outline-none resize-none"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl font-medium text-sm text-black bg-white hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Envoyer</span>
                </button>
              </form>
            )}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
