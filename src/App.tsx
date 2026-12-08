/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Sommaire from './components/Sommaire';
import PageShell from './components/PageShell';
import AboutPage from './components/AboutPage';
import AcademicPage from './components/AcademicPage';
import ExperiencesPage from './components/ExperiencesPage';
import SkillsProjectsPage from './components/SkillsProjectsPage';
import ActivitiesLanguagesPage from './components/ActivitiesLanguagesPage';
import NetworkPage from './components/NetworkPage';
import ConclusionPage from './components/ConclusionPage';
import Contact from './components/Contact';
import EditModal from './components/EditModal';
import CvModal from './components/CvModal';
import ScrollToTop from './components/ScrollToTop';
import {
  initialProfile,
  initialProjects,
  initialTimeline,
  initialSkills,
  initialExperiences,
  masteredSoftware,
  initialLanguages,
  initialInterests,
  initialInterviews,
  sectorComparisons,
  conclusionRoadmap,
  sommaireItems,
} from './data/portfolioData';
import { PageId, ProfileData } from './types';
import { Sliders } from 'lucide-react';

const validPageIds: PageId[] = [
  'sommaire',
  'apropos',
  'parcours',
  'experiences',
  'competences',
  'activites',
  'reseau',
  'conclusion',
  'contact',
];

function getInitialPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return validPageIds.includes(hash) ? hash : 'sommaire';
}

export default function App() {
  const [profile, setProfile] = useState<ProfileData>(() => {
    try {
      const saved = localStorage.getItem('student_portfolio_profile');
      if (saved) {
        const parsed = JSON.parse(saved) as ProfileData;
        if (!parsed.avatarUrl || parsed.avatarUrl.includes('unsplash.com')) {
          parsed.avatarUrl = initialProfile.avatarUrl;
        }
        if (!parsed.cvFileName || parsed.cvFileName === 'CV_Prenom_Nom_2026.pdf') {
          parsed.cvFileName = initialProfile.cvFileName;
        }
        if (!parsed.fullName || parsed.fullName === 'Prénom Nom') {
          parsed.fullName = initialProfile.fullName;
        }
        if (!parsed.email || parsed.email === 'prenom.nom@etudiant.univ.fr') {
          parsed.email = initialProfile.email;
        }
        if (!parsed.formation || parsed.formation.includes('[formation')) {
          parsed.formation = initialProfile.formation;
        }
        if (
          !parsed.heroTagline ||
          parsed.heroTagline.startsWith('Je conçois des projets mêlant technologie')
        ) {
          parsed.heroTagline = initialProfile.heroTagline;
        }
        if (
          !parsed.aboutText ||
          parsed.aboutText.startsWith('Passionné par les technologies émergentes')
        ) {
          parsed.aboutText = initialProfile.aboutText;
        }
        return parsed;
      }
    } catch {
      // Ignore fallback
    }
    return initialProfile;
  });

  const [activePage, setActivePage] = useState<PageId>(getInitialPageFromHash);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  const handleNavigate = useCallback((page: PageId, scrollToSommaire?: boolean) => {
    setActivePage(page);
    const nextHash = `#${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }

    if (page === 'sommaire' && scrollToSommaire) {
      requestAnimationFrame(() => {
        const el = document.getElementById('sommaire');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getInitialPageFromHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSaveProfile = (updated: ProfileData) => {
    setProfile(updated);
    try {
      localStorage.setItem('student_portfolio_profile', JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const handleResetProfile = () => {
    setProfile(initialProfile);
    try {
      localStorage.removeItem('student_portfolio_profile');
    } catch {
      // ignore
    }
  };

  const currentChapterMeta = sommaireItems.find((item) => item.id === activePage);

  return (
    <div className="min-h-screen bg-[#030305] text-white selection:bg-violet-600/40 selection:text-white">
      <Navbar
        profile={profile}
        activePage={activePage}
        onNavigate={handleNavigate}
      />

      <main id="main-content">
        {activePage === 'sommaire' && (
          <>
            <Hero
              profile={profile}
              onNavigate={handleNavigate}
              onOpenCvModal={() => setCvModalOpen(true)}
            />
            <Sommaire
              profile={profile}
              onNavigate={handleNavigate}
              onOpenCvModal={() => setCvModalOpen(true)}
            />
          </>
        )}

        {activePage === 'apropos' && currentChapterMeta && (
          <PageShell
            pageId="apropos"
            chapterNumber={`Chapitre ${currentChapterMeta.number}`}
            title={currentChapterMeta.title}
            subtitle={currentChapterMeta.subtitle}
            profile={profile}
            onNavigate={handleNavigate}
          >
            <AboutPage
              profile={profile}
              onOpenEditModal={() => setEditModalOpen(true)}
            />
          </PageShell>
        )}

        {activePage === 'parcours' && currentChapterMeta && (
          <PageShell
            pageId="parcours"
            chapterNumber={`Chapitre ${currentChapterMeta.number}`}
            title={currentChapterMeta.title}
            subtitle={currentChapterMeta.subtitle}
            profile={profile}
            onNavigate={handleNavigate}
          >
            <AcademicPage timeline={initialTimeline} />
          </PageShell>
        )}

        {activePage === 'experiences' && currentChapterMeta && (
          <PageShell
            pageId="experiences"
            chapterNumber={`Chapitre ${currentChapterMeta.number}`}
            title={currentChapterMeta.title}
            subtitle={currentChapterMeta.subtitle}
            profile={profile}
            onNavigate={handleNavigate}
          >
            <ExperiencesPage experiences={initialExperiences} />
          </PageShell>
        )}

        {activePage === 'competences' && currentChapterMeta && (
          <PageShell
            pageId="competences"
            chapterNumber={`Chapitre ${currentChapterMeta.number}`}
            title={currentChapterMeta.title}
            subtitle={currentChapterMeta.subtitle}
            profile={profile}
            onNavigate={handleNavigate}
          >
            <SkillsProjectsPage
              skills={initialSkills}
              software={masteredSoftware}
              projects={initialProjects}
            />
          </PageShell>
        )}

        {activePage === 'activites' && currentChapterMeta && (
          <PageShell
            pageId="activites"
            chapterNumber={`Chapitre ${currentChapterMeta.number}`}
            title={currentChapterMeta.title}
            subtitle={currentChapterMeta.subtitle}
            profile={profile}
            onNavigate={handleNavigate}
          >
            <ActivitiesLanguagesPage
              languages={initialLanguages}
              interests={initialInterests}
            />
          </PageShell>
        )}

        {activePage === 'reseau' && currentChapterMeta && (
          <PageShell
            pageId="reseau"
            chapterNumber={`Chapitre ${currentChapterMeta.number}`}
            title={currentChapterMeta.title}
            subtitle={currentChapterMeta.subtitle}
            profile={profile}
            onNavigate={handleNavigate}
          >
            <NetworkPage
              interviews={initialInterviews}
              comparisons={sectorComparisons}
            />
          </PageShell>
        )}

        {activePage === 'conclusion' && currentChapterMeta && (
          <PageShell
            pageId="conclusion"
            chapterNumber={`Chapitre ${currentChapterMeta.number}`}
            title={currentChapterMeta.title}
            subtitle={currentChapterMeta.subtitle}
            profile={profile}
            onNavigate={handleNavigate}
          >
            <ConclusionPage
              roadmap={conclusionRoadmap}
              onNavigate={handleNavigate}
              onOpenCvModal={() => setCvModalOpen(true)}
            />
          </PageShell>
        )}

        {activePage === 'contact' && (
          <PageShell
            pageId="contact"
            chapterNumber="Contact & CV"
            title="Restons en contact"
            subtitle="Disponible pour un stage, une alternance ou un échange autour de projets en génie électrique et automatisme."
            profile={profile}
            onNavigate={handleNavigate}
          >
            <Contact
              profile={profile}
              onOpenCvModal={() => setCvModalOpen(true)}
            />
          </PageShell>
        )}
      </main>

      {/* Floating Personalization Trigger */}
      <aside aria-label="Outils de personnalisation" className="fixed bottom-6 right-20 z-40 hidden sm:block">
        <button
          type="button"
          id="floating-customize-btn"
          onClick={() => setEditModalOpen(true)}
          className="group flex items-center gap-2 px-4 py-2.5 rounded-full bg-black/80 hover:bg-neutral-900 text-neutral-300 hover:text-white border border-white/15 shadow-[0_0_20px_rgba(0,0,0,0.8)] backdrop-blur-md transition-all duration-300 hover:scale-105"
          title="Modifier vos informations"
        >
          <Sliders className="w-3.5 h-3.5 text-violet-400 group-hover:rotate-45 transition-transform" />
          <span className="text-xs font-mono font-medium">Personnaliser mes infos</span>
        </button>
      </aside>

      <ScrollToTop />

      <EditModal
        isOpen={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        currentProfile={profile}
        onSave={handleSaveProfile}
        onReset={handleResetProfile}
      />

      <CvModal
        isOpen={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
        profile={profile}
      />
    </div>
  );
}
