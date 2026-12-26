import type { MetadataRoute } from "next";
import { clinic } from "@/config/clinic";
import { SERVICE_KEYS, VISIBLE_DOCTORS } from "@/config/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = clinic.siteUrl;
  return [
    {
      url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: [
        `${url}/images/hero-clinic.jpg`,
        `${url}/images/modern_equipment.jpg`,
        `${url}/images/therapy_session.png`,
        `${url}/images/rehabilitation.png`,
        ...VISIBLE_DOCTORS.filter((d) => d.photo && !d.placeholder).map((d) => `${url}${d.photo}`),
      ],
    },
    ...SERVICE_KEYS.map((slug) => ({
      url: `${url}/services/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
