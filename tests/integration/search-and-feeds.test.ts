import { describe, expect, it } from 'vitest';
import { buildSearchDocuments } from '@/lib/search';
import sitemap from '@/app/sitemap';
import robots from '@/app/robots';
import { GET as getFeed } from '@/app/feed.xml/route';

describe('search index and discovery endpoints', () => {
  it('indexes categories, real journal notes, and real project entries cleanly while handling empty research', () => {
    const docs = buildSearchDocuments();
    const types = new Set(docs.map(d => d.type));

    expect(types.has('Category')).toBe(true);
    expect(types.has('Book')).toBe(true);
    expect(types.has('Project')).toBe(true);
    expect(types.has('Journal')).toBe(true);
    expect(types.has('Research')).toBe(false);
  });

  it('generates valid sitemap, robots, and RSS feed XML', async () => {
    const entries = sitemap();
    expect(entries.some(e => e.url.endsWith('/journal'))).toBe(true);
    expect(entries.some(e => e.url.endsWith('/projects'))).toBe(true);
    expect(entries.some(e => e.url.endsWith('/projects/authkit'))).toBe(true);
    expect(entries.some(e => e.url.endsWith('/research'))).toBe(true);

    const robotsConfig = robots();
    expect(robotsConfig.sitemap).toContain('/sitemap.xml');

    const res = await getFeed();
    expect(res.status).toBe(200);
    const xml = await res.text();
    expect(xml).toContain('<rss version="2.0"');
    expect(xml).toContain('Archive');
  });
});
