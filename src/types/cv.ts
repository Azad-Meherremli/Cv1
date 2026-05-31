export interface PersonalInfo {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  github: string;
  linkedin: string;
  summary: string;
  avatarUrl?: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  current: boolean;
  location: string;
  description: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
  current: boolean;
  location: string;
  description: string;
}

export interface Skill {
  id: string;
  name: string;
  level: number; // 1 to 5 stars or progress
  category: string; // e.g. "Texniki", "Dil", "Yumşaq (Soft)"
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string; // comma-separated or string
  link: string;
}

export interface Language {
  id: string;
  name: string;
  level: string; // Məsələn: "Ana dili", "Sərbəst (C1)", "Yaxşı (B2)"
}

export interface Certificate {
  id: string;
  name: string;
  issuer: string;
  date: string;
  link?: string;
}

export interface CVTheme {
  accentColor: string; // hex or tailwind color class
  fontFamily: 'font-sans' | 'font-serif' | 'font-display';
  layoutStyle: 'modern' | 'classic' | 'sidebar' | 'minimalist' | 'creative' | 'timeline';
}

export interface CVData {
  personalInfo: PersonalInfo;
  workExperience: WorkExperience[];
  education: Education[];
  skills: Skill[];
  projects: Project[];
  languages: Language[];
  certificates?: Certificate[];
  interests?: string;
  theme: CVTheme;
}
