import type { MetadataRoute } from "next";
import { CASE_STUDIES } from "@/lib/caseStudies";

// Static export writes this to out/sitemap.xml (served at <basePath>/sitemap.xml).
// Search engines only read robots.txt at the host root, so this sitemap is
// submitted directly in Google Search Console and Bing Webmaster Tools.
export const dynamic = "force-static";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://vaibhav3000.github.io";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const abs = (path: string) => new URL(`${basePath}${path}`, siteUrl).toString();

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: abs("/"), changeFrequency: "monthly", priority: 1 },
    ...CASE_STUDIES.map((c) => ({
      url: abs(`/projects/${c.slug}/`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: abs("/resume.pdf"), changeFrequency: "monthly", priority: 0.6 },
  ];
}
