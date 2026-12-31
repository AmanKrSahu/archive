import { getAllBooks } from '@/lib/content/books';
import { getAllJournalEntries, getAllProjects, getAllResearchEntries } from '@/lib/content/loader';
import { JOURNAL_CATEGORIES, getDomainById } from '@/lib/content/taxonomy';
import type { SearchDocument } from '@/types/content';

export function buildSearchDocuments(): SearchDocument[] {
  const docs: SearchDocument[] = [];

  const journals = getAllJournalEntries({ includeDrafts: true, includeArchived: true });
  for (const article of journals) {
    const domain = getDomainById(article.domain);
    docs.push({
      id: `journal-${article.slug}`,
      type: 'Journal',
      title: article.title,
      subtitle: article.subtitle,
      href: `/journal/${article.slug}`,
      category: article.category,
      domain: domain.title,
      tags: [...article.tags, ...(article.concepts ?? [])],
      excerpt: article.excerpt,
    });
  }

  const books = getAllBooks();
  for (const book of books) {
    const domain = getDomainById(book.domain);
    docs.push({
      id: `book-${book.slug}`,
      type: 'Book',
      title: book.title,
      subtitle: book.subtitle,
      href: `/journal/books/${book.slug}`,
      category: 'Books',
      domain: domain.title,
      tags: ['Book', domain.title, ...book.chapters.map(ch => ch.title)],
      excerpt: book.description,
    });
  }

  const research = getAllResearchEntries();
  for (const item of research) {
    const domain = getDomainById(item.domain);
    docs.push({
      id: `research-${item.slug}`,
      type: 'Research',
      title: item.title,
      subtitle: `${item.status} · ${item.classification}`,
      href: `/research/${item.slug}`,
      category: item.category,
      domain: domain.title,
      tags: [...item.tags, ...(item.concepts ?? [])],
      excerpt: item.researchQuestion,
    });
  }

  const projects = getAllProjects();
  for (const project of projects) {
    const domain = getDomainById(project.domain);
    docs.push({
      id: `project-${project.slug}`,
      type: 'Project',
      title: `${project.code} — ${project.title}`,
      subtitle: project.subtitle,
      href: `/projects/${project.slug}`,
      category: project.category,
      domain: domain.title,
      tags: [...project.tags, ...project.technologies, ...(project.concepts ?? [])],
      excerpt: project.problemStatement,
    });
  }

  for (const cat of JOURNAL_CATEGORIES) {
    const domain = getDomainById(cat.domainId);
    docs.push({
      id: `category-${cat.id}`,
      type: 'Category',
      title: cat.name,
      subtitle: domain.title,
      href: `/journal?category=${encodeURIComponent(cat.name)}`,
      category: domain.title,
      domain: domain.title,
      tags: [cat.name, domain.shortTitle],
      excerpt: cat.description,
    });
  }

  // Unique technical concepts extracted across the archive
  const conceptMap = new Map<string, { href: string; sourceTitle: string; category: string }>();
  for (const article of journals) {
    for (const concept of article.concepts ?? []) {
      if (!conceptMap.has(concept.toLowerCase())) {
        conceptMap.set(concept.toLowerCase(), {
          href: `/journal/${article.slug}`,
          sourceTitle: article.title,
          category: article.category,
        });
      }
    }
  }

  for (const [key, info] of conceptMap.entries()) {
    docs.push({
      id: `concept-${key}`,
      type: 'Concept',
      title: key.replace(/\b\w/g, m => m.toUpperCase()),
      subtitle: `Concept referenced in ${info.sourceTitle}`,
      href: info.href,
      category: info.category,
      tags: [key],
      excerpt: `Explore foundational notes and equations involving ${key}.`,
    });
  }

  return docs;
}
