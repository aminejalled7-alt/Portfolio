import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Terminal, ArrowUpRight } from 'lucide-react';
import { PageId, ProfileData } from '../types';
import { sommaireItems } from '../data/portfolioData';

interface NavbarProps {
  profile: ProfileData;
  activePage: PageId;
  onNavigate: (page: PageId, scrollToSommaire?: boolean) => void;
}

export default function Navbar({ profile, activePage, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { label: string; page: PageId; scrollToSommaire?: boolean }[] = [
    { label: 'Sommaire', page: 'sommaire', scrollToSommaire: true },
    { label: 'Parcours', page: 'parcours' },
    { label: 'Expériences', page: 'experiences' },
    { label: 'Compétences', page: 'competences' },
    { label: 'Conclusion', page: 'conclusion' },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (page: PageId, scrollToSommaire?: boolean) => {
    setMobileMenuOpen(false);
    onNavigate(page, scrollToSommaire);
  };

  return (
    <header
      id="navbar-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#030305]/90 backdrop-blur-md border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.8)]'
          : 'bg-[#030305]/70 backdrop-blur-sm border-b border-white/5'
      }`}
    >
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('sommaire')}
          id="nav-brand-logo"
          className="group flex items-center gap-3 text-left text-white transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
        >
          <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/15 flex items-center justify-center transition-colors group-hover:border-violet-500/50">
            <Terminal className="w-4 h-4 text-violet-400 group-hover:text-white transition-colors" />
          </div>
          <span className="font-bold text-white text-base tracking-tight whitespace-nowrap shrink-0">
            {profile.fullName}
          </span>
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-1 bg-[#09090e] p-1.5 rounded-full border border-white/10"
        >
          {navItems.map((item) => {
            const isActive = activePage === item.page;
            return (
              <button
                key={item.page}
                type="button"
                id={`nav-link-${item.page}`}
                onClick={() => handleLinkClick(item.page, item.scrollToSommaire)}
                className={`group relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-violet-300 font-semibold'
                    : 'text-neutral-300 hover:text-violet-300'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavPill"
                    className="absolute inset-0 rounded-full bg-violet-600/20 border border-violet-500/35"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            id="nav-contact-cta-btn"
            onClick={() => handleLinkClick('contact')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium text-black bg-white hover:bg-neutral-200 transition-all duration-200 hover:-translate-y-0.5 shadow-sm whitespace-nowrap shrink-0"
          >
            <span>Contact & CV</span>
            <ArrowUpRight className="w-4 h-4 text-black" />
          </button>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex md:hidden items-center">
          <button
            type="button"
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl bg-[#0e0e14] border border-white/10 text-neutral-200 hover:text-white focus:outline-none"
            aria-label="Ouvrir le menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu overlay listing Sommaire + all 7 dedicated pages */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#050508]/95 backdrop-blur-xl border-b border-white/10 px-6 pt-3 pb-6 space-y-1.5 max-h-[80vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={() => handleLinkClick('sommaire')}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                activePage === 'sommaire'
                  ? 'bg-violet-950/40 text-violet-300 border border-violet-500/40'
                  : 'text-neutral-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Accueil & Sommaire
            </button>

            {sommaireItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  id={`mobile-nav-link-${item.id}`}
                  onClick={() => handleLinkClick(item.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors flex items-center gap-2.5 ${
                    isActive
                      ? 'bg-violet-950/40 text-violet-300 border border-violet-500/40'
                      : 'text-neutral-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span className="font-mono text-xs text-violet-400 tabular-nums">{item.number}.</span>
                  <span>{item.title}</span>
                </button>
              );
            })}

            <div className="pt-3 border-t border-white/10">
              <button
                type="button"
                onClick={() => handleLinkClick('contact')}
                className="block w-full text-center py-3 rounded-xl font-medium text-black bg-white"
              >
                Contact & CV
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
