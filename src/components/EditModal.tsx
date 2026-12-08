import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Save, RotateCcw, Sparkles, Check, Copy } from 'lucide-react';
import { ProfileData } from '../types';

interface EditModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentProfile: ProfileData;
  onSave: (updated: ProfileData) => void;
  onReset: () => void;
}

export default function EditModal({
  isOpen,
  onClose,
  currentProfile,
  onSave,
  onReset,
}: EditModalProps) {
  const [formData, setFormData] = useState<ProfileData>(currentProfile);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setFormData(currentProfile);
    }
  }, [isOpen, currentProfile]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave(formData);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 900);
  };

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(formData, null, 2));
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2000);
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-2xl bg-[#08080d] border border-white/15 rounded-2xl p-6 sm:p-8 shadow-2xl text-white max-h-[90vh] overflow-y-auto"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="flex items-center gap-2 text-violet-400 font-mono text-xs mb-2">
            <Sparkles className="w-4 h-4" />
            <span>PERSONNALISATION DU SITE EN DIRECT</span>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">
            Renseignez vos coordonnées réelles
          </h2>
          <p className="text-neutral-300 text-sm mb-6 leading-relaxed font-light">
            Modifiez ici vos informations pour les voir s’actualiser immédiatement sur l’ensemble du portfolio (Nom, formation, liens, photo, etc.).
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-neutral-300 mb-1">
                  Nom et Prénom :
                </label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-white/15 text-white text-sm focus:border-violet-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-neutral-300 mb-1">
                  Formation :
                </label>
                <input
                  type="text"
                  value={formData.formation}
                  onChange={(e) =>
                    setFormData({ ...formData, formation: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-white/15 text-white text-sm focus:border-violet-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-neutral-300 mb-1">
                Phrase d'accroche (Accueil) :
              </label>
              <input
                type="text"
                value={formData.heroTagline}
                onChange={(e) =>
                  setFormData({ ...formData, heroTagline: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-white/15 text-white text-sm focus:border-violet-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-neutral-300 mb-1">
                Texte de présentation (À propos) :
              </label>
              <textarea
                rows={3}
                value={formData.aboutText}
                onChange={(e) =>
                  setFormData({ ...formData, aboutText: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-white/15 text-white text-sm focus:border-violet-500 focus:outline-none resize-none font-light"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-neutral-300 mb-1">
                  Adresse e-mail :
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-white/15 text-white text-sm focus:border-violet-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-neutral-300 mb-1">
                  URL de la photo ou illustration :
                </label>
                <input
                  type="url"
                  value={formData.avatarUrl}
                  onChange={(e) =>
                    setFormData({ ...formData, avatarUrl: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-white/15 text-white text-sm focus:border-violet-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/10">
              <span className="block text-xs font-mono text-violet-400">
                Réseau social modifiable :
              </span>
              <div>
                <label className="block text-[11px] font-mono text-neutral-400 mb-0.5">
                  Lien LinkedIn
                </label>
                <input
                  type="text"
                  value={formData.socials.linkedin}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      socials: { ...formData.socials, linkedin: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-black border border-white/15 text-white text-xs focus:border-violet-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Form actions */}
            <div className="pt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onReset}
                  className="px-3.5 py-2 rounded-xl text-xs font-mono text-neutral-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 flex items-center gap-1.5 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Réinitialiser</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyJson}
                  className="px-3.5 py-2 rounded-xl text-xs font-mono text-neutral-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 flex items-center gap-1.5 transition-colors"
                >
                  {copiedJson ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-white" />
                      <span>Copié !</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-violet-400" />
                      <span>Copier JSON</span>
                    </>
                  )}
                </button>
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl font-medium text-sm text-black bg-white hover:bg-neutral-200 transition-colors flex items-center gap-2"
              >
                {savedSuccess ? (
                  <>
                    <Check className="w-4 h-4 text-black" />
                    <span>Enregistré !</span>
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 text-black" />
                    <span>Appliquer les modifications</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
