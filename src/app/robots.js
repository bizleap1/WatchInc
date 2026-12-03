import { SITE_URL, IS_INDEXABLE } from "@/data/site-config";

export const dynamic = "force-static";

export default function robots() {
  // No domain yet: keep the temporary URL out of Google.
  if (!IS_INDEXABLE) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
