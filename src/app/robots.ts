import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/utils/env';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${siteConfig.NEXT_PUBLIC_SITE_URL}/sitemap.xml`,
  };
}
