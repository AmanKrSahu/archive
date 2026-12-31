import { describe, expect, it } from 'vitest';
import { getAllBooks, getBookBySlug, getBookNoteContext } from '@/lib/content/books';

describe('books resolver', () => {
  it('resolves curated books with ordered chapters and real journal notes', () => {
    const books = getAllBooks();
    expect(books.length).toBeGreaterThanOrEqual(4);

    const qc = getBookBySlug('quantum-computing');
    expect(qc).toBeDefined();
    expect(qc?.chapters).toHaveLength(2);
    expect(qc?.chapters[0]?.notes).toHaveLength(6);
    expect(qc?.chapters[1]?.notes).toHaveLength(6);
    expect(qc?.totalNotes).toBe(12);
    expect(qc?.totalMinutes).toBeGreaterThan(0);

    const math = getBookBySlug('mathematics');
    expect(math).toBeDefined();
    expect(math?.chapters).toHaveLength(14);
    expect(math?.totalNotes).toBe(6);
    expect(math?.totalMinutes).toBeGreaterThan(0);

    const physics = getBookBySlug('physics');
    expect(physics).toBeDefined();
    expect(physics?.chapters).toHaveLength(5);
    expect(physics?.totalNotes).toBe(6);

    const ai = getBookBySlug('artificial-intelligence');
    expect(ai).toBeDefined();
    expect(ai?.chapters).toHaveLength(10);
    expect(ai?.totalNotes).toBe(0);
  });

  it('computes sequential book context including cross-chapter previous/next navigation', () => {
    const lastMathNote = 'tensor-products-eigenvalues-and-diagonalisation';
    const firstQcNote = 'qubits-bloch-sphere-and-single-qubit-gates';

    const ctx = getBookNoteContext('quantum-computing', lastMathNote);
    expect(ctx).toBeDefined();
    expect(ctx?.position).toBe(6);
    expect(ctx?.totalNotes).toBe(12);
    expect(ctx?.chapter.index).toBe('01');
    expect(ctx?.next?.slug).toBe(firstQcNote);

    const nextCtx = getBookNoteContext('quantum-computing', firstQcNote);
    expect(nextCtx?.position).toBe(7);
    expect(nextCtx?.chapter.index).toBe('02');
    expect(nextCtx?.previous?.slug).toBe(lastMathNote);
  });

  it('returns undefined for missing books or notes not in the book', () => {
    expect(getBookBySlug('non-existent-book')).toBeUndefined();
    expect(
      getBookNoteContext('non-existent-book', 'qubits-bloch-sphere-and-single-qubit-gates')
    ).toBeUndefined();
    expect(getBookNoteContext('quantum-computing', 'non-existent-note')).toBeUndefined();
  });
});
