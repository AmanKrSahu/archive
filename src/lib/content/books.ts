import { BOOKS } from '@/constants';
import { getAllJournalEntries } from '@/lib/content/loader';
import type {
  BookDefinition,
  BookNoteContext,
  JournalEntry,
  ResolvedBook,
  ResolvedBookChapter,
} from '@/types';

function resolveBook(book: BookDefinition, bySlug: Map<string, JournalEntry>): ResolvedBook {
  const chapters: ResolvedBookChapter[] = book.chapters.map(chapter => {
    const notes = chapter.noteSlugs
      .map(slug => bySlug.get(slug))
      .filter((entry): entry is JournalEntry => Boolean(entry));
    const totalMinutes = notes.reduce((sum, note) => sum + note.readingMinutes, 0);

    return {
      ...chapter,
      notes,
      totalMinutes,
    };
  });

  const totalNotes = chapters.reduce((sum, ch) => sum + ch.notes.length, 0);
  const totalMinutes = chapters.reduce((sum, ch) => sum + ch.totalMinutes, 0);

  return {
    slug: book.slug,
    title: book.title,
    subtitle: book.subtitle,
    description: book.description,
    domain: book.domain,
    updatedAt: book.updatedAt,
    chapters,
    totalNotes,
    totalMinutes,
  };
}

export function getAllBooks(): ResolvedBook[] {
  const entries = getAllJournalEntries({ includeDrafts: true, includeArchived: true });
  const bySlug = new Map(entries.map(entry => [entry.slug, entry]));
  return BOOKS.map(book => resolveBook(book, bySlug));
}

export function getBookBySlug(slug: string): ResolvedBook | undefined {
  const definition = BOOKS.find(book => book.slug === slug);
  if (!definition) return undefined;
  const entries = getAllJournalEntries({ includeDrafts: true, includeArchived: true });
  const bySlug = new Map(entries.map(entry => [entry.slug, entry]));
  return resolveBook(definition, bySlug);
}

export function getBookNoteContext(
  bookSlug: string | undefined,
  noteSlug: string
): BookNoteContext | undefined {
  if (!bookSlug) return undefined;
  const book = getBookBySlug(bookSlug);
  if (!book) return undefined;

  const flat: Array<{ chapter: ResolvedBookChapter; note: JournalEntry }> = [];
  for (const chapter of book.chapters) {
    for (const note of chapter.notes) {
      flat.push({ chapter, note });
    }
  }

  const index = flat.findIndex(item => item.note.slug === noteSlug);
  if (index === -1) return undefined;

  const current = flat[index]!;
  return {
    book,
    chapter: current.chapter,
    position: index + 1,
    totalNotes: flat.length,
    previous: index > 0 ? flat[index - 1]!.note : undefined,
    next: index < flat.length - 1 ? flat[index + 1]!.note : undefined,
  };
}
