import type { MetadataRoute } from 'next';
import { getAllJournalEntries, getAllProjects, getAllResearchEntries } from '@/lib/content/loader';
import { siteConfig } from '@/lib/utils/env';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.NEXT_PUBLIC_SITE_URL;

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    {
      url: `${baseUrl}/journal`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/research`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/projects`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ];

  const journalRoutes: MetadataRoute.Sitemap = getAllJournalEntries({
    includeDrafts: false,
    includeArchived: true,
  }).map(entry => ({
    url: `${baseUrl}/journal/${entry.slug}`,
    lastModified: new Date(entry.updatedAt ?? entry.publishedAt),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const researchRoutes: MetadataRoute.Sitemap = getAllResearchEntries().map(entry => ({
    url: `${baseUrl}/research/${entry.slug}`,
    lastModified: new Date(entry.updatedAt ?? entry.publishedAt),
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  const projectRoutes: MetadataRoute.Sitemap = getAllProjects().map(project => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  return [...staticRoutes, ...journalRoutes, ...researchRoutes, ...projectRoutes];
}
