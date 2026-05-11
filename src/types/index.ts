// Navigation
export interface NavLink {
  label: string;
  href: string;
}

// Skills
export interface Skill {
  name: string;
  icon: string;
  category: 'frontend' | 'backend' | 'database' | 'ai' | 'other' | 'languages';
}

// Experience
export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string[];
}

// Projects
export interface Project {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  featured?: boolean;
}

// Education
export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  grade?: string;
}

// Certification
export interface Certification {
  title: string;
  issuer: string;
  year?: string;
}

// Contact Form
export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

// Social Links
export interface SocialLink {
  label: string;
  url: string;
  icon: 'github' | 'linkedin' | 'email' | 'phone';
}
