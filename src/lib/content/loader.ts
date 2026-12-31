import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import readingTime from 'reading-time';
import { z } from 'zod';
import { extractHeadings } from '@/lib/utils/headings';
import type {
  DomainId,
  JournalEntry,
  ProjectCategory,
  ProjectEntry,
  ResearchEntry,
} from '@/types/content';

const CONTENT_ROOT = path.join(process.cwd(), 'src', 'content');

const domainEnum = z.enum([
  'intelligence-computation',
  'quantum-information',
  'physics-mathematics',
  'robotics-autonomous',
  'astronomy-space',
]);

const journalSchema = z.object({
  title: z.string().min(1),
  subtitle: z.string().min(1),
  author: z.string().default('Archive'),
  publishedAt: z.string().min(1),
  updatedAt: z.string().optional(),
  difficulty: z.enum(['Foundational', 'Intermediate', 'Advanced']),
  domain: domainEnum,
  category: z.string().min(1),
  subdomain: z.string().optional(),
  tags: z.array(z.string()).default([]),
  concepts: z.array(z.string()).optional(),
  excerpt: z.string().min(1),
  status: z.enum(['published', 'draft', 'archived']).default('published'),
  featured: z.boolean().optional(),
  isSample: z.boolean().optional(),
  series: z.string().optional(),
  prerequisites: z.array(z.string()).optional(),
  relatedSlugs: z.array(z.string()).optional(),
  plateId: z.string().optional(),
  revisions: z
    .array(
      z.object({
        date: z.string(),
        note: z.string(),
      })
    )
    .optional(),
});

const researchSchema = z.object({
  title: z.string().min(1),
  subtitle: z.string().min(1),
  domain: domainEnum,
  category: z.string().min(1),
  status: z.enum([
    'Exploring',
    'Literature Review',
    'In Progress',
    'Experimenting',
    'Completed',
    'Published',
  ]),
  classification: z
    .enum(['Personal Research Exploration', 'Peer-Reviewed Publication'])
    .default('Personal Research Exploration'),
  publishedAt: z.string().min(1),
  updatedAt: z.string().optional(),
  researchQuestion: z.string().min(1),
  motivation: z.string().min(1),
  methodologySummary: z.string().min(1),
  tags: z.array(z.string()).default([]),
  concepts: z.array(z.string()).optional(),
  isSample: z.boolean().optional(),
  featured: z.boolean().optional(),
  relatedSlugs: z.array(z.string()).optional(),
});

const projectCategoryEnum = z.enum([
  'AI & Machine Learning',
  'AI Agents & LLMs',
  'Robotics & Computer Vision',
  'Quantum Computing',
  'Quantum Hardware',
  'Scientific Computing',
  'Physics Simulations',
  'Astronomy & Space Technology',
  'Full-Stack Engineering',
  'Infrastructure & Systems',
]) satisfies z.ZodType<ProjectCategory>;

const projectSchema = z.object({
  title: z.string().min(1),
  code: z.string().min(1),
  subtitle: z.string().min(1),
  domain: domainEnum,
  category: projectCategoryEnum,
  year: z.string().min(1),
  status: z.enum(['Active', 'Prototype', 'Archived', 'Reference Implementation']),
  technologies: z.array(z.string()).default([]),
  problemStatement: z.string().min(1),
  technicalApproach: z.string().min(1),
  resultsSummary: z.string().min(1),
  githubUrl: z.string().optional(),
  demoUrl: z.string().optional(),
  schematicId: z.enum([
    'quantum-sim',
    'orbital-solver',
    'agent-runtime',
    'robotics-vla',
    'auth-security',
  ]),
  featured: z.boolean().optional(),
  isSample: z.boolean().optional(),
  tags: z.array(z.string()).default([]),
  concepts: z.array(z.string()).optional(),
  metricsNote: z.string().optional(),
});

function readMdxFiles(dirName: string): Array<{ slug: string; raw: string }> {
  const targetDir = path.join(CONTENT_ROOT, dirName);
  if (!fs.existsSync(targetDir)) return [];

  const entries = fs.readdirSync(targetDir, { withFileTypes: true });
  return entries
    .filter(entry => entry.isFile() && /\.(mdx|md)$/.test(entry.name))
    .map(entry => {
      const slug = entry.name.replace(/\.(mdx|md)$/, '');
      const raw = fs.readFileSync(path.join(targetDir, entry.name), 'utf8');
      return { slug, raw };
    });
}

export function getAllJournalEntries(options?: {
  includeDrafts?: boolean;
  includeArchived?: boolean;
}): JournalEntry[] {
  const includeDrafts = options?.includeDrafts ?? true;
  const includeArchived = options?.includeArchived ?? true;

  const files = readMdxFiles('journal');
  const parsed = files.map(({ slug, raw }) => {
    const { data, content } = matter(raw);
    const meta = journalSchema.parse(data);
    const stats = readingTime(content);
    const headings = extractHeadings(content);

    return {
      ...meta,
      slug,
      readingTime: stats.text,
      readingMinutes: Math.max(1, Math.round(stats.minutes)),
      wordCount: stats.words,
      headings,
      content,
    } satisfies JournalEntry;
  });

  return parsed
    .filter(item => {
      if (!includeDrafts && item.status === 'draft') return false;
      if (!includeArchived && item.status === 'archived') return false;
      return true;
    })
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export function getJournalEntryBySlug(slug: string): JournalEntry | undefined {
  return getAllJournalEntries({ includeDrafts: true, includeArchived: true }).find(
    entry => entry.slug === slug
  );
}

export function getAdjacentJournalEntries(slug: string): {
  previous: JournalEntry | undefined;
  next: JournalEntry | undefined;
} {
  const entries = getAllJournalEntries({ includeDrafts: false, includeArchived: false });
  const idx = entries.findIndex(entry => entry.slug === slug);
  if (idx === -1) return { previous: undefined, next: undefined };

  return {
    previous: idx < entries.length - 1 ? entries[idx + 1] : undefined,
    next: idx > 0 ? entries[idx - 1] : undefined,
  };
}

export function getRelatedJournalEntries(entry: JournalEntry, limit = 3): JournalEntry[] {
  const all = getAllJournalEntries({ includeDrafts: true, includeArchived: false }).filter(
    candidate => candidate.slug !== entry.slug
  );

  if (entry.relatedSlugs && entry.relatedSlugs.length > 0) {
    const explicit = entry.relatedSlugs
      .map(s => all.find(item => item.slug === s))
      .filter((item): item is JournalEntry => Boolean(item));
    if (explicit.length >= limit) return explicit.slice(0, limit);
  }

  return all
    .map(candidate => {
      let score = 0;
      if (candidate.domain === entry.domain) score += 3;
      if (candidate.category === entry.category) score += 2;
      for (const tag of candidate.tags) {
        if (entry.tags.includes(tag)) score += 1;
      }
      return { candidate, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(item => item.candidate);
}

export function getAllResearchEntries(domain?: DomainId): ResearchEntry[] {
  const files = readMdxFiles('research');
  const parsed = files.map(({ slug, raw }) => {
    const { data, content } = matter(raw);
    const meta = researchSchema.parse(data);
    const stats = readingTime(content);
    const headings = extractHeadings(content);

    return {
      ...meta,
      slug,
      readingTime: stats.text,
      headings,
      content,
    } satisfies ResearchEntry;
  });

  return parsed
    .filter(item => (domain ? item.domain === domain : true))
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export function getResearchEntryBySlug(slug: string): ResearchEntry | undefined {
  return getAllResearchEntries().find(entry => entry.slug === slug);
}

export function getAdjacentResearchEntries(slug: string): {
  previous: ResearchEntry | undefined;
  next: ResearchEntry | undefined;
} {
  const entries = getAllResearchEntries();
  const idx = entries.findIndex(entry => entry.slug === slug);
  if (idx === -1) return { previous: undefined, next: undefined };

  return {
    previous: idx < entries.length - 1 ? entries[idx + 1] : undefined,
    next: idx > 0 ? entries[idx - 1] : undefined,
  };
}

export function getAllProjects(): ProjectEntry[] {
  const files = readMdxFiles('projects');
  const parsed = files.map(({ slug, raw }) => {
    const { data, content } = matter(raw);
    const meta = projectSchema.parse(data);
    const stats = readingTime(content);
    const headings = extractHeadings(content);

    return {
      ...meta,
      slug,
      readingTime: stats.text,
      headings,
      content,
    } satisfies ProjectEntry;
  });

  return parsed.sort((a, b) => a.code.localeCompare(b.code));
}

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return getAllProjects().find(project => project.slug === slug);
}

export function getAdjacentProjectEntries(slug: string): {
  previous: ProjectEntry | undefined;
  next: ProjectEntry | undefined;
} {
  const entries = getAllProjects();
  const idx = entries.findIndex(entry => entry.slug === slug);
  if (idx === -1) return { previous: undefined, next: undefined };

  return {
    previous: idx > 0 ? entries[idx - 1] : undefined,
    next: idx < entries.length - 1 ? entries[idx + 1] : undefined,
  };
}
