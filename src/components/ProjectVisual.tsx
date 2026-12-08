import { Cpu, Zap, Code, Bot, Compass, Users, Puzzle, Wrench, Sparkles } from 'lucide-react';
import { Project, SkillCategory } from '../types';

export function ProjectVisual({
  visualType,
  title,
  heightClass = 'h-48',
}: {
  visualType: Project['visualType'];
  title: string;
  heightClass?: string;
}) {
  return (
    <div
      className={`relative ${heightClass} w-full overflow-hidden bg-[#050509] flex items-center justify-center`}
      role="img"
      aria-label={title}
    >
      {/* Subtle violet radial backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(139, 92, 246, 0.22) 0%, rgba(99, 102, 241, 0.08) 45%, transparent 75%)',
        }}
      />

      {visualType === 'line-follower' && (
        <svg viewBox="0 0 320 160" className="relative z-10 w-64 h-36 text-violet-300" fill="none">
          <path
            d="M24 126 C80 126, 95 44, 160 44 C225 44, 240 126, 296 126"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M24 126 C80 126, 95 44, 160 44 C225 44, 240 126, 296 126"
            stroke="#a78bfa"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          <rect x="128" y="26" width="64" height="36" rx="8" fill="#0d0d16" stroke="#a78bfa" strokeWidth="1.5" />
          <circle cx="144" cy="44" r="5" fill="#7c3aed" />
          <circle cx="176" cy="44" r="5" fill="#7c3aed" />
          <line x1="160" y1="62" x2="160" y2="82" stroke="#c4b5fd" strokeWidth="1.5" />
          <circle cx="160" cy="84" r="3" fill="#e9d5ff" />
        </svg>
      )}

      {visualType === 'sound-metronome' && (
        <svg viewBox="0 0 320 160" className="relative z-10 w-64 h-36 text-violet-300" fill="none">
          <circle cx="160" cy="80" r="22" fill="#0d0d16" stroke="#a78bfa" strokeWidth="1.5" />
          <circle cx="160" cy="80" r="40" stroke="#8b5cf6" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="160" cy="80" r="58" stroke="#6366f1" strokeOpacity="0.28" strokeWidth="1.5" />
          <path d="M52 80 H92 L104 54 L116 106 L128 66 L138 80" stroke="#c4b5fd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M182 80 L194 64 L206 102 L218 56 L230 80 H268" stroke="#c4b5fd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="155" y="70" width="10" height="20" rx="5" fill="#a78bfa" />
        </svg>
      )}

      {visualType === 'sae-automation' && (
        <svg viewBox="0 0 320 160" className="relative z-10 w-64 h-36 text-violet-300" fill="none">
          <rect x="48" y="48" width="56" height="64" rx="8" fill="#0d0d16" stroke="#a78bfa" strokeWidth="1.5" />
          <rect x="132" y="38" width="56" height="84" rx="8" fill="#0d0d16" stroke="#8b5cf6" strokeWidth="1.5" />
          <rect x="216" y="48" width="56" height="64" rx="8" fill="#0d0d16" stroke="#a78bfa" strokeWidth="1.5" />
          <line x1="104" y1="80" x2="132" y2="80" stroke="#c4b5fd" strokeWidth="2" />
          <line x1="188" y1="80" x2="216" y2="80" stroke="#c4b5fd" strokeWidth="2" />
          <circle cx="160" cy="62" r="6" fill="#7c3aed" />
          <line x1="146" y1="86" x2="174" y2="86" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" />
          <line x1="146" y1="98" x2="168" y2="98" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-[#08080d] via-transparent to-transparent" />
    </div>
  );
}

export function SkillIcon({ iconName }: { iconName: SkillCategory['iconName'] }) {
  switch (iconName) {
    case 'Code':
      return <Code className="w-5 h-5 text-white" />;
    case 'Cpu':
      return <Cpu className="w-5 h-5 text-white" />;
    case 'Zap':
      return <Zap className="w-5 h-5 text-white" />;
    case 'Bot':
      return <Bot className="w-5 h-5 text-white" />;
    case 'Compass':
      return <Compass className="w-5 h-5 text-white" />;
    case 'Users':
      return <Users className="w-5 h-5 text-white" />;
    case 'Puzzle':
      return <Puzzle className="w-5 h-5 text-white" />;
    case 'Wrench':
      return <Wrench className="w-5 h-5 text-white" />;
    default:
      return <Sparkles className="w-5 h-5 text-white" />;
  }
}
