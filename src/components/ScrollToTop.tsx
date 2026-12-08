import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp } from 'lucide-react';

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Apparaît après avoir fait défiler la page (plus de 280px)
      if (window.scrollY > 280) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          id="scroll-to-top-btn"
          onClick={scrollToTop}
          initial={{ opacity: 0, scale: 0.7, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 12 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="group fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full flex items-center justify-center bg-[#07070b]/90 backdrop-blur-md border border-white/15 text-neutral-300 hover:text-violet-300 hover:border-violet-500/60 hover:bg-[#0e0c18] hover:shadow-[0_0_22px_rgba(167,139,250,0.5)] transition-all duration-300 active:scale-95 shadow-lg"
          aria-label="Retourner en haut de la page"
          title="Retour en haut"
        >
          {/* Cercle avec flèche vers le haut */}
          <div className="w-8 h-8 rounded-full border border-white/10 group-hover:border-violet-400/50 flex items-center justify-center transition-colors">
            <ArrowUp className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:[filter:drop-shadow(0_0_6px_rgba(196,181,253,0.85))]" />
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
