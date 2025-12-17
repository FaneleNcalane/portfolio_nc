export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  imageUrl?: string;
  githubUrl: string;
  demoUrl?: string;
  featured: boolean;
}

export interface Skill {
  name: string;
  category: 'Languages' | 'Frameworks' | 'Tools' | 'Platforms' | 'Soft Skills';
  level: number; // 0-100
}

export interface Education {
  institution: string;
  degree: string;
  year?: string;
}

export interface ContactInfo {
  name: string;
  email: string;
  mobile: string;
  github: string;
  linkedin?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}