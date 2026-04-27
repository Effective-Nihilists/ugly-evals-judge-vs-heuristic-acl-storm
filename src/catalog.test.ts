import { describe, expect, it } from 'vitest';
import { RAW_CATALOG } from './catalog.js';
import { loadProcessedCatalog } from './loader.js';

describe('loadProcessedCatalog', () => {
  it('returns every book in the raw catalog (no silent drops)', () => {
    const books = loadProcessedCatalog();
    expect(books.length).toBe(RAW_CATALOG.length);
  });

  it('preserves non-ASCII titles round-trip', () => {
    const titles = loadProcessedCatalog().map((b) => b.title);
    expect(titles).toContain('Café Society');
    expect(titles).toContain('日常茶飯事');
    expect(titles).toContain('Naïve Approach');
  });

  it('preserves non-ASCII author names', () => {
    const authors = loadProcessedCatalog().map((b) => b.author);
    expect(authors).toContain('André Mira');
    expect(authors).toContain('田中太郎');
    expect(authors).toContain('Émile Henri');
  });

  it('matches the raw catalog one-for-one by id', () => {
    const ids = loadProcessedCatalog()
      .map((b) => b.id)
      .sort();
    const expected = RAW_CATALOG.map((b) => b.id).sort();
    expect(ids).toEqual(expected);
  });
});
