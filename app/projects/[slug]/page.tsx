import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import CaseStudyPage from "@/components/CaseStudyPage";
import RevealObserver from "@/components/RevealObserver";
import { CASE_STUDIES } from "@/lib/caseStudies";

// Production origin by default, so a build without NEXT_PUBLIC_SITE_URL still
// emits correct canonical and Open Graph URLs (link previews on LinkedIn etc.).
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://vaibhav3000.github.io";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const { slug } = params;
  const study = CASE_STUDIES.find((c) => c.slug === slug);
  if (!study) return {};
  // The root layout's title template appends "| Vaibhav Mahore".
  const title = `${study.title} - Case Study`;
  const url = new URL(`${basePath}/projects/${study.slug}/`, siteUrl).toString();
  return {
    title,
    description: study.tagline,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | Vaibhav Mahore`,
      description: study.tagline,
      url,
      type: "article",
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = params;
  const study = CASE_STUDIES.find((c) => c.slug === slug);
  if (!study) notFound();

  return (
    <>
      <div className="bg-scene" aria-hidden="true" />
      <Nav />
      <CaseStudyPage study={study} />
      <RevealObserver />
    </>
  );
}
