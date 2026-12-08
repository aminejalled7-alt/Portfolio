import { useState } from 'react';
import { ArrowUpRight, Monitor } from 'lucide-react';
import { Project, SkillCategory, SoftwareTool } from '../types';
import ProjectModal from './ProjectModal';
import { ProjectVisual, SkillIcon } from './ProjectVisual';

interface SkillsProjectsPageProps {
  skills: SkillCategory[];
  software: SoftwareTool[];
  projects: Project[];
}

export default function SkillsProjectsPage({
  skills,
  software,
  projects,
}: SkillsProjectsPageProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="space-y-16">
      {/* Sous-partie A : Compétences techniques */}
      <section aria-labelledby="skills-heading" className="space-y-6">
        <div className="space-y-1">
          <h2 id="skills-heading" className="text-xl sm:text-2xl font-bold text-white">
            Savoir-faire techniques acquis
          </h2>
          <p className="text-sm text-neutral-400 font-light">
            Compétences développées au lycée (STI2D SIN), en BUT GEII (parcours AII) et en travaux pratiques.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skills.map((skill) => (
            <div
              key={skill.id}
              id={`skill-card-${skill.id}`}
              className="rounded-2xl bg-[#08080d] border border-white/10 hover:border-violet-500/45 p-6 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/15 flex items-center justify-center">
                    <SkillIcon iconName={skill.iconName} />
                  </div>
                  {skill.level && (
                    <span className="text-xs font-mono text-violet-300">
                      {skill.level}
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-white mb-2">
                  {skill.title}
                </h3>
                <p className="text-sm text-neutral-300 font-light leading-relaxed mb-5">
                  {skill.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 flex flex-wrap gap-1.5 mt-auto">
                {skill.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/[0.03] text-neutral-300 border border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sous-partie B : Logiciels maîtrisés */}
      <section aria-labelledby="software-heading" className="pt-10 border-t border-white/10 space-y-6">
        <div className="space-y-1">
          <h2 id="software-heading" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
            <Monitor className="w-5 h-5 text-violet-400" />
            <span>Logiciels & Environnements maîtrisés</span>
          </h2>
          <p className="text-sm text-neutral-400 font-light">
            Outils utilisés pour la programmation embarquée, la simulation et la conception de schémas.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {software.map((tool) => (
            <div
              key={tool.name}
              className="p-5 rounded-2xl bg-[#08080d] border border-white/10 hover:border-violet-500/40 transition-colors space-y-2"
            >
              <div className="text-base font-bold text-white">{tool.name}</div>
              <div className="text-xs font-mono text-violet-400">{tool.domain}</div>
              <p className="text-xs text-neutral-400 font-light leading-relaxed pt-1">
                {tool.usage}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Sous-partie C : Projets techniques d'application */}
      <section aria-labelledby="projects-heading" className="pt-10 border-t border-white/10 space-y-6">
        <div className="space-y-1">
          <h2 id="projects-heading" className="text-xl sm:text-2xl font-bold text-white">
            Projets techniques d’application
          </h2>
          <p className="text-sm text-neutral-400 font-light">
            Mises en situation concrètes illustrant le câblage, la lecture de schémas et les essais sur systèmes réels.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <article
              key={project.id}
              id={`project-card-${project.id}`}
              className="group rounded-2xl bg-[#08080d] border border-white/10 hover:border-violet-500/50 transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between overflow-hidden"
            >
              <div>
                <ProjectVisual visualType={project.visualType} title={project.title} />

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono text-violet-300">
                    <span>{project.category}</span>
                    {project.statusText && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-neutral-400">{project.statusText}</span>
                      </>
                    )}
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-violet-200 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-sm text-neutral-300 font-light leading-relaxed">
                    {project.shortDescription}
                  </p>

                  <div className="pt-2 flex flex-wrap gap-1.5">
                    {project.tools.map((tool, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-white/[0.04] text-neutral-300 border border-white/10"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  type="button"
                  id={`view-project-btn-${project.id}`}
                  onClick={() => setSelectedProject(project)}
                  className="w-full py-2.5 px-4 rounded-xl font-medium text-sm text-white bg-white/5 hover:bg-white hover:text-black border border-white/15 transition-all flex items-center justify-center gap-2"
                >
                  <span>Découvrir le projet</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
