export type ContentStatus = 'published' | 'draft' | 'archived';

export type DifficultyLevel = 'Foundational' | 'Intermediate' | 'Advanced';

export type DomainId =
  | 'intelligence-computation'
  | 'quantum-information'
  | 'physics-mathematics'
  | 'robotics-autonomous'
  | 'astronomy-space';

export type ResearchStatus =
  'Exploring' | 'Literature Review' | 'In Progress' | 'Experimenting' | 'Completed' | 'Published';

export type ProjectCategory =
  | 'AI & Machine Learning'
  | 'AI Agents & LLMs'
  | 'Robotics & Computer Vision'
  | 'Quantum Computing'
  | 'Quantum Hardware'
  | 'Scientific Computing'
  | 'Physics Simulations'
  | 'Astronomy & Space Technology'
  | 'Full-Stack Engineering'
  | 'Infrastructure & Systems';

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface RevisionEntry {
  date: string;
  note: string;
}

export interface ReferenceItem {
  id: string;
  authors: string;
  year: string;
  title: string;
  venue: string;
  url?: string;
}

export interface DomainDefinition {
  id: DomainId;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  schematicType: 'neural' | 'quantum' | 'physics' | 'robotics' | 'orbital';
  plateCode: string;
  subfields: string[];
  categories: string[];
}

export interface CategoryDefinition {
  id: string;
  name: string;
  domainId: DomainId;
  description: string;
}

export interface JournalFrontmatter {
  title: string;
  subtitle: string;
  author: string;
  publishedAt: string;
  updatedAt?: string;
  difficulty: DifficultyLevel;
  domain: DomainId;
  category: string;
  subdomain?: string;
  tags: string[];
  concepts?: string[];
  excerpt: string;
  status: ContentStatus;
  featured?: boolean;
  isSample?: boolean;
  series?: string;
  prerequisites?: string[];
  relatedSlugs?: string[];
  plateId?: string;
  revisions?: RevisionEntry[];
}

export interface JournalEntry extends JournalFrontmatter {
  slug: string;
  readingTime: string;
  readingMinutes: number;
  wordCount: number;
  headings: TocHeading[];
  content: string;
}

export interface ResearchFrontmatter {
  title: string;
  subtitle: string;
  domain: DomainId;
  category: string;
  status: ResearchStatus;
  classification: 'Personal Research Exploration' | 'Peer-Reviewed Publication';
  publishedAt: string;
  updatedAt?: string;
  researchQuestion: string;
  motivation: string;
  methodologySummary: string;
  tags: string[];
  concepts?: string[];
  isSample?: boolean;
  featured?: boolean;
  relatedSlugs?: string[];
}

export interface ResearchEntry extends ResearchFrontmatter {
  slug: string;
  readingTime: string;
  headings: TocHeading[];
  content: string;
}

export interface ProjectFrontmatter {
  title: string;
  code: string;
  subtitle: string;
  domain: DomainId;
  category: ProjectCategory;
  year: string;
  status: 'Active' | 'Prototype' | 'Archived' | 'Reference Implementation';
  technologies: string[];
  problemStatement: string;
  technicalApproach: string;
  resultsSummary: string;
  githubUrl?: string;
  demoUrl?: string;
  schematicId:
    'quantum-sim' | 'orbital-solver' | 'agent-runtime' | 'robotics-vla' | 'auth-security';
  featured?: boolean;
  isSample?: boolean;
  tags: string[];
  concepts?: string[];
  metricsNote?: string;
}

export interface ProjectEntry extends ProjectFrontmatter {
  slug: string;
  readingTime: string;
  headings: TocHeading[];
  content: string;
}

export interface SearchDocument {
  id: string;
  type: 'Journal' | 'Book' | 'Research' | 'Project' | 'Category' | 'Concept';
  title: string;
  subtitle: string;
  href: string;
  category: string;
  domain?: string;
  tags: string[];
  excerpt: string;
}

export interface DomainPalette {
  cssVar: string;
  softCssVar: string;
  lightHex: string;
  darkHex: string;
  secondaryLightHex: string;
  secondaryDarkHex: string;
}

export interface HastNode {
  type?: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
}
