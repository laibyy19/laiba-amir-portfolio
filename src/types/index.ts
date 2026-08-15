export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  deliverables: string[];
  bestFor: string;
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: {
    name: string;
    level: string;
    description: string;
  }[];
}

export interface ProjectData {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  liveUrl: string;
  tags: string[];
  features: string[];
  category: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  deliverables: string;
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  projectType: string;
  timeline?: string;
  message: string;
}

export interface FormErrors {
  name?: string;
  email?: string;
  projectType?: string;
  message?: string;
}
