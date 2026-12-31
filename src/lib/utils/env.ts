import { z } from 'zod';

const envSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url().default('https://archive.local'),
  NEXT_PUBLIC_AUTHOR_NAME: z.string().default('Archive'),
  NEXT_PUBLIC_GITHUB_URL: z.string().default('https://github.com/'),
  NEXT_PUBLIC_LINKEDIN_URL: z.string().default('https://linkedin.com/'),
  NEXT_PUBLIC_CONTACT_EMAIL: z.string().default('hello@archive.example'),
});

function normalizeExternalUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return trimmed;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export const siteConfig = envSchema.parse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || 'https://archive.local',
  NEXT_PUBLIC_AUTHOR_NAME: process.env.NEXT_PUBLIC_AUTHOR_NAME || 'Archive',
  NEXT_PUBLIC_GITHUB_URL: normalizeExternalUrl(
    process.env.NEXT_PUBLIC_GITHUB_URL || 'https://github.com/'
  ),
  NEXT_PUBLIC_LINKEDIN_URL: normalizeExternalUrl(
    process.env.NEXT_PUBLIC_LINKEDIN_URL || 'https://linkedin.com/'
  ),
  NEXT_PUBLIC_CONTACT_EMAIL: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'hello@archive.example',
});
