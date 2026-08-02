export interface ProfileInfo {
  name: string;
  initials: string;
  headline: string;
  secondaryRoles: string[];
  label: string;
  mainHeadline: string;
  highlightHeadline: string;
  supportingDescription: string;
  animatedRoles: string[];
  aboutTitle: string;
  aboutDescription: string;
  location: string;
  phoneDisplay: string;
  phoneLink: string;
  whatsappLink: string;
  email: string;
  emailLink: string;
  github: string;
  portfolio: string;
  indicators: string[];
  summaryCards: {
    title: string;
    description: string;
    icon: string;
  }[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  description: string;
}

export interface ExperienceItem {
  id: string;
  position: string;
  organization: string;
  period: string;
  type: string;
  location: string;
  description: string[];
  technologies: string[];
}

export type ProjectCategory = 
  | 'All'
  | 'Backend'
  | 'Artificial Intelligence'
  | 'DevOps'
  | 'Networking'
  | 'IoT'
  | 'Mobile'
  | 'Data Engineering';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  category: ProjectCategory;
  projectType: string;
  description: string;
  detailedDescription?: string;
  mainFeatures?: string[];
  engineeringFocus?: string[];
  techStack: string[];
  isFeatured: boolean;
  githubUrl?: string;
  liveDemoUrl?: string;
  caseStudyUrl?: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category?: string;
  date?: string;
  verificationUrl?: string;
  availableOnRequest?: boolean;
}
