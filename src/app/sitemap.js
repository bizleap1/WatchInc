import { SITE_URL } from "@/data/site-config";
import { collection } from "@/data/collection";

export const dynamic = "force-static";

export default function sitemap() {
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/watches/`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    ...collection.map((piece) => ({
      url: `${SITE_URL}/watch/${piece.id}/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    })),
  ];
}
