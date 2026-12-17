// Shape of the site content. The backend stores one JSON document with this
// shape (backend/data/content.json); app/src/content/seed.json is the default.
// Keep this file, seed.json and backend/src/services/content.service.js in step.

export type Stat = { label: string; value: number; suffix: string };

export type Profile = {
  name: string;
  role: string;
  roles: string[];
  greeting: string;
  tagline: string;
  about: string;
  photo: string;
  resumeUrl: string;
  location: string;
  available: boolean;
  availableText: string;
  stats: Stat[];
};

export type Social = { label: string; url: string; icon: string };

export type Skill = { name: string; level: number };
export type SkillGroup = { group: string; items: Skill[] };

export type Experience = {
  id: string;
  company: string;
  role: string;
  type: string;
  location: string;
  start: string;
  end: string;
  current: boolean;
  description: string;
  highlights: string[];
  logo: string;
};

export type Education = {
  id: string;
  institution: string;
  degree: string;
  field: string;
  start: string;
  end: string;
  grade: string;
  description: string;
  logo: string;
};

export type Project = {
  id: string;
  title: string;
  summary: string;
  description: string;
  /** Cover image, shown on the card and first in the gallery. */
  image: string;
  /** More screenshots, shown after the cover in the project gallery. */
  images?: string[];
  tags: string[];
  liveUrl: string;
  repoUrl: string;
  featured: boolean;
  year: string;
};

/** Cover first, then the extra screenshots, without blanks or repeats. */
export function projectImages(p: Project): string[] {
  return [...new Set([p.image, ...(p.images ?? [])].filter(Boolean))];
}

export type Contact = {
  heading: string;
  text: string;
  email: string;
  phone: string;
  whatsapp: string;
  location: string;
  formEnabled: boolean;
};

export type Seo = {
  title: string;
  description: string;
  ogImage: string;
  /** Comma-separated search keywords. */
  keywords: string;
  /** X / Twitter handle, with or without @. */
  twitter: string;
  /** Google Search Console "HTML tag" verification code (content value only). */
  googleVerification: string;
  /** Bing Webmaster Tools verification code (content value only). */
  bingVerification: string;
};
export type Theme = { accent: string; auroraColors: string[] };

export type Sections = {
  about: boolean;
  skills: boolean;
  experience: boolean;
  education: boolean;
  projects: boolean;
  contact: boolean;
};

export type SiteContent = {
  profile: Profile;
  socials: Social[];
  skills: SkillGroup[];
  experience: Experience[];
  education: Education[];
  projects: Project[];
  contact: Contact;
  seo: Seo;
  theme: Theme;
  sections: Sections;
  updatedAt?: string;
};

export type Message = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
};
