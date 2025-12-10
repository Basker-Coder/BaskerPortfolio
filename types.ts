export interface SocialLinks {
  linkedin?: string;
  github?: string;
  twitter?: string;
  email?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  skills: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  link?: string;
  github?: string;
}

export interface ProfileData {
  name: string;
  title: string;
  tagline: string;
  about: string;
  location: string;
  socials: SocialLinks;
  skills: string[];
  experience: Experience[];
  projects: Project[];
}

export enum Section {
  HERO = 'hero',
  ABOUT = 'about',
  EXPERIENCE = 'experience',
  PROJECTS = 'projects',
  CONTACT = 'contact',
}