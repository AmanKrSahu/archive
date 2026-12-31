import type { DomainId, JournalEntry } from './content';

export interface BookChapter {
  id: string;
  index: string;
  title: string;
  description: string;
  noteSlugs: readonly string[];
}

export interface BookDefinition {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  domain: DomainId;
  updatedAt: string;
  chapters: readonly BookChapter[];
}

export interface ResolvedBookChapter extends BookChapter {
  notes: JournalEntry[];
  totalMinutes: number;
}

export interface ResolvedBook extends Omit<BookDefinition, 'chapters'> {
  chapters: ResolvedBookChapter[];
  totalNotes: number;
  totalMinutes: number;
}

export interface BookNoteContext {
  book: ResolvedBook;
  chapter: ResolvedBookChapter;
  position: number;
  totalNotes: number;
  previous?: JournalEntry;
  next?: JournalEntry;
}
