// "plain text" | bold text | a link
export type TextSegment = string | { text: string; bold?: boolean; href?: string };

export interface Update { date: string; desc: TextSegment[] }

export interface Publication {
  title: string;
  authors: string;
  venue: string;
  venueShort: string;
  year: string;
  href?: string;
}

export interface Patent { title: string; type: string; status: string }

export interface Award { title: string; year: string; desc: string; href?: string }

export interface Education {
  degree: string;
  school: string;
  period: string;
  detail: TextSegment[][];
  logo: string;
  logoWidth: number; // px, up to 128
  logoDark?: boolean; // dark one-color logo: shown light in dark mode
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  detail?: string;
  courses?: { name: string; terms: string }[];
}

export interface ServiceGroup { group: string; items: { name: string; year: string }[] }

export interface SkillItem { name: string; icon: string }
export interface SkillGroup { group: string; items: SkillItem[] }

export interface Project {
  title: string;
  badge: "open" | "patent" | "prop";
  tag: string;
  collab: string | null;
  status: string;
  statusColor: string;
  img: string;
  desc: string;
  detail: string;
  tech: string[];
  link: string | null;
}

export interface ResearchTopic {
  title: string;
  summary: string;
  status: string;
  href?: string;
  image?: string; // published work only
}
