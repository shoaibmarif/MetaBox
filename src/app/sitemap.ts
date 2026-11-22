import { MetadataRoute } from 'next';
import { SITE_URL, toolsSEO, categorySEO } from '@/config/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const currentDate = new Date().toISOString();

  // Root Homepage
  const routes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 1.0,
    },
  ];

  // Category Pages
  Object.values(categorySEO).forEach((cat) => {
    routes.push({
      url: `${SITE_URL}${cat.href}`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    });
  });

  // All 44 Tool Pages
  Object.values(toolsSEO).forEach((tool) => {
    routes.push({
      url: `${SITE_URL}${tool.href}`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    });
  });

  return routes;
}
