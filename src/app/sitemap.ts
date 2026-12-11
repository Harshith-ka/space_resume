import type { MetadataRoute } from 'next';
import { resumeData } from '@/data/resume';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://commander-os.space';

  const missionUrls = resumeData.missions.map((mission) => ({
    url: `${baseUrl}/projects/${mission.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 1.0,
    },
    ...missionUrls,
  ];
}
