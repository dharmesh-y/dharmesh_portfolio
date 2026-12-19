export interface Stat {
  value: string;
  label: string;
}

export interface Profile {
  name: string;
  title: string;
  tagline: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  portfolio: string;
  cv: string;
  stats: Stat[];
  about: string[];
}

export interface SkillGroup {
  name: string;
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
}

export interface ProjectDetails {
  overview?: string | null;
  role?: string | null;
  features?: string[];
  infrastructure?: string | null;
  challenges?: string | null;
  outcome?: string | null;
}

export interface Project {
  id: number;
  slug: string;
  order: number;
  title: string;
  description: string;
  context: string | null;
  image: string | null;
  tech: string[];
  live: string | null;
  github: string | null;
  featured: boolean;
  details: ProjectDetails;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export interface Portfolio {
  profile: Profile;
  skillGroups: SkillGroup[];
  experience: ExperienceItem[];
  projects: Project[];
  education: EducationItem[];
}
