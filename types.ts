export type ServiceCategory = 
  | 'All'
  | 'Social Media Management'
  | 'Content Strategy & Video'
  | 'Real Estate & Local Business'
  | 'Organic Growth & Distribution'
  | 'Website Development';

export interface CaseStudyMetric {
  label: string;
  value: string | number;
  subtext: string;
  iconName: string;
  highlight?: boolean;
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  clientLocation: string;
  industry: string;
  category: ServiceCategory;
  tagline: string;
  summary: string;
  challenge: string;
  strategy: string[];
  deliverables: string[];
  metrics: CaseStudyMetric[];
  highlightBadge?: string;
  isFeatured?: boolean;
  reelDetails?: {
    platform: 'Instagram' | 'TikTok' | 'YouTube Shorts';
    totalViews: number;
    reachViewers: number;
    newFollowers: number;
    shares: number;
    saves: number;
    likesReactions: number;
    nonFollowerRate: string;
    hookStrategy: string;
    captionFormula: string;
    audioPacing: string;
  };
}

export interface ServiceItem {
  id: string;
  title: string;
  category: ServiceCategory;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  timeline: string;
  idealFor: string;
  iconName: string;
  priceUnit: 'month' | 'project';
}

export interface SkillCategory {
  category: string;
  iconName: string;
  skills: {
    name: string;
    description: string;
    tools: string[];
  }[];
}

export interface PortfolioProfile {
  name: string;
  role: string;
  location: string;
  availability: string;
  shortBio: string;
  fullBio: string[];
  email: string;
  socials: {
    platform: string;
    url: string;
    handle: string;
  }[];
  heroHeadline: string;
  heroSubheadline: string;
}
