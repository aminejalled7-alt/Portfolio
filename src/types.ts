export type PageId =
  | 'sommaire'
  | 'apropos'
  | 'parcours'
  | 'experiences'
  | 'competences'
  | 'activites'
  | 'reseau'
  | 'conclusion'
  | 'contact';

export interface SommaireItem {
  id: PageId;
  number: string;
  title: string;
  subtitle: string;
}

export interface ProjectRubrics {
  objectif: string;
  role: string;
  difficultes: string;
  solutions: string;
}

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  category: string;
  image?: string;
  visualType: 'line-follower' | 'sound-metronome' | 'sae-automation';
  tools: string[];
  isUpcoming?: boolean;
  statusText?: string;
  rubrics: ProjectRubrics;
}

export interface TimelineEvent {
  id: string;
  period: string;
  title: string;
  institution: string;
  location?: string;
  description: string;
  highlights: string[];
  tags?: string[];
  status: 'completed' | 'current' | 'upcoming';
}

export interface StarExperience {
  id: string;
  period: string;
  title: string;
  organization: string;
  contextLabel: string;
  situation: string;
  tache: string;
  action: string;
  resultat: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  iconName: 'Code' | 'Cpu' | 'Bot' | 'Compass' | 'Users' | 'Puzzle' | 'Wrench' | 'Zap';
  accentColor: 'purple' | 'blue' | 'cyan';
  tags: string[];
  level?: string;
}

export interface SoftwareTool {
  name: string;
  domain: string;
  usage: string;
}

export interface LanguageItem {
  id: string;
  name: string;
  code: string;
  level: string;
  details: string;
}

export interface InterestActivity {
  id: string;
  title: string;
  category: string;
  description: string;
  qualities: string[];
}

export interface NetworkInterview {
  id: string;
  personName: string;
  role: string;
  company: string;
  sector: string;
  takeaways: string[];
  isTemplate?: boolean;
}

export interface SectorComparison {
  title: string;
  points: string[];
}

export interface ProjectionStep {
  horizon: string;
  title: string;
  points: string[];
}

export interface SocialLinks {
  linkedin: string;
  github?: string;
  instagram?: string;
}

export interface ProfileData {
  fullName: string;
  formation: string;
  heroTagline: string;
  aboutText: string;
  email: string;
  avatarUrl: string;
  socials: SocialLinks;
  cvFileName: string;
}
