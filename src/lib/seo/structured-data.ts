import { siteConfig } from '@/lib/utils/env';
import type { JournalEntry, ProjectEntry, ResearchEntry } from '@/types/content';

export function buildArticleJsonLd(article: JournalEntry) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: article.title,
    description: article.excerpt,
    author: {
      '@type': 'Person',
      name: article.author || siteConfig.NEXT_PUBLIC_AUTHOR_NAME,
    },
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    keywords: article.tags.join(', '),
    articleSection: article.category,
    url: `${siteConfig.NEXT_PUBLIC_SITE_URL}/journal/${article.slug}`,
    publisher: {
      '@type': 'Organization',
      name: 'Archive',
    },
  };
}

export function buildResearchJsonLd(entry: ResearchEntry) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ScholarlyArticle',
    headline: entry.title,
    description: entry.researchQuestion,
    datePublished: entry.publishedAt,
    dateModified: entry.updatedAt ?? entry.publishedAt,
    keywords: entry.tags.join(', '),
    url: `${siteConfig.NEXT_PUBLIC_SITE_URL}/research/${entry.slug}`,
  };
}

export function buildProjectJsonLd(project: ProjectEntry) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: project.title,
    description: project.problemStatement,
    programmingLanguage: project.technologies,
    codeRepository: project.githubUrl,
    url: `${siteConfig.NEXT_PUBLIC_SITE_URL}/projects/${project.slug}`,
  };
}
