import { getAllJournalEntries } from '@/lib/content/loader';
import { siteConfig } from '@/lib/utils/env';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const articles = getAllJournalEntries({ includeDrafts: false, includeArchived: false });
  const baseUrl = siteConfig.NEXT_PUBLIC_SITE_URL;

  const itemsXml = articles
    .map(article => {
      const link = `${baseUrl}/journal/${article.slug}`;
      return `
    <item>
      <title>${escapeXml(article.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${new Date(article.publishedAt).toUTCString()}</pubDate>
      <category>${escapeXml(article.category)}</category>
      <description>${escapeXml(article.excerpt)}</description>
    </item>`;
    })
    .join('');

  const rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Archive — Learning &amp; Research Notes</title>
    <link>${escapeXml(baseUrl)}</link>
    <description>Notes from my journey learning and building across AI, physics, quantum, robotics, and space.</description>
    <language>en-us</language>
    <atom:link href="${escapeXml(baseUrl)}/feed.xml" rel="self" type="application/rss+xml" />${itemsXml}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
